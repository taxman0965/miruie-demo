var Gc=Object.defineProperty;var Vc=(s,t,e)=>t in s?Gc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Rt=(s,t,e)=>Vc(s,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mo="150",ii={ROTATE:0,DOLLY:1,PAN:2},si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hc=0,Xo=1,Wc=2,go=1,Xc=2,Xi=3,Sn=0,Pe=1,Mn=2,ve=0,bi=1,qo=2,jo=3,$o=4,xo=5,_n=100,qc=101,jc=102,Zo=103,Yo=104,qs=200,$c=201,Zc=202,Yc=203,Fl=204,Ol=205,Ul=206,Jc=207,_o=208,Kc=209,Qc=210,th=0,eh=1,nh=2,Jr=3,ih=4,sh=5,rh=6,oh=7,Bl=0,ah=1,lh=2,bn=0,ch=1,hh=2,uh=3,Gl=4,fh=5,Vl=300,Ei=301,Ai=302,Kr=303,Qr=304,Js=306,In=1e3,Ye=1001,to=1002,ce=1003,Jo=1004,ar=1005,Ve=1006,dh=1007,ss=1008,Yn=1009,ph=1010,mh=1011,Hl=1012,gh=1013,qn=1014,Pn=1015,rs=1016,xh=1017,_h=1018,jn=1020,vh=1021,Je=1023,Wl=1024,Mh=1025,$n=1026,Jn=1027,Xl=1028,yh=1029,bh=1030,wh=1031,Sh=1033,lr=33776,cr=33777,hr=33778,ur=33779,Ko=35840,Qo=35841,ta=35842,ea=35843,Th=36196,na=37492,ia=37496,sa=37808,ra=37809,oa=37810,aa=37811,la=37812,ca=37813,ha=37814,ua=37815,fa=37816,da=37817,pa=37818,ma=37819,ga=37820,xa=37821,fr=36492,Eh=36283,_a=36284,va=36285,Ma=36286,an=3e3,Zt=3001,Ah=3200,Ch=3201,vo=0,Lh=1,nn="srgb",os="srgb-linear",ql="display-p3",dr=7680,Ph=519,ya=35044,ba="300 es",eo=1035;class ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wa=1234567;const wi=Math.PI/180,js=180/Math.PI;function ei(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xe[s&255]+xe[s>>8&255]+xe[s>>16&255]+xe[s>>24&255]+"-"+xe[t&255]+xe[t>>8&255]+"-"+xe[t>>16&15|64]+xe[t>>24&255]+"-"+xe[e&63|128]+xe[e>>8&255]+"-"+xe[e>>16&255]+xe[e>>24&255]+xe[n&255]+xe[n>>8&255]+xe[n>>16&255]+xe[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function Mo(s,t){return(s%t+t)%t}function Rh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Dh(s,t,e){return s!==t?(e-s)/(t-s):0}function Yi(s,t,e){return(1-e)*s+e*t}function Ih(s,t,e,n){return Yi(s,t,1-Math.exp(-e*n))}function zh(s,t=1){return t-Math.abs(Mo(s,t*2)-t)}function kh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Nh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Fh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Oh(s,t){return s+Math.random()*(t-s)}function Uh(s){return s*(.5-Math.random())}function Bh(s){s!==void 0&&(wa=s);let t=wa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gh(s){return s*wi}function Vh(s){return s*js}function no(s){return(s&s-1)===0&&s!==0}function Hh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function jl(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Wh(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*c,l*f,l*u,o*h);break;case"YZY":s.set(l*u,o*c,l*f,o*h);break;case"ZXZ":s.set(l*f,l*u,o*c,o*h);break;case"XZX":s.set(o*c,l*m,l*d,o*h);break;case"YXY":s.set(l*d,o*c,l*m,o*h);break;case"ZYZ":s.set(l*m,l*d,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function qi(s,t){switch(t.constructor){case Float32Array:return s;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const io={DEG2RAD:wi,RAD2DEG:js,generateUUID:ei,clamp:le,euclideanModulo:Mo,mapLinear:Rh,inverseLerp:Dh,lerp:Yi,damp:Ih,pingpong:zh,smoothstep:kh,smootherstep:Nh,randInt:Fh,randFloat:Oh,randFloatSpread:Uh,seededRandom:Bh,degToRad:Gh,radToDeg:Vh,isPowerOfTwo:no,ceilPowerOfTwo:Hh,floorPowerOfTwo:jl,setQuaternionFromProperEuler:Wh,normalize:Ce,denormalize:qi};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ee{constructor(){Ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(t,e,n,i,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],f=n[7],u=n[2],d=n[5],m=n[8],p=i[0],g=i[3],y=i[6],v=i[1],_=i[4],b=i[7],S=i[2],C=i[5],A=i[8];return r[0]=a*p+o*v+l*S,r[3]=a*g+o*_+l*C,r[6]=a*y+o*b+l*A,r[1]=h*p+c*v+f*S,r[4]=h*g+c*_+f*C,r[7]=h*y+c*b+f*A,r[2]=u*p+d*v+m*S,r[5]=u*g+d*_+m*C,r[8]=u*y+d*b+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+i*r*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=c*a-o*h,u=o*l-c*r,d=h*r-a*l,m=e*f+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/m;return t[0]=f*p,t[1]=(i*h-c*n)*p,t[2]=(o*n-i*a)*p,t[3]=u*p,t[4]=(c*e-i*l)*p,t[5]=(i*r-o*e)*p,t[6]=d*p,t[7]=(n*l-h*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pr.makeScale(t,e)),this}rotate(t){return this.premultiply(pr.makeRotation(-t)),this}translate(t,e){return this.premultiply(pr.makeTranslation(t,e)),this}makeTranslation(t,e){return this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const pr=new Ee;function $l(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function as(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}class Kn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],c=n[i+2],f=n[i+3];const u=r[a+0],d=r[a+1],m=r[a+2],p=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=p;return}if(f!==p||l!==u||h!==d||c!==m){let g=1-o;const y=l*u+h*d+c*m+f*p,v=y>=0?1:-1,_=1-y*y;if(_>Number.EPSILON){const S=Math.sqrt(_),C=Math.atan2(S,y*v);g=Math.sin(g*C)/S,o=Math.sin(o*C)/S}const b=o*v;if(l=l*g+u*b,h=h*g+d*b,c=c*g+m*b,f=f*g+p*b,g===1-o){const S=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=S,h*=S,c*=S,f*=S}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+c*f+l*d-h*u,t[e+1]=l*m+c*u+h*f-o*d,t[e+2]=h*m+c*d+o*u-l*f,t[e+3]=c*m-o*f-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"YXZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"ZXY":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"ZYX":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"YZX":this._x=u*c*f+h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f-u*d*m;break;case"XZY":this._x=u*c*f-h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-i)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(c-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+h)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+i*h-r*l,this._y=i*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-i*o,this._w=a*c-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this._onChangeCallback(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),f=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=l*e+a*i-o*n,c=l*n+o*e-r*i,f=l*i+r*n-a*e,u=-r*e-a*n-o*i;return this.x=h*l+u*-r+c*-o-f*-a,this.y=c*l+u*-a+f*-r-h*-o,this.z=f*l+u*-o+h*-a-c*-r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mr.copy(this).projectOnVector(t),this.sub(mr)}reflect(t){return this.sub(mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mr=new U,Sa=new Kn;function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Xh=new Ee().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),qh=new Ee().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),Rn=new U;function jh(s){return s.convertSRGBToLinear(),Rn.set(s.r,s.g,s.b).applyMatrix3(qh),s.setRGB(Rn.x,Rn.y,Rn.z)}function $h(s){return Rn.set(s.r,s.g,s.b).applyMatrix3(Xh),s.setRGB(Rn.x,Rn.y,Rn.z).convertLinearToSRGB()}const Zh={[os]:s=>s,[nn]:s=>s.convertSRGBToLinear(),[ql]:jh},Yh={[os]:s=>s,[nn]:s=>s.convertLinearToSRGB(),[ql]:$h},Se={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(s){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!s},get workingColorSpace(){return os},set workingColorSpace(s){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=Zh[t],i=Yh[e];if(n===void 0||i===void 0)throw new Error(`Unsupported color space conversion, "${t}" to "${e}".`);return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)}};let ri;class Zl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ri===void 0&&(ri=as("canvas")),ri.width=t.width,ri.height=t.height;const n=ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=as("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}class Yl{constructor(t=null){this.isSource=!0,this.uuid=ei(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(xr(i[a].image)):r.push(xr(i[a]))}else r=xr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function xr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Zl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jh=0;class Me extends ti{constructor(t=Me.DEFAULT_IMAGE,e=Me.DEFAULT_MAPPING,n=Ye,i=Ye,r=Ve,a=ss,o=Je,l=Yn,h=Me.DEFAULT_ANISOTROPY,c=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=ei(),this.name="",this.source=new Yl(t),this.mipmaps=[],this.mapping=e,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.encoding=t.encoding,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case Ye:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case Ye:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=Vl;Me.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,n=0,i=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],m=l[9],p=l[2],g=l[6],y=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-p)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+p)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(h+1)/2,b=(d+1)/2,S=(y+1)/2,C=(c+u)/4,A=(f+p)/4,x=(m+g)/4;return _>b&&_>S?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=C/n,r=A/n):b>S?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=C/i,r=x/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=A/r,i=x/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(f-p)*(f-p)+(u-c)*(u-c));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(f-p)/v,this.z=(u-c)/v,this.w=Math.acos((h+d+y-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class We extends ti{constructor(t=1,e=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const i={width:t,height:e,depth:1};this.texture=new Me(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Ve,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Yl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yo extends Me{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ce,this.minFilter=ce,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ix extends We{constructor(t=1,e=1,n=1){super(t,e),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new yo(null,t,e,n),this.texture.isRenderTargetTexture=!0}}class Kh extends Me{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ce,this.minFilter=ce,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let l=0,h=t.length;l<h;l+=3){const c=t[l],f=t[l+1],u=t[l+2];c<e&&(e=c),f<n&&(n=f),u<i&&(i=u),c>r&&(r=c),f>a&&(a=f),u>o&&(o=u)}return this.min.set(e,n,i),this.max.set(r,a,o),this}setFromBufferAttribute(t){let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let l=0,h=t.count;l<h;l++){const c=t.getX(l),f=t.getY(l),u=t.getZ(l);c<e&&(e=c),f<n&&(n=f),u<i&&(i=u),c>r&&(r=c),f>a&&(a=f),u>o&&(o=u)}return this.min.set(e,n,i),this.max.set(r,a,o),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0)if(e&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let a=0,o=r.count;a<o;a++)Fn.fromBufferAttribute(r,a).applyMatrix4(t.matrixWorld),this.expandByPoint(Fn)}else n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox),_r.applyMatrix4(t.matrixWorld),this.union(_r);const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ii),ms.subVectors(this.max,Ii),oi.subVectors(t.a,Ii),ai.subVectors(t.b,Ii),li.subVectors(t.c,Ii),Tn.subVectors(ai,oi),En.subVectors(li,ai),On.subVectors(oi,li);let e=[0,-Tn.z,Tn.y,0,-En.z,En.y,0,-On.z,On.y,Tn.z,0,-Tn.x,En.z,0,-En.x,On.z,0,-On.x,-Tn.y,Tn.x,0,-En.y,En.x,0,-On.y,On.x,0];return!vr(e,oi,ai,li,ms)||(e=[1,0,0,0,1,0,0,0,1],!vr(e,oi,ai,li,ms))?!1:(gs.crossVectors(Tn,En),e=[gs.x,gs.y,gs.z],vr(e,oi,ai,li,ms))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hn=[new U,new U,new U,new U,new U,new U,new U,new U],Fn=new U,_r=new Pi,oi=new U,ai=new U,li=new U,Tn=new U,En=new U,On=new U,Ii=new U,ms=new U,gs=new U,Un=new U;function vr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Un.fromArray(s,r);const o=i.x*Math.abs(Un.x)+i.y*Math.abs(Un.y)+i.z*Math.abs(Un.z),l=t.dot(Un),h=e.dot(Un),c=n.dot(Un);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Qh=new Pi,zi=new U,Mr=new U;class Ks{constructor(t=new U,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zi.subVectors(t,this.center);const e=zi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(zi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zi.copy(t.center).add(Mr)),this.expandByPoint(zi.copy(t.center).sub(Mr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const un=new U,yr=new U,xs=new U,An=new U,br=new U,_s=new U,wr=new U;class bo{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yr.copy(t).add(e).multiplyScalar(.5),xs.copy(e).sub(t).normalize(),An.copy(this.origin).sub(yr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(xs),o=An.dot(this.direction),l=-An.dot(xs),h=An.lengthSq(),c=Math.abs(1-a*a);let f,u,d,m;if(c>0)if(f=a*l-o,u=a*o-l,m=r*c,f>=0)if(u>=-m)if(u<=m){const p=1/c;f*=p,u*=p,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+h}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(yr).addScaledVector(xs,u),d}intersectSphere(t,e){un.subVectors(t.center,this.origin);const n=un.dot(this.direction),i=un.dot(un)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,i=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,i=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,n,i,r){br.subVectors(e,t),_s.subVectors(n,t),wr.crossVectors(br,_s);let a=this.direction.dot(wr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;An.subVectors(this.origin,t);const l=o*this.direction.dot(_s.crossVectors(An,_s));if(l<0)return null;const h=o*this.direction.dot(br.cross(An));if(h<0||l+h>a)return null;const c=-o*An.dot(wr);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(t,e,n,i,r,a,o,l,h,c,f,u,d,m,p,g){const y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=i,y[1]=r,y[5]=a,y[9]=o,y[13]=l,y[2]=h,y[6]=c,y[10]=f,y[14]=u,y[3]=d,y[7]=m,y[11]=p,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*c,d=a*f,m=o*c,p=o*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+m*h,e[5]=u-p*h,e[9]=-o*l,e[2]=p-u*h,e[6]=m+d*h,e[10]=a*l}else if(t.order==="YXZ"){const u=l*c,d=l*f,m=h*c,p=h*f;e[0]=u+p*o,e[4]=m*o-d,e[8]=a*h,e[1]=a*f,e[5]=a*c,e[9]=-o,e[2]=d*o-m,e[6]=p+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*c,d=l*f,m=h*c,p=h*f;e[0]=u-p*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*c,e[9]=p-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*c,d=a*f,m=o*c,p=o*f;e[0]=l*c,e[4]=m*h-d,e[8]=u*h+p,e[1]=l*f,e[5]=p*h+u,e[9]=d*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*h,m=o*l,p=o*h;e[0]=l*c,e[4]=p-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*f+m,e[10]=u-p*f}else if(t.order==="XZY"){const u=a*l,d=a*h,m=o*l,p=o*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=u*f+p,e[5]=a*c,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*c,e[10]=p*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tu,t,eu)}lookAt(t,e,n){const i=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Cn.crossVectors(n,ze),Cn.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Cn.crossVectors(n,ze)),Cn.normalize(),vs.crossVectors(ze,Cn),i[0]=Cn.x,i[4]=vs.x,i[8]=ze.x,i[1]=Cn.y,i[5]=vs.y,i[9]=ze.y,i[2]=Cn.z,i[6]=vs.z,i[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],f=n[5],u=n[9],d=n[13],m=n[2],p=n[6],g=n[10],y=n[14],v=n[3],_=n[7],b=n[11],S=n[15],C=i[0],A=i[4],x=i[8],w=i[12],R=i[1],N=i[5],P=i[9],L=i[13],T=i[2],z=i[6],M=i[10],F=i[14],O=i[3],E=i[7],V=i[11],W=i[15];return r[0]=a*C+o*R+l*T+h*O,r[4]=a*A+o*N+l*z+h*E,r[8]=a*x+o*P+l*M+h*V,r[12]=a*w+o*L+l*F+h*W,r[1]=c*C+f*R+u*T+d*O,r[5]=c*A+f*N+u*z+d*E,r[9]=c*x+f*P+u*M+d*V,r[13]=c*w+f*L+u*F+d*W,r[2]=m*C+p*R+g*T+y*O,r[6]=m*A+p*N+g*z+y*E,r[10]=m*x+p*P+g*M+y*V,r[14]=m*w+p*L+g*F+y*W,r[3]=v*C+_*R+b*T+S*O,r[7]=v*A+_*N+b*z+S*E,r[11]=v*x+_*P+b*M+S*V,r[15]=v*w+_*L+b*F+S*W,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],m=t[3],p=t[7],g=t[11],y=t[15];return m*(+r*l*f-i*h*f-r*o*u+n*h*u+i*o*d-n*l*d)+p*(+e*l*d-e*h*u+r*a*u-i*a*d+i*h*c-r*l*c)+g*(+e*h*f-e*o*d-r*a*f+n*a*d+r*o*c-n*h*c)+y*(-i*o*c-e*l*f+e*o*u+i*a*f-n*a*u+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],m=t[12],p=t[13],g=t[14],y=t[15],v=f*g*h-p*u*h+p*l*d-o*g*d-f*l*y+o*u*y,_=m*u*h-c*g*h-m*l*d+a*g*d+c*l*y-a*u*y,b=c*p*h-m*f*h+m*o*d-a*p*d-c*o*y+a*f*y,S=m*f*l-c*p*l-m*o*u+a*p*u+c*o*g-a*f*g,C=e*v+n*_+i*b+r*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=v*A,t[1]=(p*u*r-f*g*r-p*i*d+n*g*d+f*i*y-n*u*y)*A,t[2]=(o*g*r-p*l*r+p*i*h-n*g*h-o*i*y+n*l*y)*A,t[3]=(f*l*r-o*u*r-f*i*h+n*u*h+o*i*d-n*l*d)*A,t[4]=_*A,t[5]=(c*g*r-m*u*r+m*i*d-e*g*d-c*i*y+e*u*y)*A,t[6]=(m*l*r-a*g*r-m*i*h+e*g*h+a*i*y-e*l*y)*A,t[7]=(a*u*r-c*l*r+c*i*h-e*u*h-a*i*d+e*l*d)*A,t[8]=b*A,t[9]=(m*f*r-c*p*r-m*n*d+e*p*d+c*n*y-e*f*y)*A,t[10]=(a*p*r-m*o*r+m*n*h-e*p*h-a*n*y+e*o*y)*A,t[11]=(c*o*r-a*f*r-c*n*h+e*f*h+a*n*d-e*o*d)*A,t[12]=S*A,t[13]=(c*p*i-m*f*i+m*n*u-e*p*u-c*n*g+e*f*g)*A,t[14]=(m*o*i-a*p*i-m*n*l+e*p*l+a*n*g-e*o*g)*A,t[15]=(a*f*i-c*o*i+c*n*l-e*f*l-a*n*u+e*o*u)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*a,0,h*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,f=o+o,u=r*h,d=r*c,m=r*f,p=a*c,g=a*f,y=o*f,v=l*h,_=l*c,b=l*f,S=n.x,C=n.y,A=n.z;return i[0]=(1-(p+y))*S,i[1]=(d+b)*S,i[2]=(m-_)*S,i[3]=0,i[4]=(d-b)*C,i[5]=(1-(u+y))*C,i[6]=(g+v)*C,i[7]=0,i[8]=(m+_)*A,i[9]=(g-v)*A,i[10]=(1-(u+p))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ci.set(i[0],i[1],i[2]).length();const a=ci.set(i[4],i[5],i[6]).length(),o=ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],qe.copy(this);const h=1/r,c=1/a,f=1/o;return qe.elements[0]*=h,qe.elements[1]*=h,qe.elements[2]*=h,qe.elements[4]*=c,qe.elements[5]*=c,qe.elements[6]*=c,qe.elements[8]*=f,qe.elements[9]*=f,qe.elements[10]*=f,e.setFromRotationMatrix(qe),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a){const o=this.elements,l=2*r/(e-t),h=2*r/(n-i),c=(e+t)/(e-t),f=(n+i)/(n-i),u=-(a+r)/(a-r),d=-2*a*r/(a-r);return o[0]=l,o[4]=0,o[8]=c,o[12]=0,o[1]=0,o[5]=h,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=d,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,r,a){const o=this.elements,l=1/(e-t),h=1/(n-i),c=1/(a-r),f=(e+t)*l,u=(n+i)*h,d=(a+r)*c;return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-f,o[1]=0,o[5]=2*h,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=-2*c,o[14]=-d,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ci=new U,qe=new Kt,tu=new U(0,0,0),eu=new U(1,1,1),Cn=new U,vs=new U,ze=new U,Ta=new Kt,Ea=new Kn;class Qs{constructor(t=0,e=0,n=0,i=Qs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],c=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-le(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ta.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ta,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ea.setFromEuler(this),this.setFromQuaternion(Ea,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qs.DEFAULT_ORDER="XYZ";class wo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nu=0;const Aa=new U,hi=new Kn,fn=new Kt,Ms=new U,ki=new U,iu=new U,su=new Kn,Ca=new U(1,0,0),La=new U(0,1,0),Pa=new U(0,0,1),ru={type:"added"},Ra={type:"removed"};class ge extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new U,e=new Qs,n=new Kn,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Ee}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.multiply(hi),this}rotateOnWorldAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.premultiply(hi),this}rotateX(t){return this.rotateOnAxis(Ca,t)}rotateY(t){return this.rotateOnAxis(La,t)}rotateZ(t){return this.rotateOnAxis(Pa,t)}translateOnAxis(t,e){return Aa.copy(t).applyQuaternion(this.quaternion),this.position.add(Aa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ca,t)}translateY(t){return this.translateOnAxis(La,t)}translateZ(t){return this.translateOnAxis(Pa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ms.copy(t):Ms.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(ki,Ms,this.up):fn.lookAt(Ms,ki,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),hi.setFromRotationMatrix(fn),this.quaternion.premultiply(hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(ru)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ra)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){for(let t=0;t<this.children.length;t++){const e=this.children[t];e.parent=null,e.dispatchEvent(Ra)}return this.children.length=0,this}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e){let n=[];this[t]===e&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectsByProperty(t,e);a.length>0&&(n=n.concat(a))}return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ki,t,iu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ki,su,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++){const o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ge.DEFAULT_UP=new U(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const je=new U,dn=new U,Sr=new U,pn=new U,ui=new U,fi=new U,Da=new U,Tr=new U,Er=new U,Ar=new U;class on{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),je.subVectors(t,e),i.cross(je);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){je.subVectors(i,e),dn.subVectors(n,e),Sr.subVectors(t,e);const a=je.dot(je),o=je.dot(dn),l=je.dot(Sr),h=dn.dot(dn),c=dn.dot(Sr),f=a*h-o*o;if(f===0)return r.set(-2,-1,-1);const u=1/f,d=(h*l-o*c)*u,m=(a*c-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,pn),pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getUV(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,pn),l.set(0,0),l.addScaledVector(r,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l}static isFrontFacing(t,e,n,i){return je.subVectors(n,e),dn.subVectors(t,e),je.cross(dn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),je.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return on.getUV(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ui.subVectors(i,n),fi.subVectors(r,n),Tr.subVectors(t,n);const l=ui.dot(Tr),h=fi.dot(Tr);if(l<=0&&h<=0)return e.copy(n);Er.subVectors(t,i);const c=ui.dot(Er),f=fi.dot(Er);if(c>=0&&f<=c)return e.copy(i);const u=l*f-c*h;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(ui,a);Ar.subVectors(t,r);const d=ui.dot(Ar),m=fi.dot(Ar);if(m>=0&&d<=m)return e.copy(r);const p=d*h-l*m;if(p<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(fi,o);const g=c*m-d*f;if(g<=0&&f-c>=0&&d-m>=0)return Da.subVectors(r,i),o=(f-c)/(f-c+(d-m)),e.copy(i).addScaledVector(Da,o);const y=1/(g+p+u);return a=p*y,o=u*y,e.copy(n).addScaledVector(ui,a).addScaledVector(fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let ou=0;class ni extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=bi,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Fl,this.blendDst=Ol,this.blendEquation=_n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}const i=this[e];if(i===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$e={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Cr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,e===void 0&&n===void 0?this.set(t):this.setRGB(t,e,n)}set(t){return t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t),this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Se.workingColorSpace){if(t=Mo(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Cr(a,r,t+1/3),this.g=Cr(a,r,t),this.b=Cr(a,r,t-1/3)}return Se.toWorkingColorSpace(this,i),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,Se.toWorkingColorSpace(this,e),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,Se.toWorkingColorSpace(this,e),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const l=parseFloat(r[1])/360,h=parseFloat(r[2])/100,c=parseFloat(r[3])/100;return n(r[4]),this.setHSL(l,h,c,e)}break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,Se.toWorkingColorSpace(this,e),this;if(a===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,Se.toWorkingColorSpace(this,e),this;console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=Jl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Se.fromWorkingColorSpace(_e.copy(this),t),le(_e.r*255,0,255)<<16^le(_e.g*255,0,255)<<8^le(_e.b*255,0,255)<<0}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(_e.copy(this),e);const n=_e.r,i=_e.g,r=_e.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const f=a-o;switch(h=c<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(_e.copy(this),e),t.r=_e.r,t.g=_e.g,t.b=_e.b,t}getStyle(t=nn){Se.fromWorkingColorSpace(_e.copy(this),t);const e=_e.r,n=_e.g,i=_e.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${e*255|0},${n*255|0},${i*255|0})`}offsetHSL(t,e,n){return this.getHSL($e),$e.h+=t,$e.s+=e,$e.l+=n,this.setHSL($e.h,$e.s,$e.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($e),t.getHSL(ys);const n=Yi($e.h,ys.h,e),i=Yi($e.s,ys.s,e),r=Yi($e.l,ys.l,e);return this.setHSL(n,i,r),this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _e=new Ht;Ht.NAMES=Jl;class ds extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const oe=new U,bs=new ft;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ya,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bs.fromBufferAttribute(this,e),bs.applyMatrix3(t),this.setXY(e,bs.x,bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ya&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class Kl extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ql extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let au=0;const Be=new Kt,Lr=new ge,di=new U,ke=new Pi,Ni=new Pi,pe=new U;class ye extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($l(t)?Ql:Kl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Be.makeRotationFromQuaternion(t),this.applyMatrix4(Be),this}rotateX(t){return Be.makeRotationX(t),this.applyMatrix4(Be),this}rotateY(t){return Be.makeRotationY(t),this.applyMatrix4(Be),this}rotateZ(t){return Be.makeRotationZ(t),this.applyMatrix4(Be),this}translate(t,e,n){return Be.makeTranslation(t,e,n),this.applyMatrix4(Be),this}scale(t,e,n){return Be.makeScale(t,e,n),this.applyMatrix4(Be),this}lookAt(t){return Lr.lookAt(t),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];ke.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ni.setFromBufferAttribute(o),this.morphTargetsRelative?(pe.addVectors(ke.min,Ni.min),ke.expandByPoint(pe),pe.addVectors(ke.max,Ni.max),ke.expandByPoint(pe)):(ke.expandByPoint(Ni.min),ke.expandByPoint(Ni.max))}ke.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)pe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)pe.fromBufferAttribute(o,h),l&&(di.fromBufferAttribute(t,h),pe.add(di)),i=Math.max(i,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,h=[],c=[];for(let R=0;R<o;R++)h[R]=new U,c[R]=new U;const f=new U,u=new U,d=new U,m=new ft,p=new ft,g=new ft,y=new U,v=new U;function _(R,N,P){f.fromArray(i,R*3),u.fromArray(i,N*3),d.fromArray(i,P*3),m.fromArray(a,R*2),p.fromArray(a,N*2),g.fromArray(a,P*2),u.sub(f),d.sub(f),p.sub(m),g.sub(m);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),v.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),h[R].add(y),h[N].add(y),h[P].add(y),c[R].add(v),c[N].add(v),c[P].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let R=0,N=b.length;R<N;++R){const P=b[R],L=P.start,T=P.count;for(let z=L,M=L+T;z<M;z+=3)_(n[z+0],n[z+1],n[z+2])}const S=new U,C=new U,A=new U,x=new U;function w(R){A.fromArray(r,R*3),x.copy(A);const N=h[R];S.copy(N),S.sub(A.multiplyScalar(A.dot(N))).normalize(),C.crossVectors(x,N);const L=C.dot(c[R])<0?-1:1;l[R*4]=S.x,l[R*4+1]=S.y,l[R*4+2]=S.z,l[R*4+3]=L}for(let R=0,N=b.length;R<N;++R){const P=b[R],L=P.start,T=P.count;for(let z=L,M=L+T;z<M;z+=3)w(n[z+0]),w(n[z+1]),w(n[z+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new U,r=new U,a=new U,o=new U,l=new U,h=new U,c=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),p=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,g),c.subVectors(a,r),f.subVectors(i,r),c.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),f.subVectors(i,r),c.cross(f),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,f=o.normalized,u=new h.constructor(l.length*c);let d=0,m=0;for(let p=0,g=l.length;p<g;p++){o.isInterleavedBufferAttribute?d=l[p]*o.data.stride+o.offset:d=l[p]*c;for(let y=0;y<c;y++)u[m++]=h[d++]}return new Ae(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,f=h.length;c<f;c++){const u=h[c],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){const d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ia=new Kt,en=new bo,ws=new Ks,za=new U,Fi=new U,Oi=new U,Ui=new U,Pr=new U,Ss=new U,Ts=new ft,Es=new ft,As=new ft,Rr=new U,Cs=new U;class Jt extends ge{constructor(t=new ye,e=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Ss.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],f=r[l];c!==0&&(Pr.fromBufferAttribute(f,t),a?Ss.addScaledVector(Pr,c):Ss.addScaledVector(Pr.sub(e),c))}e.add(Ss)}return this.isSkinnedMesh&&this.boneTransform(t,e),e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),ws.copy(n.boundingSphere),ws.applyMatrix4(r),en.copy(t.ray).recast(t.near),ws.containsPoint(en.origin)===!1&&(en.intersectSphere(ws,za)===null||en.origin.distanceToSquared(za)>(t.far-t.near)**2))||(Ia.copy(r).invert(),en.copy(t.ray).applyMatrix4(Ia),n.boundingBox!==null&&en.intersectsBox(n.boundingBox)===!1))return;let a;const o=n.index,l=n.attributes.position,h=n.attributes.uv,c=n.attributes.uv2,f=n.groups,u=n.drawRange;if(o!==null)if(Array.isArray(i))for(let d=0,m=f.length;d<m;d++){const p=f[d],g=i[p.materialIndex],y=Math.max(p.start,u.start),v=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let _=y,b=v;_<b;_+=3){const S=o.getX(_),C=o.getX(_+1),A=o.getX(_+2);a=Ls(this,g,t,en,h,c,S,C,A),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const d=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let p=d,g=m;p<g;p+=3){const y=o.getX(p),v=o.getX(p+1),_=o.getX(p+2);a=Ls(this,i,t,en,h,c,y,v,_),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(i))for(let d=0,m=f.length;d<m;d++){const p=f[d],g=i[p.materialIndex],y=Math.max(p.start,u.start),v=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let _=y,b=v;_<b;_+=3){const S=_,C=_+1,A=_+2;a=Ls(this,g,t,en,h,c,S,C,A),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const d=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let p=d,g=m;p<g;p+=3){const y=p,v=p+1,_=p+2;a=Ls(this,i,t,en,h,c,y,v,_),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}}}function lu(s,t,e,n,i,r,a,o){let l;if(t.side===Pe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Sn,o),l===null)return null;Cs.copy(o),Cs.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Cs);return h<e.near||h>e.far?null:{distance:h,point:Cs.clone(),object:s}}function Ls(s,t,e,n,i,r,a,o,l){s.getVertexPosition(a,Fi),s.getVertexPosition(o,Oi),s.getVertexPosition(l,Ui);const h=lu(s,t,e,n,Fi,Oi,Ui,Rr);if(h){i&&(Ts.fromBufferAttribute(i,a),Es.fromBufferAttribute(i,o),As.fromBufferAttribute(i,l),h.uv=on.getUV(Rr,Fi,Oi,Ui,Ts,Es,As,new ft)),r&&(Ts.fromBufferAttribute(r,a),Es.fromBufferAttribute(r,o),As.fromBufferAttribute(r,l),h.uv2=on.getUV(Rr,Fi,Oi,Ui,Ts,Es,As,new ft));const c={a,b:o,c:l,normal:new U,materialIndex:0};on.getNormal(Fi,Oi,Ui,c.normal),h.face=c}return h}class Ke extends ye{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(f,2));function m(p,g,y,v,_,b,S,C,A,x,w){const R=b/A,N=S/x,P=b/2,L=S/2,T=C/2,z=A+1,M=x+1;let F=0,O=0;const E=new U;for(let V=0;V<M;V++){const W=V*N-L;for(let B=0;B<z;B++){const j=B*R-P;E[p]=j*v,E[g]=W*_,E[y]=T,h.push(E.x,E.y,E.z),E[p]=0,E[g]=0,E[y]=C>0?1:-1,c.push(E.x,E.y,E.z),f.push(B/A),f.push(1-V/x),F+=1}}for(let V=0;V<x;V++)for(let W=0;W<A;W++){const B=u+W+z*V,j=u+W+z*(V+1),X=u+(W+1)+z*(V+1),H=u+(W+1)+z*V;l.push(B,j,H),l.push(j,X,H),O+=6}o.addGroup(d,O,w),d+=O,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ci(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Te(s){const t={};for(let e=0;e<s.length;e++){const n=Ci(s[e]);for(const i in n)t[i]=n[i]}return t}function cu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function tc(s){return s.getRenderTarget()===null&&s.outputEncoding===Zt?nn:os}const ji={clone:Ci,merge:Te};var hu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class He extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hu,this.fragmentShader=uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=cu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ec extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Fe extends ec{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(wi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wi*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pi=-90,mi=1;class fu extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new Fe(pi,mi,t,e);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new Fe(pi,mi,t,e);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const a=new Fe(pi,mi,t,e);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(0,1,0),this.add(a);const o=new Fe(pi,mi,t,e);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(0,-1,0),this.add(o);const l=new Fe(pi,mi,t,e);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const h=new Fe(pi,mi,t,e);h.layers=this.layers,h.up.set(0,1,0),h.lookAt(0,0,-1),this.add(h)}update(t,e){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,a,o,l,h]=this.children,c=t.getRenderTarget(),f=t.toneMapping,u=t.xr.enabled;t.toneMapping=bn,t.xr.enabled=!1;const d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,i),t.setRenderTarget(n,1),t.render(e,r),t.setRenderTarget(n,2),t.render(e,a),t.setRenderTarget(n,3),t.render(e,o),t.setRenderTarget(n,4),t.render(e,l),n.texture.generateMipmaps=d,t.setRenderTarget(n,5),t.render(e,h),t.setRenderTarget(c),t.toneMapping=f,t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}}class nc extends Me{constructor(t,e,n,i,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Ei,super(t,e,n,i,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class du extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new nc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.encoding=e.encoding,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ke(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:ve});r.uniforms.tEquirect.value=e;const a=new Jt(i,r),o=e.minFilter;return e.minFilter===ss&&(e.minFilter=Ve),new fu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const Dr=new U,pu=new U,mu=new Ee;class Ln{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Dr.subVectors(n,e).cross(pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Dr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||mu.getNormalMatrix(t),i=this.coplanarPoint(Dr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new Ks,Ps=new U;class So{constructor(t=new Ln,e=new Ln,n=new Ln,i=new Ln,r=new Ln,a=new Ln){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t){const e=this.planes,n=t.elements,i=n[0],r=n[1],a=n[2],o=n[3],l=n[4],h=n[5],c=n[6],f=n[7],u=n[8],d=n[9],m=n[10],p=n[11],g=n[12],y=n[13],v=n[14],_=n[15];return e[0].setComponents(o-i,f-l,p-u,_-g).normalize(),e[1].setComponents(o+i,f+l,p+u,_+g).normalize(),e[2].setComponents(o+r,f+h,p+d,_+y).normalize(),e[3].setComponents(o-r,f-h,p-d,_-y).normalize(),e[4].setComponents(o-a,f-c,p-m,_-v).normalize(),e[5].setComponents(o+a,f+c,p+m,_+v).normalize(),this}intersectsObject(t){const e=t.geometry;return e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ps.x=i.normal.x>0?t.max.x:t.min.x,Ps.y=i.normal.y>0?t.max.y:t.min.y,Ps.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ps)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ic(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function gu(s,t){const e=t.isWebGL2,n=new WeakMap;function i(h,c){const f=h.array,u=h.usage,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,f,u),h.onUploadCallback();let m;if(f instanceof Float32Array)m=5126;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)m=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else m=5123;else if(f instanceof Int16Array)m=5122;else if(f instanceof Uint32Array)m=5125;else if(f instanceof Int32Array)m=5124;else if(f instanceof Int8Array)m=5120;else if(f instanceof Uint8Array)m=5121;else if(f instanceof Uint8ClampedArray)m=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version}}function r(h,c,f){const u=c.array,d=c.updateRange;s.bindBuffer(f,h),d.count===-1?s.bufferSubData(f,0,u):(e?s.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):s.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);const c=n.get(h);c&&(s.deleteBuffer(c.buffer),n.delete(h))}function l(h,c){if(h.isGLBufferAttribute){const u=n.get(h);(!u||u.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const f=n.get(h);f===void 0?n.set(h,i(h,c)):f.version<h.version&&(r(f.buffer,h,c),f.version=h.version)}return{get:a,remove:o,update:l}}class tr extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,f=t/o,u=e/l,d=[],m=[],p=[],g=[];for(let y=0;y<c;y++){const v=y*u-a;for(let _=0;_<h;_++){const b=_*f-r;m.push(b,-v,0),p.push(0,0,1),g.push(_/o),g.push(1-y/l)}}for(let y=0;y<l;y++)for(let v=0;v<o;v++){const _=v+h*y,b=v+h*(y+1),S=v+1+h*(y+1),C=v+1+h*y;d.push(_,b,C),d.push(b,S,C)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.width,t.height,t.widthSegments,t.heightSegments)}}var xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,_u=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Mu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wu="vec3 transformed = vec3( position );",Su=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tu=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,Eu=`#ifdef USE_IRIDESCENCE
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
#endif`,Au=`#ifdef USE_BUMPMAP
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
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Iu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Nu=`#define PI 3.141592653589793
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
}`,Fu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ou=`vec3 transformedNormal = objectNormal;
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
#endif`,Uu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Gu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wu=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xu=`#ifdef USE_ENVMAP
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
#endif`,qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ju=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ku=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tf=`#ifdef USE_GRADIENTMAP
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
}`,ef=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,of=`uniform bool receiveShadow;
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
#endif`,af=`#if defined( USE_ENVMAP )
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
#endif`,lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ff=`PhysicalMaterial material;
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
#endif`,df=`struct PhysicalMaterial {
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
}`,pf=`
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,xf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_f=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Mf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Af=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cf=`#ifdef USE_MORPHNORMALS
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
#endif`,Lf=`#ifdef USE_MORPHTARGETS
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
#endif`,Pf=`#ifdef USE_MORPHTARGETS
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
#endif`,Rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,Df=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kf=`float getShadowMask() {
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
}`,Qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,td=`#ifdef USE_SKINNING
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
#endif`,ed=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nd=`#ifdef USE_SKINNING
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
#endif`,id=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,od=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ad=`#ifdef USE_TRANSMISSION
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
#endif`,ld=`#ifdef USE_TRANSMISSION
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
#endif`,cd=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,hd=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,ud=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,fd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,dd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,pd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xd=`uniform sampler2D t2D;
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
}`,_d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,bd=`#include <common>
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
}`,wd=`#if DEPTH_PACKING == 3200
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
}`,Sd=`#define DISTANCE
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
}`,Td=`#define DISTANCE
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
}`,Ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ad=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Cd=`uniform float scale;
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
}`,Ld=`uniform vec3 diffuse;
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
}`,Pd=`#include <common>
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
}`,Rd=`uniform vec3 diffuse;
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
}`,Dd=`#define LAMBERT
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
}`,Id=`#define LAMBERT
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
}`,zd=`#define MATCAP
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
}`,kd=`#define MATCAP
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
}`,Nd=`#define NORMAL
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
}`,Fd=`#define NORMAL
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
}`,Od=`#define PHONG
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
}`,Ud=`#define PHONG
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
}`,Bd=`#define STANDARD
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
}`,Gd=`#define STANDARD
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
}`,Vd=`#define TOON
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
}`,Hd=`#define TOON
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
}`,Wd=`uniform float size;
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
}`,Xd=`uniform vec3 diffuse;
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
}`,qd=`#include <common>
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
}`,jd=`uniform vec3 color;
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
}`,$d=`uniform float rotation;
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
}`,Zd=`uniform vec3 diffuse;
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
}`,Ot={alphamap_fragment:xu,alphamap_pars_fragment:_u,alphatest_fragment:vu,alphatest_pars_fragment:Mu,aomap_fragment:yu,aomap_pars_fragment:bu,begin_vertex:wu,beginnormal_vertex:Su,bsdfs:Tu,iridescence_fragment:Eu,bumpmap_pars_fragment:Au,clipping_planes_fragment:Cu,clipping_planes_pars_fragment:Lu,clipping_planes_pars_vertex:Pu,clipping_planes_vertex:Ru,color_fragment:Du,color_pars_fragment:Iu,color_pars_vertex:zu,color_vertex:ku,common:Nu,cube_uv_reflection_fragment:Fu,defaultnormal_vertex:Ou,displacementmap_pars_vertex:Uu,displacementmap_vertex:Bu,emissivemap_fragment:Gu,emissivemap_pars_fragment:Vu,encodings_fragment:Hu,encodings_pars_fragment:Wu,envmap_fragment:Xu,envmap_common_pars_fragment:qu,envmap_pars_fragment:ju,envmap_pars_vertex:$u,envmap_physical_pars_fragment:af,envmap_vertex:Zu,fog_vertex:Yu,fog_pars_vertex:Ju,fog_fragment:Ku,fog_pars_fragment:Qu,gradientmap_pars_fragment:tf,lightmap_fragment:ef,lightmap_pars_fragment:nf,lights_lambert_fragment:sf,lights_lambert_pars_fragment:rf,lights_pars_begin:of,lights_toon_fragment:lf,lights_toon_pars_fragment:cf,lights_phong_fragment:hf,lights_phong_pars_fragment:uf,lights_physical_fragment:ff,lights_physical_pars_fragment:df,lights_fragment_begin:pf,lights_fragment_maps:mf,lights_fragment_end:gf,logdepthbuf_fragment:xf,logdepthbuf_pars_fragment:_f,logdepthbuf_pars_vertex:vf,logdepthbuf_vertex:Mf,map_fragment:yf,map_pars_fragment:bf,map_particle_fragment:wf,map_particle_pars_fragment:Sf,metalnessmap_fragment:Tf,metalnessmap_pars_fragment:Ef,morphcolor_vertex:Af,morphnormal_vertex:Cf,morphtarget_pars_vertex:Lf,morphtarget_vertex:Pf,normal_fragment_begin:Rf,normal_fragment_maps:Df,normal_pars_fragment:If,normal_pars_vertex:zf,normal_vertex:kf,normalmap_pars_fragment:Nf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:Uf,iridescence_pars_fragment:Bf,output_fragment:Gf,packing:Vf,premultiplied_alpha_fragment:Hf,project_vertex:Wf,dithering_fragment:Xf,dithering_pars_fragment:qf,roughnessmap_fragment:jf,roughnessmap_pars_fragment:$f,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:Yf,shadowmap_vertex:Jf,shadowmask_pars_fragment:Kf,skinbase_vertex:Qf,skinning_pars_vertex:td,skinning_vertex:ed,skinnormal_vertex:nd,specularmap_fragment:id,specularmap_pars_fragment:sd,tonemapping_fragment:rd,tonemapping_pars_fragment:od,transmission_fragment:ad,transmission_pars_fragment:ld,uv_pars_fragment:cd,uv_pars_vertex:hd,uv_vertex:ud,uv2_pars_fragment:fd,uv2_pars_vertex:dd,uv2_vertex:pd,worldpos_vertex:md,background_vert:gd,background_frag:xd,backgroundCube_vert:_d,backgroundCube_frag:vd,cube_vert:Md,cube_frag:yd,depth_vert:bd,depth_frag:wd,distanceRGBA_vert:Sd,distanceRGBA_frag:Td,equirect_vert:Ed,equirect_frag:Ad,linedashed_vert:Cd,linedashed_frag:Ld,meshbasic_vert:Pd,meshbasic_frag:Rd,meshlambert_vert:Dd,meshlambert_frag:Id,meshmatcap_vert:zd,meshmatcap_frag:kd,meshnormal_vert:Nd,meshnormal_frag:Fd,meshphong_vert:Od,meshphong_frag:Ud,meshphysical_vert:Bd,meshphysical_frag:Gd,meshtoon_vert:Vd,meshtoon_frag:Hd,points_vert:Wd,points_frag:Xd,shadow_vert:qd,shadow_frag:jd,sprite_vert:$d,sprite_frag:Zd},_t={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new Ee},uv2Transform:{value:new Ee},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ee}}},rn={basic:{uniforms:Te([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Te([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Te([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Te([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Te([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Te([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Te([_t.points,_t.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Te([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Te([_t.common,_t.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Te([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Te([_t.sprite,_t.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Te([_t.common,_t.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Te([_t.lights,_t.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};rn.physical={uniforms:Te([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new ft(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const Rs={r:0,b:0,g:0};function Yd(s,t,e,n,i,r,a){const o=new Ht(0);let l=r===!0?0:1,h,c,f=null,u=0,d=null;function m(g,y){let v=!1,_=y.isScene===!0?y.background:null;_&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_));const b=s.xr,S=b.getSession&&b.getSession();S&&S.environmentBlendMode==="additive"&&(_=null),_===null?p(o,l):_&&_.isColor&&(p(_,1),v=!0),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Js)?(c===void 0&&(c=new Jt(new Ke(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Ci(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=_.encoding!==Zt,(f!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Jt(new tr(2,2),new He({name:"BackgroundMaterial",uniforms:Ci(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=_.encoding!==Zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,d=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function p(g,y){g.getRGB(Rs,tc(s)),n.buffers.color.setClear(Rs.r,Rs.g,Rs.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(g,y=1){o.set(g),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(o,l)},render:m}}function Jd(s,t,e,n){const i=s.getParameter(34921),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null);let h=l,c=!1;function f(T,z,M,F,O){let E=!1;if(a){const V=p(F,M,z);h!==V&&(h=V,d(h.object)),E=y(T,F,M,O),E&&v(T,F,M,O)}else{const V=z.wireframe===!0;(h.geometry!==F.id||h.program!==M.id||h.wireframe!==V)&&(h.geometry=F.id,h.program=M.id,h.wireframe=V,E=!0)}O!==null&&e.update(O,34963),(E||c)&&(c=!1,x(T,z,M,F),O!==null&&s.bindBuffer(34963,e.get(O).buffer))}function u(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(T){return n.isWebGL2?s.bindVertexArray(T):r.bindVertexArrayOES(T)}function m(T){return n.isWebGL2?s.deleteVertexArray(T):r.deleteVertexArrayOES(T)}function p(T,z,M){const F=M.wireframe===!0;let O=o[T.id];O===void 0&&(O={},o[T.id]=O);let E=O[z.id];E===void 0&&(E={},O[z.id]=E);let V=E[F];return V===void 0&&(V=g(u()),E[F]=V),V}function g(T){const z=[],M=[],F=[];for(let O=0;O<i;O++)z[O]=0,M[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:M,attributeDivisors:F,object:T,attributes:{},index:null}}function y(T,z,M,F){const O=h.attributes,E=z.attributes;let V=0;const W=M.getAttributes();for(const B in W)if(W[B].location>=0){const X=O[B];let H=E[B];if(H===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(H=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(H=T.instanceColor)),X===void 0||X.attribute!==H||H&&X.data!==H.data)return!0;V++}return h.attributesNum!==V||h.index!==F}function v(T,z,M,F){const O={},E=z.attributes;let V=0;const W=M.getAttributes();for(const B in W)if(W[B].location>=0){let X=E[B];X===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(X=T.instanceColor));const H={};H.attribute=X,X&&X.data&&(H.data=X.data),O[B]=H,V++}h.attributes=O,h.attributesNum=V,h.index=F}function _(){const T=h.newAttributes;for(let z=0,M=T.length;z<M;z++)T[z]=0}function b(T){S(T,0)}function S(T,z){const M=h.newAttributes,F=h.enabledAttributes,O=h.attributeDivisors;M[T]=1,F[T]===0&&(s.enableVertexAttribArray(T),F[T]=1),O[T]!==z&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](T,z),O[T]=z)}function C(){const T=h.newAttributes,z=h.enabledAttributes;for(let M=0,F=z.length;M<F;M++)z[M]!==T[M]&&(s.disableVertexAttribArray(M),z[M]=0)}function A(T,z,M,F,O,E){n.isWebGL2===!0&&(M===5124||M===5125)?s.vertexAttribIPointer(T,z,M,O,E):s.vertexAttribPointer(T,z,M,F,O,E)}function x(T,z,M,F){if(n.isWebGL2===!1&&(T.isInstancedMesh||F.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();const O=F.attributes,E=M.getAttributes(),V=z.defaultAttributeValues;for(const W in E){const B=E[W];if(B.location>=0){let j=O[W];if(j===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(j=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(j=T.instanceColor)),j!==void 0){const X=j.normalized,H=j.itemSize,$=e.get(j);if($===void 0)continue;const it=$.buffer,et=$.type,nt=$.bytesPerElement;if(j.isInterleavedBufferAttribute){const Q=j.data,ut=Q.stride,Y=j.offset;if(Q.isInstancedInterleavedBuffer){for(let Z=0;Z<B.locationSize;Z++)S(B.location+Z,Q.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Z=0;Z<B.locationSize;Z++)b(B.location+Z);s.bindBuffer(34962,it);for(let Z=0;Z<B.locationSize;Z++)A(B.location+Z,H/B.locationSize,et,X,ut*nt,(Y+H/B.locationSize*Z)*nt)}else{if(j.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)S(B.location+Q,j.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<B.locationSize;Q++)b(B.location+Q);s.bindBuffer(34962,it);for(let Q=0;Q<B.locationSize;Q++)A(B.location+Q,H/B.locationSize,et,X,H*nt,H/B.locationSize*Q*nt)}}else if(V!==void 0){const X=V[W];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(B.location,X);break;case 3:s.vertexAttrib3fv(B.location,X);break;case 4:s.vertexAttrib4fv(B.location,X);break;default:s.vertexAttrib1fv(B.location,X)}}}}C()}function w(){P();for(const T in o){const z=o[T];for(const M in z){const F=z[M];for(const O in F)m(F[O].object),delete F[O];delete z[M]}delete o[T]}}function R(T){if(o[T.id]===void 0)return;const z=o[T.id];for(const M in z){const F=z[M];for(const O in F)m(F[O].object),delete F[O];delete z[M]}delete o[T.id]}function N(T){for(const z in o){const M=o[z];if(M[T.id]===void 0)continue;const F=M[T.id];for(const O in F)m(F[O].object),delete F[O];delete M[T.id]}}function P(){L(),c=!0,h!==l&&(h=l,d(h.object))}function L(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:P,resetDefaultState:L,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfProgram:N,initAttributes:_,enableAttribute:b,disableUnusedAttributes:C}}function Kd(s,t,e,n){const i=n.isWebGL2;let r;function a(h){r=h}function o(h,c){s.drawArrays(r,h,c),e.update(c,r,1)}function l(h,c,f){if(f===0)return;let u,d;if(i)u=s,d="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[d](r,h,c,f),e.update(c,r,f)}this.setMode=a,this.render=o,this.renderInstances=l}function Qd(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const h=a||t.has("WEBGL_draw_buffers"),c=e.logarithmicDepthBuffer===!0,f=s.getParameter(34930),u=s.getParameter(35660),d=s.getParameter(3379),m=s.getParameter(34076),p=s.getParameter(34921),g=s.getParameter(36347),y=s.getParameter(36348),v=s.getParameter(36349),_=u>0,b=a||t.has("OES_texture_float"),S=_&&b,C=a?s.getParameter(36183):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:f,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:S,maxSamples:C}}function tp(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Ln,o=new Ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,p=f.clipIntersection,g=f.clipShadows,y=s.get(f);if(!i||m===null||m.length===0||r&&!g)r?c(null):h();else{const v=r?0:n,_=v*4;let b=y.clippingState||null;l.value=b,b=c(m,u,_,d);for(let S=0;S!==_;++S)b[S]=e[S];y.clippingState=b,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,u,d,m){const p=f!==null?f.length:0;let g=null;if(p!==0){if(g=l.value,m!==!0||g===null){const y=d+p*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<y)&&(g=new Float32Array(y));for(let _=0,b=d;_!==p;++_,b+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}function ep(s){let t=new WeakMap;function e(a,o){return o===Kr?a.mapping=Ei:o===Qr&&(a.mapping=Ai),a}function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){const o=a.mapping;if(o===Kr||o===Qr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new du(l.height/2);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class To extends ec{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const vi=4,ka=[.125,.215,.35,.446,.526,.582],Hn=20,Ir=new To,Na=new Ht;let zr=null;const Gn=(1+Math.sqrt(5))/2,xi=1/Gn,Fa=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,Gn,xi),new U(0,Gn,-xi),new U(xi,0,Gn),new U(-xi,0,Gn),new U(Gn,xi,0),new U(-Gn,xi,0)];class so{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){zr=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ba(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ua(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zr),t.scissorTest=!1,Ds(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ei||t.mapping===Ai?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zr=this._renderer.getRenderTarget();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:rs,format:Je,encoding:an,depthBuffer:!1},i=Oa(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oa(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=np(r)),this._blurMaterial=ip(r,t,e)}return i}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Ir)}_sceneToCubeUV(t,e,n,i){const o=new Fe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,u=c.toneMapping;c.getClearColor(Na),c.toneMapping=bn,c.autoClear=!1;const d=new ds({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),m=new Jt(new Ke,d);let p=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,p=!0):(d.color.copy(Na),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(o.up.set(0,l[y],0),o.lookAt(h[y],0,0)):v===1?(o.up.set(0,0,l[y]),o.lookAt(0,h[y],0)):(o.up.set(0,l[y],0),o.lookAt(0,0,h[y]));const _=this._cubeSize;Ds(i,v*_,y>2?_:0,_,_),c.setRenderTarget(i),p&&c.render(m,o),c.render(t,o)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=u,c.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ei||t.mapping===Ai;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ba()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ua());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ds(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ir)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Fa[(i-1)%Fa.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,f=new Jt(this._lodPlanes[i],h),u=h.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hn-1),p=r/m,g=isFinite(r)?1+Math.floor(c*p):Hn;g>Hn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hn}`);const y=[];let v=0;for(let A=0;A<Hn;++A){const x=A/p,w=Math.exp(-x*x/2);y.push(w),A===0?v+=w:A<g&&(v+=2*w)}for(let A=0;A<y.length;A++)y[A]=y[A]/v;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=y,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-n;const b=this._sizeLods[i],S=3*b*(i>_-vi?i-_+vi:0),C=4*(this._cubeSize-b);Ds(e,S,C,3*b,2*b),l.setRenderTarget(e),l.render(f,Ir)}}function np(s){const t=[],e=[],n=[];let i=s;const r=s-vi+1+ka.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-vi?l=ka[a-s+vi-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,f=1+h,u=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,m=6,p=3,g=2,y=1,v=new Float32Array(p*m*d),_=new Float32Array(g*m*d),b=new Float32Array(y*m*d);for(let C=0;C<d;C++){const A=C%3*2/3-1,x=C>2?0:-1,w=[A,x,0,A+2/3,x,0,A+2/3,x+1,0,A,x,0,A+2/3,x+1,0,A,x+1,0];v.set(w,p*m*C),_.set(u,g*m*C);const R=[C,C,C,C,C,C];b.set(R,y*m*C)}const S=new ye;S.setAttribute("position",new Ae(v,p)),S.setAttribute("uv",new Ae(_,g)),S.setAttribute("faceIndex",new Ae(b,y)),t.push(S),i>vi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oa(s,t,e){const n=new We(s,t,e);return n.texture.mapping=Js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ds(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ip(s,t,e){const n=new Float32Array(Hn),i=new U(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Hn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Eo(),fragmentShader:`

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
		`,blending:ve,depthTest:!1,depthWrite:!1})}function Ua(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eo(),fragmentShader:`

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
		`,blending:ve,depthTest:!1,depthWrite:!1})}function Ba(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ve,depthTest:!1,depthWrite:!1})}function Eo(){return`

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
	`}function sp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===Kr||l===Qr,c=l===Ei||l===Ai;if(h||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new so(s)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{const f=o.image;if(h&&f&&f.height>0||c&&f&&i(f)){e===null&&(e=new so(s));const u=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function i(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function rp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function op(s,t,e,n){const i={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const m in u)t.update(u[m],34962);const d=f.morphAttributes;for(const m in d){const p=d[m];for(let g=0,y=p.length;g<y;g++)t.update(p[g],34962)}}function h(f){const u=[],d=f.index,m=f.attributes.position;let p=0;if(d!==null){const v=d.array;p=d.version;for(let _=0,b=v.length;_<b;_+=3){const S=v[_+0],C=v[_+1],A=v[_+2];u.push(S,C,C,A,A,S)}}else{const v=m.array;p=m.version;for(let _=0,b=v.length/3-1;_<b;_+=3){const S=_+0,C=_+1,A=_+2;u.push(S,C,C,A,A,S)}}const g=new($l(u)?Ql:Kl)(u,1);g.version=p;const y=r.get(f);y&&t.remove(y),r.set(f,g)}function c(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function ap(s,t,e,n){const i=n.isWebGL2;let r;function a(u){r=u}let o,l;function h(u){o=u.type,l=u.bytesPerElement}function c(u,d){s.drawElements(r,d,o,u*l),e.update(d,r,1)}function f(u,d,m){if(m===0)return;let p,g;if(i)p=s,g="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,d,o,u*l,m),e.update(d,r,m)}this.setMode=a,this.setIndex=h,this.render=c,this.renderInstances=f}function lp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case 4:e.triangles+=o*(r/3);break;case 1:e.lines+=o*(r/2);break;case 3:e.lines+=o*(r-1);break;case 2:e.lines+=o*r;break;case 0:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function cp(s,t){return s[0]-t[0]}function hp(s,t){return Math.abs(t[1])-Math.abs(s[1])}function up(s,t,e){const n={},i=new Float32Array(8),r=new WeakMap,a=new te,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,c,f){const u=h.morphTargetInfluences;if(t.isWebGL2===!0){const d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=d!==void 0?d.length:0;let p=r.get(c);if(p===void 0||p.count!==m){let T=function(){P.dispose(),r.delete(c),c.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();const v=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,S=c.morphAttributes.position||[],C=c.morphAttributes.normal||[],A=c.morphAttributes.color||[];let x=0;v===!0&&(x=1),_===!0&&(x=2),b===!0&&(x=3);let w=c.attributes.position.count*x,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const N=new Float32Array(w*R*4*m),P=new yo(N,w,R,m);P.type=Pn,P.needsUpdate=!0;const L=x*4;for(let z=0;z<m;z++){const M=S[z],F=C[z],O=A[z],E=w*R*4*z;for(let V=0;V<M.count;V++){const W=V*L;v===!0&&(a.fromBufferAttribute(M,V),N[E+W+0]=a.x,N[E+W+1]=a.y,N[E+W+2]=a.z,N[E+W+3]=0),_===!0&&(a.fromBufferAttribute(F,V),N[E+W+4]=a.x,N[E+W+5]=a.y,N[E+W+6]=a.z,N[E+W+7]=0),b===!0&&(a.fromBufferAttribute(O,V),N[E+W+8]=a.x,N[E+W+9]=a.y,N[E+W+10]=a.z,N[E+W+11]=O.itemSize===4?a.w:1)}}p={count:m,texture:P,size:new ft(w,R)},r.set(c,p),c.addEventListener("dispose",T)}let g=0;for(let v=0;v<u.length;v++)g+=u[v];const y=c.morphTargetsRelative?1:1-g;f.getUniforms().setValue(s,"morphTargetBaseInfluence",y),f.getUniforms().setValue(s,"morphTargetInfluences",u),f.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),f.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}else{const d=u===void 0?0:u.length;let m=n[c.id];if(m===void 0||m.length!==d){m=[];for(let _=0;_<d;_++)m[_]=[_,0];n[c.id]=m}for(let _=0;_<d;_++){const b=m[_];b[0]=_,b[1]=u[_]}m.sort(hp);for(let _=0;_<8;_++)_<d&&m[_][1]?(o[_][0]=m[_][0],o[_][1]=m[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(cp);const p=c.morphAttributes.position,g=c.morphAttributes.normal;let y=0;for(let _=0;_<8;_++){const b=o[_],S=b[0],C=b[1];S!==Number.MAX_SAFE_INTEGER&&C?(p&&c.getAttribute("morphTarget"+_)!==p[S]&&c.setAttribute("morphTarget"+_,p[S]),g&&c.getAttribute("morphNormal"+_)!==g[S]&&c.setAttribute("morphNormal"+_,g[S]),i[_]=C,y+=C):(p&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),g&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),i[_]=0)}const v=c.morphTargetsRelative?1:1-y;f.getUniforms().setValue(s,"morphTargetBaseInfluence",v),f.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function fp(s,t,e,n){let i=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,f=t.get(l,c);return i.get(f)!==h&&(t.update(f),i.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),e.update(l.instanceMatrix,34962),l.instanceColor!==null&&e.update(l.instanceColor,34962)),f}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const sc=new Me,rc=new yo,oc=new Kh,ac=new nc,Ga=[],Va=[],Ha=new Float32Array(16),Wa=new Float32Array(9),Xa=new Float32Array(4);function Ri(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ga[i];if(r===void 0&&(r=new Float32Array(i),Ga[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function he(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function er(s,t){let e=Va[t];e===void 0&&(e=new Int32Array(t),Va[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function dp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2fv(this.addr,t),ue(e,t)}}function mp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(he(e,t))return;s.uniform3fv(this.addr,t),ue(e,t)}}function gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4fv(this.addr,t),ue(e,t)}}function xp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;Xa.set(n),s.uniformMatrix2fv(this.addr,!1,Xa),ue(e,n)}}function _p(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;Wa.set(n),s.uniformMatrix3fv(this.addr,!1,Wa),ue(e,n)}}function vp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;Ha.set(n),s.uniformMatrix4fv(this.addr,!1,Ha),ue(e,n)}}function Mp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function yp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2iv(this.addr,t),ue(e,t)}}function bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;s.uniform3iv(this.addr,t),ue(e,t)}}function wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4iv(this.addr,t),ue(e,t)}}function Sp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Tp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2uiv(this.addr,t),ue(e,t)}}function Ep(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;s.uniform3uiv(this.addr,t),ue(e,t)}}function Ap(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4uiv(this.addr,t),ue(e,t)}}function Cp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2D(t||sc,i)}function Lp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||oc,i)}function Pp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ac,i)}function Rp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||rc,i)}function Dp(s){switch(s){case 5126:return dp;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return xp;case 35675:return _p;case 35676:return vp;case 5124:case 35670:return Mp;case 35667:case 35671:return yp;case 35668:case 35672:return bp;case 35669:case 35673:return wp;case 5125:return Sp;case 36294:return Tp;case 36295:return Ep;case 36296:return Ap;case 35678:case 36198:case 36298:case 36306:case 35682:return Cp;case 35679:case 36299:case 36307:return Lp;case 35680:case 36300:case 36308:case 36293:return Pp;case 36289:case 36303:case 36311:case 36292:return Rp}}function Ip(s,t){s.uniform1fv(this.addr,t)}function zp(s,t){const e=Ri(t,this.size,2);s.uniform2fv(this.addr,e)}function kp(s,t){const e=Ri(t,this.size,3);s.uniform3fv(this.addr,e)}function Np(s,t){const e=Ri(t,this.size,4);s.uniform4fv(this.addr,e)}function Fp(s,t){const e=Ri(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Op(s,t){const e=Ri(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Up(s,t){const e=Ri(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Bp(s,t){s.uniform1iv(this.addr,t)}function Gp(s,t){s.uniform2iv(this.addr,t)}function Vp(s,t){s.uniform3iv(this.addr,t)}function Hp(s,t){s.uniform4iv(this.addr,t)}function Wp(s,t){s.uniform1uiv(this.addr,t)}function Xp(s,t){s.uniform2uiv(this.addr,t)}function qp(s,t){s.uniform3uiv(this.addr,t)}function jp(s,t){s.uniform4uiv(this.addr,t)}function $p(s,t,e){const n=this.cache,i=t.length,r=er(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||sc,r[a])}function Zp(s,t,e){const n=this.cache,i=t.length,r=er(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||oc,r[a])}function Yp(s,t,e){const n=this.cache,i=t.length,r=er(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||ac,r[a])}function Jp(s,t,e){const n=this.cache,i=t.length,r=er(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||rc,r[a])}function Kp(s){switch(s){case 5126:return Ip;case 35664:return zp;case 35665:return kp;case 35666:return Np;case 35674:return Fp;case 35675:return Op;case 35676:return Up;case 5124:case 35670:return Bp;case 35667:case 35671:return Gp;case 35668:case 35672:return Vp;case 35669:case 35673:return Hp;case 5125:return Wp;case 36294:return Xp;case 36295:return qp;case 36296:return jp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return Yp;case 36289:case 36303:case 36311:case 36292:return Jp}}class Qp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=Dp(e.type)}}class tm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=Kp(e.type)}}class em{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const kr=/(\w+)(\])?(\[|\.)?/g;function qa(s,t){s.seq.push(t),s.map[t.id]=t}function nm(s,t,e){const n=s.name,i=n.length;for(kr.lastIndex=0;;){const r=kr.exec(n),a=kr.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){qa(e,h===void 0?new Qp(o,s,t):new tm(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new em(o),qa(e,f)),e=f}}}class Xs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,35718);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);nm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function ja(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}let im=0;function sm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function rm(s){switch(s){case an:return["Linear","( value )"];case Zt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function $a(s,t,e){const n=s.getShaderParameter(t,35713),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+sm(s.getShaderSource(t),a)}else return i}function om(s,t){const e=rm(t);return"vec4 "+s+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function am(s,t){let e;switch(t){case ch:e="Linear";break;case hh:e="Reinhard";break;case uh:e="OptimizedCineon";break;case Gl:e="ACESFilmic";break;case fh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function lm(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter($i).join(`
`)}function cm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hm(s,t){const e={},n=s.getProgramParameter(t,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===35674&&(o=2),r.type===35675&&(o=3),r.type===35676&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function $i(s){return s!==""}function Za(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ya(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const um=/^[ \t]*#include +<([\w\d./]+)>/gm;function ro(s){return s.replace(um,fm)}function fm(s,t){const e=Ot[t];if(e===void 0)throw new Error("Can not resolve #include <"+t+">");return ro(e)}const dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ja(s){return s.replace(dm,pm)}function pm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ka(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function mm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===go?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function gm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ei:case Ai:t="ENVMAP_TYPE_CUBE";break;case Js:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ai:t="ENVMAP_MODE_REFRACTION";break}return t}function _m(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bl:t="ENVMAP_BLENDING_MULTIPLY";break;case ah:t="ENVMAP_BLENDING_MIX";break;case lh:t="ENVMAP_BLENDING_ADD";break}return t}function vm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Mm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=mm(e),h=gm(e),c=xm(e),f=_m(e),u=vm(e),d=e.isWebGL2?"":lm(e),m=cm(r),p=i.createProgram();let g,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=[m].filter($i).join(`
`),g.length>0&&(g+=`
`),y=[d,m].filter($i).join(`
`),y.length>0&&(y+=`
`)):(g=[Ka(e),"#define SHADER_NAME "+e.shaderName,m,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.supportsVertexTextures?"#define VERTEX_TEXTURES":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.displacementMap&&e.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($i).join(`
`),y=[d,Ka(e),"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==bn?am("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.encodings_pars_fragment,om("linearToOutputTexel",e.outputEncoding),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($i).join(`
`)),a=ro(a),a=Za(a,e),a=Ya(a,e),o=ro(o),o=Za(o,e),o=Ya(o,e),a=Ja(a),o=Ja(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,y=["#define varying in",e.glslVersion===ba?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ba?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const _=v+g+a,b=v+y+o,S=ja(i,35633,_),C=ja(i,35632,b);if(i.attachShader(p,S),i.attachShader(p,C),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),s.debug.checkShaderErrors){const w=i.getProgramInfoLog(p).trim(),R=i.getShaderInfoLog(S).trim(),N=i.getShaderInfoLog(C).trim();let P=!0,L=!0;if(i.getProgramParameter(p,35714)===!1){P=!1;const T=$a(i,S,"vertex"),z=$a(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+w+`
`+T+`
`+z)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(R===""||N==="")&&(L=!1);L&&(this.diagnostics={runnable:P,programLog:w,vertexShader:{log:R,prefix:g},fragmentShader:{log:N,prefix:y}})}i.deleteShader(S),i.deleteShader(C);let A;this.getUniforms=function(){return A===void 0&&(A=new Xs(i,p)),A};let x;return this.getAttributes=function(){return x===void 0&&(x=hm(i,p)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=e.shaderName,this.id=im++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}let ym=0;class bm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new wm(t),e.set(t,n)),n}}class wm{constructor(t){this.id=ym++,this.code=t,this.usedTimes=0}}function Sm(s,t,e,n,i,r,a){const o=new wo,l=new bm,h=[],c=i.isWebGL2,f=i.logarithmicDepthBuffer,u=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x,w,R,N,P){const L=N.fog,T=P.geometry,z=x.isMeshStandardMaterial?N.environment:null,M=(x.isMeshStandardMaterial?e:t).get(x.envMap||z),F=M&&M.mapping===Js?M.image.height:null,O=m[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const E=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,V=E!==void 0?E.length:0;let W=0;T.morphAttributes.position!==void 0&&(W=1),T.morphAttributes.normal!==void 0&&(W=2),T.morphAttributes.color!==void 0&&(W=3);let B,j,X,H;if(O){const ut=rn[O];B=ut.vertexShader,j=ut.fragmentShader}else B=x.vertexShader,j=x.fragmentShader,l.update(x),X=l.getVertexShaderID(x),H=l.getFragmentShaderID(x);const $=s.getRenderTarget(),it=x.alphaTest>0,et=x.clearcoat>0,nt=x.iridescence>0;return{isWebGL2:c,shaderID:O,shaderName:x.type,vertexShader:B,fragmentShader:j,defines:x.defines,customVertexShaderID:X,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,instancing:P.isInstancedMesh===!0,instancingColor:P.isInstancedMesh===!0&&P.instanceColor!==null,supportsVertexTextures:u,outputEncoding:$===null?s.outputEncoding:$.isXRRenderTarget===!0?$.texture.encoding:an,map:!!x.map,matcap:!!x.matcap,envMap:!!M,envMapMode:M&&M.mapping,envMapCubeUVHeight:F,lightMap:!!x.lightMap,aoMap:!!x.aoMap,emissiveMap:!!x.emissiveMap,bumpMap:!!x.bumpMap,normalMap:!!x.normalMap,objectSpaceNormalMap:x.normalMapType===Lh,tangentSpaceNormalMap:x.normalMapType===vo,decodeVideoTexture:!!x.map&&x.map.isVideoTexture===!0&&x.map.encoding===Zt,clearcoat:et,clearcoatMap:et&&!!x.clearcoatMap,clearcoatRoughnessMap:et&&!!x.clearcoatRoughnessMap,clearcoatNormalMap:et&&!!x.clearcoatNormalMap,iridescence:nt,iridescenceMap:nt&&!!x.iridescenceMap,iridescenceThicknessMap:nt&&!!x.iridescenceThicknessMap,displacementMap:!!x.displacementMap,roughnessMap:!!x.roughnessMap,metalnessMap:!!x.metalnessMap,specularMap:!!x.specularMap,specularIntensityMap:!!x.specularIntensityMap,specularColorMap:!!x.specularColorMap,opaque:x.transparent===!1&&x.blending===bi,alphaMap:!!x.alphaMap,alphaTest:it,gradientMap:!!x.gradientMap,sheen:x.sheen>0,sheenColorMap:!!x.sheenColorMap,sheenRoughnessMap:!!x.sheenRoughnessMap,transmission:x.transmission>0,transmissionMap:!!x.transmissionMap,thicknessMap:!!x.thicknessMap,combine:x.combine,vertexTangents:!!x.normalMap&&!!T.attributes.tangent,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,vertexUvs:!!x.map||!!x.bumpMap||!!x.normalMap||!!x.specularMap||!!x.alphaMap||!!x.emissiveMap||!!x.roughnessMap||!!x.metalnessMap||!!x.clearcoatMap||!!x.clearcoatRoughnessMap||!!x.clearcoatNormalMap||!!x.iridescenceMap||!!x.iridescenceThicknessMap||!!x.displacementMap||!!x.transmissionMap||!!x.thicknessMap||!!x.specularIntensityMap||!!x.specularColorMap||!!x.sheenColorMap||!!x.sheenRoughnessMap,uvsVertexOnly:!(x.map||x.bumpMap||x.normalMap||x.specularMap||x.alphaMap||x.emissiveMap||x.roughnessMap||x.metalnessMap||x.clearcoatNormalMap||x.iridescenceMap||x.iridescenceThicknessMap||x.transmission>0||x.transmissionMap||x.thicknessMap||x.specularIntensityMap||x.specularColorMap||x.sheen>0||x.sheenColorMap||x.sheenRoughnessMap)&&!!x.displacementMap,fog:!!L,useFog:x.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:!!x.flatShading,sizeAttenuation:x.sizeAttenuation,logarithmicDepthBuffer:f,skinning:P.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:W,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:x.toneMapped?s.toneMapping:bn,useLegacyLights:s.useLegacyLights,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Mn,flipSided:x.side===Pe,useDepthPacking:!!x.depthPacking,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:x.extensions&&x.extensions.derivatives,extensionFragDepth:x.extensions&&x.extensions.fragDepth,extensionDrawBuffers:x.extensions&&x.extensions.drawBuffers,extensionShaderTextureLOD:x.extensions&&x.extensions.shaderTextureLOD,rendererExtensionFragDepth:c||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||n.has("EXT_shader_texture_lod"),customProgramCacheKey:x.customProgramCacheKey()}}function g(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(y(w,x),v(w,x),w.push(s.outputEncoding)),w.push(x.customProgramCacheKey),w.join()}function y(x,w){x.push(w.precision),x.push(w.outputEncoding),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.combine),x.push(w.vertexUvs),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function v(x,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.map&&o.enable(4),w.matcap&&o.enable(5),w.envMap&&o.enable(6),w.lightMap&&o.enable(7),w.aoMap&&o.enable(8),w.emissiveMap&&o.enable(9),w.bumpMap&&o.enable(10),w.normalMap&&o.enable(11),w.objectSpaceNormalMap&&o.enable(12),w.tangentSpaceNormalMap&&o.enable(13),w.clearcoat&&o.enable(14),w.clearcoatMap&&o.enable(15),w.clearcoatRoughnessMap&&o.enable(16),w.clearcoatNormalMap&&o.enable(17),w.iridescence&&o.enable(18),w.iridescenceMap&&o.enable(19),w.iridescenceThicknessMap&&o.enable(20),w.displacementMap&&o.enable(21),w.specularMap&&o.enable(22),w.roughnessMap&&o.enable(23),w.metalnessMap&&o.enable(24),w.gradientMap&&o.enable(25),w.alphaMap&&o.enable(26),w.alphaTest&&o.enable(27),w.vertexColors&&o.enable(28),w.vertexAlphas&&o.enable(29),w.vertexUvs&&o.enable(30),w.vertexTangents&&o.enable(31),w.uvsVertexOnly&&o.enable(32),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.specularIntensityMap&&o.enable(15),w.specularColorMap&&o.enable(16),w.transmission&&o.enable(17),w.transmissionMap&&o.enable(18),w.thicknessMap&&o.enable(19),w.sheen&&o.enable(20),w.sheenColorMap&&o.enable(21),w.sheenRoughnessMap&&o.enable(22),w.decodeVideoTexture&&o.enable(23),w.opaque&&o.enable(24),x.push(o.mask)}function _(x){const w=m[x.type];let R;if(w){const N=rn[w];R=ji.clone(N.uniforms)}else R=x.uniforms;return R}function b(x,w){let R;for(let N=0,P=h.length;N<P;N++){const L=h[N];if(L.cacheKey===w){R=L,++R.usedTimes;break}}return R===void 0&&(R=new Mm(s,w,x,r),h.push(R)),R}function S(x){if(--x.usedTimes===0){const w=h.indexOf(x);h[w]=h[h.length-1],h.pop(),x.destroy()}}function C(x){l.remove(x)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:b,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:A}}function Tm(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Em(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Qa(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function tl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f,u,d,m,p,g){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:p,group:g},s[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=d,y.groupOrder=m,y.renderOrder=f.renderOrder,y.z=p,y.group=g),t++,y}function o(f,u,d,m,p,g){const y=a(f,u,d,m,p,g);d.transmission>0?n.push(y):d.transparent===!0?i.push(y):e.push(y)}function l(f,u,d,m,p,g){const y=a(f,u,d,m,p,g);d.transmission>0?n.unshift(y):d.transparent===!0?i.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||Em),n.length>1&&n.sort(u||Qa),i.length>1&&i.sort(u||Qa)}function c(){for(let f=t,u=s.length;f<u;f++){const d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:c,sort:h}}function Am(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new tl,s.set(n,[a])):i>=r.length?(a=new tl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Cm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ht};break;case"SpotLight":e={position:new U,direction:new U,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Lm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Pm=0;function Rm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Dm(s,t){const e=new Cm,n=Lm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let c=0;c<9;c++)i.probe.push(new U);const r=new U,a=new Kt,o=new Kt;function l(c,f){let u=0,d=0,m=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,g=0,y=0,v=0,_=0,b=0,S=0,C=0,A=0,x=0;c.sort(Rm);const w=f===!0?Math.PI:1;for(let N=0,P=c.length;N<P;N++){const L=c[N],T=L.color,z=L.intensity,M=L.distance,F=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=T.r*z*w,d+=T.g*z*w,m+=T.b*z*w;else if(L.isLightProbe)for(let O=0;O<9;O++)i.probe[O].addScaledVector(L.sh.coefficients[O],z);else if(L.isDirectionalLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity*w),L.castShadow){const E=L.shadow,V=n.get(L);V.shadowBias=E.bias,V.shadowNormalBias=E.normalBias,V.shadowRadius=E.radius,V.shadowMapSize=E.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=L.shadow.matrix,b++}i.directional[p]=O,p++}else if(L.isSpotLight){const O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(T).multiplyScalar(z*w),O.distance=M,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,i.spot[y]=O;const E=L.shadow;if(L.map&&(i.spotLightMap[A]=L.map,A++,E.updateMatrices(L),L.castShadow&&x++),i.spotLightMatrix[y]=E.matrix,L.castShadow){const V=n.get(L);V.shadowBias=E.bias,V.shadowNormalBias=E.normalBias,V.shadowRadius=E.radius,V.shadowMapSize=E.mapSize,i.spotShadow[y]=V,i.spotShadowMap[y]=F,C++}y++}else if(L.isRectAreaLight){const O=e.get(L);O.color.copy(T).multiplyScalar(z),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=O,v++}else if(L.isPointLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity*w),O.distance=L.distance,O.decay=L.decay,L.castShadow){const E=L.shadow,V=n.get(L);V.shadowBias=E.bias,V.shadowNormalBias=E.normalBias,V.shadowRadius=E.radius,V.shadowMapSize=E.mapSize,V.shadowCameraNear=E.camera.near,V.shadowCameraFar=E.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=O,g++}else if(L.isHemisphereLight){const O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(z*w),O.groundColor.copy(L.groundColor).multiplyScalar(z*w),i.hemi[_]=O,_++}}v>0&&(t.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=m;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==v||R.hemiLength!==_||R.numDirectionalShadows!==b||R.numPointShadows!==S||R.numSpotShadows!==C||R.numSpotMaps!==A)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=v,i.point.length=g,i.hemi.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=C+A-x,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=x,R.directionalLength=p,R.pointLength=g,R.spotLength=y,R.rectAreaLength=v,R.hemiLength=_,R.numDirectionalShadows=b,R.numPointShadows=S,R.numSpotShadows=C,R.numSpotMaps=A,i.version=Pm++)}function h(c,f){let u=0,d=0,m=0,p=0,g=0;const y=f.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){const b=c[v];if(b.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(y),u++}else if(b.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(y),S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(y),m++}else if(b.isRectAreaLight){const S=i.rectArea[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(y),o.identity(),a.copy(b.matrixWorld),a.premultiply(y),o.extractRotation(a),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(y),d++}else if(b.isHemisphereLight){const S=i.hemi[g];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(y),g++}}}return{setup:l,setupView:h,state:i}}function el(s,t){const e=new Dm(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(f){n.push(f)}function o(f){i.push(f)}function l(f){e.setup(n,f)}function h(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Im(s,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new el(s,t),e.set(r,[l])):a>=o.length?(l=new el(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class zm extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class km extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new U,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.referencePosition.copy(t.referencePosition),this.nearDistance=t.nearDistance,this.farDistance=t.farDistance,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Nm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fm=`uniform sampler2D shadow_pass;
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
}`;function Om(s,t,e){let n=new So;const i=new ft,r=new ft,a=new te,o=new zm({depthPacking:Ch}),l=new km,h={},c=e.maxTextureSize,f={[Sn]:Pe,[Pe]:Sn,[Mn]:Mn},u=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Nm,fragmentShader:Fm}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new ye;m.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Jt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go,this.render=function(b,S,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const A=s.getRenderTarget(),x=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),R=s.state;R.setBlending(ve),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);for(let N=0,P=b.length;N<P;N++){const L=b[N],T=L.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;i.copy(T.mapSize);const z=T.getFrameExtents();if(i.multiply(z),r.copy(T.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/z.x),i.x=r.x*z.x,T.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/z.y),i.y=r.y*z.y,T.mapSize.y=r.y)),T.map===null){const F=this.type!==Xi?{minFilter:ce,magFilter:ce}:{};T.map=new We(i.x,i.y,F),T.map.texture.name=L.name+".shadowMap",T.camera.updateProjectionMatrix()}s.setRenderTarget(T.map),s.clear();const M=T.getViewportCount();for(let F=0;F<M;F++){const O=T.getViewport(F);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),R.viewport(a),T.updateMatrices(L,F),n=T.getFrustum(),_(S,C,T.camera,L,this.type)}T.isPointLightShadow!==!0&&this.type===Xi&&y(T,C),T.needsUpdate=!1}g.needsUpdate=!1,s.setRenderTarget(A,x,w)};function y(b,S){const C=t.update(p);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new We(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(S,null,C,u,p,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(S,null,C,d,p,null)}function v(b,S,C,A,x,w){let R=null;const N=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)R=N;else if(R=C.isPointLight===!0?l:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const P=R.uuid,L=S.uuid;let T=h[P];T===void 0&&(T={},h[P]=T);let z=T[L];z===void 0&&(z=R.clone(),T[L]=z),R=z}return R.visible=S.visible,R.wireframe=S.wireframe,w===Xi?R.side=S.shadowSide!==null?S.shadowSide:S.side:R.side=S.shadowSide!==null?S.shadowSide:f[S.side],R.alphaMap=S.alphaMap,R.alphaTest=S.alphaTest,R.map=S.map,R.clipShadows=S.clipShadows,R.clippingPlanes=S.clippingPlanes,R.clipIntersection=S.clipIntersection,R.displacementMap=S.displacementMap,R.displacementScale=S.displacementScale,R.displacementBias=S.displacementBias,R.wireframeLinewidth=S.wireframeLinewidth,R.linewidth=S.linewidth,C.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(R.referencePosition.setFromMatrixPosition(C.matrixWorld),R.nearDistance=A,R.farDistance=x),R}function _(b,S,C,A,x){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===Xi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const N=t.update(b),P=b.material;if(Array.isArray(P)){const L=N.groups;for(let T=0,z=L.length;T<z;T++){const M=L[T],F=P[M.materialIndex];if(F&&F.visible){const O=v(b,F,A,C.near,C.far,x);s.renderBufferDirect(C,null,N,O,b,M)}}}else if(P.visible){const L=v(b,P,A,C.near,C.far,x);s.renderBufferDirect(C,null,N,L,b,null)}}const R=b.children;for(let N=0,P=R.length;N<P;N++)_(R[N],S,C,A,x)}}function Um(s,t,e){const n=e.isWebGL2;function i(){let q=!1;const ot=new te;let dt=null;const bt=new te(0,0,0,0);return{setMask:function(Et){dt!==Et&&!q&&(s.colorMask(Et,Et,Et,Et),dt=Et)},setLocked:function(Et){q=Et},setClear:function(Et,Yt,fe,be,Qe){Qe===!0&&(Et*=be,Yt*=be,fe*=be),ot.set(Et,Yt,fe,be),bt.equals(ot)===!1&&(s.clearColor(Et,Yt,fe,be),bt.copy(ot))},reset:function(){q=!1,dt=null,bt.set(-1,0,0,0)}}}function r(){let q=!1,ot=null,dt=null,bt=null;return{setTest:function(Et){Et?it(2929):et(2929)},setMask:function(Et){ot!==Et&&!q&&(s.depthMask(Et),ot=Et)},setFunc:function(Et){if(dt!==Et){switch(Et){case th:s.depthFunc(512);break;case eh:s.depthFunc(519);break;case nh:s.depthFunc(513);break;case Jr:s.depthFunc(515);break;case ih:s.depthFunc(514);break;case sh:s.depthFunc(518);break;case rh:s.depthFunc(516);break;case oh:s.depthFunc(517);break;default:s.depthFunc(515)}dt=Et}},setLocked:function(Et){q=Et},setClear:function(Et){bt!==Et&&(s.clearDepth(Et),bt=Et)},reset:function(){q=!1,ot=null,dt=null,bt=null}}}function a(){let q=!1,ot=null,dt=null,bt=null,Et=null,Yt=null,fe=null,be=null,Qe=null;return{setTest:function(ie){q||(ie?it(2960):et(2960))},setMask:function(ie){ot!==ie&&!q&&(s.stencilMask(ie),ot=ie)},setFunc:function(ie,Ue,tn){(dt!==ie||bt!==Ue||Et!==tn)&&(s.stencilFunc(ie,Ue,tn),dt=ie,bt=Ue,Et=tn)},setOp:function(ie,Ue,tn){(Yt!==ie||fe!==Ue||be!==tn)&&(s.stencilOp(ie,Ue,tn),Yt=ie,fe=Ue,be=tn)},setLocked:function(ie){q=ie},setClear:function(ie){Qe!==ie&&(s.clearStencil(ie),Qe=ie)},reset:function(){q=!1,ot=null,dt=null,bt=null,Et=null,Yt=null,fe=null,be=null,Qe=null}}}const o=new i,l=new r,h=new a,c=new WeakMap,f=new WeakMap;let u={},d={},m=new WeakMap,p=[],g=null,y=!1,v=null,_=null,b=null,S=null,C=null,A=null,x=null,w=!1,R=null,N=null,P=null,L=null,T=null;const z=s.getParameter(35661);let M=!1,F=0;const O=s.getParameter(7938);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),M=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),M=F>=2);let E=null,V={};const W=s.getParameter(3088),B=s.getParameter(2978),j=new te().fromArray(W),X=new te().fromArray(B);function H(q,ot,dt){const bt=new Uint8Array(4),Et=s.createTexture();s.bindTexture(q,Et),s.texParameteri(q,10241,9728),s.texParameteri(q,10240,9728);for(let Yt=0;Yt<dt;Yt++)s.texImage2D(ot+Yt,0,6408,1,1,0,6408,5121,bt);return Et}const $={};$[3553]=H(3553,3553,1),$[34067]=H(34067,34069,6),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),it(2929),l.setFunc(Jr),lt(!1),yt(Xo),it(2884),rt(ve);function it(q){u[q]!==!0&&(s.enable(q),u[q]=!0)}function et(q){u[q]!==!1&&(s.disable(q),u[q]=!1)}function nt(q,ot){return d[q]!==ot?(s.bindFramebuffer(q,ot),d[q]=ot,n&&(q===36009&&(d[36160]=ot),q===36160&&(d[36009]=ot)),!0):!1}function Q(q,ot){let dt=p,bt=!1;if(q)if(dt=m.get(ot),dt===void 0&&(dt=[],m.set(ot,dt)),q.isWebGLMultipleRenderTargets){const Et=q.texture;if(dt.length!==Et.length||dt[0]!==36064){for(let Yt=0,fe=Et.length;Yt<fe;Yt++)dt[Yt]=36064+Yt;dt.length=Et.length,bt=!0}}else dt[0]!==36064&&(dt[0]=36064,bt=!0);else dt[0]!==1029&&(dt[0]=1029,bt=!0);bt&&(e.isWebGL2?s.drawBuffers(dt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(dt))}function ut(q){return g!==q?(s.useProgram(q),g=q,!0):!1}const Y={[_n]:32774,[qc]:32778,[jc]:32779};if(n)Y[Zo]=32775,Y[Yo]=32776;else{const q=t.get("EXT_blend_minmax");q!==null&&(Y[Zo]=q.MIN_EXT,Y[Yo]=q.MAX_EXT)}const Z={[qs]:0,[$c]:1,[Zc]:768,[Fl]:770,[Qc]:776,[_o]:774,[Ul]:772,[Yc]:769,[Ol]:771,[Kc]:775,[Jc]:773};function rt(q,ot,dt,bt,Et,Yt,fe,be){if(q===ve){y===!0&&(et(3042),y=!1);return}if(y===!1&&(it(3042),y=!0),q!==xo){if(q!==v||be!==w){if((_!==_n||C!==_n)&&(s.blendEquation(32774),_=_n,C=_n),be)switch(q){case bi:s.blendFuncSeparate(1,771,1,771);break;case qo:s.blendFunc(1,1);break;case jo:s.blendFuncSeparate(0,769,0,1);break;case $o:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case bi:s.blendFuncSeparate(770,771,1,771);break;case qo:s.blendFunc(770,1);break;case jo:s.blendFuncSeparate(0,769,0,1);break;case $o:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}b=null,S=null,A=null,x=null,v=q,w=be}return}Et=Et||ot,Yt=Yt||dt,fe=fe||bt,(ot!==_||Et!==C)&&(s.blendEquationSeparate(Y[ot],Y[Et]),_=ot,C=Et),(dt!==b||bt!==S||Yt!==A||fe!==x)&&(s.blendFuncSeparate(Z[dt],Z[bt],Z[Yt],Z[fe]),b=dt,S=bt,A=Yt,x=fe),v=q,w=!1}function ht(q,ot){q.side===Mn?et(2884):it(2884);let dt=q.side===Pe;ot&&(dt=!dt),lt(dt),q.blending===bi&&q.transparent===!1?rt(ve):rt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.premultipliedAlpha),l.setFunc(q.depthFunc),l.setTest(q.depthTest),l.setMask(q.depthWrite),o.setMask(q.colorWrite);const bt=q.stencilWrite;h.setTest(bt),bt&&(h.setMask(q.stencilWriteMask),h.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),h.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Lt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?it(32926):et(32926)}function lt(q){R!==q&&(q?s.frontFace(2304):s.frontFace(2305),R=q)}function yt(q){q!==Hc?(it(2884),q!==N&&(q===Xo?s.cullFace(1029):q===Wc?s.cullFace(1028):s.cullFace(1032))):et(2884),N=q}function St(q){q!==P&&(M&&s.lineWidth(q),P=q)}function Lt(q,ot,dt){q?(it(32823),(L!==ot||T!==dt)&&(s.polygonOffset(ot,dt),L=ot,T=dt)):et(32823)}function Nt(q){q?it(3089):et(3089)}function kt(q){q===void 0&&(q=33984+z-1),E!==q&&(s.activeTexture(q),E=q)}function k(q,ot,dt){dt===void 0&&(E===null?dt=33984+z-1:dt=E);let bt=V[dt];bt===void 0&&(bt={type:void 0,texture:void 0},V[dt]=bt),(bt.type!==q||bt.texture!==ot)&&(E!==dt&&(s.activeTexture(dt),E=dt),s.bindTexture(q,ot||$[q]),bt.type=q,bt.texture=ot)}function D(){const q=V[E];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function st(){try{s.compressedTexImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function mt(){try{s.texSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xt(){try{s.texSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function wt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function G(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function J(){try{s.texStorage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function vt(){try{s.texStorage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pt(q){j.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),j.copy(q))}function At(q){X.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),X.copy(q))}function Bt(q,ot){let dt=f.get(ot);dt===void 0&&(dt=new WeakMap,f.set(ot,dt));let bt=dt.get(q);bt===void 0&&(bt=s.getUniformBlockIndex(ot,q.name),dt.set(q,bt))}function Ft(q,ot){const bt=f.get(ot).get(q);c.get(ot)!==bt&&(s.uniformBlockBinding(ot,bt,q.__bindingPointIndex),c.set(ot,bt))}function Wt(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},E=null,V={},d={},m=new WeakMap,p=[],g=null,y=!1,v=null,_=null,b=null,S=null,C=null,A=null,x=null,w=!1,R=null,N=null,P=null,L=null,T=null,j.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:it,disable:et,bindFramebuffer:nt,drawBuffers:Q,useProgram:ut,setBlending:rt,setMaterial:ht,setFlipSided:lt,setCullFace:yt,setLineWidth:St,setPolygonOffset:Lt,setScissorTest:Nt,activeTexture:kt,bindTexture:k,unbindTexture:D,compressedTexImage2D:st,compressedTexImage3D:pt,texImage2D:gt,texImage3D:Tt,updateUBOMapping:Bt,uniformBlockBinding:Ft,texStorage2D:J,texStorage3D:vt,texSubImage2D:mt,texSubImage3D:xt,compressedTexSubImage2D:wt,compressedTexSubImage3D:G,scissor:Pt,viewport:At,reset:Wt}}function Bm(s,t,e,n,i,r,a){const o=i.isWebGL2,l=i.maxTextures,h=i.maxCubemapSize,c=i.maxTextureSize,f=i.maxSamples,u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new WeakMap;let p;const g=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(k,D){return y?new OffscreenCanvas(k,D):as("canvas")}function _(k,D,st,pt){let mt=1;if((k.width>pt||k.height>pt)&&(mt=pt/Math.max(k.width,k.height)),mt<1||D===!0)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap){const xt=D?jl:Math.floor,wt=xt(mt*k.width),G=xt(mt*k.height);p===void 0&&(p=v(wt,G));const J=st?v(wt,G):p;return J.width=wt,J.height=G,J.getContext("2d").drawImage(k,0,0,wt,G),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+wt+"x"+G+")."),J}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),k;return k}function b(k){return no(k.width)&&no(k.height)}function S(k){return o?!1:k.wrapS!==Ye||k.wrapT!==Ye||k.minFilter!==ce&&k.minFilter!==Ve}function C(k,D){return k.generateMipmaps&&D&&k.minFilter!==ce&&k.minFilter!==Ve}function A(k){s.generateMipmap(k)}function x(k,D,st,pt,mt=!1){if(o===!1)return D;if(k!==null){if(s[k]!==void 0)return s[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let xt=D;return D===6403&&(st===5126&&(xt=33326),st===5131&&(xt=33325),st===5121&&(xt=33321)),D===33319&&(st===5126&&(xt=33328),st===5131&&(xt=33327),st===5121&&(xt=33323)),D===6408&&(st===5126&&(xt=34836),st===5131&&(xt=34842),st===5121&&(xt=pt===Zt&&mt===!1?35907:32856),st===32819&&(xt=32854),st===32820&&(xt=32855)),(xt===33325||xt===33326||xt===33327||xt===33328||xt===34842||xt===34836)&&t.get("EXT_color_buffer_float"),xt}function w(k,D,st){return C(k,st)===!0||k.isFramebufferTexture&&k.minFilter!==ce&&k.minFilter!==Ve?Math.log2(Math.max(D.width,D.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?D.mipmaps.length:1}function R(k){return k===ce||k===Jo||k===ar?9728:9729}function N(k){const D=k.target;D.removeEventListener("dispose",N),L(D),D.isVideoTexture&&m.delete(D)}function P(k){const D=k.target;D.removeEventListener("dispose",P),z(D)}function L(k){const D=n.get(k);if(D.__webglInit===void 0)return;const st=k.source,pt=g.get(st);if(pt){const mt=pt[D.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&T(k),Object.keys(pt).length===0&&g.delete(st)}n.remove(k)}function T(k){const D=n.get(k);s.deleteTexture(D.__webglTexture);const st=k.source,pt=g.get(st);delete pt[D.__cacheKey],a.memory.textures--}function z(k){const D=k.texture,st=n.get(k),pt=n.get(D);if(pt.__webglTexture!==void 0&&(s.deleteTexture(pt.__webglTexture),a.memory.textures--),k.depthTexture&&k.depthTexture.dispose(),k.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++)s.deleteFramebuffer(st.__webglFramebuffer[mt]),st.__webglDepthbuffer&&s.deleteRenderbuffer(st.__webglDepthbuffer[mt]);else{if(s.deleteFramebuffer(st.__webglFramebuffer),st.__webglDepthbuffer&&s.deleteRenderbuffer(st.__webglDepthbuffer),st.__webglMultisampledFramebuffer&&s.deleteFramebuffer(st.__webglMultisampledFramebuffer),st.__webglColorRenderbuffer)for(let mt=0;mt<st.__webglColorRenderbuffer.length;mt++)st.__webglColorRenderbuffer[mt]&&s.deleteRenderbuffer(st.__webglColorRenderbuffer[mt]);st.__webglDepthRenderbuffer&&s.deleteRenderbuffer(st.__webglDepthRenderbuffer)}if(k.isWebGLMultipleRenderTargets)for(let mt=0,xt=D.length;mt<xt;mt++){const wt=n.get(D[mt]);wt.__webglTexture&&(s.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(D[mt])}n.remove(D),n.remove(k)}let M=0;function F(){M=0}function O(){const k=M;return k>=l&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+l),M+=1,k}function E(k){const D=[];return D.push(k.wrapS),D.push(k.wrapT),D.push(k.wrapR||0),D.push(k.magFilter),D.push(k.minFilter),D.push(k.anisotropy),D.push(k.internalFormat),D.push(k.format),D.push(k.type),D.push(k.generateMipmaps),D.push(k.premultiplyAlpha),D.push(k.flipY),D.push(k.unpackAlignment),D.push(k.encoding),D.join()}function V(k,D){const st=n.get(k);if(k.isVideoTexture&&Nt(k),k.isRenderTargetTexture===!1&&k.version>0&&st.__version!==k.version){const pt=k.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(st,k,D);return}}e.bindTexture(3553,st.__webglTexture,33984+D)}function W(k,D){const st=n.get(k);if(k.version>0&&st.__version!==k.version){et(st,k,D);return}e.bindTexture(35866,st.__webglTexture,33984+D)}function B(k,D){const st=n.get(k);if(k.version>0&&st.__version!==k.version){et(st,k,D);return}e.bindTexture(32879,st.__webglTexture,33984+D)}function j(k,D){const st=n.get(k);if(k.version>0&&st.__version!==k.version){nt(st,k,D);return}e.bindTexture(34067,st.__webglTexture,33984+D)}const X={[In]:10497,[Ye]:33071,[to]:33648},H={[ce]:9728,[Jo]:9984,[ar]:9986,[Ve]:9729,[dh]:9985,[ss]:9987};function $(k,D,st){if(st?(s.texParameteri(k,10242,X[D.wrapS]),s.texParameteri(k,10243,X[D.wrapT]),(k===32879||k===35866)&&s.texParameteri(k,32882,X[D.wrapR]),s.texParameteri(k,10240,H[D.magFilter]),s.texParameteri(k,10241,H[D.minFilter])):(s.texParameteri(k,10242,33071),s.texParameteri(k,10243,33071),(k===32879||k===35866)&&s.texParameteri(k,32882,33071),(D.wrapS!==Ye||D.wrapT!==Ye)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(k,10240,R(D.magFilter)),s.texParameteri(k,10241,R(D.minFilter)),D.minFilter!==ce&&D.minFilter!==Ve&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),t.has("EXT_texture_filter_anisotropic")===!0){const pt=t.get("EXT_texture_filter_anisotropic");if(D.magFilter===ce||D.minFilter!==ar&&D.minFilter!==ss||D.type===Pn&&t.has("OES_texture_float_linear")===!1||o===!1&&D.type===rs&&t.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||n.get(D).__currentAnisotropy)&&(s.texParameterf(k,pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy)}}function it(k,D){let st=!1;k.__webglInit===void 0&&(k.__webglInit=!0,D.addEventListener("dispose",N));const pt=D.source;let mt=g.get(pt);mt===void 0&&(mt={},g.set(pt,mt));const xt=E(D);if(xt!==k.__cacheKey){mt[xt]===void 0&&(mt[xt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,st=!0),mt[xt].usedTimes++;const wt=mt[k.__cacheKey];wt!==void 0&&(mt[k.__cacheKey].usedTimes--,wt.usedTimes===0&&T(D)),k.__cacheKey=xt,k.__webglTexture=mt[xt].texture}return st}function et(k,D,st){let pt=3553;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(pt=35866),D.isData3DTexture&&(pt=32879);const mt=it(k,D),xt=D.source;e.bindTexture(pt,k.__webglTexture,33984+st);const wt=n.get(xt);if(xt.version!==wt.__version||mt===!0){e.activeTexture(33984+st),s.pixelStorei(37440,D.flipY),s.pixelStorei(37441,D.premultiplyAlpha),s.pixelStorei(3317,D.unpackAlignment),s.pixelStorei(37443,0);const G=S(D)&&b(D.image)===!1;let J=_(D.image,G,!1,c);J=kt(D,J);const vt=b(J)||o,gt=r.convert(D.format,D.encoding);let Tt=r.convert(D.type),Pt=x(D.internalFormat,gt,Tt,D.encoding,D.isVideoTexture);$(pt,D,vt);let At;const Bt=D.mipmaps,Ft=o&&D.isVideoTexture!==!0,Wt=wt.__version===void 0||mt===!0,q=w(D,J,vt);if(D.isDepthTexture)Pt=6402,o?D.type===Pn?Pt=36012:D.type===qn?Pt=33190:D.type===jn?Pt=35056:Pt=33189:D.type===Pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===$n&&Pt===6402&&D.type!==Hl&&D.type!==qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=qn,Tt=r.convert(D.type)),D.format===Jn&&Pt===6402&&(Pt=34041,D.type!==jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=jn,Tt=r.convert(D.type))),Wt&&(Ft?e.texStorage2D(3553,1,Pt,J.width,J.height):e.texImage2D(3553,0,Pt,J.width,J.height,0,gt,Tt,null));else if(D.isDataTexture)if(Bt.length>0&&vt){Ft&&Wt&&e.texStorage2D(3553,q,Pt,Bt[0].width,Bt[0].height);for(let ot=0,dt=Bt.length;ot<dt;ot++)At=Bt[ot],Ft?e.texSubImage2D(3553,ot,0,0,At.width,At.height,gt,Tt,At.data):e.texImage2D(3553,ot,Pt,At.width,At.height,0,gt,Tt,At.data);D.generateMipmaps=!1}else Ft?(Wt&&e.texStorage2D(3553,q,Pt,J.width,J.height),e.texSubImage2D(3553,0,0,0,J.width,J.height,gt,Tt,J.data)):e.texImage2D(3553,0,Pt,J.width,J.height,0,gt,Tt,J.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Ft&&Wt&&e.texStorage3D(35866,q,Pt,Bt[0].width,Bt[0].height,J.depth);for(let ot=0,dt=Bt.length;ot<dt;ot++)At=Bt[ot],D.format!==Je?gt!==null?Ft?e.compressedTexSubImage3D(35866,ot,0,0,0,At.width,At.height,J.depth,gt,At.data,0,0):e.compressedTexImage3D(35866,ot,Pt,At.width,At.height,J.depth,0,At.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?e.texSubImage3D(35866,ot,0,0,0,At.width,At.height,J.depth,gt,Tt,At.data):e.texImage3D(35866,ot,Pt,At.width,At.height,J.depth,0,gt,Tt,At.data)}else{Ft&&Wt&&e.texStorage2D(3553,q,Pt,Bt[0].width,Bt[0].height);for(let ot=0,dt=Bt.length;ot<dt;ot++)At=Bt[ot],D.format!==Je?gt!==null?Ft?e.compressedTexSubImage2D(3553,ot,0,0,At.width,At.height,gt,At.data):e.compressedTexImage2D(3553,ot,Pt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?e.texSubImage2D(3553,ot,0,0,At.width,At.height,gt,Tt,At.data):e.texImage2D(3553,ot,Pt,At.width,At.height,0,gt,Tt,At.data)}else if(D.isDataArrayTexture)Ft?(Wt&&e.texStorage3D(35866,q,Pt,J.width,J.height,J.depth),e.texSubImage3D(35866,0,0,0,0,J.width,J.height,J.depth,gt,Tt,J.data)):e.texImage3D(35866,0,Pt,J.width,J.height,J.depth,0,gt,Tt,J.data);else if(D.isData3DTexture)Ft?(Wt&&e.texStorage3D(32879,q,Pt,J.width,J.height,J.depth),e.texSubImage3D(32879,0,0,0,0,J.width,J.height,J.depth,gt,Tt,J.data)):e.texImage3D(32879,0,Pt,J.width,J.height,J.depth,0,gt,Tt,J.data);else if(D.isFramebufferTexture){if(Wt)if(Ft)e.texStorage2D(3553,q,Pt,J.width,J.height);else{let ot=J.width,dt=J.height;for(let bt=0;bt<q;bt++)e.texImage2D(3553,bt,Pt,ot,dt,0,gt,Tt,null),ot>>=1,dt>>=1}}else if(Bt.length>0&&vt){Ft&&Wt&&e.texStorage2D(3553,q,Pt,Bt[0].width,Bt[0].height);for(let ot=0,dt=Bt.length;ot<dt;ot++)At=Bt[ot],Ft?e.texSubImage2D(3553,ot,0,0,gt,Tt,At):e.texImage2D(3553,ot,Pt,gt,Tt,At);D.generateMipmaps=!1}else Ft?(Wt&&e.texStorage2D(3553,q,Pt,J.width,J.height),e.texSubImage2D(3553,0,0,0,gt,Tt,J)):e.texImage2D(3553,0,Pt,gt,Tt,J);C(D,vt)&&A(pt),wt.__version=xt.version,D.onUpdate&&D.onUpdate(D)}k.__version=D.version}function nt(k,D,st){if(D.image.length!==6)return;const pt=it(k,D),mt=D.source;e.bindTexture(34067,k.__webglTexture,33984+st);const xt=n.get(mt);if(mt.version!==xt.__version||pt===!0){e.activeTexture(33984+st),s.pixelStorei(37440,D.flipY),s.pixelStorei(37441,D.premultiplyAlpha),s.pixelStorei(3317,D.unpackAlignment),s.pixelStorei(37443,0);const wt=D.isCompressedTexture||D.image[0].isCompressedTexture,G=D.image[0]&&D.image[0].isDataTexture,J=[];for(let ot=0;ot<6;ot++)!wt&&!G?J[ot]=_(D.image[ot],!1,!0,h):J[ot]=G?D.image[ot].image:D.image[ot],J[ot]=kt(D,J[ot]);const vt=J[0],gt=b(vt)||o,Tt=r.convert(D.format,D.encoding),Pt=r.convert(D.type),At=x(D.internalFormat,Tt,Pt,D.encoding),Bt=o&&D.isVideoTexture!==!0,Ft=xt.__version===void 0||pt===!0;let Wt=w(D,vt,gt);$(34067,D,gt);let q;if(wt){Bt&&Ft&&e.texStorage2D(34067,Wt,At,vt.width,vt.height);for(let ot=0;ot<6;ot++){q=J[ot].mipmaps;for(let dt=0;dt<q.length;dt++){const bt=q[dt];D.format!==Je?Tt!==null?Bt?e.compressedTexSubImage2D(34069+ot,dt,0,0,bt.width,bt.height,Tt,bt.data):e.compressedTexImage2D(34069+ot,dt,At,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?e.texSubImage2D(34069+ot,dt,0,0,bt.width,bt.height,Tt,Pt,bt.data):e.texImage2D(34069+ot,dt,At,bt.width,bt.height,0,Tt,Pt,bt.data)}}}else{q=D.mipmaps,Bt&&Ft&&(q.length>0&&Wt++,e.texStorage2D(34067,Wt,At,J[0].width,J[0].height));for(let ot=0;ot<6;ot++)if(G){Bt?e.texSubImage2D(34069+ot,0,0,0,J[ot].width,J[ot].height,Tt,Pt,J[ot].data):e.texImage2D(34069+ot,0,At,J[ot].width,J[ot].height,0,Tt,Pt,J[ot].data);for(let dt=0;dt<q.length;dt++){const Et=q[dt].image[ot].image;Bt?e.texSubImage2D(34069+ot,dt+1,0,0,Et.width,Et.height,Tt,Pt,Et.data):e.texImage2D(34069+ot,dt+1,At,Et.width,Et.height,0,Tt,Pt,Et.data)}}else{Bt?e.texSubImage2D(34069+ot,0,0,0,Tt,Pt,J[ot]):e.texImage2D(34069+ot,0,At,Tt,Pt,J[ot]);for(let dt=0;dt<q.length;dt++){const bt=q[dt];Bt?e.texSubImage2D(34069+ot,dt+1,0,0,Tt,Pt,bt.image[ot]):e.texImage2D(34069+ot,dt+1,At,Tt,Pt,bt.image[ot])}}}C(D,gt)&&A(34067),xt.__version=mt.version,D.onUpdate&&D.onUpdate(D)}k.__version=D.version}function Q(k,D,st,pt,mt){const xt=r.convert(st.format,st.encoding),wt=r.convert(st.type),G=x(st.internalFormat,xt,wt,st.encoding);n.get(D).__hasExternalTextures||(mt===32879||mt===35866?e.texImage3D(mt,0,G,D.width,D.height,D.depth,0,xt,wt,null):e.texImage2D(mt,0,G,D.width,D.height,0,xt,wt,null)),e.bindFramebuffer(36160,k),Lt(D)?u.framebufferTexture2DMultisampleEXT(36160,pt,mt,n.get(st).__webglTexture,0,St(D)):(mt===3553||mt>=34069&&mt<=34074)&&s.framebufferTexture2D(36160,pt,mt,n.get(st).__webglTexture,0),e.bindFramebuffer(36160,null)}function ut(k,D,st){if(s.bindRenderbuffer(36161,k),D.depthBuffer&&!D.stencilBuffer){let pt=33189;if(st||Lt(D)){const mt=D.depthTexture;mt&&mt.isDepthTexture&&(mt.type===Pn?pt=36012:mt.type===qn&&(pt=33190));const xt=St(D);Lt(D)?u.renderbufferStorageMultisampleEXT(36161,xt,pt,D.width,D.height):s.renderbufferStorageMultisample(36161,xt,pt,D.width,D.height)}else s.renderbufferStorage(36161,pt,D.width,D.height);s.framebufferRenderbuffer(36160,36096,36161,k)}else if(D.depthBuffer&&D.stencilBuffer){const pt=St(D);st&&Lt(D)===!1?s.renderbufferStorageMultisample(36161,pt,35056,D.width,D.height):Lt(D)?u.renderbufferStorageMultisampleEXT(36161,pt,35056,D.width,D.height):s.renderbufferStorage(36161,34041,D.width,D.height),s.framebufferRenderbuffer(36160,33306,36161,k)}else{const pt=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let mt=0;mt<pt.length;mt++){const xt=pt[mt],wt=r.convert(xt.format,xt.encoding),G=r.convert(xt.type),J=x(xt.internalFormat,wt,G,xt.encoding),vt=St(D);st&&Lt(D)===!1?s.renderbufferStorageMultisample(36161,vt,J,D.width,D.height):Lt(D)?u.renderbufferStorageMultisampleEXT(36161,vt,J,D.width,D.height):s.renderbufferStorage(36161,J,D.width,D.height)}}s.bindRenderbuffer(36161,null)}function Y(k,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(36160,k),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),V(D.depthTexture,0);const pt=n.get(D.depthTexture).__webglTexture,mt=St(D);if(D.depthTexture.format===$n)Lt(D)?u.framebufferTexture2DMultisampleEXT(36160,36096,3553,pt,0,mt):s.framebufferTexture2D(36160,36096,3553,pt,0);else if(D.depthTexture.format===Jn)Lt(D)?u.framebufferTexture2DMultisampleEXT(36160,33306,3553,pt,0,mt):s.framebufferTexture2D(36160,33306,3553,pt,0);else throw new Error("Unknown depthTexture format")}function Z(k){const D=n.get(k),st=k.isWebGLCubeRenderTarget===!0;if(k.depthTexture&&!D.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");Y(D.__webglFramebuffer,k)}else if(st){D.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)e.bindFramebuffer(36160,D.__webglFramebuffer[pt]),D.__webglDepthbuffer[pt]=s.createRenderbuffer(),ut(D.__webglDepthbuffer[pt],k,!1)}else e.bindFramebuffer(36160,D.__webglFramebuffer),D.__webglDepthbuffer=s.createRenderbuffer(),ut(D.__webglDepthbuffer,k,!1);e.bindFramebuffer(36160,null)}function rt(k,D,st){const pt=n.get(k);D!==void 0&&Q(pt.__webglFramebuffer,k,k.texture,36064,3553),st!==void 0&&Z(k)}function ht(k){const D=k.texture,st=n.get(k),pt=n.get(D);k.addEventListener("dispose",P),k.isWebGLMultipleRenderTargets!==!0&&(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=D.version,a.memory.textures++);const mt=k.isWebGLCubeRenderTarget===!0,xt=k.isWebGLMultipleRenderTargets===!0,wt=b(k)||o;if(mt){st.__webglFramebuffer=[];for(let G=0;G<6;G++)st.__webglFramebuffer[G]=s.createFramebuffer()}else{if(st.__webglFramebuffer=s.createFramebuffer(),xt)if(i.drawBuffers){const G=k.texture;for(let J=0,vt=G.length;J<vt;J++){const gt=n.get(G[J]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&k.samples>0&&Lt(k)===!1){const G=xt?D:[D];st.__webglMultisampledFramebuffer=s.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(36160,st.__webglMultisampledFramebuffer);for(let J=0;J<G.length;J++){const vt=G[J];st.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(36161,st.__webglColorRenderbuffer[J]);const gt=r.convert(vt.format,vt.encoding),Tt=r.convert(vt.type),Pt=x(vt.internalFormat,gt,Tt,vt.encoding,k.isXRRenderTarget===!0),At=St(k);s.renderbufferStorageMultisample(36161,At,Pt,k.width,k.height),s.framebufferRenderbuffer(36160,36064+J,36161,st.__webglColorRenderbuffer[J])}s.bindRenderbuffer(36161,null),k.depthBuffer&&(st.__webglDepthRenderbuffer=s.createRenderbuffer(),ut(st.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(36160,null)}}if(mt){e.bindTexture(34067,pt.__webglTexture),$(34067,D,wt);for(let G=0;G<6;G++)Q(st.__webglFramebuffer[G],k,D,36064,34069+G);C(D,wt)&&A(34067),e.unbindTexture()}else if(xt){const G=k.texture;for(let J=0,vt=G.length;J<vt;J++){const gt=G[J],Tt=n.get(gt);e.bindTexture(3553,Tt.__webglTexture),$(3553,gt,wt),Q(st.__webglFramebuffer,k,gt,36064+J,3553),C(gt,wt)&&A(3553)}e.unbindTexture()}else{let G=3553;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(o?G=k.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(G,pt.__webglTexture),$(G,D,wt),Q(st.__webglFramebuffer,k,D,36064,G),C(D,wt)&&A(G),e.unbindTexture()}k.depthBuffer&&Z(k)}function lt(k){const D=b(k)||o,st=k.isWebGLMultipleRenderTargets===!0?k.texture:[k.texture];for(let pt=0,mt=st.length;pt<mt;pt++){const xt=st[pt];if(C(xt,D)){const wt=k.isWebGLCubeRenderTarget?34067:3553,G=n.get(xt).__webglTexture;e.bindTexture(wt,G),A(wt),e.unbindTexture()}}}function yt(k){if(o&&k.samples>0&&Lt(k)===!1){const D=k.isWebGLMultipleRenderTargets?k.texture:[k.texture],st=k.width,pt=k.height;let mt=16384;const xt=[],wt=k.stencilBuffer?33306:36096,G=n.get(k),J=k.isWebGLMultipleRenderTargets===!0;if(J)for(let vt=0;vt<D.length;vt++)e.bindFramebuffer(36160,G.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+vt,36161,null),e.bindFramebuffer(36160,G.__webglFramebuffer),s.framebufferTexture2D(36009,36064+vt,3553,null,0);e.bindFramebuffer(36008,G.__webglMultisampledFramebuffer),e.bindFramebuffer(36009,G.__webglFramebuffer);for(let vt=0;vt<D.length;vt++){xt.push(36064+vt),k.depthBuffer&&xt.push(wt);const gt=G.__ignoreDepthValues!==void 0?G.__ignoreDepthValues:!1;if(gt===!1&&(k.depthBuffer&&(mt|=256),k.stencilBuffer&&(mt|=1024)),J&&s.framebufferRenderbuffer(36008,36064,36161,G.__webglColorRenderbuffer[vt]),gt===!0&&(s.invalidateFramebuffer(36008,[wt]),s.invalidateFramebuffer(36009,[wt])),J){const Tt=n.get(D[vt]).__webglTexture;s.framebufferTexture2D(36009,36064,3553,Tt,0)}s.blitFramebuffer(0,0,st,pt,0,0,st,pt,mt,9728),d&&s.invalidateFramebuffer(36008,xt)}if(e.bindFramebuffer(36008,null),e.bindFramebuffer(36009,null),J)for(let vt=0;vt<D.length;vt++){e.bindFramebuffer(36160,G.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+vt,36161,G.__webglColorRenderbuffer[vt]);const gt=n.get(D[vt]).__webglTexture;e.bindFramebuffer(36160,G.__webglFramebuffer),s.framebufferTexture2D(36009,36064+vt,3553,gt,0)}e.bindFramebuffer(36009,G.__webglMultisampledFramebuffer)}}function St(k){return Math.min(f,k.samples)}function Lt(k){const D=n.get(k);return o&&k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Nt(k){const D=a.render.frame;m.get(k)!==D&&(m.set(k,D),k.update())}function kt(k,D){const st=k.encoding,pt=k.format,mt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||k.format===eo||st!==an&&(st===Zt?o===!1?t.has("EXT_sRGB")===!0&&pt===Je?(k.format=eo,k.minFilter=Ve,k.generateMipmaps=!1):D=Zl.sRGBToLinear(D):(pt!==Je||mt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",st)),D}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=B,this.setTextureCube=j,this.rebindTextures=rt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Lt}function Gm(s,t,e){const n=e.isWebGL2;function i(r,a=null){let o;if(r===Yn)return 5121;if(r===xh)return 32819;if(r===_h)return 32820;if(r===ph)return 5120;if(r===mh)return 5122;if(r===Hl)return 5123;if(r===gh)return 5124;if(r===qn)return 5125;if(r===Pn)return 5126;if(r===rs)return n?5131:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===vh)return 6406;if(r===Je)return 6408;if(r===Wl)return 6409;if(r===Mh)return 6410;if(r===$n)return 6402;if(r===Jn)return 34041;if(r===eo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Xl)return 6403;if(r===yh)return 36244;if(r===bh)return 33319;if(r===wh)return 33320;if(r===Sh)return 36249;if(r===lr||r===cr||r===hr||r===ur)if(a===Zt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===lr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===cr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===hr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ur)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===lr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===cr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===hr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ur)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ko||r===Qo||r===ta||r===ea)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ko)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ta)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ea)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Th)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===na||r===ia)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===na)return a===Zt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ia)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===sa||r===ra||r===oa||r===aa||r===la||r===ca||r===ha||r===ua||r===fa||r===da||r===pa||r===ma||r===ga||r===xa)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===sa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ra)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===oa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===aa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===la)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ca)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ha)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ua)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===fa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===da)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ma)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ga)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===xa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===fr)return a===Zt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(r===Eh||r===_a||r===va||r===Ma)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===fr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===_a)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===va)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ma)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===jn?n?34042:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class Vm extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ze extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hm={type:"move"};class Nr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const p of t.hand.values()){const g=e.getJointPose(p,n),y=this._getHandJoint(h,p);g!==null&&(y.matrix.fromArray(g.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.jointRadius=g.radius),y.visible=g!==null}const c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class lc extends Me{constructor(t,e,n,i,r,a,o,l,h,c){if(c=c!==void 0?c:$n,c!==$n&&c!==Jn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===$n&&(n=qn),n===void 0&&c===Jn&&(n=jn),super(null,i,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ce,this.minFilter=l!==void 0?l:ce,this.flipY=!1,this.generateMipmaps=!1}}class Wm extends ti{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,m=null;const p=e.getContextAttributes();let g=null,y=null;const v=[],_=[],b=new Set,S=new Map,C=new Fe;C.layers.enable(1),C.viewport=new te;const A=new Fe;A.layers.enable(2),A.viewport=new te;const x=[C,A],w=new Vm;w.layers.enable(1),w.layers.enable(2);let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let j=v[B];return j===void 0&&(j=new Nr,v[B]=j),j.getTargetRaySpace()},this.getControllerGrip=function(B){let j=v[B];return j===void 0&&(j=new Nr,v[B]=j),j.getGripSpace()},this.getHand=function(B){let j=v[B];return j===void 0&&(j=new Nr,v[B]=j),j.getHandSpace()};function P(B){const j=_.indexOf(B.inputSource);if(j===-1)return;const X=v[j];X!==void 0&&X.dispatchEvent({type:B.type,data:B.inputSource})}function L(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",T);for(let B=0;B<v.length;B++){const j=_[B];j!==null&&(_[B]=null,v[B].disconnect(j))}R=null,N=null,t.setRenderTarget(g),d=null,u=null,f=null,i=null,y=null,W.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(B){h=B},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",L),i.addEventListener("inputsourceschange",T),p.xrCompatible!==!0&&await e.makeXRCompatible(),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const j={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:p.alpha,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:d}),y=new We(d.framebufferWidth,d.framebufferHeight,{format:Je,type:Yn,encoding:t.outputEncoding,stencilBuffer:p.stencil})}else{let j=null,X=null,H=null;p.depth&&(H=p.stencil?35056:33190,j=p.stencil?Jn:$n,X=p.stencil?jn:qn);const $={colorFormat:32856,depthFormat:H,scaleFactor:r};f=new XRWebGLBinding(i,e),u=f.createProjectionLayer($),i.updateRenderState({layers:[u]}),y=new We(u.textureWidth,u.textureHeight,{format:Je,type:Yn,depthTexture:new lc(u.textureWidth,u.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,encoding:t.outputEncoding,samples:p.antialias?4:0});const it=t.properties.get(y);it.__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function T(B){for(let j=0;j<B.removed.length;j++){const X=B.removed[j],H=_.indexOf(X);H>=0&&(_[H]=null,v[H].disconnect(X))}for(let j=0;j<B.added.length;j++){const X=B.added[j];let H=_.indexOf(X);if(H===-1){for(let it=0;it<v.length;it++)if(it>=_.length){_.push(X),H=it;break}else if(_[it]===null){_[it]=X,H=it;break}if(H===-1)break}const $=v[H];$&&$.connect(X)}}const z=new U,M=new U;function F(B,j,X){z.setFromMatrixPosition(j.matrixWorld),M.setFromMatrixPosition(X.matrixWorld);const H=z.distanceTo(M),$=j.projectionMatrix.elements,it=X.projectionMatrix.elements,et=$[14]/($[10]-1),nt=$[14]/($[10]+1),Q=($[9]+1)/$[5],ut=($[9]-1)/$[5],Y=($[8]-1)/$[0],Z=(it[8]+1)/it[0],rt=et*Y,ht=et*Z,lt=H/(-Y+Z),yt=lt*-Y;j.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(yt),B.translateZ(lt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();const St=et+lt,Lt=nt+lt,Nt=rt-yt,kt=ht+(H-yt),k=Q*nt/Lt*St,D=ut*nt/Lt*St;B.projectionMatrix.makePerspective(Nt,kt,k,D,St,Lt)}function O(B,j){j===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(j.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;w.near=A.near=C.near=B.near,w.far=A.far=C.far=B.far,(R!==w.near||N!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,N=w.far);const j=B.parent,X=w.cameras;O(w,j);for(let $=0;$<X.length;$++)O(X[$],j);w.matrixWorld.decompose(w.position,w.quaternion,w.scale),B.matrix.copy(w.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);const H=B.children;for(let $=0,it=H.length;$<it;$++)H[$].updateMatrixWorld(!0);X.length===2?F(w,C,A):w.projectionMatrix.copy(C.projectionMatrix)},this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(B){l=B,u!==null&&(u.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.getPlanes=function(){return b};let E=null;function V(B,j){if(c=j.getViewerPose(h||a),m=j,c!==null){const X=c.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let H=!1;X.length!==w.cameras.length&&(w.cameras.length=0,H=!0);for(let $=0;$<X.length;$++){const it=X[$];let et=null;if(d!==null)et=d.getViewport(it);else{const Q=f.getViewSubImage(u,it);et=Q.viewport,$===0&&(t.setRenderTargetTextures(y,Q.colorTexture,u.ignoreDepthValues?void 0:Q.depthStencilTexture),t.setRenderTarget(y))}let nt=x[$];nt===void 0&&(nt=new Fe,nt.layers.enable($),nt.viewport=new te,x[$]=nt),nt.matrix.fromArray(it.transform.matrix),nt.projectionMatrix.fromArray(it.projectionMatrix),nt.viewport.set(et.x,et.y,et.width,et.height),$===0&&w.matrix.copy(nt.matrix),H===!0&&w.cameras.push(nt)}}for(let X=0;X<v.length;X++){const H=_[X],$=v[X];H!==null&&$!==void 0&&$.update(H,j,h||a)}if(E&&E(B,j),j.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:j.detectedPlanes});let X=null;for(const H of b)j.detectedPlanes.has(H)||(X===null&&(X=[]),X.push(H));if(X!==null)for(const H of X)b.delete(H),S.delete(H),n.dispatchEvent({type:"planeremoved",data:H});for(const H of j.detectedPlanes)if(!b.has(H))b.add(H),S.set(H,j.lastChangedTime),n.dispatchEvent({type:"planeadded",data:H});else{const $=S.get(H);H.lastChangedTime>$&&(S.set(H,H.lastChangedTime),n.dispatchEvent({type:"planechanged",data:H}))}}m=null}const W=new ic;W.setAnimationLoop(V),this.setAnimationLoop=function(B){E=B},this.dispose=function(){}}}function Xm(s,t){function e(p,g){g.color.getRGB(p.fogColor.value,tc(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,y,v,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?i(p,g):g.isMeshToonMaterial?(i(p,g),c(p,g)):g.isMeshPhongMaterial?(i(p,g),h(p,g)):g.isMeshStandardMaterial?(i(p,g),f(p,g),g.isMeshPhysicalMaterial&&u(p,g,_)):g.isMeshMatcapMaterial?(i(p,g),d(p,g)):g.isMeshDepthMaterial?i(p,g):g.isMeshDistanceMaterial?(i(p,g),m(p,g)):g.isMeshNormalMaterial?i(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?o(p,g,y,v):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function i(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.bumpMap&&(p.bumpMap.value=g.bumpMap,p.bumpScale.value=g.bumpScale,g.side===Pe&&(p.bumpScale.value*=-1)),g.displacementMap&&(p.displacementMap.value=g.displacementMap,p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap),g.normalMap&&(p.normalMap.value=g.normalMap,p.normalScale.value.copy(g.normalScale),g.side===Pe&&p.normalScale.value.negate()),g.specularMap&&(p.specularMap.value=g.specularMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const y=t.get(g).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;const b=s.useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*b}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity);let v;g.map?v=g.map:g.specularMap?v=g.specularMap:g.displacementMap?v=g.displacementMap:g.normalMap?v=g.normalMap:g.bumpMap?v=g.bumpMap:g.roughnessMap?v=g.roughnessMap:g.metalnessMap?v=g.metalnessMap:g.alphaMap?v=g.alphaMap:g.emissiveMap?v=g.emissiveMap:g.clearcoatMap?v=g.clearcoatMap:g.clearcoatNormalMap?v=g.clearcoatNormalMap:g.clearcoatRoughnessMap?v=g.clearcoatRoughnessMap:g.iridescenceMap?v=g.iridescenceMap:g.iridescenceThicknessMap?v=g.iridescenceThicknessMap:g.specularIntensityMap?v=g.specularIntensityMap:g.specularColorMap?v=g.specularColorMap:g.transmissionMap?v=g.transmissionMap:g.thicknessMap?v=g.thicknessMap:g.sheenColorMap?v=g.sheenColorMap:g.sheenRoughnessMap&&(v=g.sheenRoughnessMap),v!==void 0&&(v.isWebGLRenderTarget&&(v=v.texture),v.matrixAutoUpdate===!0&&v.updateMatrix(),p.uvTransform.value.copy(v.matrix));let _;g.aoMap?_=g.aoMap:g.lightMap&&(_=g.lightMap),_!==void 0&&(_.isWebGLRenderTarget&&(_=_.texture),_.matrixAutoUpdate===!0&&_.updateMatrix(),p.uv2Transform.value.copy(_.matrix))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function o(p,g,y,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=v*.5,g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _;g.map?_=g.map:g.alphaMap&&(_=g.alphaMap),_!==void 0&&(_.matrixAutoUpdate===!0&&_.updateMatrix(),p.uvTransform.value.copy(_.matrix))}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y;g.map?y=g.map:g.alphaMap&&(y=g.alphaMap),y!==void 0&&(y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uvTransform.value.copy(y.matrix))}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function c(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.roughness.value=g.roughness,p.metalness.value=g.metalness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap),g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap),t.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,y){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap)),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap),g.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),p.clearcoatNormalMap.value=g.clearcoatNormalMap,g.side===Pe&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap)),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap)}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){p.referencePosition.value.copy(g.referencePosition),p.nearDistance.value=g.nearDistance,p.farDistance.value=g.farDistance}return{refreshFogUniforms:e,refreshMaterialUniforms:n}}function qm(s,t,e,n){let i={},r={},a=[];const o=e.isWebGL2?s.getParameter(35375):0;function l(v,_){const b=_.program;n.uniformBlockBinding(v,b)}function h(v,_){let b=i[v.id];b===void 0&&(m(v),b=c(v),i[v.id]=b,v.addEventListener("dispose",g));const S=_.program;n.updateUBOMapping(v,S);const C=t.render.frame;r[v.id]!==C&&(u(v),r[v.id]=C)}function c(v){const _=f();v.__bindingPointIndex=_;const b=s.createBuffer(),S=v.__size,C=v.usage;return s.bindBuffer(35345,b),s.bufferData(35345,S,C),s.bindBuffer(35345,null),s.bindBufferBase(35345,_,b),b}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const _=i[v.id],b=v.uniforms,S=v.__cache;s.bindBuffer(35345,_);for(let C=0,A=b.length;C<A;C++){const x=b[C];if(d(x,C,S)===!0){const w=x.__offset,R=Array.isArray(x.value)?x.value:[x.value];let N=0;for(let P=0;P<R.length;P++){const L=R[P],T=p(L);typeof L=="number"?(x.__data[0]=L,s.bufferSubData(35345,w+N,x.__data)):L.isMatrix3?(x.__data[0]=L.elements[0],x.__data[1]=L.elements[1],x.__data[2]=L.elements[2],x.__data[3]=L.elements[0],x.__data[4]=L.elements[3],x.__data[5]=L.elements[4],x.__data[6]=L.elements[5],x.__data[7]=L.elements[0],x.__data[8]=L.elements[6],x.__data[9]=L.elements[7],x.__data[10]=L.elements[8],x.__data[11]=L.elements[0]):(L.toArray(x.__data,N),N+=T.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(35345,w,x.__data)}}s.bindBuffer(35345,null)}function d(v,_,b){const S=v.value;if(b[_]===void 0){if(typeof S=="number")b[_]=S;else{const C=Array.isArray(S)?S:[S],A=[];for(let x=0;x<C.length;x++)A.push(C[x].clone());b[_]=A}return!0}else if(typeof S=="number"){if(b[_]!==S)return b[_]=S,!0}else{const C=Array.isArray(b[_])?b[_]:[b[_]],A=Array.isArray(S)?S:[S];for(let x=0;x<C.length;x++){const w=C[x];if(w.equals(A[x])===!1)return w.copy(A[x]),!0}}return!1}function m(v){const _=v.uniforms;let b=0;const S=16;let C=0;for(let A=0,x=_.length;A<x;A++){const w=_[A],R={boundary:0,storage:0},N=Array.isArray(w.value)?w.value:[w.value];for(let P=0,L=N.length;P<L;P++){const T=N[P],z=p(T);R.boundary+=z.boundary,R.storage+=z.storage}if(w.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=b,A>0){C=b%S;const P=S-C;C!==0&&P-R.boundary<0&&(b+=S-C,w.__offset=b)}b+=R.storage}return C=b%S,C>0&&(b+=S-C),v.__size=b,v.__cache={},this}function p(v){const _={boundary:0,storage:0};return typeof v=="number"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){const _=v.target;_.removeEventListener("dispose",g);const b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function y(){for(const v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:h,dispose:y}}function jm(){const s=as("canvas");return s.style.display="block",s}function Ao(s={}){this.isWebGLRenderer=!0;const t=s.canvas!==void 0?s.canvas:jm(),e=s.context!==void 0?s.context:null,n=s.depth!==void 0?s.depth:!0,i=s.stencil!==void 0?s.stencil:!0,r=s.antialias!==void 0?s.antialias:!1,a=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,o=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,l=s.powerPreference!==void 0?s.powerPreference:"default",h=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let c;e!==null?c=e.getContextAttributes().alpha:c=s.alpha!==void 0?s.alpha:!1;let f=null,u=null;const d=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=an,this.useLegacyLights=!0,this.toneMapping=bn,this.toneMappingExposure=1;const p=this;let g=!1,y=0,v=0,_=null,b=-1,S=null;const C=new te,A=new te;let x=null,w=t.width,R=t.height,N=1,P=null,L=null;const T=new te(0,0,w,R),z=new te(0,0,w,R);let M=!1;const F=new So;let O=!1,E=!1,V=null;const W=new Kt,B=new U,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function X(){return _===null?N:1}let H=e;function $(I,tt){for(let at=0;at<I.length;at++){const K=I[at],ct=t.getContext(K,tt);if(ct!==null)return ct}return null}try{const I={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:a,preserveDrawingBuffer:o,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mo}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",At,!1),H===null){const tt=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&tt.shift(),H=$(tt,I),H===null)throw $(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let it,et,nt,Q,ut,Y,Z,rt,ht,lt,yt,St,Lt,Nt,kt,k,D,st,pt,mt,xt,wt,G,J;function vt(){it=new rp(H),et=new Qd(H,it,s),it.init(et),wt=new Gm(H,it,et),nt=new Um(H,it,et),Q=new lp,ut=new Tm,Y=new Bm(H,it,nt,ut,et,wt,Q),Z=new ep(p),rt=new sp(p),ht=new gu(H,et),G=new Jd(H,it,ht,et),lt=new op(H,ht,Q,G),yt=new fp(H,lt,ht,Q),pt=new up(H,et,Y),k=new tp(ut),St=new Sm(p,Z,rt,it,et,G,k),Lt=new Xm(p,ut),Nt=new Am,kt=new Im(it,et),st=new Yd(p,Z,rt,nt,yt,c,a),D=new Om(p,yt,et),J=new qm(H,Q,et,nt),mt=new Kd(H,it,Q,et),xt=new ap(H,it,Q,et),Q.programs=St.programs,p.capabilities=et,p.extensions=it,p.properties=ut,p.renderLists=Nt,p.shadowMap=D,p.state=nt,p.info=Q}vt();const gt=new Wm(p,H);this.xr=gt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const I=it.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=it.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(w,R,!1))},this.getSize=function(I){return I.set(w,R)},this.setSize=function(I,tt,at=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}w=I,R=tt,t.width=Math.floor(I*N),t.height=Math.floor(tt*N),at===!0&&(t.style.width=I+"px",t.style.height=tt+"px"),this.setViewport(0,0,I,tt)},this.getDrawingBufferSize=function(I){return I.set(w*N,R*N).floor()},this.setDrawingBufferSize=function(I,tt,at){w=I,R=tt,N=at,t.width=Math.floor(I*at),t.height=Math.floor(tt*at),this.setViewport(0,0,I,tt)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(T)},this.setViewport=function(I,tt,at,K){I.isVector4?T.set(I.x,I.y,I.z,I.w):T.set(I,tt,at,K),nt.viewport(C.copy(T).multiplyScalar(N).floor())},this.getScissor=function(I){return I.copy(z)},this.setScissor=function(I,tt,at,K){I.isVector4?z.set(I.x,I.y,I.z,I.w):z.set(I,tt,at,K),nt.scissor(A.copy(z).multiplyScalar(N).floor())},this.getScissorTest=function(){return M},this.setScissorTest=function(I){nt.setScissorTest(M=I)},this.setOpaqueSort=function(I){P=I},this.setTransparentSort=function(I){L=I},this.getClearColor=function(I){return I.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(I=!0,tt=!0,at=!0){let K=0;I&&(K|=16384),tt&&(K|=256),at&&(K|=1024),H.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",At,!1),Nt.dispose(),kt.dispose(),ut.dispose(),Z.dispose(),rt.dispose(),yt.dispose(),G.dispose(),J.dispose(),St.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",dt),gt.removeEventListener("sessionend",bt),V&&(V.dispose(),V=null),Et.stop()};function Tt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;const I=Q.autoReset,tt=D.enabled,at=D.autoUpdate,K=D.needsUpdate,ct=D.type;vt(),Q.autoReset=I,D.enabled=tt,D.autoUpdate=at,D.needsUpdate=K,D.type=ct}function At(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Bt(I){const tt=I.target;tt.removeEventListener("dispose",Bt),Ft(tt)}function Ft(I){Wt(I),ut.remove(I)}function Wt(I){const tt=ut.get(I).programs;tt!==void 0&&(tt.forEach(function(at){St.releaseProgram(at)}),I.isShaderMaterial&&St.releaseShaderCache(I))}this.renderBufferDirect=function(I,tt,at,K,ct,It){tt===null&&(tt=j);const zt=ct.isMesh&&ct.matrixWorld.determinant()<0,Ut=Fc(I,tt,at,K,ct);nt.setMaterial(K,zt);let Gt=at.index,$t=1;K.wireframe===!0&&(Gt=lt.getWireframeAttribute(at),$t=2);const Xt=at.drawRange,qt=at.attributes.position;let se=Xt.start*$t,De=(Xt.start+Xt.count)*$t;It!==null&&(se=Math.max(se,It.start*$t),De=Math.min(De,(It.start+It.count)*$t)),Gt!==null?(se=Math.max(se,0),De=Math.min(De,Gt.count)):qt!=null&&(se=Math.max(se,0),De=Math.min(De,qt.count));const cn=De-se;if(cn<0||cn===1/0)return;G.setup(ct,K,Ut,at,Gt);let zn,re=mt;if(Gt!==null&&(zn=ht.get(Gt),re=xt,re.setIndex(zn)),ct.isMesh)K.wireframe===!0?(nt.setLineWidth(K.wireframeLinewidth*X()),re.setMode(1)):re.setMode(4);else if(ct.isLine){let jt=K.linewidth;jt===void 0&&(jt=1),nt.setLineWidth(jt*X()),ct.isLineSegments?re.setMode(1):ct.isLineLoop?re.setMode(2):re.setMode(3)}else ct.isPoints?re.setMode(0):ct.isSprite&&re.setMode(4);if(ct.isInstancedMesh)re.renderInstances(se,cn,ct.count);else if(at.isInstancedBufferGeometry){const jt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,ir=Math.min(at.instanceCount,jt);re.renderInstances(se,cn,ir)}else re.render(se,cn)},this.compile=function(I,tt){function at(K,ct,It){K.transparent===!0&&K.side===Mn&&K.forceSinglePass===!1?(K.side=Pe,K.needsUpdate=!0,Ue(K,ct,It),K.side=Sn,K.needsUpdate=!0,Ue(K,ct,It),K.side=Mn):Ue(K,ct,It)}u=kt.get(I),u.init(),m.push(u),I.traverseVisible(function(K){K.isLight&&K.layers.test(tt.layers)&&(u.pushLight(K),K.castShadow&&u.pushShadow(K))}),u.setupLights(p.useLegacyLights),I.traverse(function(K){const ct=K.material;if(ct)if(Array.isArray(ct))for(let It=0;It<ct.length;It++){const zt=ct[It];at(zt,I,K)}else at(ct,I,K)}),m.pop(),u=null};let q=null;function ot(I){q&&q(I)}function dt(){Et.stop()}function bt(){Et.start()}const Et=new ic;Et.setAnimationLoop(ot),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(I){q=I,gt.setAnimationLoop(I),I===null?Et.stop():Et.start()},gt.addEventListener("sessionstart",dt),gt.addEventListener("sessionend",bt),this.render=function(I,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(tt),tt=gt.getCamera()),I.isScene===!0&&I.onBeforeRender(p,I,tt,_),u=kt.get(I,m.length),u.init(),m.push(u),W.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),F.setFromProjectionMatrix(W),E=this.localClippingEnabled,O=k.init(this.clippingPlanes,E),f=Nt.get(I,d.length),f.init(),d.push(f),Yt(I,tt,0,p.sortObjects),f.finish(),p.sortObjects===!0&&f.sort(P,L),O===!0&&k.beginShadows();const at=u.state.shadowsArray;if(D.render(at,I,tt),O===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset(),st.render(f,I),u.setupLights(p.useLegacyLights),tt.isArrayCamera){const K=tt.cameras;for(let ct=0,It=K.length;ct<It;ct++){const zt=K[ct];fe(f,I,zt,zt.viewport)}}else fe(f,I,tt);_!==null&&(Y.updateMultisampleRenderTarget(_),Y.updateRenderTargetMipmap(_)),I.isScene===!0&&I.onAfterRender(p,I,tt),G.resetDefaultState(),b=-1,S=null,m.pop(),m.length>0?u=m[m.length-1]:u=null,d.pop(),d.length>0?f=d[d.length-1]:f=null};function Yt(I,tt,at,K){if(I.visible===!1)return;if(I.layers.test(tt.layers)){if(I.isGroup)at=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(tt);else if(I.isLight)u.pushLight(I),I.castShadow&&u.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||F.intersectsSprite(I)){K&&B.setFromMatrixPosition(I.matrixWorld).applyMatrix4(W);const zt=yt.update(I),Ut=I.material;Ut.visible&&f.push(I,zt,Ut,at,B.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(I.isSkinnedMesh&&I.skeleton.frame!==Q.render.frame&&(I.skeleton.update(),I.skeleton.frame=Q.render.frame),!I.frustumCulled||F.intersectsObject(I))){K&&B.setFromMatrixPosition(I.matrixWorld).applyMatrix4(W);const zt=yt.update(I),Ut=I.material;if(Array.isArray(Ut)){const Gt=zt.groups;for(let $t=0,Xt=Gt.length;$t<Xt;$t++){const qt=Gt[$t],se=Ut[qt.materialIndex];se&&se.visible&&f.push(I,zt,se,at,B.z,qt)}}else Ut.visible&&f.push(I,zt,Ut,at,B.z,null)}}const It=I.children;for(let zt=0,Ut=It.length;zt<Ut;zt++)Yt(It[zt],tt,at,K)}function fe(I,tt,at,K){const ct=I.opaque,It=I.transmissive,zt=I.transparent;u.setupLightsView(at),O===!0&&k.setGlobalState(p.clippingPlanes,at),It.length>0&&be(ct,tt,at),K&&nt.viewport(C.copy(K)),ct.length>0&&Qe(ct,tt,at),It.length>0&&Qe(It,tt,at),zt.length>0&&Qe(zt,tt,at),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function be(I,tt,at){const K=et.isWebGL2;V===null&&(V=new We(1024,1024,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")?rs:Yn,minFilter:ss,samples:K&&r===!0?4:0}));const ct=p.getRenderTarget();p.setRenderTarget(V),p.clear();const It=p.toneMapping;p.toneMapping=bn,Qe(I,tt,at),p.toneMapping=It,Y.updateMultisampleRenderTarget(V),Y.updateRenderTargetMipmap(V),p.setRenderTarget(ct)}function Qe(I,tt,at){const K=tt.isScene===!0?tt.overrideMaterial:null;for(let ct=0,It=I.length;ct<It;ct++){const zt=I[ct],Ut=zt.object,Gt=zt.geometry,$t=K===null?zt.material:K,Xt=zt.group;Ut.layers.test(at.layers)&&ie(Ut,tt,at,Gt,$t,Xt)}}function ie(I,tt,at,K,ct,It){I.onBeforeRender(p,tt,at,K,ct,It),I.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ct.onBeforeRender(p,tt,at,K,I,It),ct.transparent===!0&&ct.side===Mn&&ct.forceSinglePass===!1?(ct.side=Pe,ct.needsUpdate=!0,p.renderBufferDirect(at,tt,K,ct,I,It),ct.side=Sn,ct.needsUpdate=!0,p.renderBufferDirect(at,tt,K,ct,I,It),ct.side=Mn):p.renderBufferDirect(at,tt,K,ct,I,It),I.onAfterRender(p,tt,at,K,ct,It)}function Ue(I,tt,at){tt.isScene!==!0&&(tt=j);const K=ut.get(I),ct=u.state.lights,It=u.state.shadowsArray,zt=ct.state.version,Ut=St.getParameters(I,ct.state,It,tt,at),Gt=St.getProgramCacheKey(Ut);let $t=K.programs;K.environment=I.isMeshStandardMaterial?tt.environment:null,K.fog=tt.fog,K.envMap=(I.isMeshStandardMaterial?rt:Z).get(I.envMap||K.environment),$t===void 0&&(I.addEventListener("dispose",Bt),$t=new Map,K.programs=$t);let Xt=$t.get(Gt);if(Xt!==void 0){if(K.currentProgram===Xt&&K.lightsStateVersion===zt)return tn(I,Ut),Xt}else Ut.uniforms=St.getUniforms(I),I.onBuild(at,Ut,p),I.onBeforeCompile(Ut,p),Xt=St.acquireProgram(Ut,Gt),$t.set(Gt,Xt),K.uniforms=Ut.uniforms;const qt=K.uniforms;(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(qt.clippingPlanes=k.uniform),tn(I,Ut),K.needsLights=Uc(I),K.lightsStateVersion=zt,K.needsLights&&(qt.ambientLightColor.value=ct.state.ambient,qt.lightProbe.value=ct.state.probe,qt.directionalLights.value=ct.state.directional,qt.directionalLightShadows.value=ct.state.directionalShadow,qt.spotLights.value=ct.state.spot,qt.spotLightShadows.value=ct.state.spotShadow,qt.rectAreaLights.value=ct.state.rectArea,qt.ltc_1.value=ct.state.rectAreaLTC1,qt.ltc_2.value=ct.state.rectAreaLTC2,qt.pointLights.value=ct.state.point,qt.pointLightShadows.value=ct.state.pointShadow,qt.hemisphereLights.value=ct.state.hemi,qt.directionalShadowMap.value=ct.state.directionalShadowMap,qt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,qt.spotShadowMap.value=ct.state.spotShadowMap,qt.spotLightMatrix.value=ct.state.spotLightMatrix,qt.spotLightMap.value=ct.state.spotLightMap,qt.pointShadowMap.value=ct.state.pointShadowMap,qt.pointShadowMatrix.value=ct.state.pointShadowMatrix);const se=Xt.getUniforms(),De=Xs.seqWithValue(se.seq,qt);return K.currentProgram=Xt,K.uniformsList=De,Xt}function tn(I,tt){const at=ut.get(I);at.outputEncoding=tt.outputEncoding,at.instancing=tt.instancing,at.skinning=tt.skinning,at.morphTargets=tt.morphTargets,at.morphNormals=tt.morphNormals,at.morphColors=tt.morphColors,at.morphTargetsCount=tt.morphTargetsCount,at.numClippingPlanes=tt.numClippingPlanes,at.numIntersection=tt.numClipIntersection,at.vertexAlphas=tt.vertexAlphas,at.vertexTangents=tt.vertexTangents,at.toneMapping=tt.toneMapping}function Fc(I,tt,at,K,ct){tt.isScene!==!0&&(tt=j),Y.resetTextureUnits();const It=tt.fog,zt=K.isMeshStandardMaterial?tt.environment:null,Ut=_===null?p.outputEncoding:_.isXRRenderTarget===!0?_.texture.encoding:an,Gt=(K.isMeshStandardMaterial?rt:Z).get(K.envMap||zt),$t=K.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Xt=!!K.normalMap&&!!at.attributes.tangent,qt=!!at.morphAttributes.position,se=!!at.morphAttributes.normal,De=!!at.morphAttributes.color,cn=K.toneMapped?p.toneMapping:bn,zn=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,re=zn!==void 0?zn.length:0,jt=ut.get(K),ir=u.state.lights;if(O===!0&&(E===!0||I!==S)){const Ie=I===S&&K.id===b;k.setState(K,I,Ie)}let de=!1;K.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==ir.state.version||jt.outputEncoding!==Ut||ct.isInstancedMesh&&jt.instancing===!1||!ct.isInstancedMesh&&jt.instancing===!0||ct.isSkinnedMesh&&jt.skinning===!1||!ct.isSkinnedMesh&&jt.skinning===!0||jt.envMap!==Gt||K.fog===!0&&jt.fog!==It||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==k.numPlanes||jt.numIntersection!==k.numIntersection)||jt.vertexAlphas!==$t||jt.vertexTangents!==Xt||jt.morphTargets!==qt||jt.morphNormals!==se||jt.morphColors!==De||jt.toneMapping!==cn||et.isWebGL2===!0&&jt.morphTargetsCount!==re)&&(de=!0):(de=!0,jt.__version=K.version);let kn=jt.currentProgram;de===!0&&(kn=Ue(K,tt,ct));let Ho=!1,Di=!1,sr=!1;const we=kn.getUniforms(),Nn=jt.uniforms;if(nt.useProgram(kn.program)&&(Ho=!0,Di=!0,sr=!0),K.id!==b&&(b=K.id,Di=!0),Ho||S!==I){if(we.setValue(H,"projectionMatrix",I.projectionMatrix),et.logarithmicDepthBuffer&&we.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),S!==I&&(S=I,Di=!0,sr=!0),K.isShaderMaterial||K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshStandardMaterial||K.envMap){const Ie=we.map.cameraPosition;Ie!==void 0&&Ie.setValue(H,B.setFromMatrixPosition(I.matrixWorld))}(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&we.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial||K.isShadowMaterial||ct.isSkinnedMesh)&&we.setValue(H,"viewMatrix",I.matrixWorldInverse)}if(ct.isSkinnedMesh){we.setOptional(H,ct,"bindMatrix"),we.setOptional(H,ct,"bindMatrixInverse");const Ie=ct.skeleton;Ie&&(et.floatVertexTextures?(Ie.boneTexture===null&&Ie.computeBoneTexture(),we.setValue(H,"boneTexture",Ie.boneTexture,Y),we.setValue(H,"boneTextureSize",Ie.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const rr=at.morphAttributes;if((rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0&&et.isWebGL2===!0)&&pt.update(ct,at,kn),(Di||jt.receiveShadow!==ct.receiveShadow)&&(jt.receiveShadow=ct.receiveShadow,we.setValue(H,"receiveShadow",ct.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Nn.envMap.value=Gt,Nn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Di&&(we.setValue(H,"toneMappingExposure",p.toneMappingExposure),jt.needsLights&&Oc(Nn,sr),It&&K.fog===!0&&Lt.refreshFogUniforms(Nn,It),Lt.refreshMaterialUniforms(Nn,K,N,R,V),Xs.upload(H,jt.uniformsList,Nn,Y)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Xs.upload(H,jt.uniformsList,Nn,Y),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&we.setValue(H,"center",ct.center),we.setValue(H,"modelViewMatrix",ct.modelViewMatrix),we.setValue(H,"normalMatrix",ct.normalMatrix),we.setValue(H,"modelMatrix",ct.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Ie=K.uniformsGroups;for(let or=0,Bc=Ie.length;or<Bc;or++)if(et.isWebGL2){const Wo=Ie[or];J.update(Wo,kn),J.bind(Wo,kn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return kn}function Oc(I,tt){I.ambientLightColor.needsUpdate=tt,I.lightProbe.needsUpdate=tt,I.directionalLights.needsUpdate=tt,I.directionalLightShadows.needsUpdate=tt,I.pointLights.needsUpdate=tt,I.pointLightShadows.needsUpdate=tt,I.spotLights.needsUpdate=tt,I.spotLightShadows.needsUpdate=tt,I.rectAreaLights.needsUpdate=tt,I.hemisphereLights.needsUpdate=tt}function Uc(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(I,tt,at){ut.get(I.texture).__webglTexture=tt,ut.get(I.depthTexture).__webglTexture=at;const K=ut.get(I);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=at===void 0,K.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,tt){const at=ut.get(I);at.__webglFramebuffer=tt,at.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(I,tt=0,at=0){_=I,y=tt,v=at;let K=!0,ct=null,It=!1,zt=!1;if(I){const Gt=ut.get(I);Gt.__useDefaultFramebuffer!==void 0?(nt.bindFramebuffer(36160,null),K=!1):Gt.__webglFramebuffer===void 0?Y.setupRenderTarget(I):Gt.__hasExternalTextures&&Y.rebindTextures(I,ut.get(I.texture).__webglTexture,ut.get(I.depthTexture).__webglTexture);const $t=I.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(zt=!0);const Xt=ut.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(ct=Xt[tt],It=!0):et.isWebGL2&&I.samples>0&&Y.useMultisampledRTT(I)===!1?ct=ut.get(I).__webglMultisampledFramebuffer:ct=Xt,C.copy(I.viewport),A.copy(I.scissor),x=I.scissorTest}else C.copy(T).multiplyScalar(N).floor(),A.copy(z).multiplyScalar(N).floor(),x=M;if(nt.bindFramebuffer(36160,ct)&&et.drawBuffers&&K&&nt.drawBuffers(I,ct),nt.viewport(C),nt.scissor(A),nt.setScissorTest(x),It){const Gt=ut.get(I.texture);H.framebufferTexture2D(36160,36064,34069+tt,Gt.__webglTexture,at)}else if(zt){const Gt=ut.get(I.texture),$t=tt||0;H.framebufferTextureLayer(36160,36064,Gt.__webglTexture,at||0,$t)}b=-1},this.readRenderTargetPixels=function(I,tt,at,K,ct,It,zt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=ut.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&zt!==void 0&&(Ut=Ut[zt]),Ut){nt.bindFramebuffer(36160,Ut);try{const Gt=I.texture,$t=Gt.format,Xt=Gt.type;if($t!==Je&&wt.convert($t)!==H.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const qt=Xt===rs&&(it.has("EXT_color_buffer_half_float")||et.isWebGL2&&it.has("EXT_color_buffer_float"));if(Xt!==Yn&&wt.convert(Xt)!==H.getParameter(35738)&&!(Xt===Pn&&(et.isWebGL2||it.has("OES_texture_float")||it.has("WEBGL_color_buffer_float")))&&!qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=I.width-K&&at>=0&&at<=I.height-ct&&H.readPixels(tt,at,K,ct,wt.convert($t),wt.convert(Xt),It)}finally{const Gt=_!==null?ut.get(_).__webglFramebuffer:null;nt.bindFramebuffer(36160,Gt)}}},this.copyFramebufferToTexture=function(I,tt,at=0){const K=Math.pow(2,-at),ct=Math.floor(tt.image.width*K),It=Math.floor(tt.image.height*K);Y.setTexture2D(tt,0),H.copyTexSubImage2D(3553,at,0,0,I.x,I.y,ct,It),nt.unbindTexture()},this.copyTextureToTexture=function(I,tt,at,K=0){const ct=tt.image.width,It=tt.image.height,zt=wt.convert(at.format),Ut=wt.convert(at.type);Y.setTexture2D(at,0),H.pixelStorei(37440,at.flipY),H.pixelStorei(37441,at.premultiplyAlpha),H.pixelStorei(3317,at.unpackAlignment),tt.isDataTexture?H.texSubImage2D(3553,K,I.x,I.y,ct,It,zt,Ut,tt.image.data):tt.isCompressedTexture?H.compressedTexSubImage2D(3553,K,I.x,I.y,tt.mipmaps[0].width,tt.mipmaps[0].height,zt,tt.mipmaps[0].data):H.texSubImage2D(3553,K,I.x,I.y,zt,Ut,tt.image),K===0&&at.generateMipmaps&&H.generateMipmap(3553),nt.unbindTexture()},this.copyTextureToTexture3D=function(I,tt,at,K,ct=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const It=I.max.x-I.min.x+1,zt=I.max.y-I.min.y+1,Ut=I.max.z-I.min.z+1,Gt=wt.convert(K.format),$t=wt.convert(K.type);let Xt;if(K.isData3DTexture)Y.setTexture3D(K,0),Xt=32879;else if(K.isDataArrayTexture)Y.setTexture2DArray(K,0),Xt=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(37440,K.flipY),H.pixelStorei(37441,K.premultiplyAlpha),H.pixelStorei(3317,K.unpackAlignment);const qt=H.getParameter(3314),se=H.getParameter(32878),De=H.getParameter(3316),cn=H.getParameter(3315),zn=H.getParameter(32877),re=at.isCompressedTexture?at.mipmaps[0]:at.image;H.pixelStorei(3314,re.width),H.pixelStorei(32878,re.height),H.pixelStorei(3316,I.min.x),H.pixelStorei(3315,I.min.y),H.pixelStorei(32877,I.min.z),at.isDataTexture||at.isData3DTexture?H.texSubImage3D(Xt,ct,tt.x,tt.y,tt.z,It,zt,Ut,Gt,$t,re.data):at.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(Xt,ct,tt.x,tt.y,tt.z,It,zt,Ut,Gt,re.data)):H.texSubImage3D(Xt,ct,tt.x,tt.y,tt.z,It,zt,Ut,Gt,$t,re),H.pixelStorei(3314,qt),H.pixelStorei(32878,se),H.pixelStorei(3316,De),H.pixelStorei(3315,cn),H.pixelStorei(32877,zn),ct===0&&K.generateMipmaps&&H.generateMipmap(Xt),nt.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?Y.setTextureCube(I,0):I.isData3DTexture?Y.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Y.setTexture2DArray(I,0):Y.setTexture2D(I,0),nt.unbindTexture()},this.resetState=function(){y=0,v=0,_=null,nt.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}Object.defineProperties(Ao.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(s){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!s}}});class $m extends Ao{}$m.prototype.isWebGL1Renderer=!0;class Co{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new Co(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}}class cc extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(t){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=t}}class hc extends Me{constructor(t=null,e=1,n=1,i,r,a,o,l,h=ce,c=ce,f,u){super(null,a,o,l,h,c,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zm extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const nl=new U,il=new U,sl=new Kt,Fr=new bo,Is=new Ks;class Ym extends ge{constructor(t=new ye,e=new Zm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)nl.fromBufferAttribute(e,i-1),il.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=nl.distanceTo(il);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(i),Is.radius+=r,t.ray.intersectsSphere(Is)===!1)return;sl.copy(i).invert(),Fr.copy(t.ray).applyMatrix4(sl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new U,c=new U,f=new U,u=new U,d=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){const y=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let _=y,b=v-1;_<b;_+=d){const S=m.getX(_),C=m.getX(_+1);if(h.fromBufferAttribute(g,S),c.fromBufferAttribute(g,C),Fr.distanceSqToSegment(h,c,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const x=t.ray.origin.distanceTo(u);x<t.near||x>t.far||e.push({distance:x,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{const y=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let _=y,b=v-1;_<b;_+=d){if(h.fromBufferAttribute(g,_),c.fromBufferAttribute(g,_+1),Fr.distanceSqToSegment(h,c,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const C=t.ray.origin.distanceTo(u);C<t.near||C>t.far||e.push({distance:C,point:f.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const rl=new U,ol=new U;class zx extends Ym{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)rl.fromBufferAttribute(e,i),ol.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+rl.distanceTo(ol);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lo extends Me{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const c=n[i],u=n[i+1]-c,d=(a-c)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ft:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,i=[],r=[],a=[],o=new U,l=new Kt;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let h=Number.MAX_VALUE;const c=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(le(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Po extends ln{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new ft,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*c-d*f+this.aX,h=u*f+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Jm extends Po{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ro(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){i(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,f){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+f)+(l-o)/f;u*=c,d*=c,i(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const zs=new U,Or=new Ro,Ur=new Ro,Br=new Ro;class Km extends ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=i[(o-1)%r]:(zs.subVectors(i[0],i[1]).add(i[0]),h=zs);const f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?c=i[(o+2)%r]:(zs.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=zs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(c),d);p<1e-4&&(p=1),m<1e-4&&(m=p),g<1e-4&&(g=p),Or.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,m,p,g),Ur.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,m,p,g),Br.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,m,p,g)}else this.curveType==="catmullrom"&&(Or.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),Ur.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),Br.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return n.set(Or.calc(l),Ur.calc(l),Br.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function al(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Qm(s,t){const e=1-s;return e*e*t}function t0(s,t){return 2*(1-s)*s*t}function e0(s,t){return s*s*t}function Ji(s,t,e,n){return Qm(s,t)+t0(s,e)+e0(s,n)}function n0(s,t){const e=1-s;return e*e*e*t}function i0(s,t){const e=1-s;return 3*e*e*s*t}function s0(s,t){return 3*(1-s)*s*s*t}function r0(s,t){return s*s*s*t}function Ki(s,t,e,n,i){return n0(s,t)+i0(s,e)+s0(s,n)+r0(s,i)}class uc extends ln{constructor(t=new ft,e=new ft,n=new ft,i=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ft){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ki(t,i.x,r.x,a.x,o.x),Ki(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class o0 extends ln{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ki(t,i.x,r.x,a.x,o.x),Ki(t,i.y,r.y,a.y,o.y),Ki(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Do extends ln{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class a0 extends ln{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fc extends ln{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ji(t,i.x,r.x,a.x),Ji(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class l0 extends ln{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ji(t,i.x,r.x,a.x),Ji(t,i.y,r.y,a.y),Ji(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dc extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],h=i[a],c=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(al(o,l.x,h.x,c.x,f.x),al(o,l.y,h.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ft().fromArray(i))}return this}}var pc=Object.freeze({__proto__:null,ArcCurve:Jm,CatmullRomCurve3:Km,CubicBezierCurve:uc,CubicBezierCurve3:o0,EllipseCurve:Po,LineCurve:Do,LineCurve3:a0,QuadraticBezierCurve:fc,QuadraticBezierCurve3:l0,SplineCurve:dc});class c0 extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);t.equals(e)||this.curves.push(new Do(e,t))}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new pc[i.type]().fromJSON(i))}return this}}class oo extends c0{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Do(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new fc(this.currentPoint.clone(),new ft(t,e),new ft(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new uc(this.currentPoint.clone(),new ft(t,e),new ft(n,i),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new dc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const h=new Po(t,e,n,i,r,a,o,l);if(this.curves.length>0){const f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ls extends ye{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),r=Math.floor(r);const c=[],f=[],u=[],d=[];let m=0;const p=[],g=n/2;let y=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(d,2));function v(){const b=new U,S=new U;let C=0;const A=(e-t)/n;for(let x=0;x<=r;x++){const w=[],R=x/r,N=R*(e-t)+t;for(let P=0;P<=i;P++){const L=P/i,T=L*l+o,z=Math.sin(T),M=Math.cos(T);S.x=N*z,S.y=-R*n+g,S.z=N*M,f.push(S.x,S.y,S.z),b.set(z,A,M).normalize(),u.push(b.x,b.y,b.z),d.push(L,1-R),w.push(m++)}p.push(w)}for(let x=0;x<i;x++)for(let w=0;w<r;w++){const R=p[w][x],N=p[w+1][x],P=p[w+1][x+1],L=p[w][x+1];c.push(R,N,L),c.push(N,P,L),C+=6}h.addGroup(y,C,0),y+=C}function _(b){const S=m,C=new ft,A=new U;let x=0;const w=b===!0?t:e,R=b===!0?1:-1;for(let P=1;P<=i;P++)f.push(0,g*R,0),u.push(0,R,0),d.push(.5,.5),m++;const N=m;for(let P=0;P<=i;P++){const T=P/i*l+o,z=Math.cos(T),M=Math.sin(T);A.x=w*M,A.y=g*R,A.z=w*z,f.push(A.x,A.y,A.z),u.push(0,R,0),C.x=z*.5+.5,C.y=M*.5*R+.5,d.push(C.x,C.y),m++}for(let P=0;P<i;P++){const L=S+P,T=N+P;b===!0?c.push(T,T+1,L):c.push(T+1,T,L),x+=3}h.addGroup(y,x,b===!0?1:2),y+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Io extends ls{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Io(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zo extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),h(n),c(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const _=new U,b=new U,S=new U;for(let C=0;C<e.length;C+=3)d(e[C+0],_),d(e[C+1],b),d(e[C+2],S),l(_,b,S,v)}function l(v,_,b,S){const C=S+1,A=[];for(let x=0;x<=C;x++){A[x]=[];const w=v.clone().lerp(b,x/C),R=_.clone().lerp(b,x/C),N=C-x;for(let P=0;P<=N;P++)P===0&&x===C?A[x][P]=w:A[x][P]=w.clone().lerp(R,P/N)}for(let x=0;x<C;x++)for(let w=0;w<2*(C-x)-1;w++){const R=Math.floor(w/2);w%2===0?(u(A[x][R+1]),u(A[x+1][R]),u(A[x][R])):(u(A[x][R+1]),u(A[x+1][R+1]),u(A[x+1][R]))}}function h(v){const _=new U;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(v),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function c(){const v=new U;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];const b=g(v)/2/Math.PI+.5,S=y(v)/Math.PI+.5;a.push(b,1-S)}m(),f()}function f(){for(let v=0;v<a.length;v+=6){const _=a[v+0],b=a[v+2],S=a[v+4],C=Math.max(_,b,S),A=Math.min(_,b,S);C>.9&&A<.1&&(_<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,_){const b=v*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function m(){const v=new U,_=new U,b=new U,S=new U,C=new ft,A=new ft,x=new ft;for(let w=0,R=0;w<r.length;w+=9,R+=6){v.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),C.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),S.copy(v).add(_).add(b).divideScalar(3);const N=g(S);p(C,R+0,v,N),p(A,R+2,_,N),p(x,R+4,b,N)}}function p(v,_,b,S){S<0&&v.x===1&&(a[_]=v.x-1),b.x===0&&b.z===0&&(a[_]=S/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function y(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zo(t.vertices,t.indices,t.radius,t.details)}}const ks=new U,Ns=new U,Gr=new U,Fs=new on;class kx extends ye{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(wi*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],f=new Array(3),u={},d=[];for(let m=0;m<l;m+=3){a?(h[0]=a.getX(m),h[1]=a.getX(m+1),h[2]=a.getX(m+2)):(h[0]=m,h[1]=m+1,h[2]=m+2);const{a:p,b:g,c:y}=Fs;if(p.fromBufferAttribute(o,h[0]),g.fromBufferAttribute(o,h[1]),y.fromBufferAttribute(o,h[2]),Fs.getNormal(Gr),f[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,f[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,f[2]=`${Math.round(y.x*i)},${Math.round(y.y*i)},${Math.round(y.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){const _=(v+1)%3,b=f[v],S=f[_],C=Fs[c[v]],A=Fs[c[_]],x=`${b}_${S}`,w=`${S}_${b}`;w in u&&u[w]?(Gr.dot(u[w].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(A.x,A.y,A.z)),u[w]=null):x in u||(u[x]={index0:h[v],index1:h[_],normal:Gr.clone()})}}for(const m in u)if(u[m]){const{index0:p,index1:g}=u[m];ks.fromBufferAttribute(o,p),Ns.fromBufferAttribute(o,g),d.push(ks.x,ks.y,ks.z),d.push(Ns.x,Ns.y,Ns.z)}this.setAttribute("position",new Qt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class $s extends oo{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new oo().fromJSON(i))}return this}}const h0={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=mc(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,f,u,d;if(n&&(r=m0(s,t,r,e)),s.length>80*e){o=h=s[0],l=c=s[1];for(let m=e;m<i;m+=e)f=s[m],u=s[m+1],f<o&&(o=f),u<l&&(l=u),f>h&&(h=f),u>c&&(c=u);d=Math.max(h-o,c-l),d=d!==0?32767/d:0}return cs(r,a,e,o,l,d,0),a}};function mc(s,t,e,n,i){let r,a;if(i===E0(s,t,e,n)>0)for(r=t;r<e;r+=n)a=ll(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=ll(r,s[r],s[r+1],a);return a&&nr(a,a.next)&&(us(a),a=a.next),a}function Qn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(nr(e,e.next)||ne(e.prev,e,e.next)===0)){if(us(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cs(s,t,e,n,i,r,a){if(!s)return;!a&&r&&M0(s,n,i,r);let o=s,l,h;for(;s.prev!==s.next;){if(l=s.prev,h=s.next,r?f0(s,n,i,r):u0(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(h.i/e|0),us(s),s=h.next,o=h.next;continue}if(s=h,s===o){a?a===1?(s=d0(Qn(s),t,e),cs(s,t,e,n,i,r,2)):a===2&&p0(s,t,e,n,i,r):cs(Qn(s),t,e,n,i,r,1);break}}}function u0(s){const t=s.prev,e=s,n=s.next;if(ne(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=i<r?i<a?i:a:r<a?r:a,f=o<l?o<h?o:h:l<h?l:h,u=i>r?i>a?i:a:r>a?r:a,d=o>l?o>h?o:h:l>h?l:h;let m=n.next;for(;m!==t;){if(m.x>=c&&m.x<=u&&m.y>=f&&m.y<=d&&Mi(i,o,r,l,a,h,m.x,m.y)&&ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function f0(s,t,e,n){const i=s.prev,r=s,a=s.next;if(ne(i,r,a)>=0)return!1;const o=i.x,l=r.x,h=a.x,c=i.y,f=r.y,u=a.y,d=o<l?o<h?o:h:l<h?l:h,m=c<f?c<u?c:u:f<u?f:u,p=o>l?o>h?o:h:l>h?l:h,g=c>f?c>u?c:u:f>u?f:u,y=ao(d,m,t,e,n),v=ao(p,g,t,e,n);let _=s.prevZ,b=s.nextZ;for(;_&&_.z>=y&&b&&b.z<=v;){if(_.x>=d&&_.x<=p&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Mi(o,c,l,f,h,u,_.x,_.y)&&ne(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=d&&b.x<=p&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&Mi(o,c,l,f,h,u,b.x,b.y)&&ne(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=y;){if(_.x>=d&&_.x<=p&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Mi(o,c,l,f,h,u,_.x,_.y)&&ne(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=v;){if(b.x>=d&&b.x<=p&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&Mi(o,c,l,f,h,u,b.x,b.y)&&ne(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function d0(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!nr(i,r)&&gc(i,n,n.next,r)&&hs(i,r)&&hs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),us(n),us(n.next),n=s=r),n=n.next}while(n!==s);return Qn(n)}function p0(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&w0(a,o)){let l=xc(a,o);a=Qn(a,a.next),l=Qn(l,l.next),cs(a,t,e,n,i,r,0),cs(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function m0(s,t,e,n){const i=[];let r,a,o,l,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,h=mc(s,o,l,n,!1),h===h.next&&(h.steiner=!0),i.push(b0(h));for(i.sort(g0),r=0;r<i.length;r++)e=x0(i[r],e);return e}function g0(s,t){return s.x-t.x}function x0(s,t){const e=_0(s,t);if(!e)return t;const n=xc(e,s);return Qn(n,n.next),Qn(e,e.next)}function _0(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,h=i.y;let c=1/0,f;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Mi(a<h?r:n,a,l,h,a<h?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),hs(e,s)&&(f<c||f===c&&(e.x>i.x||e.x===i.x&&v0(i,e)))&&(i=e,c=f)),e=e.next;while(e!==o);return i}function v0(s,t){return ne(s.prev,s,t.prev)<0&&ne(t.next,s,s.next)<0}function M0(s,t,e,n){let i=s;do i.z===0&&(i.z=ao(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,y0(i)}function y0(s){let t,e,n,i,r,a,o,l,h=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,h*=2}while(a>1);return s}function ao(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function b0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Mi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function w0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!S0(s,t)&&(hs(s,t)&&hs(t,s)&&T0(s,t)&&(ne(s.prev,s,t.prev)||ne(s,t.prev,t))||nr(s,t)&&ne(s.prev,s,s.next)>0&&ne(t.prev,t,t.next)>0)}function ne(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function nr(s,t){return s.x===t.x&&s.y===t.y}function gc(s,t,e,n){const i=Us(ne(s,t,e)),r=Us(ne(s,t,n)),a=Us(ne(e,n,s)),o=Us(ne(e,n,t));return!!(i!==r&&a!==o||i===0&&Os(s,e,t)||r===0&&Os(s,n,t)||a===0&&Os(e,s,n)||o===0&&Os(e,t,n))}function Os(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Us(s){return s>0?1:s<0?-1:0}function S0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&gc(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function hs(s,t){return ne(s.prev,s,s.next)<0?ne(s,t,s.next)>=0&&ne(s,s.prev,t)>=0:ne(s,t,s.prev)<0||ne(s,s.next,t)<0}function T0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function xc(s,t){const e=new lo(s.i,s.x,s.y),n=new lo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ll(s,t,e,n){const i=new lo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function us(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function E0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Qi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Qi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];cl(t),hl(n,t);let a=t.length;e.forEach(cl);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,hl(n,e[l]);const o=h0.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function cl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function hl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ts extends ye{constructor(t=new $s([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];a(h)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const y=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:A0;let _,b=!1,S,C,A,x;y&&(_=y.getSpacedPoints(c),b=!0,u=!1,S=y.computeFrenetFrames(c,!1),C=new U,A=new U,x=new U),u||(g=0,d=0,m=0,p=0);const w=o.extractPoints(h);let R=w.shape;const N=w.holes;if(!Qi.isClockWise(R)){R=R.reverse();for(let Y=0,Z=N.length;Y<Z;Y++){const rt=N[Y];Qi.isClockWise(rt)&&(N[Y]=rt.reverse())}}const L=Qi.triangulateShape(R,N),T=R;for(let Y=0,Z=N.length;Y<Z;Y++){const rt=N[Y];R=R.concat(rt)}function z(Y,Z,rt){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(Z,rt)}const M=R.length,F=L.length;function O(Y,Z,rt){let ht,lt,yt;const St=Y.x-Z.x,Lt=Y.y-Z.y,Nt=rt.x-Y.x,kt=rt.y-Y.y,k=St*St+Lt*Lt,D=St*kt-Lt*Nt;if(Math.abs(D)>Number.EPSILON){const st=Math.sqrt(k),pt=Math.sqrt(Nt*Nt+kt*kt),mt=Z.x-Lt/st,xt=Z.y+St/st,wt=rt.x-kt/pt,G=rt.y+Nt/pt,J=((wt-mt)*kt-(G-xt)*Nt)/(St*kt-Lt*Nt);ht=mt+St*J-Y.x,lt=xt+Lt*J-Y.y;const vt=ht*ht+lt*lt;if(vt<=2)return new ft(ht,lt);yt=Math.sqrt(vt/2)}else{let st=!1;St>Number.EPSILON?Nt>Number.EPSILON&&(st=!0):St<-Number.EPSILON?Nt<-Number.EPSILON&&(st=!0):Math.sign(Lt)===Math.sign(kt)&&(st=!0),st?(ht=-Lt,lt=St,yt=Math.sqrt(k)):(ht=St,lt=Lt,yt=Math.sqrt(k/2))}return new ft(ht/yt,lt/yt)}const E=[];for(let Y=0,Z=T.length,rt=Z-1,ht=Y+1;Y<Z;Y++,rt++,ht++)rt===Z&&(rt=0),ht===Z&&(ht=0),E[Y]=O(T[Y],T[rt],T[ht]);const V=[];let W,B=E.concat();for(let Y=0,Z=N.length;Y<Z;Y++){const rt=N[Y];W=[];for(let ht=0,lt=rt.length,yt=lt-1,St=ht+1;ht<lt;ht++,yt++,St++)yt===lt&&(yt=0),St===lt&&(St=0),W[ht]=O(rt[ht],rt[yt],rt[St]);V.push(W),B=B.concat(W)}for(let Y=0;Y<g;Y++){const Z=Y/g,rt=d*Math.cos(Z*Math.PI/2),ht=m*Math.sin(Z*Math.PI/2)+p;for(let lt=0,yt=T.length;lt<yt;lt++){const St=z(T[lt],E[lt],ht);it(St.x,St.y,-rt)}for(let lt=0,yt=N.length;lt<yt;lt++){const St=N[lt];W=V[lt];for(let Lt=0,Nt=St.length;Lt<Nt;Lt++){const kt=z(St[Lt],W[Lt],ht);it(kt.x,kt.y,-rt)}}}const j=m+p;for(let Y=0;Y<M;Y++){const Z=u?z(R[Y],B[Y],j):R[Y];b?(A.copy(S.normals[0]).multiplyScalar(Z.x),C.copy(S.binormals[0]).multiplyScalar(Z.y),x.copy(_[0]).add(A).add(C),it(x.x,x.y,x.z)):it(Z.x,Z.y,0)}for(let Y=1;Y<=c;Y++)for(let Z=0;Z<M;Z++){const rt=u?z(R[Z],B[Z],j):R[Z];b?(A.copy(S.normals[Y]).multiplyScalar(rt.x),C.copy(S.binormals[Y]).multiplyScalar(rt.y),x.copy(_[Y]).add(A).add(C),it(x.x,x.y,x.z)):it(rt.x,rt.y,f/c*Y)}for(let Y=g-1;Y>=0;Y--){const Z=Y/g,rt=d*Math.cos(Z*Math.PI/2),ht=m*Math.sin(Z*Math.PI/2)+p;for(let lt=0,yt=T.length;lt<yt;lt++){const St=z(T[lt],E[lt],ht);it(St.x,St.y,f+rt)}for(let lt=0,yt=N.length;lt<yt;lt++){const St=N[lt];W=V[lt];for(let Lt=0,Nt=St.length;Lt<Nt;Lt++){const kt=z(St[Lt],W[Lt],ht);b?it(kt.x,kt.y+_[c-1].y,_[c-1].x+rt):it(kt.x,kt.y,f+rt)}}}X(),H();function X(){const Y=i.length/3;if(u){let Z=0,rt=M*Z;for(let ht=0;ht<F;ht++){const lt=L[ht];et(lt[2]+rt,lt[1]+rt,lt[0]+rt)}Z=c+g*2,rt=M*Z;for(let ht=0;ht<F;ht++){const lt=L[ht];et(lt[0]+rt,lt[1]+rt,lt[2]+rt)}}else{for(let Z=0;Z<F;Z++){const rt=L[Z];et(rt[2],rt[1],rt[0])}for(let Z=0;Z<F;Z++){const rt=L[Z];et(rt[0]+M*c,rt[1]+M*c,rt[2]+M*c)}}n.addGroup(Y,i.length/3-Y,0)}function H(){const Y=i.length/3;let Z=0;$(T,Z),Z+=T.length;for(let rt=0,ht=N.length;rt<ht;rt++){const lt=N[rt];$(lt,Z),Z+=lt.length}n.addGroup(Y,i.length/3-Y,1)}function $(Y,Z){let rt=Y.length;for(;--rt>=0;){const ht=rt;let lt=rt-1;lt<0&&(lt=Y.length-1);for(let yt=0,St=c+g*2;yt<St;yt++){const Lt=M*yt,Nt=M*(yt+1),kt=Z+ht+Lt,k=Z+lt+Lt,D=Z+lt+Nt,st=Z+ht+Nt;nt(kt,k,D,st)}}}function it(Y,Z,rt){l.push(Y),l.push(Z),l.push(rt)}function et(Y,Z,rt){Q(Y),Q(Z),Q(rt);const ht=i.length/3,lt=v.generateTopUV(n,i,ht-3,ht-2,ht-1);ut(lt[0]),ut(lt[1]),ut(lt[2])}function nt(Y,Z,rt,ht){Q(Y),Q(Z),Q(ht),Q(Z),Q(rt),Q(ht);const lt=i.length/3,yt=v.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);ut(yt[0]),ut(yt[1]),ut(yt[3]),ut(yt[1]),ut(yt[2]),ut(yt[3])}function Q(Y){i.push(l[Y*3+0]),i.push(l[Y*3+1]),i.push(l[Y*3+2])}function ut(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return C0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new pc[i.type]().fromJSON(i)),new ts(n,t.options)}}const A0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[i*3],c=t[i*3+1];return[new ft(r,a),new ft(o,l),new ft(h,c)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],m=t[i*3+2],p=t[r*3],g=t[r*3+1],y=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new ft(a,1-l),new ft(h,1-f),new ft(u,1-m),new ft(p,1-y)]:[new ft(o,1-l),new ft(c,1-f),new ft(d,1-m),new ft(g,1-y)]}};function C0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ko extends zo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ko(t.radius,t.detail)}}class No extends ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],f=new U,u=new U,d=[],m=[],p=[],g=[];for(let y=0;y<=n;y++){const v=[],_=y/n;let b=0;y==0&&a==0?b=.5/e:y==n&&l==Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){const C=S/e;f.x=-t*Math.cos(i+C*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(i+C*r)*Math.sin(a+_*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),p.push(u.x,u.y,u.z),g.push(C+b,1-_),v.push(h++)}c.push(v)}for(let y=0;y<n;y++)for(let v=0;v<e;v++){const _=c[y][v+1],b=c[y][v],S=c[y+1][v],C=c[y+1][v+1];(y!==0||a>0)&&d.push(_,b,C),(y!==n-1||l<Math.PI)&&d.push(b,S,C)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ti extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class L0 extends Ti{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._sheen=0,this._clearcoat=0,this._iridescence=0,this._transmission=0,this.setValues(t)}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class P0 extends ni{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vo,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}const Zs={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class R0{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){const f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){const d=h[f],m=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null}}}const D0=new R0;class Fo{constructor(t){this.manager=t!==void 0?t:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}const mn={};class I0 extends Error{constructor(t,e){super(t),this.response=e}}class Nx extends Fo{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Zs.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(mn[t]!==void 0){mn[t].push({onLoad:e,onProgress:n,onError:i});return}mn[t]=[],mn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const c=mn[t],f=h.body.getReader(),u=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),d=u?parseInt(u):0,m=d!==0;let p=0;const g=new ReadableStream({start(y){v();function v(){f.read().then(({done:_,value:b})=>{if(_)y.close();else{p+=b.byteLength;const S=new ProgressEvent("progress",{lengthComputable:m,loaded:p,total:d});for(let C=0,A=c.length;C<A;C++){const x=c[C];x.onProgress&&x.onProgress(S)}y.enqueue(b),v()}})}}});return new Response(g)}else throw new I0(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o===void 0)return h.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return h.arrayBuffer().then(m=>d.decode(m))}}}).then(h=>{Zs.add(t,h);const c=mn[t];delete mn[t];for(let f=0,u=c.length;f<u;f++){const d=c[f];d.onLoad&&d.onLoad(h)}}).catch(h=>{const c=mn[t];if(c===void 0)throw this.manager.itemError(t),h;delete mn[t];for(let f=0,u=c.length;f<u;f++){const d=c[f];d.onError&&d.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class z0 extends Fo{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Zs.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=as("img");function l(){c(),Zs.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(f){c(),i&&i(f),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class k0 extends Fo{constructor(t){super(t)}load(t,e,n,i){const r=new Me,a=new z0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Oo extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class N0 extends Oo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vr=new Kt,ul=new U,fl=new U;class _c{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new So,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(ul),fl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fl),e.updateMatrixWorld(),Vr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const dl=new Kt,Bi=new U,Hr=new U;class F0 extends _c{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Bi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bi),Hr.copy(n.position),Hr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hr),n.updateMatrixWorld(),i.makeTranslation(-Bi.x,-Bi.y,-Bi.z),dl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl)}}class vc extends Oo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new F0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class O0 extends _c{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class U0 extends Oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new O0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class B0{constructor(t,e,n=0,i=1/0){this.ray=new bo(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return co(t,this,n,e),n.sort(pl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)co(t[i],this,n,e);return n.sort(pl),n}}function pl(s,t){return s.distance-t.distance}function co(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){const i=s.children;for(let r=0,a=i.length;r<a;r++)co(i[r],t,e,!0)}}class ml{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const gl=new U,Bs=new U;class Fx{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){gl.subVectors(t,this.start),Bs.subVectors(this.end,this.start);const n=Bs.dot(Bs);let r=Bs.dot(gl)/n;return e&&(r=le(r,0,1)),r}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const vn=G0();function G0(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const h=l-127;h<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,i[l]=-h-1,i[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,i[l]=13,i[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(h&8388608);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function V0(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=le(s,-65504,65504),vn.floatView[0]=s;const t=vn.uint32View[0],e=t>>23&511;return vn.baseTable[e]+((t&8388607)>>vn.shiftTable[e])}function H0(s){const t=s>>10;return vn.uint32View[0]=vn.mantissaTable[vn.offsetTable[t]+(s&1023)]+vn.exponentTable[t],vn.floatView[0]}const Ox={toHalfFloat:V0,fromHalfFloat:H0};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mo);const xl={type:"change"},Wr={type:"start"},_l={type:"end"};class W0 extends ti{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ii.ROTATE,MIDDLE:ii.DOLLY,RIGHT:ii.PAN},this.touches={ONE:si.ROTATE,TWO:si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(G){G.addEventListener("keydown",kt),this._domElementKeyEvents=G},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",kt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(xl),n.update(),r=i.NONE},this.update=function(){const G=new U,J=new Kn().setFromUnitVectors(t.up,new U(0,1,0)),vt=J.clone().invert(),gt=new U,Tt=new Kn,Pt=2*Math.PI;return function(){const Bt=n.object.position;G.copy(Bt).sub(n.target),G.applyQuaternion(J),o.setFromVector3(G),n.autoRotate&&r===i.NONE&&w(A()),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Ft=n.minAzimuthAngle,Wt=n.maxAzimuthAngle;return isFinite(Ft)&&isFinite(Wt)&&(Ft<-Math.PI?Ft+=Pt:Ft>Math.PI&&(Ft-=Pt),Wt<-Math.PI?Wt+=Pt:Wt>Math.PI&&(Wt-=Pt),Ft<=Wt?o.theta=Math.max(Ft,Math.min(Wt,o.theta)):o.theta=o.theta>(Ft+Wt)/2?Math.max(Ft,o.theta):Math.min(Wt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),o.radius*=h,o.radius=Math.max(n.minDistance,Math.min(n.maxDistance,o.radius)),n.enableDamping===!0?n.target.addScaledVector(c,n.dampingFactor):n.target.add(c),G.setFromSpherical(o),G.applyQuaternion(vt),Bt.copy(n.target).add(G),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,c.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),c.set(0,0,0)),h=1,f||gt.distanceToSquared(n.object.position)>a||8*(1-Tt.dot(n.object.quaternion))>a?(n.dispatchEvent(xl),gt.copy(n.object.position),Tt.copy(n.object.quaternion),f=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",st),n.domElement.removeEventListener("pointerdown",rt),n.domElement.removeEventListener("pointercancel",yt),n.domElement.removeEventListener("wheel",Nt),n.domElement.removeEventListener("pointermove",ht),n.domElement.removeEventListener("pointerup",lt),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",kt),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const a=1e-6,o=new ml,l=new ml;let h=1;const c=new U;let f=!1;const u=new ft,d=new ft,m=new ft,p=new ft,g=new ft,y=new ft,v=new ft,_=new ft,b=new ft,S=[],C={};function A(){return 2*Math.PI/60/60*n.autoRotateSpeed}function x(){return Math.pow(.95,n.zoomSpeed)}function w(G){l.theta-=G}function R(G){l.phi-=G}const N=function(){const G=new U;return function(vt,gt){G.setFromMatrixColumn(gt,0),G.multiplyScalar(-vt),c.add(G)}}(),P=function(){const G=new U;return function(vt,gt){n.screenSpacePanning===!0?G.setFromMatrixColumn(gt,1):(G.setFromMatrixColumn(gt,0),G.crossVectors(n.object.up,G)),G.multiplyScalar(vt),c.add(G)}}(),L=function(){const G=new U;return function(vt,gt){const Tt=n.domElement;if(n.object.isPerspectiveCamera){const Pt=n.object.position;G.copy(Pt).sub(n.target);let At=G.length();At*=Math.tan(n.object.fov/2*Math.PI/180),N(2*vt*At/Tt.clientHeight,n.object.matrix),P(2*gt*At/Tt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(N(vt*(n.object.right-n.object.left)/n.object.zoom/Tt.clientWidth,n.object.matrix),P(gt*(n.object.top-n.object.bottom)/n.object.zoom/Tt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function T(G){n.object.isPerspectiveCamera?h/=G:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*G)),n.object.updateProjectionMatrix(),f=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function z(G){n.object.isPerspectiveCamera?h*=G:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/G)),n.object.updateProjectionMatrix(),f=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function M(G){u.set(G.clientX,G.clientY)}function F(G){v.set(G.clientX,G.clientY)}function O(G){p.set(G.clientX,G.clientY)}function E(G){d.set(G.clientX,G.clientY),m.subVectors(d,u).multiplyScalar(n.rotateSpeed);const J=n.domElement;w(2*Math.PI*m.x/J.clientHeight),R(2*Math.PI*m.y/J.clientHeight),u.copy(d),n.update()}function V(G){_.set(G.clientX,G.clientY),b.subVectors(_,v),b.y>0?T(x()):b.y<0&&z(x()),v.copy(_),n.update()}function W(G){g.set(G.clientX,G.clientY),y.subVectors(g,p).multiplyScalar(n.panSpeed),L(y.x,y.y),p.copy(g),n.update()}function B(G){G.deltaY<0?z(x()):G.deltaY>0&&T(x()),n.update()}function j(G){let J=!1;switch(G.code){case n.keys.UP:G.ctrlKey||G.metaKey||G.shiftKey?R(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):L(0,n.keyPanSpeed),J=!0;break;case n.keys.BOTTOM:G.ctrlKey||G.metaKey||G.shiftKey?R(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):L(0,-n.keyPanSpeed),J=!0;break;case n.keys.LEFT:G.ctrlKey||G.metaKey||G.shiftKey?w(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):L(n.keyPanSpeed,0),J=!0;break;case n.keys.RIGHT:G.ctrlKey||G.metaKey||G.shiftKey?w(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):L(-n.keyPanSpeed,0),J=!0;break}J&&(G.preventDefault(),n.update())}function X(){if(S.length===1)u.set(S[0].pageX,S[0].pageY);else{const G=.5*(S[0].pageX+S[1].pageX),J=.5*(S[0].pageY+S[1].pageY);u.set(G,J)}}function H(){if(S.length===1)p.set(S[0].pageX,S[0].pageY);else{const G=.5*(S[0].pageX+S[1].pageX),J=.5*(S[0].pageY+S[1].pageY);p.set(G,J)}}function $(){const G=S[0].pageX-S[1].pageX,J=S[0].pageY-S[1].pageY,vt=Math.sqrt(G*G+J*J);v.set(0,vt)}function it(){n.enableZoom&&$(),n.enablePan&&H()}function et(){n.enableZoom&&$(),n.enableRotate&&X()}function nt(G){if(S.length==1)d.set(G.pageX,G.pageY);else{const vt=wt(G),gt=.5*(G.pageX+vt.x),Tt=.5*(G.pageY+vt.y);d.set(gt,Tt)}m.subVectors(d,u).multiplyScalar(n.rotateSpeed);const J=n.domElement;w(2*Math.PI*m.x/J.clientHeight),R(2*Math.PI*m.y/J.clientHeight),u.copy(d)}function Q(G){if(S.length===1)g.set(G.pageX,G.pageY);else{const J=wt(G),vt=.5*(G.pageX+J.x),gt=.5*(G.pageY+J.y);g.set(vt,gt)}y.subVectors(g,p).multiplyScalar(n.panSpeed),L(y.x,y.y),p.copy(g)}function ut(G){const J=wt(G),vt=G.pageX-J.x,gt=G.pageY-J.y,Tt=Math.sqrt(vt*vt+gt*gt);_.set(0,Tt),b.set(0,Math.pow(_.y/v.y,n.zoomSpeed)),T(b.y),v.copy(_)}function Y(G){n.enableZoom&&ut(G),n.enablePan&&Q(G)}function Z(G){n.enableZoom&&ut(G),n.enableRotate&&nt(G)}function rt(G){n.enabled!==!1&&(S.length===0&&(n.domElement.setPointerCapture(G.pointerId),n.domElement.addEventListener("pointermove",ht),n.domElement.addEventListener("pointerup",lt)),pt(G),G.pointerType==="touch"?k(G):St(G))}function ht(G){n.enabled!==!1&&(G.pointerType==="touch"?D(G):Lt(G))}function lt(G){mt(G),S.length===0&&(n.domElement.releasePointerCapture(G.pointerId),n.domElement.removeEventListener("pointermove",ht),n.domElement.removeEventListener("pointerup",lt)),n.dispatchEvent(_l),r=i.NONE}function yt(G){mt(G)}function St(G){let J;switch(G.button){case 0:J=n.mouseButtons.LEFT;break;case 1:J=n.mouseButtons.MIDDLE;break;case 2:J=n.mouseButtons.RIGHT;break;default:J=-1}switch(J){case ii.DOLLY:if(n.enableZoom===!1)return;F(G),r=i.DOLLY;break;case ii.ROTATE:if(G.ctrlKey||G.metaKey||G.shiftKey){if(n.enablePan===!1)return;O(G),r=i.PAN}else{if(n.enableRotate===!1)return;M(G),r=i.ROTATE}break;case ii.PAN:if(G.ctrlKey||G.metaKey||G.shiftKey){if(n.enableRotate===!1)return;M(G),r=i.ROTATE}else{if(n.enablePan===!1)return;O(G),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Wr)}function Lt(G){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;E(G);break;case i.DOLLY:if(n.enableZoom===!1)return;V(G);break;case i.PAN:if(n.enablePan===!1)return;W(G);break}}function Nt(G){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(G.preventDefault(),n.dispatchEvent(Wr),B(G),n.dispatchEvent(_l))}function kt(G){n.enabled===!1||n.enablePan===!1||j(G)}function k(G){switch(xt(G),S.length){case 1:switch(n.touches.ONE){case si.ROTATE:if(n.enableRotate===!1)return;X(),r=i.TOUCH_ROTATE;break;case si.PAN:if(n.enablePan===!1)return;H(),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case si.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;it(),r=i.TOUCH_DOLLY_PAN;break;case si.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;et(),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Wr)}function D(G){switch(xt(G),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;nt(G),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;Q(G),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Y(G),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Z(G),n.update();break;default:r=i.NONE}}function st(G){n.enabled!==!1&&G.preventDefault()}function pt(G){S.push(G)}function mt(G){delete C[G.pointerId];for(let J=0;J<S.length;J++)if(S[J].pointerId==G.pointerId){S.splice(J,1);return}}function xt(G){let J=C[G.pointerId];J===void 0&&(J=new ft,C[G.pointerId]=J),J.set(G.pageX,G.pageY)}function wt(G){const J=G.pointerId===S[0].pointerId?S[1]:S[0];return C[J.pointerId]}n.domElement.addEventListener("contextmenu",st),n.domElement.addEventListener("pointerdown",rt),n.domElement.addEventListener("pointercancel",yt),n.domElement.addEventListener("wheel",Nt,{passive:!1}),this.update()}}class X0 extends cc{constructor(){super();const t=new Ke;t.deleteAttribute("uv");const e=new Ti({side:Pe}),n=new Ti,i=new vc(16777215,5,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Jt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Jt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Jt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const h=new Jt(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);const c=new Jt(t,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);const f=new Jt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const u=new Jt(t,_i(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const d=new Jt(t,_i(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const m=new Jt(t,_i(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const p=new Jt(t,_i(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const g=new Jt(t,_i(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const y=new Jt(t,_i(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function _i(s){const t=new ds;return t.color.setScalar(s),t}class q0{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const j0=new To(-1,1,1,-1,0,1),Uo=new ye;Uo.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3));Uo.setAttribute("uv",new Qt([0,2,0,0,2,0],2));class Mc{constructor(t){this._mesh=new Jt(Uo,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,j0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class $0{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}dot4(t,e,n,i,r){return t[0]*e+t[1]*n+t[2]*i+t[3]*r}noise(t,e){let n,i,r;const a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),h=Math.floor(e+o),c=(3-Math.sqrt(3))/6,f=(l+h)*c,u=l-f,d=h-f,m=t-u,p=e-d;let g,y;m>p?(g=1,y=0):(g=0,y=1);const v=m-g+c,_=p-y+c,b=m-1+2*c,S=p-1+2*c,C=l&255,A=h&255,x=this.perm[C+this.perm[A]]%12,w=this.perm[C+g+this.perm[A+y]]%12,R=this.perm[C+1+this.perm[A+1]]%12;let N=.5-m*m-p*p;N<0?n=0:(N*=N,n=N*N*this.dot(this.grad3[x],m,p));let P=.5-v*v-_*_;P<0?i=0:(P*=P,i=P*P*this.dot(this.grad3[w],v,_));let L=.5-b*b-S*S;return L<0?r=0:(L*=L,r=L*L*this.dot(this.grad3[R],b,S)),70*(n+i+r)}noise3d(t,e,n){let i,r,a,o;const h=(t+e+n)*.3333333333333333,c=Math.floor(t+h),f=Math.floor(e+h),u=Math.floor(n+h),d=1/6,m=(c+f+u)*d,p=c-m,g=f-m,y=u-m,v=t-p,_=e-g,b=n-y;let S,C,A,x,w,R;v>=_?_>=b?(S=1,C=0,A=0,x=1,w=1,R=0):v>=b?(S=1,C=0,A=0,x=1,w=0,R=1):(S=0,C=0,A=1,x=1,w=0,R=1):_<b?(S=0,C=0,A=1,x=0,w=1,R=1):v<b?(S=0,C=1,A=0,x=0,w=1,R=1):(S=0,C=1,A=0,x=1,w=1,R=0);const N=v-S+d,P=_-C+d,L=b-A+d,T=v-x+2*d,z=_-w+2*d,M=b-R+2*d,F=v-1+3*d,O=_-1+3*d,E=b-1+3*d,V=c&255,W=f&255,B=u&255,j=this.perm[V+this.perm[W+this.perm[B]]]%12,X=this.perm[V+S+this.perm[W+C+this.perm[B+A]]]%12,H=this.perm[V+x+this.perm[W+w+this.perm[B+R]]]%12,$=this.perm[V+1+this.perm[W+1+this.perm[B+1]]]%12;let it=.6-v*v-_*_-b*b;it<0?i=0:(it*=it,i=it*it*this.dot3(this.grad3[j],v,_,b));let et=.6-N*N-P*P-L*L;et<0?r=0:(et*=et,r=et*et*this.dot3(this.grad3[X],N,P,L));let nt=.6-T*T-z*z-M*M;nt<0?a=0:(nt*=nt,a=nt*nt*this.dot3(this.grad3[H],T,z,M));let Q=.6-F*F-O*O-E*E;return Q<0?o=0:(Q*=Q,o=Q*Q*this.dot3(this.grad3[$],F,O,E)),32*(i+r+a+o)}noise4d(t,e,n,i){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let c,f,u,d,m;const p=(t+e+n+i)*l,g=Math.floor(t+p),y=Math.floor(e+p),v=Math.floor(n+p),_=Math.floor(i+p),b=(g+y+v+_)*h,S=g-b,C=y-b,A=v-b,x=_-b,w=t-S,R=e-C,N=n-A,P=i-x,L=w>R?32:0,T=w>N?16:0,z=R>N?8:0,M=w>P?4:0,F=R>P?2:0,O=N>P?1:0,E=L+T+z+M+F+O,V=a[E][0]>=3?1:0,W=a[E][1]>=3?1:0,B=a[E][2]>=3?1:0,j=a[E][3]>=3?1:0,X=a[E][0]>=2?1:0,H=a[E][1]>=2?1:0,$=a[E][2]>=2?1:0,it=a[E][3]>=2?1:0,et=a[E][0]>=1?1:0,nt=a[E][1]>=1?1:0,Q=a[E][2]>=1?1:0,ut=a[E][3]>=1?1:0,Y=w-V+h,Z=R-W+h,rt=N-B+h,ht=P-j+h,lt=w-X+2*h,yt=R-H+2*h,St=N-$+2*h,Lt=P-it+2*h,Nt=w-et+3*h,kt=R-nt+3*h,k=N-Q+3*h,D=P-ut+3*h,st=w-1+4*h,pt=R-1+4*h,mt=N-1+4*h,xt=P-1+4*h,wt=g&255,G=y&255,J=v&255,vt=_&255,gt=o[wt+o[G+o[J+o[vt]]]]%32,Tt=o[wt+V+o[G+W+o[J+B+o[vt+j]]]]%32,Pt=o[wt+X+o[G+H+o[J+$+o[vt+it]]]]%32,At=o[wt+et+o[G+nt+o[J+Q+o[vt+ut]]]]%32,Bt=o[wt+1+o[G+1+o[J+1+o[vt+1]]]]%32;let Ft=.6-w*w-R*R-N*N-P*P;Ft<0?c=0:(Ft*=Ft,c=Ft*Ft*this.dot4(r[gt],w,R,N,P));let Wt=.6-Y*Y-Z*Z-rt*rt-ht*ht;Wt<0?f=0:(Wt*=Wt,f=Wt*Wt*this.dot4(r[Tt],Y,Z,rt,ht));let q=.6-lt*lt-yt*yt-St*St-Lt*Lt;q<0?u=0:(q*=q,u=q*q*this.dot4(r[Pt],lt,yt,St,Lt));let ot=.6-Nt*Nt-kt*kt-k*k-D*D;ot<0?d=0:(ot*=ot,d=ot*ot*this.dot4(r[At],Nt,kt,k,D));let dt=.6-st*st-pt*pt-mt*mt-xt*xt;return dt<0?m=0:(dt*=dt,m=dt*dt*this.dot4(r[Bt],st,pt,mt,xt)),27*(c+f+u+d+m)}}const Gs={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new ft},cameraProjectionMatrix:{value:new Kt},cameraInverseProjectionMatrix:{value:new Kt},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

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

		}`},Vs={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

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

		}`},Hs={uniforms:{tDiffuse:{value:null},resolution:{value:new ft}},vertexShader:`varying vec2 vUv;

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

		}`},Xr={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class xn extends q0{constructor(t,e,n,i){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=e,this.scene=t,this.kernelRadius=8,this.kernelSize=32,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=new Map,this.generateSampleKernel(),this.generateRandomKernelRotations();const r=new lc;r.format=Jn,r.type=jn,this.beautyRenderTarget=new We(this.width,this.height),this.normalRenderTarget=new We(this.width,this.height,{minFilter:ce,magFilter:ce,depthTexture:r}),this.ssaoRenderTarget=new We(this.width,this.height),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new He({defines:Object.assign({},Gs.defines),uniforms:ji.clone(Gs.uniforms),vertexShader:Gs.vertexShader,fragmentShader:Gs.fragmentShader,blending:ve}),this.ssaoMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new P0,this.normalMaterial.blending=ve,this.blurMaterial=new He({defines:Object.assign({},Hs.defines),uniforms:ji.clone(Hs.uniforms),vertexShader:Hs.vertexShader,fragmentShader:Hs.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new He({defines:Object.assign({},Vs.defines),uniforms:ji.clone(Vs.uniforms),vertexShader:Vs.vertexShader,fragmentShader:Vs.fragmentShader,blending:ve}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new He({uniforms:ji.clone(Xr.uniforms),vertexShader:Xr.vertexShader,fragmentShader:Xr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:_o,blendDst:qs,blendEquation:_n,blendSrcAlpha:Ul,blendDstAlpha:qs,blendEquationAlpha:_n}),this.fsQuad=new Mc(null),this.originalClearColor=new Ht}dispose(){this.beautyRenderTarget.dispose(),this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(t,e){switch(t.capabilities.isWebGL2===!1&&(this.noiseTexture.format=Wl),t.setRenderTarget(this.beautyRenderTarget),t.clear(),t.render(this.scene,this.camera),this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this.renderPass(t,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(t,this.blurMaterial,this.blurRenderTarget),this.output){case xn.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=ve,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=ve,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Beauty:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=ve,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Depth:this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=ve,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=ve,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=xo,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}renderPass(t,e,n,i,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,e,n,i,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,r=e.clearAlpha||r,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,e){this.width=t,this.height=e,this.beautyRenderTarget.setSize(t,e),this.ssaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.blurRenderTarget.setSize(t,e),this.ssaoMaterial.uniforms.resolution.value.set(t,e),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(t,e)}generateSampleKernel(){const t=this.kernelSize,e=this.kernel;for(let n=0;n<t;n++){const i=new U;i.x=Math.random()*2-1,i.y=Math.random()*2-1,i.z=Math.random(),i.normalize();let r=n/t;r=io.lerp(.1,1,r*r),i.multiplyScalar(r),e.push(i)}}generateRandomKernelRotations(){const n=new $0,i=4*4,r=new Float32Array(i);for(let a=0;a<i;a++){const o=Math.random()*2-1,l=Math.random()*2-1,h=0;r[a]=n.noise3d(o,l,h)}this.noiseTexture=new hc(r,4,4,Xl,Pn),this.noiseTexture.wrapS=In,this.noiseTexture.wrapT=In,this.noiseTexture.needsUpdate=!0}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){const i=e.get(n);n.visible=i}),e.clear()}}xn.OUTPUT={Default:0,SSAO:1,Blur:2,Beauty:3,Depth:4,Normal:5};const yc=(s=0)=>{const t=s*Math.PI/180;return[Math.sin(t),-Math.cos(t)]};let Dt=Math.random;function Z0(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const bc=s=>{const t=new hc(new Uint8Array([s,s,s,255]),1,1);return t.needsUpdate=!0,t},wc=bc(255);wc.encoding=Zt;const Y0=bc(128),vl=new WeakMap,Ne={planks:1101,siding:1102,plaster:1103,ground:1104,concrete:1105,woodBoards:1106,tile:1107,plankBump:1108,plankRough:1109,cloth:1110,grain:1111},Ml=1/(8*.303);class Wn{constructor(t){Rt(this,"lib",{});Rt(this,"sidingTex");Rt(this,"sidingMats",new Map);Rt(this,"custom",new Map);Rt(this,"plankTex");Rt(this,"plasterBump");Rt(this,"plankBump");Rt(this,"plankRough");Rt(this,"clothBump");Rt(this,"grainTex");Rt(this,"variantMats",new Map);Rt(this,"photo",null);Rt(this,"tileSet");Rt(this,"plankMats",new Set);Rt(this,"defaults",new Map);this.renderer=t;const e=Wn.std;this.plankTex=this.canvasTex(1024,1024,J0,Ne.planks),this.plankTex.repeat.set(Ml,Ml),this.plankBump=this.linearTex(1024,1024,K0,Ne.plankBump),this.plankRough=this.linearTex(512,512,Q0,Ne.plankRough),this.clothBump=this.linearTex(1024,1024,eg,Ne.cloth),this.clothBump.repeat.set(1/yl,1/yl),this.grainTex=this.canvasTex(256,1024,bl,Ne.grain),this.loadPhotoTextures(),this.sidingTex=this.canvasTex(64,8,sg,Ne.siding);const n=this.plasterBump=this.noiseTex(256,110,150,40,Ne.plaster);this.tileSet={color:this.canvasTex(1024,1024,ng,Ne.tile),bump:this.linearTex(1024,1024,ig,Ne.tile)},n.encoding=an,n.repeat.set(3,3);const i=this.noiseTex(256,218,255,120,Ne.ground);i.repeat.set(20,20);const r=this.noiseTex(256,228,255,80,Ne.concrete);r.repeat.set(2,2);const a=this.canvasTex(256,256,rg,Ne.woodBoards);Object.assign(this.lib,{ext:e(13882835),lining:e(15987180,{roughness:.9,envMapIntensity:.4,bumpMap:this.clothBump,bumpScale:Bn}),floor:this.floorMaterial(12556908,.42),tread:e(11766108,{roughness:.6,map:this.plankTex}),ceil:e(16184817,{roughness:.95}),whiteBoard:e(16184817,{roughness:.95}),roof:e(3948097,{roughness:.6}),found:e(9342860,{map:r}),glass:new Ti({color:10468556,transparent:!0,opacity:.22,roughness:.02,metalness:.25,envMapIntensity:2.2,depthWrite:!1}),frame:e(14606301,{roughness:.5}),frosted:new Ti({color:13622752,transparent:!0,opacity:.45,roughness:.55,metalness:.1,depthWrite:!1}),door:e(6965812,{roughness:.55,map:this.grainTex}),steel:e(3026995,{roughness:.45,metalness:.3}),flatSteel:e(2303015,{roughness:.45,metalness:.35}),white:e(16053490,{roughness:.3}),lamp:new ds({color:16774884}),rug:e(12169635,{roughness:1}),cushion:e(9211782),wood:e(12886650,{roughness:.55,map:this.canvasTex(256,1024,(o,l,h)=>{bl(o,l,h),o.fillStyle="rgba(255,255,255,0.7)",o.fillRect(0,0,l,h)},Ne.grain)}),upholstery:e(9276035,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),upholsteryDark:e(8091761,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),woodExt:e(16777215,{map:a,roughness:.75}),fabric:e(11117722,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),bed:e(15921386,{roughness:.9,bumpMap:this.clothBump,bumpScale:Bn}),black:e(1908256,{roughness:.4}),tile:e(14868182,{roughness:.38}),alu:e(13224909,{roughness:.4,metalness:.4}),concrete:e(11119270,{roughness:.95,map:r}),grass:e(9085548,{roughness:1,map:i}),gravel:e(11770746,{roughness:1,map:i}),asphalt:e(4540493,{roughness:.95,map:i}),road:e(5593181,{roughness:.95,map:i}),leaf:e(6984783),trunk:e(7032633),stainless:e(9409173,{roughness:.25,metalness:.6})}),this.useTile(this.lib.tile)}floorMaterial(t,e){const n=new L0({color:t,map:this.plankTex,bumpMap:this.plankBump,bumpScale:.0016,roughnessMap:this.plankRough,roughness:Math.min(1,e*1.25),clearcoat:.35,clearcoatRoughness:.22,envMapIntensity:.75});return this.plankMats.add(n),this.photo&&this.usePhotoWood(n),n}loadPhotoTextures(){const t=new k0,e="./textures/",n=(i,r)=>t.loadAsync(e+i).then(a=>(a.wrapS=a.wrapT=In,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),a.encoding=r?Zt:an,a));Promise.all([n("tex-wood-color.jpg",!0),n("tex-wood-normal.jpg",!1),n("tex-wood-rough.jpg",!1)]).then(([i,r,a])=>{i.repeat.set(1/3.6,1/3.6),this.photo={woodColor:i,woodNormal:r,woodRough:a},this.plankMats.forEach(o=>this.usePhotoWood(o))}).catch(i=>console.warn("写真の質感を読み込めなかったので、計算で作った模様を使います",i))}usePhotoWood(t){const e=this.photo;Object.assign(t,{map:e.woodColor,normalMap:e.woodNormal,roughnessMap:e.woodRough,bumpMap:null}),t.normalScale.set(.6,.6),t.needsUpdate=!0}useTile(t,e=.3,n=.3){const i=r=>{const a=r.clone();return a.needsUpdate=!0,a.repeat.set(1/(4*e),1/(4*n)),a};Object.assign(t,{map:i(this.tileSet.color),bumpMap:i(this.tileSet.bump),bumpScale:tg,normalMap:null,roughnessMap:null}),t.needsUpdate=!0}evenOut(t){var i,r,a,o;const e=t;if(e.type!=="MeshStandardMaterial"||e.transparent||e.normalMap||e.roughnessMap)return;const n=`${(i=e.map)==null?void 0:i.uuid}|${(r=e.bumpMap)==null?void 0:r.uuid}`;if(e.bumpMap||(e.bumpMap=Y0),!e.map||e.map.userData.blank){let l=vl.get(e);l||vl.set(e,l=wc.clone()),l.userData.blank=!0;for(const h of["repeat","offset","center"])l[h].copy(e.bumpMap[h]);l.rotation=e.bumpMap.rotation,l.wrapS=e.bumpMap.wrapS,l.wrapT=e.bumpMap.wrapT,e.map=l}`${(a=e.map)==null?void 0:a.uuid}|${(o=e.bumpMap)==null?void 0:o.uuid}`!==n&&(e.needsUpdate=!0)}static std(t,e={}){return new Ti(Object.assign({color:t,roughness:.85,metalness:0,envMapIntensity:.3},e))}get(t,e="white"){if(t==null)return this.lib[e];if(typeof t=="string"){const r=this.lib[t];return r||console.warn("未登録の材質:",t),r??this.lib[e]}const n=JSON.stringify(t);let i=this.custom.get(n);return i||(i=Wn.std(t.color,{roughness:t.roughness??.85,metalness:t.metalness??0,side:t.side==="double"?Mn:Sn}),this.custom.set(n,i)),i}siding(t){const e=Math.round(t*20)/20;let n=this.sidingMats.get(e);if(!n){const i=this.sidingTex.clone();i.needsUpdate=!0,i.repeat.set(Math.max(1,e/.42),1),n=Wn.std(this.lib.ext.color.getHex(),{map:i,bumpMap:i,bumpScale:.012,roughness:.55}),this.sidingMats.set(e,n)}return n}sidingWorld(){let t=this.sidingMats.get(-1);if(!t){const e=this.sidingTex.clone();e.needsUpdate=!0,e.wrapS=e.wrapT=In,e.repeat.set(1/.42,1),t=Wn.std(this.lib.ext.color.getHex(),{map:e,bumpMap:e,bumpScale:.012,roughness:.55}),this.sidingMats.set(-1,t)}return t}setCeilingColor(t){this.lib.ceil.color.set(t)}setRoofColor(t){this.lib.roof.color.set(t)}setExteriorColor(t){this.lib.ext.color.set(t),this.sidingMats.forEach(e=>e.color.set(t))}variantMaterial(t,e){let n=this.variantMats.get(t);return n||(n=e.pattern==="planks"?this.floorMaterial(qr(e.color).getHex(),e.roughness??.45):Wn.std(qr(e.color).getHex(),{roughness:e.roughness??.6,envMapIntensity:.5}),this.dress(n,e),this.variantMats.set(t,n)),n}resetLibrary(){for(const[t,e]of this.defaults){const n=this.lib[t];n.color.setHex(e.color),n.roughness=e.roughness,n.bumpMap=e.bumpMap,n.map=e.map,n.needsUpdate=!0,this.evenOut(n)}}applyToLibrary(t,e){const n=this.lib[t];this.defaults.has(t)||this.defaults.set(t,{color:n.color.getHex(),roughness:n.roughness,bumpMap:n.bumpMap,map:n.map}),n.color.copy(qr(e.color)),n.roughness=e.roughness??n.roughness,t==="lining"&&(n.bumpMap=e.pattern==="cloth"?this.clothBump:null,n.bumpScale=Bn,n.normalMap=null),t==="door"&&(n.map=e.pattern==="woodgrain"?this.grainTex:null),n.needsUpdate=!0,this.evenOut(n)}dress(t,e){if(e.pattern!=="planks")if(e.pattern==="tile"){const[n,i]=e.size??[.3,.3];this.useTile(t,n,i)}else e.pattern==="cloth"?(t.bumpMap=this.clothBump,t.bumpScale=Bn):e.pattern==="woodgrain"&&(t.map=this.grainTex)}setFloorColor(t){this.lib.floor.color.set(t)}canvasTex(t,e,n,i){const r=document.createElement("canvas");r.width=t,r.height=e,Dt=Z0(i),n(r.getContext("2d"),t,e),Dt=Math.random;const a=new Lo(r);return a.wrapS=a.wrapT=In,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),a.encoding=Zt,a}linearTex(t,e,n,i){const r=this.canvasTex(t,e,n,i);return r.encoding=an,r}noiseTex(t,e,n,i,r){return this.canvasTex(t,t,(a,o,l)=>{const h=a.createImageData(o,l);for(let c=0;c<o*l;c++){const f=e+Dt()*(n-e);h.data[c*4]=h.data[c*4+1]=h.data[c*4+2]=f,h.data[c*4+3]=255}a.putImageData(h,0,0);for(let c=0;c<i;c++){const f=Dt()*o,u=Dt()*l,d=8+Dt()*o/6,m=Dt()<.5,p=a.createRadialGradient(f,u,0,f,u,d);p.addColorStop(0,m?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"),p.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=p,a.fillRect(f-d,u-d,d*2,d*2)}},r)}}function J0(s){for(let n=0;n<8;n++){let i=-(n*346%800);for(;i<1024;){const r=520+(n*194+i)%360,a=196+Math.floor(Dt()*44);s.fillStyle=`rgb(${a},${a},${a})`,s.fillRect(i,n*128,r,128);for(let o=0;o<26;o++){const l=n*128+4+Dt()*120,h=.03+Dt()*.07;s.strokeStyle=`rgba(60,40,20,${h})`,s.lineWidth=.6+Dt()*1.6,s.beginPath(),s.moveTo(i,l);for(let c=0;c<=r;c+=40)s.lineTo(i+c,l+Math.sin((c+o*37)/(60+o*3))*2.2);s.stroke()}s.fillStyle="rgba(0,0,0,.2)",s.fillRect(i,n*128,3,128),i+=r}s.fillStyle="rgba(0,0,0,.22)",s.fillRect(0,n*128,1024,3)}}function qr(s){return new Ht(s).convertSRGBToLinear()}function Sc(s){for(let n=0;n<8;n++){let i=-(n*346%800);for(;i<1024;){const r=520+(n*194+i)%360;s(i,n*128,r,n),i+=r}}}function K0(s){s.fillStyle="rgb(200,200,200)",s.fillRect(0,0,1024,1024),Sc((t,e,n)=>{for(let i=0;i<18;i++){const r=e+6+Dt()*116;s.strokeStyle=`rgba(0,0,0,${.05+Dt()*.08})`,s.lineWidth=.8+Dt()*1.5,s.beginPath(),s.moveTo(t,r);for(let a=0;a<=n;a+=40)s.lineTo(t+a,r+Math.sin((a+i*41)/(55+i*4))*2);s.stroke()}s.fillStyle="rgb(70,70,70)",s.fillRect(t,e,3,128),s.fillRect(t,e,n,3)})}function Q0(s,t,e){const n=t/1024;s.scale(n,n),Sc((i,r,a)=>{const o=175+Math.floor(Dt()*55);s.fillStyle=`rgb(${o},${o},${o})`,s.fillRect(i,r,a,128);for(let l=0;l<10;l++)s.fillStyle=`rgba(255,255,255,${.04+Dt()*.06})`,s.fillRect(i,r+Dt()*128,a,1+Dt()*2)})}const yl=.3,Bn=9e-4,tg=.0035;function eg(s,t,e){s.fillStyle="rgb(128,128,128)",s.fillRect(0,0,t,e);const n=3;for(let i=0;i<e;i+=n)s.fillStyle=`rgba(255,255,255,${.05+Dt()*.1})`,s.fillRect(0,i,t,1+(Dt()<.15?1:0));for(let i=0;i<t;i+=n)s.fillStyle=`rgba(0,0,0,${.04+Dt()*.09})`,s.fillRect(i,0,1+(Dt()<.15?1:0),e);for(let i=0;i<2600;i++){const r=Dt()*t,a=Dt()*e,o=4+Dt()*18,l=Dt()<.5;s.fillStyle=Dt()<.5?`rgba(255,255,255,${.06+Dt()*.1})`:`rgba(0,0,0,${.06+Dt()*.1})`,s.fillRect(r,a,l?o:1.5,l?1.5:o)}for(let i=0;i<40;i++){const r=Dt()*t,a=Dt()*e,o=40+Dt()*160,l=s.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,Dt()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.05)"),l.addColorStop(1,"rgba(128,128,128,0)"),s.fillStyle=l,s.fillRect(r-o,a-o,o*2,o*2)}}function ng(s,t,e){const i=t/4,r=3;s.fillStyle="rgb(196,194,190)",s.fillRect(0,0,t,e);for(let a=0;a<4;a++)for(let o=0;o<4;o++){const l=o*i+r/2,h=a*i+r/2,c=i-r,f=238+Math.floor((Dt()-.5)*10);s.save(),s.beginPath(),s.rect(l,h,c,c),s.clip(),s.fillStyle=`rgb(${f},${f-1},${f-3})`,s.fillRect(l,h,c,c);for(let u=0;u<14;u++){const d=l+Dt()*c,m=h+Dt()*c,p=20+Dt()*90,g=s.createRadialGradient(d,m,0,d,m,p);g.addColorStop(0,Dt()<.6?"rgba(120,112,100,.045)":"rgba(255,255,255,.07)"),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.fillRect(d-p,m-p,p*2,p*2)}for(let u=0;u<500;u++)s.fillStyle=Dt()<.5?`rgba(90,85,78,${.05+Dt()*.1})`:`rgba(255,255,255,${.1+Dt()*.15})`,s.fillRect(l+Dt()*c,h+Dt()*c,1+Dt()*1.5,1+Dt()*1.5);s.strokeStyle="rgba(0,0,0,.08)",s.lineWidth=2,s.strokeRect(l+1,h+1,c-2,c-2),s.restore()}}function ig(s,t,e){const i=t/4,r=3,a=4;s.fillStyle="rgb(40,40,40)",s.fillRect(0,0,t,e);for(let o=0;o<4;o++)for(let l=0;l<4;l++){const h=l*i+r/2,c=o*i+r/2,f=i-r;for(let u=0;u<=a;u++){const d=Math.round(120+135*u/a);s.fillStyle=`rgb(${d},${d},${d})`,s.fillRect(h+u,c+u,f-2*u,f-2*u)}}}function bl(s,t,e){s.fillStyle="rgb(225,225,225)",s.fillRect(0,0,t,e);for(let n=0;n<70;n++){const i=Dt()*t,r=2+Dt()*6,a=80+Dt()*160;s.strokeStyle=`rgba(60,40,25,${.05+Dt()*.12})`,s.lineWidth=.6+Dt()*2.2,s.beginPath();for(let o=0;o<=e;o+=16)s.lineTo(i+Math.sin(o/a+n)*r,o);s.stroke()}}function sg(s,t,e){s.fillStyle="#fff",s.fillRect(0,0,t,e),s.fillStyle="rgba(0,0,0,.22)",s.fillRect(0,0,3,e),s.fillStyle="rgba(255,255,255,1)",s.fillRect(3,0,2,e),s.fillStyle="rgba(0,0,0,.05)",s.fillRect(32,0,1,e)}function rg(s){for(let t=0;t<8;t++){const e=120+Math.floor(Dt()*40);s.fillStyle=`rgb(${e+60},${e+20},${e-20})`,s.fillRect(0,t*32,256,32),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(0,t*32,256,2),s.fillStyle="rgba(0,0,0,.06)";for(let n=0;n<6;n++)s.fillRect(0,t*32+5+n*4+Dt()*3,256,1)}}const Gi=new U;function Ge(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Gi.copy(t),Gi[n]=0,Gi.normalize();const h=.5*a/(a+o),c=1-Gi.angleTo(s)/l;return Math.sign(Gi[e])===1?c*h:o/(a+o)+h+h*(1-c)}class og extends Ke{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new U,l=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=c.length/6,m=new U,p=.5/i;for(let g=0,y=0;g<c.length;g+=3,y+=2)switch(o.fromArray(c,g),l.copy(o),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),c[g+0]=h.x*Math.sign(o.x)+l.x*r,c[g+1]=h.y*Math.sign(o.y)+l.y*r,c[g+2]=h.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[y+0]=Ge(m,l,"z","y",r,n),u[y+1]=1-Ge(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[y+0]=1-Ge(m,l,"z","y",r,n),u[y+1]=1-Ge(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[y+0]=1-Ge(m,l,"x","z",r,t),u[y+1]=Ge(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[y+0]=1-Ge(m,l,"x","z",r,t),u[y+1]=1-Ge(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[y+0]=1-Ge(m,l,"x","y",r,t),u[y+1]=1-Ge(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[y+0]=Ge(m,l,"x","y",r,t),u[y+1]=1-Ge(m,l,"y","x",r,e);break}}}class ag{constructor(t,e){Rt(this,"root",new Ze);Rt(this,"doors",[]);Rt(this,"layers",new Map);Rt(this,"labelGroups",new Map);Rt(this,"pieces",new Map);Rt(this,"elev",new Map);this.model=t,this.M=e,t.levels.forEach(n=>this.elev.set(n.id,n.elevation)),t.layers.forEach(n=>this.layer(n.id))}build(){var e,n,i,r,a;const t=this.model;return t.slabs.forEach(o=>this.slab(o)),t.walls.forEach(o=>this.wall(o)),(e=t.profileWalls)==null||e.forEach(o=>this.profileWall(o)),(n=t.stairs)==null||n.forEach(o=>this.flight(o)),(i=t.rails)==null||i.forEach(o=>this.rail(o)),(r=t.primitives)==null||r.forEach(o=>this.primitive(o)),(a=t.lights)==null||a.forEach(o=>{const l=new vc(o.color??16769728,o.intensity,o.distance??8,o.decay??1.8);l.position.set(o.at[0],this.y(o.level)+o.at[1],o.at[2]),(o.layer?this.layer(o.layer):this.root).add(l)}),this.makeLabels(),this}makeLabels(){this.labelGroups.forEach(t=>t.clear());for(const t of this.model.rooms){const e=this.model.levels.find(i=>i.id===t.level);if(!e)continue;let n=this.labelGroups.get(t.level);n||(n=new Ze,n.visible=!1,this.labelGroups.set(t.level,n),this.root.add(n)),t.name&&n.add(hg(t.name,t.sub??"",t.label[0],t.label[1],e.elevation+2.6,t.labelSize??1.2))}}layer(t){let e=this.layers.get(t);return e||(e=new Ze,e.name=t,this.layers.set(t,e),this.root.add(e)),e}y(t){return t?this.elev.get(t)??0:0}mesh(t,e,n,i=!0){const r=new Jt(e,n);return r.castShadow=i,r.receiveShadow=!0,t.add(r),r}boxR(t,e,n,i,r,a,o,l,h=!0){const c=this.mesh(t,new Ke(Math.abs(n-e),Math.abs(r-i),Math.abs(o-a)),l,h);return c.position.set((e+n)/2,(i+r)/2,(a+o)/2),c}plate(t,e,n,i,r,a){const o=new U(...e),l=new U(...n),h=l.clone().sub(o),c=h.length();h.normalize();const f=new U(h.x,0,h.z).normalize(),u=new U(-f.z,0,f.x),d=new U().crossVectors(u,h).normalize(),m=this.mesh(t,new Ke(c,i,r),a);return m.quaternion.setFromRotationMatrix(new Kt().makeBasis(h,d,u)),m.position.copy(o.add(l).multiplyScalar(.5).sub(d.multiplyScalar(i/2))),m}slab(t){const e=cg(t.polygon,t.holes),n=new ts(e,{depth:t.thickness,bevelEnabled:!1});n.rotateX(-Math.PI/2);const i=this.mesh(this.layer(t.layer),n,this.M.get(t.material));i.position.y=this.y(t.level)+t.y,t.tag&&(i.userData={tag:t.tag,tagLabel:t.tagLabel??t.tag})}wallFrame(t,e,n,i){const r=n[0]-e[0],a=n[1]-e[1],o=new Ze;return o.position.set(e[0],i,e[1]),o.rotation.y=-Math.atan2(a,r),this.layer(t).add(o),{g:o,L:Math.hypot(r,a)}}wall(t){const e=this.y(t.level)+(t.base??0),{g:n,L:i}=this.wallFrame(t.layer,t.a,t.b,e),r=t.thickness,a=t.height,o=t.inside??0,l=t.liningHeight??a,h=t.kind==="ext",c=this.M.sidingWorld(),f=S=>t.material?this.M.get(t.material):h?c:this.M.lib.lining,u=t.b[0]-t.a[0],d=t.b[1]-t.a[1],m=Math.hypot(u,d)||1,p=Math.abs(u)>=Math.abs(d),g=t.extendEnds??h?r/2:0,y=(S,C,A,x,w,R,N)=>{const P=new Ke(A,x,w);if(N===this.M.lib.lining&&lg(P,A,x,w),N===c){const T=P.attributes.position,z=P.attributes.uv;for(let M=0;M<T.count;M++){const F=S+T.getX(M),O=p?t.a[0]+u/m*F:t.a[1]+d/m*F;z.setXY(M,O,e+C+x/2+T.getY(M))}z.needsUpdate=!0}const L=this.mesh(n,P,N);return L.position.set(S,C+x/2,R),L},v=(S,C,A,x)=>{if(C-S<.002||x<.002)return;const w=(S+C)/2,R=C-S;if(y(w,A,R,x,r,0,f()),o){const N=Math.min(x,l-A);N>.002&&y(w,A,R,N,.012,o*(r/2+.006),this.M.lib.lining)}},_=(t.openings??[]).slice().sort((S,C)=>S.from-C.from);let b=-g;for(const S of _){v(b,S.from,0,a),S.sill>0&&v(S.from,S.to,0,S.sill),S.type==="arch"?this.archHead(n,S,a,r,t.material):v(S.from,S.to,S.head,a-S.head);const C=(S.from+S.to)/2,A=S.to-S.from,x=Math.max(0,S.sill),w=S.head-x;S.type==="window"?this.windowShape(y,S,C,x,A,w,r,o):S.type==="door"&&this.doorShape(y,S,x,A,w,r,n),b=S.to}v(b,i+g,0,a)}windowShape(t,e,n,i,r,a,o,l){const h=t(n,i,r,a,.02,0,this.M.lib.glass);h.castShadow=!1;const c=.05,f=o*.55,u=this.M.lib.frame,d=e.style??"";t(n,i,r,c,f,0,u),t(n,i+a-c,r,c,f,0,u),t(e.from+c/2,i,c,a,f,0,u),t(e.to-c/2,i,c,a,f,0,u),(e.bars??[]).forEach(g=>t(n,g,r,.05,f,0,u));const m=.035,p=(g,y,v)=>{const _=(g+y)/2,b=y-g;t(_,i+c,b-2*c,m,.03,.02,u),t(_,i+a-c-m,b-2*c,m,.03,.02,u),t(g+c+m/2,i+c,m,a-2*c,.03,.02,u),t(y-c-m/2,i+c,m,a-2*c,.03,.02,u);const S=v?e.hinge==="p2"?g+c+.06:y-c-.06:_,C=v?i+Math.min(a/2,1)-.06:i+c+.02;t(S,C,v?.02:.12,v?.12:.02,.03,l?l*.05:.05,this.M.lib.stainless)};d==="window_fix"||(d==="window_vertical"||d==="window_horizontal"?p(e.from,e.to,d==="window_vertical"):d==="window_vertical_fix"&&e.split!=null&&e.split>e.from+.15&&e.split<e.to-.15?(t(e.split,i,.045,a,f,0,u),e.hinge==="p2"?p(e.split,e.to,!0):p(e.from,e.split,!0)):d==="window_vertical_fix"||d==="window_horizontal_fix"?d==="window_vertical_fix"?t(e.from+r/3,i,.045,a,f,0,u):t(n,i+a/3,r,.045,f,0,u):r>.6&&(t(n-.02,i,m,a,.025,.012,u),t(n+.02,i,m,a,.025,-.012,u))),l&&t(n,i-.02,r+.06,.03,o+.08,-l*.04,u)}glassDoor(t,e,n,i,r){var d;const a=(e.from+e.to)/2,o=r-.01,l=.035,h=this.M.lib.alu,c=.035,f=t(a,n+l,i-2*l,o-2*l,.012,0,e.glassDoor?this.M.lib.glass:this.M.lib.frosted);f.castShadow=!1,t(a,n,i,l,c,0,h),t(a,n+o-l,i,l,c,0,h),t(e.from+l/2,n,l,o,c,0,h),t(e.to-l/2,n,l,o,c,0,h),(d=e.style)!=null&&d.startsWith("folding")&&t(a,n,l*.7,o,c,0,h);const u=e.hinge==="p2"?e.from+.09:e.to-.09;for(const m of[c/2+.015,-.0325])t(u,n+.85,.02,.3,.015,m,this.M.lib.stainless)}leaf(t,e,n,i){const r=t.children.length;i();const a=new Ze;a.position.set(e,0,0);for(const o of t.children.slice(r))o.position.x-=e,a.add(o);a.userData.door=n,t.add(a),this.doors.push(a)}doorShape(t,e,n,i,r,a,o){if(e.glass||e.glassDoor)return this.glassDoor(t,e,n,i,r);const l=e.hinge!=="p2",h=e.from+i/2,c=n+1,f=(A,x,w)=>this.leaf(o,A,{kind:"swing",dir:x,cx:h,cy:c},w),u=l?e.from+.01:e.to-.01,d=l?1:-1;if(e.style==="shutter"){const A=e.from+i/2,x=this.M.lib.alu;t(A,n,i-.02,r-.01,.04,0,x);for(let w=.25;w<r-.1;w+=.25)for(const R of[.021,-.021])t(A,n+w,i-.02,.008,.002,R,this.M.lib.steel);t(A,n,i-.02,.05,.06,0,this.M.lib.steel);return}if(e.exterior){const A=e.from+i/2,x=this.M.lib.frame,w=e.hinge!=="p2"?e.to-.1:e.from+.1;f(u,d,()=>{if(t(A,n,i-.02,r-.01,.05,0,x),!e.storage){const R=t(A,n+.75,Math.max(.12,i*.3),Math.max(.3,r-1),.056,0,this.M.lib.glass);R.castShadow=!1}for(const R of[.05,-.05])t(w,n+.95,.03,.22,.02,R,this.M.lib.stainless)});return}const m=e.style??"swing",p=this.M.get(e.material,"door"),g=this.M.lib.stainless,y=this.M.lib.black,v=r-.01,_=.04,b=A=>{for(const x of[_/2+.02,-.04])t(A,n+.95,.12,.02,.02,x,g)},S=(A,x)=>t(A,n+.75,.025,.3,.012,x,y),C=(A,x,w)=>{const R=(i-.02+w*(A-1))/A;for(let N=0;N<A;N++){const P=e.from+.01+N*(R-w),L=(N%2===0?1:-1)*x,T=()=>{t(P+R/2,n,R,v,_,L,p),S(N%2===0?P+R-.08:P+.08,L+(L>=0?_/2+.006:-.026000000000000002))};N===1?this.leaf(o,0,{kind:"slide",dir:-1,dist:R-w,cx:h,cy:c},T):T()}};if(m==="double_swing"||m==="parent_child"||m==="entrance_parent_child"){const A=m==="double_swing"?.5:.65,x=e.from+.01+(i-.02)*(l?A:1-A);f(e.from+.01,1,()=>{t((e.from+.01+x)/2,n,x-e.from-.015,v,_,0,p),b(x-.08)}),f(e.to-.01,-1,()=>{t((x+e.to-.01)/2,n,e.to-.01-x-.005,v,_,0,p),b(x+.08)})}else if(m==="sliding_in_wall"||m==="sliding_outset"){const A=m==="sliding_outset"?a/2+_/2+.01:0;this.leaf(o,0,{kind:"slide",dir:-d,dist:i-.12,cx:h,cy:c},()=>{t(e.from+i/2,n,i-.02,v,_,A,p),S(l?e.to-.08:e.from+.08,A+_/2+.006),S(l?e.to-.08:e.from+.08,A-_/2-.006)})}else if(m==="sliding_2"||m==="sliding_double")C(2,.022,.03);else if(m==="sliding_3")C(3,.022,.03);else if(m.startsWith("folding")){const A=Number(m.split("_")[1])||2,x=(i-.02)/A;this.leaf(o,u,{kind:"fold",dir:d,cx:h,cy:c},()=>{for(let w=0;w<A;w++)t(e.from+.01+x*(w+.5),n,x-.006,v,_,w%2*.012,p);t(l?e.to-.06:e.from+.06,n+.9,.02,.15,.02,_/2+.02,g)})}else f(u,d,()=>{t(e.from+i/2,n,i-.02,v,m.startsWith("entrance")?.06:_,0,p),b(l?e.to-.08:e.from+.08)})}archHead(t,e,n,i,r){const a=Math.min(e.radius??.25,(e.to-e.from)/2,e.head),o=new $s([new ft(e.from,e.head-a),new ft(e.from,n),new ft(e.to,n),new ft(e.to,e.head-a)]);o.absarc(e.to-a,e.head-a,a,0,Math.PI/2,!1),o.lineTo(e.from+a,e.head),o.absarc(e.from+a,e.head-a,a,Math.PI/2,Math.PI,!1);const l=new ts(o,{depth:i,bevelEnabled:!1,curveSegments:16}),h=this.mesh(t,l,r?this.M.get(r):this.M.lib.lining);h.position.z=-i/2}profileWall(t){const{g:e}=this.wallFrame(t.layer,t.a,t.b,this.y(t.level)+(t.base??0)),n=new $s(t.profile.map(([a,o])=>new ft(a,o))),i=new ts(n,{depth:t.thickness,bevelEnabled:!1}),r=this.mesh(e,i,t.material?this.M.get(t.material):this.M.lib.lining);r.position.z=-t.thickness/2}flight(t){const e=this.layer(t.layer),n=this.y(t.level)+t.bottom,i=(t.end-t.start)/t.treads,r=Math.sign(i),a=t.dir.endsWith("x"),o=t.treadThickness??.035,l=t.nosing??.02,h=this.M.get(t.treadMaterial,"tread"),[c,f]=t.across,u=(y,v,_)=>a?[y,v,_]:[_,v,y],d=(y,v,_,b)=>{const[S,C]=[Math.min(y,v),Math.max(y,v)];a?this.boxR(e,S,C,_,b,c,f,h):this.boxR(e,c,f,_,b,S,C,h)};for(let y=1;y<=t.treads;y++){const v=n+t.rise*y;d(t.start+i*(y-1)-r*l,t.start+i*y,v-o,v)}const m=y=>n+t.rise*(y-t.start)/i,p=t.start-r*(t.stringerStartExtend??0),g=t.end+r*(t.stringerEndExtend??0);(t.stringers??[]).forEach(y=>this.plate(e,u(p,m(p)+.03,y),u(g,m(g)+.03,y),.24,.012,this.M.lib.flatSteel))}rail(t){const e=this.layer(t.layer),n=this.y(t.level),i=t.height??.85,r=t.pitch??.11,a=new U(t.from[0],n+t.from[1],t.from[2]),o=new U(t.to[0],n+t.to[1],t.to[2]),l=this.M.lib.flatSteel;this.plate(e,[a.x,a.y+i,a.z],[o.x,o.y+i,o.z],.012,.04,l);const h=Math.hypot(o.x-a.x,o.z-a.z),c=Math.max(1,Math.round(h/r));for(let f=0;f<=c;f++){const u=a.clone().lerp(o,f/c);this.boxR(e,u.x-.006,u.x+.006,u.y,u.y+i,u.z-.006,u.z+.006,l)}}piece(t,e){var i;let n=this.pieces.get(e);if(!n){const r=(i=this.model.pieces)==null?void 0:i.find(h=>h.id===e),[a,o]=(r==null?void 0:r.at)??[0,0];n=new Ze,n.name=e,n.userData.home=new U(a,0,o),n.position.set(a,0,o);const l=new Ze;l.position.set(-a,0,-o),n.add(l),this.layer(t).add(n),this.pieces.set(e,n)}return n.children[0]}primitive(t){const e=t.piece?this.piece(t.layer,t.piece):this.layer(t.layer),n="level"in t?this.y(t.level):0;switch(t.type){case"box":{const[i,r,a,o,l,h]=t.box,c=t.material==="siding"?this.M.siding(Math.max(Math.abs(r-i),Math.abs(h-l))):this.M.get(t.material);if(t.radius){const f=Math.abs(r-i),u=Math.abs(o-a),d=Math.abs(h-l),m=Math.min(t.radius,Math.min(f,u,d)/2-5e-4);this.mesh(e,m>5e-4?new og(f,u,d,3,m):new Ke(f,u,d),c,t.shadow??!0).position.set((i+r)/2,n+(a+o)/2,(l+h)/2)}else this.boxR(e,i,r,n+a,n+o,l,h,c,t.shadow??!0);break}case"cylinder":{this.mesh(e,new ls(t.radius,t.radius,t.height,40),this.M.get(t.material)).position.set(t.at[0],n+t.at[1],t.at[2]);break}case"cone":{this.mesh(e,new Io(t.radius,t.height,28,1,t.open??!1),this.M.get(t.material),!1).position.set(t.at[0],n+t.at[1],t.at[2]);break}case"sphere":{const i=this.mesh(e,new No(t.radius,16,12),this.M.get(t.material),!1);i.position.set(t.at[0],n+t.at[1],t.at[2]),t.tag&&(i.userData.tag=t.tag);break}case"downlight":{this.mesh(e,new ls(.055,.055,.012,20),this.M.lib.lamp,!1).position.set(t.at[0],n+t.at[1]-.006,t.at[2]);break}case"tree":{const[i,r]=t.at,a=t.scale;this.boxR(e,i-.06*a,i+.06*a,0,2.2*a,r-.06*a,r+.06*a,this.M.lib.trunk),this.mesh(e,new ko(.9*a,1),this.M.lib.leaf).position.set(i,2.7*a,r);break}case"plate":this.plate(e,[t.from[0],n+t.from[1],t.from[2]],[t.to[0],n+t.to[1],t.to[2]],t.thickness,t.width,this.M.get(t.material));break;case"mesh":{const i=new ye;i.setAttribute("position",new Qt(t.triangles.flatMap(([a,o,l])=>[a,n+o,l]),3)),t.uv&&i.setAttribute("uv",new Qt(t.triangles.flatMap(([a,o,l])=>[t.uv==="x"?a:l,n+o]),2)),i.computeVertexNormals();const r=this.mesh(e,i,t.material==="siding"?this.M.sidingWorld():this.M.get(t.material),!1);r.receiveShadow=!0;break}}}}function lg(s,t,e,n){const i=s.attributes.uv,r=[[n,e],[n,e],[t,n],[t,n],[t,e],[t,e]];for(let a=0;a<6;a++)for(let o=0;o<4;o++){const l=a*4+o;i.setXY(l,i.getX(l)*r[a][0],i.getY(l)*r[a][1])}i.needsUpdate=!0}function cg(s,t=[]){const e=new $s(s.map(n=>new ft(n[0],-n[1])));return t.forEach(n=>e.holes.push(new oo(n.map(i=>new ft(i[0],-i[1]))))),e}function hg(s,t,e,n,i,r){const a=document.createElement("canvas");a.width=512,a.height=256;const o=a.getContext("2d");o.textAlign="center",o.textBaseline="middle";const l='700 84px "Zen Kaku Gothic New", "Hiragino Sans", sans-serif',h='500 54px "IBM Plex Mono", monospace';o.font=l;const c=o.measureText(s).width;o.font=h;const f=t?o.measureText(t).width:0,u=Math.min(500,Math.max(c,f)+60),d=t?200:130;o.fillStyle="rgba(255,255,255,.88)",o.beginPath(),o.roundRect?o.roundRect((512-u)/2,(256-d)/2,u,d,20):o.rect((512-u)/2,(256-d)/2,u,d),o.fill(),o.fillStyle="#2a2824",o.font=l,o.fillText(s,256,t?100:128),t&&(o.font=h,o.fillStyle="#5b2a22",o.fillText(t,256,172));const m=new Lo(a);m.encoding=Zt,m.anisotropy=8;const p=new Jt(new tr(r,r/2),new ds({map:m,transparent:!0,depthWrite:!1}));return p.rotation.x=-Math.PI/2,p.position.set(e,i,n),p.renderOrder=5,p}function ug(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ye;let h=0;for(let c=0;c<s.length;++c){const f=s[c];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0;const f=[];for(let u=0;u<s.length;++u){const d=s[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+c);c+=s[u].attributes.position.count}l.setIndex(f)}for(const c in r){const f=wl(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in a){const f=a[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){const d=[];for(let p=0;p<a[c].length;++p)d.push(a[c][p][u]);const m=wl(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function wl(s){let t,e,n,i=0;for(let o=0;o<s.length;++o){const l=s[o];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;i+=l.array.length}const r=new t(i);let a=0;for(let o=0;o<s.length;++o)r.set(s[o].array,a),a+=s[o].array.length;return new Ae(r,e,n)}function Ux(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let a=0;const o=Object.keys(s.attributes),l={},h={},c=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let g=0,y=o.length;g<y;g++){const v=o[g],_=s.attributes[v];l[v]=new Ae(new _.array.constructor(_.count*_.itemSize),_.itemSize,_.normalized);const b=s.morphAttributes[v];b&&(h[v]=new Ae(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized))}const d=Math.log10(1/t),m=Math.pow(10,d);for(let g=0;g<r;g++){const y=n?n.getX(g):g;let v="";for(let _=0,b=o.length;_<b;_++){const S=o[_],C=s.getAttribute(S),A=C.itemSize;for(let x=0;x<A;x++)v+=`${~~(C[f[x]](y)*m)},`}if(v in e)c.push(e[v]);else{for(let _=0,b=o.length;_<b;_++){const S=o[_],C=s.getAttribute(S),A=s.morphAttributes[S],x=C.itemSize,w=l[S],R=h[S];for(let N=0;N<x;N++){const P=f[N],L=u[N];if(w[L](a,C[P](y)),A)for(let T=0,z=A.length;T<z;T++)R[T][L](a,A[T][P](y))}}e[v]=a,c.push(a),a++}}const p=s.clone();for(const g in s.attributes){const y=l[g];if(p.setAttribute(g,new Ae(y.array.slice(0,a*y.itemSize),y.itemSize,y.normalized)),g in h)for(let v=0;v<h[g].length;v++){const _=h[g][v];p.morphAttributes[g][v]=new Ae(_.array.slice(0,a*_.itemSize),_.itemSize,_.normalized)}}return p.setIndex(c),p}function fg(s,t=new Set){var i;s.updateMatrixWorld(!0);let e=0,n=0;for(const r of[...s.children]){if(t.has(r))continue;const a=r.matrixWorld.clone().invert(),o=new Map;r.traverse(l=>{const h=l;if(!h.isMesh||(e++,Object.keys(h.userData).length||Array.isArray(h.material)||!h.visible||t.has(h.parent)))return;const c=h.geometry,f=h.material;if(Object.keys(c.morphAttributes).length)return;const u=[f.uuid,h.castShadow,h.receiveShadow,h.renderOrder,Object.keys(c.attributes).sort().join(",")].join("|"),d=o.get(u)??[];d.push(h),o.set(u,d)});for(const l of o.values()){if(l.length<2)continue;const h=l.map(u=>{const d=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();return d.applyMatrix4(a.clone().multiply(u.matrixWorld)),d.clearGroups(),d}),c=ug(h,!1);if(h.forEach(u=>u.dispose()),!c)continue;const f=new Jt(c,l[0].material);f.castShadow=l[0].castShadow,f.receiveShadow=l[0].receiveShadow,f.renderOrder=l[0].renderOrder,f.name="merged";for(const u of l)(i=u.parent)==null||i.remove(u),u.geometry.dispose();r.add(f)}}return s.traverse(r=>r.isMesh?n++:0),{before:e,after:n}}const es={radius:.35,edge:.15,passSill:.35,low:.5,high:1.2};function dg(s){const t=[];for(const e of s){const n=e.base??0;if(n+e.height<es.low||n>es.high)continue;const i=e.b[0]-e.a[0],r=e.b[1]-e.a[1],a=Math.hypot(i,r);if(a<1e-6)continue;const o=c=>[e.a[0]+i/a*c,e.a[1]+r/a*c],l=(e.openings??[]).filter(c=>c.type!=="window"&&c.sill<=es.passSill).map(c=>[Math.max(0,c.from),Math.min(a,c.to)]).filter(([c,f])=>f>c).sort((c,f)=>c[0]-f[0]);let h=0;for(const[c,f]of l)c>h&&t.push({a:o(h),b:o(c),half:e.thickness/2}),h=Math.max(h,f);a>h&&t.push({a:o(h),b:o(a),half:e.thickness/2})}return t}function pg(s,{a:t,b:e,half:n}){const i=e[0]-t[0],r=e[1]-t[1],a=i*i+r*r,o=a?((s[0]-t[0])*i+(s[1]-t[1])*r)/a:0,l=Math.max(0,Math.min(1,o)),h=Math.hypot(s[0]-(t[0]+i*l),s[1]-(t[1]+r*l));return n+(o===l?es.radius:es.edge)-h}function Sl(s,t){let e=0;for(const n of t)e=Math.max(e,pg(s,n));return e}function mg(s,t,e){const n=Sl(t,s),i=r=>{const a=Sl(r,s);return a<=0||a<n-1e-9};for(const r of[e,[e[0],t[1]],[t[0],e[1]]])if(i(r))return r;return t}function gg(s,t){const e=[...s].sort((n,i)=>n.elevation-i.elevation);return e.filter(n=>n.elevation<=t-.8).pop()??e[0]}const Vi={normal:68,wide:100,wheelRate:.0012,pinchRate:.01},xg=1.5,Hi={near:1.5,height:1.2,time:.6,angle:1.5,fold:.85};var Nl;class Bx{constructor(t){Rt(this,"renderer");Rt(this,"scene",new cc);Rt(this,"camera",new Fe(45,1,.08,120));Rt(this,"controls");Rt(this,"materials");Rt(this,"builder");Rt(this,"model");Rt(this,"onViewChange");Rt(this,"anim",null);Rt(this,"ready",!1);Rt(this,"hq");Rt(this,"last",performance.now());Rt(this,"reduce",((Nl=window.matchMedia)==null?void 0:Nl.call(window,"(prefers-reduced-motion: reduce)").matches)??!1);Rt(this,"sun");Rt(this,"walking",!1);Rt(this,"grab",!1);Rt(this,"walls",new Map);Rt(this,"walkFov",Vi.normal);Rt(this,"issueMarkers",!0);Rt(this,"keys",new Set);Rt(this,"stick",null);Rt(this,"ray",new B0);Rt(this,"override",null);Rt(this,"ssao",null);Rt(this,"aoTarget",null);Rt(this,"aoQuad",null);Rt(this,"dirty",2);Rt(this,"aoPending",!1);Rt(this,"lastDraw",0);Rt(this,"rising",null);Rt(this,"mergeInfo",{before:0,after:0});Rt(this,"inset",0);Rt(this,"cover",0);this.host=t;const e=Math.min(window.innerWidth,window.innerHeight)<600;this.hq=!e;const n=this.renderer=new Ao({antialias:!0});n.shadowMap.enabled=!0,n.shadowMap.type=go,n.outputEncoding=Zt,n.toneMapping=Gl,n.toneMappingExposure=.86,t.prepend(n.domElement),this.scene.background=_g();try{const r=new so(n);this.scene.environment=r.fromScene(new X0,.04).texture}catch{}this.scene.fog=new Co(14673900,35,95),this.scene.add(new N0(15266040,9075816,.32));const i=this.sun=new U0(16773596,1.35);i.position.set(-6,22,18),i.target.position.set(3.5,0,5),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),n.shadowMap.autoUpdate=!1;for(const r of["pointerdown","wheel"])n.domElement.addEventListener(r,()=>this.rising&&this.finishAnimation(),{capture:!0,passive:!0});Object.assign(i.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:70}),i.shadow.bias=-8e-4,i.shadow.normalBias=.015,this.scene.add(i,i.target),this.controls=new W0(this.camera,n.domElement),this.controls.enableDamping=!1,this.controls.addEventListener("change",()=>this.invalidate()),this.materials=new Wn(n),this.setupAO(),this.setupWalk(n.domElement),new ResizeObserver(()=>this.resize()).observe(t),this.applyQuality(),requestAnimationFrame(r=>this.loop(r))}get grabLook(){return this.grab}set grabLook(t){this.grab=t,this.walking&&(this.controls.rotateSpeed=t?-.35:.35)}load(t){var e;this.walls.clear(),this.rising=null,this.builder&&(this.scene.remove(this.builder.root),this.builder.root.traverse(n=>{var i;return(i=n.geometry)==null?void 0:i.dispose()})),this.model=t,this.builder=new ag(t,this.materials).build(),this.mergeInfo=fg(this.builder.root,new Set([...this.builder.labelGroups.values(),...this.builder.doors,...[...this.builder.pieces.values()].map(n=>n.children[0])])),this.scene.add(this.builder.root),this.updateShadows(),(e=document.fonts)==null||e.ready.then(()=>{var n;return(n=this.builder)==null?void 0:n.makeLabels()}),this.showIssueMarkers(this.issueMarkers),this.fitSun(),this.ready=!1,t.views[0]&&this.setView(t.views[0].id),this.warmUp()}warmUp(){const t=this.renderer;this.scene.traverse(r=>{const a=r.material;if(a)for(const o of Array.isArray(a)?a:[a])this.materials.evenOut(o)}),t.compile(this.scene,this.camera);const e=this.ssao;if(!this.hq||!(e!=null&&e.normalMaterial))return;const n=t.getRenderTarget(),i=[];try{t.setRenderTarget(e.normalRenderTarget),t.compile(this.scene,this.camera),this.scene.traverse(r=>{const a=r;a.isMesh&&(i.push([a,a.material]),a.material=e.normalMaterial)}),t.compile(this.scene,this.camera)}finally{for(const[r,a]of i)r.material=a;t.setRenderTarget(n)}}rebuild(t,e){const n=this.camera.position.clone(),i=this.controls.target.clone();this.load(t),this.ready=!1,e&&this.setView(e),this.camera.position.copy(n),this.controls.target.copy(i),this.controls.update(),this.invalidate()}rise(t=1.4){if(!this.builder||this.walking||this.reduce)return;this.finishAnimation();const e=this.camera.position.clone(),n=this.controls.target,i=e.distanceTo(n)*1.15,r=new U(n.x,n.y+i,n.z+i*.04);this.rising={t:0,length:t,from:r,to:e},this.builder.root.scale.y=.001,this.camera.position.copy(r),this.controls.update(),this.invalidate()}stepRise(t){const e=this.rising;if(!e||!this.builder)return!1;e.t=Math.min(1,e.t+t/e.length);const n=e.t<.5?4*e.t**3:1-Math.pow(-2*e.t+2,3)/2;return this.builder.root.scale.y=Math.max(.001,n),this.camera.position.lerpVectors(e.from,e.to,n),this.renderer.shadowMap.needsUpdate=!0,e.t>=1&&(this.rising=null),!0}setView(t){var a,o;const e=(a=this.model)==null?void 0:a.views.find(l=>l.id===t);if(!e||!this.builder)return;this.rising&&this.finishAnimation(),this.builder.layers.forEach((l,h)=>l.visible=!(e.hide??[]).includes(h)),this.updateShadows(),this.builder.labelGroups.forEach((l,h)=>l.visible=e.labels===h);const n=new U(...e.pos);let i;const r=this.controls;if(this.walking=!!e.look,e.look){const l=new U(...e.look).sub(n).normalize();i=n.clone().add(l.multiplyScalar(.01)),Object.assign(r,{enableZoom:!1,enablePan:!1,rotateSpeed:this.grabLook?-.35:.35,minDistance:0,maxDistance:1/0,minPolarAngle:.15,maxPolarAngle:Math.PI-.15}),this.camera.fov=this.walkFov}else i=new U(...e.target??[0,0,0]),Object.assign(r,{enableZoom:!0,enablePan:!0,rotateSpeed:.9,minDistance:3,maxDistance:60,minPolarAngle:0,maxPolarAngle:Math.PI/2+.05}),this.camera.fov=45;this.camera.updateProjectionMatrix(),this.reduce||!this.ready?(this.camera.position.copy(n),r.target.copy(i),this.ready=!0,this.anim=null):this.anim={t:0,p0:this.camera.position.clone(),t0:r.target.clone(),p1:n,t1:i},(o=this.onViewChange)==null||o.call(this,e)}get highQuality(){return this.hq}set highQuality(t){this.hq=t,this.applyQuality()}invalidate(t=2){this.dirty=Math.max(this.dirty,t)}updateShadows(){this.renderer.shadowMap.needsUpdate=!0,this.invalidate()}applyQuality(){const t=window.devicePixelRatio||1;this.renderer.setPixelRatio(this.hq?Math.min(t,2):Math.min(t,1)),this.resize(),this.updateShadows()}resize(){const t=this.host.clientWidth,e=this.host.clientHeight;if(!(!t||!e)){if(this.renderer.setSize(t,e,!1),this.ssao){const n=this.renderer.getPixelRatio(),i=Math.round(t*n),r=Math.round(e*n);this.ssao.setSize(i,r),this.ssao.beautyRenderTarget.setSize(1,1),this.aoTarget.setSize(i,r)}this.camera.aspect=t/e,this.applyInset(t,e),this.camera.updateProjectionMatrix(),this.applyCover(),this.builder&&this.renderer.render(this.scene,this.camera),this.invalidate()}}setInset(t){Math.abs(t-this.inset)<.5||(this.inset=t,this.applyInset(this.host.clientWidth,this.host.clientHeight),this.camera.updateProjectionMatrix(),this.invalidate())}applyInset(t,e){const n=e-this.inset;this.inset>0&&t&&n>50?(this.camera.aspect=t/n,this.camera.setViewOffset(t,n,0,0,t,e)):(this.camera.aspect=t/e,this.camera.clearViewOffset())}setCover(t){Math.abs(t-this.cover)<.5||(this.cover=t,this.applyCover(),this.invalidate())}applyCover(){const t=this.renderer,e=this.host.clientWidth,n=this.host.clientHeight,i=this.override?0:Math.min(this.cover,n-1);i>0&&e&&n?(t.setScissor(0,i,e,n-i),t.setScissorTest(!0)):t.setScissorTest(!1)}snapshot(t=1200,e=800,n="image/jpeg"){const i=this.renderer,r=new ft;i.getSize(r);const a=i.getPixelRatio();i.setPixelRatio(1),i.setScissorTest(!1),i.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.controls.update(),i.render(this.scene,this.camera);const o=i.domElement.toDataURL(n,.9);return i.setPixelRatio(a),i.setSize(r.x,r.y,!1),this.camera.aspect=r.x/r.y,this.applyInset(r.x,r.y),this.camera.updateProjectionMatrix(),this.applyCover(),o}finishAnimation(){this.rising&&this.builder&&(this.builder.root.scale.y=1,this.camera.position.copy(this.rising.to),this.rising=null,this.controls.update(),this.updateShadows(),this.invalidate()),this.anim&&(this.camera.position.copy(this.anim.p1),this.controls.target.copy(this.anim.t1),this.anim=null)}setRenderOverride(t){this.override=t,this.applyCover(),this.invalidate()}loop(t){if(this.override){this.last=t,this.override(),requestAnimationFrame(h=>this.loop(h));return}const e=Math.min(.1,(t-this.last)/1e3);this.last=t;const n=this.anim;if(n){n.t=Math.min(1,n.t+e/.35);const h=n.t<.5?2*n.t*n.t:1-Math.pow(-2*n.t+2,2)/2;this.camera.position.lerpVectors(n.p0,n.p1,h),this.controls.target.lerpVectors(n.t0,n.t1,h),n.t>=1&&(this.anim=null)}const i=this.stepRise(e),r=this.walking&&!n?this.walkStep(e):!1,a=this.stepDoors(e),o=this.controls.update(),l=!!n||i||r||a||o;l||this.dirty>0?(this.renderer.render(this.scene,this.camera),this.hq&&this.ssao&&!l?this.renderAO():this.hq&&this.ssao&&(this.aoPending=!0),this.dirty>0&&this.dirty--,this.lastDraw=t):(this.aoPending||t-this.lastDraw>1e3)&&(this.renderer.render(this.scene,this.camera),this.hq&&this.ssao&&this.renderAO(),this.aoPending=!1,this.lastDraw=t),requestAnimationFrame(h=>this.loop(h))}setupAO(){try{const t=this.renderer;if(!t.capabilities.isWebGL2)return;const e=t.getSize(new ft),n=Math.max(1,e.x),i=Math.max(1,e.y),r=new xn(this.scene,this.camera,n,i);Object.assign(r,{kernelRadius:.45,minDistance:4e-4,maxDistance:.012,output:2}),r.beautyRenderTarget.setSize(1,1),this.ssao=r,this.aoTarget=new We(n,i),this.aoQuad=new Mc(new He({uniforms:{tAO:{value:this.aoTarget.texture},strength:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:["uniform sampler2D tAO;","uniform float strength;","varying vec2 vUv;","void main() {","  float ao = texture2D(tAO, vUv).r;","  gl_FragColor = vec4(vec3(mix(1.0, ao, strength)), 1.0);","}"].join(`
`),blending:xo,blendEquation:_n,blendSrc:_o,blendDst:qs,depthTest:!1,depthWrite:!1,toneMapped:!1}))}catch(t){console.warn("部屋の隅の陰（SSAO）が使えないため、通常の描き方にします",t),this.ssao=null}}renderAO(){const t=this.renderer;this.ssao.render(t,this.aoTarget,this.aoTarget,0,!1),t.setRenderTarget(null);const n=t.autoClear;t.autoClear=!1,this.aoQuad.render(t),t.autoClear=n}applyAt(t,e,n,i,r){if(!this.builder)return{ok:!1,reason:"間取りが開かれていません"};const a=this.hitAt(t,e);if(!a)return{ok:!1,reason:"建物の上に落としてください"};const o=a.object,l=this.materials.lib;if(n==="floor"||n==="wetFloor"){const h=o.userData.tag;return h!=null&&h.startsWith("floor:")?(this.applyToTarget(h,i,r),{ok:!0,target:h,label:`${o.userData.tagLabel} の床`}):{ok:!1,reason:"床材は、部屋の床の上に落としてください"}}return n==="wallcloth"?o.material!==l.lining?{ok:!1,reason:"クロスは、室内の壁に落としてください"}:(this.applyToTarget("house:wallcloth",i,r),{ok:!0,target:"house:wallcloth",label:"家全体のクロス"}):n==="door"?o.material!==l.door?{ok:!1,reason:"建具は、室内のドアに落としてください"}:(this.applyToTarget("house:door",i,r),{ok:!0,target:"house:door",label:"家全体の室内建具"}):{ok:!1,reason:"この建材は、まだ 3D に当てられません（形の置き換えと一緒に、あとの段階で対応）"}}applyToTarget(t,e,n){var i;if(this.invalidate(),t.startsWith("floor:")){const r=this.materials.variantMaterial(e,n);(i=this.builder)==null||i.root.traverse(a=>{if(a.userData.tag!==t)return;const o=a;a.userData.origMat||(a.userData.origMat=o.material),o.material=r})}else t==="house:wallcloth"?this.materials.applyToLibrary("lining",n):t==="house:door"&&this.materials.applyToLibrary("door",n)}cameraState(t){const e=n=>Math.round(n*1e3)/1e3;return{pos:this.camera.position.toArray().map(e),target:this.controls.target.toArray().map(e),fov:this.camera.fov,viewId:t}}flyTo(t){t.viewId&&this.setView(t.viewId),this.finishAnimation(),this.camera.fov=t.fov,this.camera.updateProjectionMatrix(),this.anim={t:0,p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:new U(...t.pos),t1:new U(...t.target)},this.reduce&&this.finishAnimation()}setRay(t,e){const n=this.renderer.domElement.getBoundingClientRect();this.camera.updateMatrixWorld(),this.ray.setFromCamera(new ft((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.camera)}hitAt(t,e,n=!1){return this.builder?(this.setRay(t,e),this.ray.intersectObject(this.builder.root,!0).find(i=>{const r=i.object,a=r.material;return!r.isMesh||!Ws(r)?!1:a.transparent?n&&a.type!=="MeshBasicMaterial":!0})??null):null}pieceAt(t,e){var a;if(!((a=this.builder)!=null&&a.pieces.size))return null;this.setRay(t,e);const n=[...this.builder.pieces.values()].filter(o=>o.visible&&Ws(o)),i=this.ray.intersectObjects(n,!0)[0];let r=(i==null?void 0:i.object)??null;for(;r&&!this.builder.pieces.has(r.name);)r=r.parent;return(r==null?void 0:r.name)??null}floorPointAt(t,e,n){var a,o;const i=((o=(a=this.model)==null?void 0:a.levels.find(l=>l.id===n))==null?void 0:o.elevation)??0;this.setRay(t,e);const r=this.ray.ray.intersectPlane(new Ln(new U(0,1,0),-i),new U);return r?new ft(r.x,r.z):null}pieceState(t){var n;const e=(n=this.builder)==null?void 0:n.pieces.get(t);return e?{x:e.position.x,z:e.position.z,rot:Math.round(io.radToDeg(-e.rotation.y)*10)/10,hidden:!e.visible,home:e.userData.home.clone()}:null}setPiece(t,e){var i;const n=(i=this.builder)==null?void 0:i.pieces.get(t);n&&(e.x!=null&&(n.position.x=e.x),e.z!=null&&(n.position.z=e.z),e.rot!=null&&(n.rotation.y=-io.degToRad(e.rot)),e.hidden!=null&&(n.visible=!e.hidden),this.updateShadows())}pieceOnScreen(t){var h,c,f,u,d;const e=(h=this.builder)==null?void 0:h.pieces.get(t),n=(f=(c=this.model)==null?void 0:c.pieces)==null?void 0:f.find(m=>m.id===t);if(!e||!n)return null;const i=((d=(u=this.model)==null?void 0:u.levels.find(m=>m.id===n.level))==null?void 0:d.elevation)??0,r=this.renderer.domElement.getBoundingClientRect();this.camera.updateMatrixWorld();const a=(m,p)=>{const g=new U(m,i,p).applyMatrix4(e.matrixWorld).project(this.camera);return[r.left+(g.x+1)/2*r.width,r.top+(1-g.y)/2*r.height]};e.updateMatrixWorld();const[o,l]=n.size;return{corners:[a(-o/2,-l/2),a(o/2,-l/2),a(o/2,l/2),a(-o/2,l/2)],center:a(0,0)}}showIssueMarkers(t){var e;this.issueMarkers=t,this.updateShadows(),(e=this.builder)==null||e.root.traverse(n=>{n.userData.tag==="issue"&&(n.visible=t)})}findFloorTarget(t){var n;let e=null;return(n=this.builder)==null||n.root.traverse(i=>{!e&&i.userData.tagLabel===t&&String(i.userData.tag).startsWith("floor:")&&(e=i.userData.tag)}),e}floorLabel(t){var n;let e="";return(n=this.builder)==null||n.root.traverse(i=>{!e&&i.userData.tag===t&&(e=String(i.userData.tagLabel??""))}),e}hasTarget(t){var n;if(t.startsWith("house:"))return!0;let e=!1;return(n=this.builder)==null||n.root.traverse(i=>e||(e=i.userData.tag===t)),e}resetMaterials(){var t;this.invalidate(),(t=this.builder)==null||t.root.traverse(e=>{e.userData.origMat&&(e.material=e.userData.origMat,delete e.userData.origMat)}),this.materials.resetLibrary()}setupWalk(t){const e=()=>{var r;return/INPUT|TEXTAREA|SELECT/.test(((r=document.activeElement)==null?void 0:r.tagName)??"")};window.addEventListener("keydown",r=>{if(!this.walking||e())return;const a=r.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(a)&&(this.keys.add(a),r.preventDefault())}),window.addEventListener("keyup",r=>this.keys.delete(r.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear()),t.addEventListener("wheel",r=>{this.walking&&(r.preventDefault(),this.setWalkFov(this.walkFov*Math.exp(r.deltaY*(r.ctrlKey?Vi.pinchRate:Vi.wheelRate))))},{passive:!1}),t.addEventListener("dblclick",r=>this.walkTo(r.clientX,r.clientY));let n=null,i=null;t.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&(i={x:r.clientX,y:r.clientY,t:r.timeStamp})}),t.addEventListener("pointerup",r=>{if(r.pointerType!=="touch"||!i)return;const a=Math.hypot(r.clientX-i.x,r.clientY-i.y)<10&&r.timeStamp-i.t<300;i=null,a&&(n&&r.timeStamp-n.t<350&&Math.hypot(r.clientX-n.x,r.clientY-n.y)<40?(n=null,this.walkTo(r.clientX,r.clientY)):n={x:r.clientX,y:r.clientY,t:r.timeStamp})})}get walkFovNow(){return this.walkFov}setWalkFov(t){this.walkFov=Math.min(Vi.wide,Math.max(Vi.normal,t)),!(!this.walking||this.camera.fov===this.walkFov)&&(this.camera.fov=this.walkFov,this.camera.updateProjectionMatrix(),this.dirty=Math.max(this.dirty,2))}walkTo(t,e){if(!this.walking||!this.builder)return;const n=this.renderer.domElement,i=n.getBoundingClientRect();this.camera.updateMatrixWorld(),this.ray.setFromCamera(new ft((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),this.camera);const r=this.ray.intersectObject(this.builder.root,!0).find(l=>{var h;return l.object.visible&&(((h=l.face)==null?void 0:h.normal.y)??0)>.5&&Ws(l.object)});if(!r)return;const a=this.controls.target.clone().sub(this.camera.position),o=new U(r.point.x,r.point.y+1.5,r.point.z);this.anim={t:0,p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:o,t1:o.clone().add(a)}}press(t,e){e&&this.walking?this.keys.add(t):this.keys.delete(t)}setStick(t){this.stick=this.walking?t:null}get isWalking(){return this.walking}followFloor(t){if(!this.builder)return;const e=this.camera.position,n=this.materials.lib,i=new Set([n.floor,n.tile,n.concrete,n.tread]);this.ray.set(e,new U(0,-1,0)),this.ray.far=2.6;const r=this.ray.intersectObject(this.builder.root,!0).find(h=>{var f;const c=h.object;return(((f=h.face)==null?void 0:f.normal.y)??0)>.5&&Ws(c)&&(String(c.userData.tag??"").startsWith("floor:")||i.has(c.material))});if(this.ray.far=1/0,!r)return;const a=r.point.y+xg,o=a-e.y;if(Math.abs(o)<.003||Math.abs(o)>1.2)return;const l=Math.sign(o)*Math.min(Math.abs(o),t*2.5);e.y+=l,this.controls.target.y+=l}stepDoors(t){var r;const e=(r=this.builder)==null?void 0:r.doors;if(!(e!=null&&e.length))return!1;const n=this.camera.position;let i=!1;for(const a of e){const o=a.userData.door;o.at||(a.parent.updateWorldMatrix(!0,!1),o.at=a.parent.localToWorld(new U(o.cx,o.cy,0)),o.base=a.position.x);const l=this.walking&&Math.hypot(n.x-o.at.x,n.z-o.at.z)<Hi.near&&Math.abs(n.y-o.at.y)<Hi.height?1:0,h=o.open??0;if(h===l)continue;h===0&&(o.side=a.parent.worldToLocal(n.clone()).z>=0?1:-1),o.open=Math.min(1,Math.max(0,h+Math.sign(l-h)*(t/Hi.time)));const c=o.open*o.open*(3-2*o.open);o.kind==="swing"?a.rotation.y=o.dir*(o.side??1)*c*Hi.angle:o.kind==="slide"?a.position.x=o.base+o.dir*(o.dist??0)*c:a.scale.x=1-Hi.fold*c,i=!0}return i}walkStep(t){var d,m;if(!this.keys.size&&!this.stick)return!1;const e=this.keys,n=(e.has("w")||e.has("arrowup")?1:0)-(e.has("s")||e.has("arrowdown")?1:0)+(((d=this.stick)==null?void 0:d.f)??0),i=(e.has("d")?1:0)-(e.has("a")?1:0)+(((m=this.stick)==null?void 0:m.s)??0),r=(e.has("arrowleft")?1:0)-(e.has("arrowright")?1:0),a=this.camera.position,o=this.controls.target,l=o.clone().sub(a);r&&(l.applyAxisAngle(new U(0,1,0),r*t*1.4),o.copy(a).add(l));const h=new U(l.x,0,l.z).normalize(),c=new U(-h.z,0,h.x),f=h.multiplyScalar(n).add(c.multiplyScalar(i));if(f.lengthSq()===0)return!!r;f.normalize().multiplyScalar(1.4*t*Math.min(1,Math.hypot(n,i)));const u=this.model?gg(this.model.levels,a.y):void 0;if(u){let p=this.walls.get(u.id);p||this.walls.set(u.id,p=dg(this.model.walls.filter(v=>v.level===u.id)));const[g,y]=mg(p,[a.x,a.z],[a.x+f.x,a.z+f.z]);if(f.set(g-a.x,0,y-a.z),f.lengthSq()===0)return!!r}return a.add(f),o.add(f),this.followFloor(t),!0}fitSun(){var a;if(!this.builder)return;const t=new Pi;if(this.builder.layers.forEach((o,l)=>l!=="site"&&t.expandByObject(o)),t.isEmpty())return;const e=t.getCenter(new U),n=t.getSize(new U).length()/2+2;this.sun.target.position.copy(e);const[i,r]=yc((a=this.model)==null?void 0:a.north);this.sun.position.copy(e).add(new U(-.45*-r-.75*i,1,-.45*i-.75*r).normalize().multiplyScalar(n*2.2)),Object.assign(this.sun.shadow.camera,{left:-n,right:n,top:n,bottom:-n,near:.5,far:n*4.5}),this.sun.shadow.camera.updateProjectionMatrix()}}function Ws(s){for(let t=s;t;t=t.parent)if(!t.visible)return!1;return!0}function _g(){const s=document.createElement("canvas");s.width=4,s.height=256;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#9fbfd9"),e.addColorStop(.55,"#d6e3ec"),e.addColorStop(1,"#eef1ef"),t.fillStyle=e,t.fillRect(0,0,4,256);const n=new Lo(s);return n.encoding=Zt,n}const Bo={firstFloorHeight:.5,storyHeight:2.9,ceiling:2.4,doorHead:2,entranceDoorHead:2.33,openingHead:2,windowHead:2,windowHeight:1.1,sweepWindowMin:1.8,wainscotHeight:1.1,hangingDrop:.4,parapetHeight:1.1,extThickness:.15,intThickness:.11,lowConfidence:.6},vg={exterior:{thickness:160,render:!0},interior:{thickness:130,render:!0},koshikabe:{thickness:130,render:!0},sagari:{thickness:130,render:!0},opening:{thickness:0,render:!1},kamachi:{thickness:100,render:!0},guard:{thickness:80,render:!0},parapet:{thickness:120,render:!0}},Tl={inner:65,outer:95},Mg={jo:1.6562,tsubo:3.3124};function yg(s){const t=/^\d{3}(\d{2})/.exec(s??"");if(!t)return null;const e=Number(t[1]);return e<18?e*100+70:e*100+30}function Tc(s){const t=/^(\d{3})(\d{2})/.exec(s??"");return t?{width:Number(t[1])*10,height:Number(t[2])*100}:null}class bg{constructor(){Rt(this,"counts",new Map)}add(t,e=1){this.counts.set(t,(this.counts.get(t)??0)+e)}list(){return[...this.counts].map(([t,e])=>`${t}（${e} 件）`)}}const wg={kitchen:850,vanity:800,toilet:400,slop_sink:600,fridge:1800,cupboard:2e3,genkan_tall:2400,genkan_low:900,counter:850,shelf:2e3,washer:1e3,dining:700,desk:700,furniture:450,tvboard:450,sofa3:800,sofa2:800,bed_s:450,bed_sd:450,bed_d:450},El=900,Al=550,Vn={pitch:4,eaveMm:600,thickness:.18,aboveCeiling:.55,wallOuter:.095},Dn={grid:910,railInset:95,railHeight:.8,slab:.12,tread:.03,nosing:.025,riser:.012,guard:1},Ec={scale:100,glyph:{maxSize:2.5,minSegs:5},pen:{wallMin:.15,face:[.17,.3],faceSame:.05,sash:[.136,.16],markMin:.12,treadMax:.07},penFit:{face:.191,sash:.148,faceRange:[.155,.215],sashRatio:[.7,.82],same:.004,merged:.3,thin:.04,shortest:.3},wall:{thickness:[90,130],grid:227.5,snap:35,joinGap:170,reach:140,overshoot:300,minLength:150,groupMin:1500,clusterGap:800,floorMin:1e4},opening:{min:200,markLength:[280,650],entranceMin:900,wideSliding:1200,entranceNear:2500,terraceGap:400},tile:{depth:[150,1050],gap:[150,450],merge:15,even:.2,minLength:80,straight:5,joint:.25,domaIn:600,domaMax:6e6},windowNote:{widthTolerance:120,distance:3e3,between:1e3},doorNote:{distance:500},north:{arm:[8,80],middle:[.15,.85],square:6,piece:4,round:.4,radius:[1.5,60],pieces:12,gap:.6,share:.8,glyph:4,longer:.06},step:{depth:[200,600],tol:40,join:30,face:150,grid:[100,600]},deck:{lines:8,pitch:[60,160],cover:.6,span:.5,minLength:600,join:1e3,merge:600,snap:300,penMax:.2,closedCover:.5},balcony:{doorOut:600},room:{minArea:12e5,domaLevel:-200,joTolerance:.5,joRatio:.06,gap:[300,1e3]},stair:{tread:[750,1e3],pitch:[190,290]},stairWalk:{circle:[35,140],circlePieces:240,circleJoin:8,arrow:400,minLine:60,grid:910,pitch:227.5,minTreads:4,treadLength:[550,1150]},carport:{minWall:300,probe:250,join:60,minSide:2400,maxSide:12e3,minArea:12e6,cover:.6,buildingCover:.35},garage:{level:-500,aboveGround:20,shutterHeight:2400,shutterMin:1800,shutterWide:3600,inside:600},ceiling:{pen:[.27,.32],dash:320,gap:170,tilted:5,minLength:1500,step:120,noteNear:1500,reach:600,range:[2e3,4e3],slab:500},voidMark:{min:1500,corner:120,gap:700},guard:{height:1100,near:200},item:{dashMax:200,dashGap:140,corner:90,dashedSize:[400,2700],square:160,washer:[450,760],washerNear:1300,fridge:[560,860],fridgeNear:3500,furnitureLong:[700,2600],furnitureShort:[400,1300],storageShort:[250,1e3],storageLong:[350,4e3]},slant:{minAngle:4,angle:1.5,length:[600,5e3],face:[35,75],cover:.4,end:150},maxPages:6,bed:{penMin:.05,gap:65,long:[1750,2350],short:[700,1850],edge:60,pillow:650},fixture:{penMax:.1,join:3,wallHalf:65,burner:[110,320],kitchenLong:[1500,3600],kitchenShort:[550,1250],sink:[280,1100],tubMin:450,toiletLong:[500,950],toiletShort:[300,650],basinLong:[350,950],basinShort:[250,650],basinGap:450,counterGap:15,counterWidth:[450,2300],counterDepth:[350,800]},porch:{depth:1365,side:455,step:300,minDepth:600,maxDepth:3e3,maxSide:2275,overlap:300,edgeNear:80,edgeCover:.7}},yn={slab:.3,capHeight:.05,capOver:.05,probe:.2,step:.1,ductWidth:.25,ductEnd:.45,ductMinArea:10},Cl=.01,Wi={drop:.03,tile:.02},ee={kitchen:.85,tub:.55,tubRim:.08,toiletSeat:.42,toiletTank:.8,vanity:.8,mirror:[1,1.8],bed:.45,headboard:.8,futon:.12},Re={dpi:200,underlayQuality:.9,pickRadius:4,shadeMin:60,shadeMax:243,shadeRange:12,outline:1,blob:360,blobShare:.4,speck:80,line:110,evenRange:6,even:.55,chip:700,chipRatio:2,ring:[2,5],chipDark:.35,tint:12,box:300,boxRatio:2.5,boxFill:.65,counter:[450,1200,4e3],counterLight:.2,counterBand:3,counterEdge:.66,light:215,thin:100,beside:[3,7,.5,.8],heavy:150,strip:[64,300,3,3],minThickness:50,maxThickness:330,minLength:100,minNew:100,share:.3,stretch:140,face:25,merge:120,join:260,alone:600,stub:150,touch:130,pillar:400,slim:3,pillarThickness:220,outlined:.8,long:2500,row:60,exteriorThickness:175,scale:100,stair:{dark:120,gap:2,minWidth:570,maxWidth:1050,maxRun:3800,minTread:195,maxTread:250,fill:.15,core:.8,line:.85,newels:[30,110,200],step:1,slack:64,slackTurn:38,inner:150,away:12,exit:130,apart:12,closed:.8,ray:.75,bend:12,dotReach:60,dotRing:.3,sameWidth:150,sameTread:14,lowerPart:.75,minSteps:10,maxSteps:17},outer:{minThickness:100,gap:6e3,near:120,row:130,reach:200,dark:130,over:40,trim:60,along:.75,apart:38,white:248,blank:.85,onEdge:130,missed:100,post:2700,postFill:.8,piece:150,cell:20,open:300,minArea:12,jog:350,overlap:300,off:120},balcony:{edge:120,narrow:200,minArea:1.2},terrace:{cell:2,dark:110,tint:24,minArea:1.5,side:900,fill:.6,grout:[110,225],line:.7,joint:300,share:.5},lowered:{cell:2,dark:110,tint:24,floorTint:10,inward:450,min:1,doma:14,garage:45},voidStair:300,compass:{label:/概略方位|方位/,box:[70,140,8],dark:110,minInk:60,minSize:30,round:.15,inner:.85,reach:.6,gap:.35},elevation:{band:[110,215],tint:18,bandMin:4e3,bandHeight:250,maxHeight:12e3,paper:235,minWidth:3e3,minHeight:3e3,widthTolerance:400,beside:120,diff:30,minWindow:250,maxWindow:2500,floorSnap:150,nameBelow:6e3,pages:4},kitchen:{from:550,extend:2e3,gap:60,line:120},labels:{fonts:["MS UI Gothic","MS PGothic","MS Gothic","Meiryo","Yu Gothic","BIZ UDPGothic","Hiragino Sans","Noto Sans JP","sans-serif"],height:[200,330],gap:[300,1e3],turnBelow:3,heightStep:25,dark:120,tint:60,charMax:450,score:.72,pick:.8,stack:1.6,room:50,roomMax:.6,roomMin:8e5,toilet:[400,750],kitchen:1800,maxArea:{"トイレ|便所":3.5,浴室:5,"洗面|脱衣|ランドリー":9,"WIC|SIC|WCL|FCL|クローゼット|収納|物入|納戸|パントリー":9,玄関:9,書斎:9}},voids:{dark:130,tint:60,shrink:3,angle:[8,82],step:1,gap:2,cover:.85,apart:2,busy:.25,min:1500,corner:250,side:500,on:.9,beside:[80,450],parallel:.5,shrinkLoss:.004},restore:{ink:.002,paper:200,black:24,white:250,range:60,smoothReach:2,smoothRange:22,line:175,tint:60,ridge:26,solid:136,solidReach:2,solidAs:192,pages:4,soft:.37,skewDark:140,skewMin:400,skewMax:2.5,skewStep:.05,skewFrom:.1,skewGain:1.15},opening:{min:250,max:3700,maxInside:3200,touch:60,overlap:20,reach:150,plain:130,post:60,dark:130,black:50,tint:60,over:40,trim:60,long:.75,part:.4,sash:130,arrow:[570,650],barb:[57,115],barbLine:.8,beside:.5,arrowOff:170,gridBeyond:[80,600],gridLine:[600,.25],hingeOut:40,hingeIn:110,arc:.9,leaf:.6,inner:.3,swing:[.72,1.02],swingMax:1400,double:[.36,.52],doubleMin:500,clear:.75,plainOff:.2,doubleWide:650,alike:.06,pocket:.5,pocketThin:.5,insideWindow:180,offCentre:.12,halfDoor:300,doubleMax:1e3,entrance:850,fold:[140,420],foldHalf:[25,130],foldAt:700,foldFoot:40,foldMin:900,foldLine:.9,casement:170,casementAngle:[36,54],casementLine:.92,grain:.2,combined:1e3,single:.6,tick:65,slideMin:600,wide:1400,shutter:2200,sweep:2e3,toCentre:220,same:160,bareArrows:5,bareArc:.9,bareSlide:[600,1900],freeDouble:400,freePair:[15,60],freeArc:[.44,.53],freeLight:215,freeClear:.6,freeEnd:160,freeOff:90,stubSeed:64,stubShare:.7,stubEdge:.45,stubRange:24,stubMax:1500,stubJoin:400,stubFace:.65},stairSide:{inWall:60,toWall:150,share:.5,minBand:60,maxBand:190,line:.75,white:244,tint:8,clear:.8,beyond:400,minLength:300},stack:{long:900,step:50,fine:75,candidates:12,near:100,exterior:2,outside:.5,carried:.75,match:.3,matchStair:.15},auto:{shades:9,rough:.3,shadeMin:140,shadeMax:230,apart:4,dark:60,edge:3,minThickness:70,long:600,cell:400,cellMin:10,reach:9,typical:150,enough:2e4,dense:1.5,flatRange:3,flat:.82,side:3e3,margin:300,walls:6}},Ys="flatroof",me=s=>Math.round(s*1e4)/1e4;function Ac([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}function Cc(s,t){const e=Math.max(1,Math.ceil(s/yn.step)),n=[];for(let i=0;i<e;i++){const r=s*i/e,a=s*(i+1)/e;if(!t((r+a)/2))continue;const o=n[n.length-1];o&&r-o[1]<1e-6?o[1]=a:n.push([r,a])}return n}function Sg(s,t,e,n){return s.filter(i=>i.level===t&&i.kind==="ext").flatMap(i=>{const r=(i.base??0)+i.height,a=i.b[0]-i.a[0],o=i.b[1]-i.a[1],l=Math.hypot(a,o),h=Math.abs(o)<.001;if(r<e+yn.slab||!h&&Math.abs(a)>.001||l<.05)return[];const c=[a/l,o/l],f=[-c[1],c[0]],u=m=>[-.2,yn.probe].every(p=>!n.some(g=>Ac([i.a[0]+c[0]*m+f[0]*p,i.a[1]+c[1]*m+f[1]*p],g))),d=(i.thickness+yn.capOver)/2;return Cc(l,u).map(([m,p])=>{const g=m<1e-6?-d:m,y=p>l-1e-6?l+d:p,v=h?[i.a[0]+c[0]*g,i.a[0]+c[0]*y]:[i.a[0]-d,i.a[0]+d],_=h?[i.a[1]-d,i.a[1]+d]:[i.a[1]+c[1]*g,i.a[1]+c[1]*y];return{type:"box",layer:"roof",level:t,tag:Ys,material:"roof",box:[me(Math.min(...v)),me(Math.max(...v)),me(r-.01),me(r+yn.capHeight),me(Math.min(..._)),me(Math.max(..._))]}})})}function Tg(s,t){const e=s.filter(g=>g.level===t&&g.material==="roof"),n=e.flatMap(g=>g.polygon);if(!n.length)return[];const i=n.map(g=>g[0]),r=n.map(g=>g[1]),a=Math.min(...i),o=Math.max(...i),l=Math.min(...r),h=Math.max(...r);if((o-a)*(h-l)<yn.ductMinArea)return[];const c=o-a>=h-l,f=c?(l+h)/2:(a+o)/2,u=(c?a:l)+yn.ductEnd,d=(c?o-a:h-l)-yn.ductEnd*2,m=Math.max(...e.map(g=>g.y+g.thickness));return Cc(d,g=>e.some(y=>Ac(c?[u+g,f]:[f,u+g],y.polygon))).map(([g,y])=>{const v=yn.ductWidth/2;return{type:"box",layer:"roof",level:t,tag:Ys,material:"flatSteel",shadow:!1,box:c?[me(u+g),me(u+y),me(m),me(m+.006),me(f-v),me(f+v)]:[me(f-v),me(f+v),me(m),me(m+.006),me(u+g),me(u+y)]}})}function ps(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[r,a]=s[(e+1)%s.length];t+=n*a-r*i}return t/2}function ho(s){const t=ps(s);if(Math.abs(t)<1e-9){const i=s.length||1;return[s.reduce((r,a)=>r+a[0],0)/i,s.reduce((r,a)=>r+a[1],0)/i]}let e=0,n=0;for(let i=0;i<s.length;i++){const[r,a]=s[i],[o,l]=s[(i+1)%s.length],h=r*l-o*a;e+=(r+o)*h,n+=(a+l)*h}return[e/(6*t),n/(6*t)]}function Xe([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}const Mt=s=>Math.round(s*1e4)/1e4;function Eg(s){const t=[...s.levels].sort((x,w)=>x.elevation-w.elevation),e=t[t.length-1],n=[],i=[],r=[],a=[],o=[],l=[],h=x=>s.rooms.filter(w=>w.level===x&&w.polygon.length>=3),c=x=>t[x+1];t.forEach((x,w)=>{var L;const R=c(w),N=h(x.id),P=s.walls.filter(T=>T.level===x.id);for(const T of N){const z=T.polygon.map(([W,B])=>[Mt(W),Mt(B)]);if(r.push({level:x.id,name:T.name,sub:Rg(T),label:ho(T.polygon).map(Mt),labelSize:Dg(T),polygon:z,floorOffset:T.floorOffset,ceiling:T.ceiling}),T.void)continue;const M=T.floorOffset,F=(L=T.holes)!=null&&L.length?{holes:T.holes.map(W=>W.map(([B,j])=>[Mt(B),Mt(j)]))}:{};w===0?n.push({layer:x.id,level:x.id,polygon:z,...F,y:-x.elevation,thickness:Mt(x.elevation+M-.03),material:"found"}):n.push({layer:x.id,level:x.id,polygon:z,...F,y:Mt(M-.4),thickness:.37,material:"ceil"}),n.push({layer:x.id,level:x.id,polygon:z,...F,y:Mt(M-.03),thickness:.03,material:zg(T.name)?"concrete":Ig(T.name)?"tile":"floor",tag:`floor:${T.id}`,tagLabel:`${x.name} ${T.name}`});const[O,E]=ho(T.polygon),V=T.ceiling??x.ceiling;a.push({layer:x.id,level:x.id,at:[Mt(O),Mt(M+V-.25),Mt(E)],intensity:.3,distance:7,decay:1.8}),o.push({type:"downlight",layer:x.id,level:x.id,at:[Mt(O),Mt(M+V),Mt(E)]})}for(const T of N){const z=T.polygon.map(([V,W])=>[Mt(V),Mt(W)]),M=T.void?x.ceiling:T.ceiling??x.ceiling,F=T.ceiling==null&&T.floorOffset<0?Math.max(x.ceiling,T.floorOffset+M):T.floorOffset+M,{covered:O,open:E}=Cg(z,R?h(R.id).map(V=>V.polygon):[]);if(!T.void)for(const V of O)n.push({layer:"roof",level:x.id,polygon:V,y:Mt(F),thickness:.02,material:"ceil"});for(const V of E)n.push({layer:"roof",level:x.id,polygon:V,y:Mt(F),thickness:.3,material:"ceil"}),n.push({layer:"roof",level:x.id,polygon:V,y:Mt(F+.3),thickness:.02,material:"roof"})}for(const T of s.walls.filter(z=>z.level===x.id)){const z=T.kind==="ext",M=T.base??Math.min(0,...Rl(T,N).map(E=>E.floorOffset)),F=Math.max(x.ceiling,...Rl(T,N).map(E=>E.ceiling??x.ceiling)),O=(T.height??(z?x===e?F+.55:x.height:F))-(T.base==null?M:0);i.push({level:x.id,layer:x.id,a:[Mt(T.a[0]),Mt(T.a[1])],b:[Mt(T.b[0]),Mt(T.b[1])],thickness:T.thickness,kind:T.kind,...M?{base:Mt(M)}:{},height:Mt(O),...z?{inside:Hg(T,N),liningHeight:Mt((x===e?F:x.height)-M)}:{},openings:T.openings.map(E=>{const V=z&&E.type==="door"&&!/^(entrance|shutter)/.test(E.style??""),W=V&&Ng(T,E),B=W&&w===0;return{type:B?"window":E.type,from:Mt(E.from),to:Mt(E.to),sill:Mt(E.style==="shutter"?0:E.sill-M),head:Mt(E.style==="shutter"?E.head:E.head-M),...E.type==="door"&&Gg(T,E,N)?{glass:!0}:V&&!B?{exterior:!0,...W?{glassDoor:!0}:Og(T,E,N,P)?{storage:!0}:{}}:{},...B?{style:"window_vertical"}:E.style?{style:E.style}:{},...E.hinge?{hinge:E.hinge}:{},...E.split!=null?{split:Mt(E.split)}:{}}})})}});const f=t[0];for(const x of i){if(x.level!==f.id||x.kind!=="ext")continue;const w=x.base??0,R=Mt(f.elevation+w-.001),N=x.b[0]-x.a[0],P=x.b[1]-x.a[1],L=Math.hypot(N,P);if(R<=0||L<.01)continue;const T=x.thickness/2-Cl,z=x.thickness/2-Cl,M=N/L,F=P/L,O=-F*T,E=M*T,V=[x.a[0]-M*z,x.a[1]-F*z],W=[x.b[0]+M*z,x.b[1]+F*z],B=[[V[0]+O,V[1]+E],[W[0]+O,W[1]+E],[W[0]-O,W[1]-E],[V[0]-O,V[1]-E]].map(([j,X])=>[Mt(j),Mt(X)]);n.push({layer:f.id,level:f.id,polygon:B,y:Mt(-f.elevation),thickness:R,material:"found"})}t.forEach((x,w)=>{const R=c(w)?h(c(w).id).map(N=>N.polygon):[];o.push(...Sg(i,x.id,x.ceiling,R))}),e&&o.push(...Tg(n,e.id));const u=Wg(s);o.push({type:"box",layer:"site",box:[Mt(u.minX-30),Mt(u.maxX+30),-.1,0,Mt(u.minZ-30),Mt(u.maxZ+30)],material:"grass",shadow:!1}),o.push({type:"box",layer:"site",box:[Mt(u.minX-2),Mt(u.maxX+2),0,.01,Mt(u.minZ-2),Mt(u.maxZ+2)],material:"gravel",shadow:!1});const d=(u.minX+u.maxX)/2,m=(u.minZ+u.maxZ)/2,p=u.maxX-u.minX,g=u.maxZ-u.minZ,y=Math.max(Math.max(p,g)*.95+6,(e.elevation+e.ceiling)*1.8+2),v=(e.elevation+e.ceiling)/2,[_,b]=yc(s.north),[S,C]=[-b,_],A=(x,w,R)=>[Mt(d+y*(x*S+w*_)),R,Mt(m+y*(x*C+w*b))];l.push({id:"extSW",label:"南西",group:"exterior",pos:A(-.7,-1,4.5),target:[Mt(d),Mt(v),Mt(m)]}),l.push({id:"extSE",label:"南東",group:"exterior",pos:A(.8,-1,5.5),target:[Mt(d),Mt(v),Mt(m)]}),l.push({id:"extNW",label:"北西",group:"exterior",pos:A(-.8,1,4.5),target:[Mt(d),Mt(v),Mt(m)]}),t.forEach((x,w)=>{const R=["roof",...t.slice(w+1).map(N=>N.id)];l.push({id:`plan${x.id}`,label:x.name,group:"plan",pos:[Mt(d),Mt(x.elevation+Math.max(p,g)*1.7+4),Mt(m+g*.35+1)],target:[Mt(d),x.elevation,Mt(m)],hide:R,labels:x.id})});for(const x of t)for(const w of h(x.id)){if(w.void||Math.abs(ps(w.polygon))<3)continue;const R=x.elevation+w.floorOffset,{stand:N,look:P}=w.whole?Vg(w.polygon,s.walls.filter(L=>L.level===x.id)):Lg(w.polygon);l.push({id:`int${w.id}`,label:w.name||"部屋",group:"interior",pos:[Mt(N[0]),Mt(R+1.5),Mt(N[1])],look:[Mt(P[0]),Mt(R+1.1),Mt(P[1])]})}return{version:1,...s.north?{north:s.north}:{},meta:{name:s.name,subtitle:"図面をなぞって作成",note:"高さ（床・天井・屋根）は、なぞりデータの階高・天井高・床の上がり下がりから自動で作っています。"},levels:t.map(x=>({id:x.id,name:x.name,elevation:x.elevation,height:x.height,ceiling:x.ceiling})),layers:[...t.map(x=>({id:x.id,name:x.name})),{id:"roof",name:"屋根"},{id:"site",name:"敷地"}],rooms:r,walls:i,slabs:n,primitives:o,lights:a,views:l}}const Ll=.3;function Ag(s,[t,e,n,i]){return[[0,t,1],[0,n,-1],[1,e,1],[1,i,-1]].reduce((a,[o,l,h])=>a.flatMap((c,f)=>{const u=a[(f+1)%a.length],d=(c[o]-l)*h,m=(u[o]-l)*h,p=d>=0?[c]:[];if(d*m<0){const g=d/(d-m);p.push([Mt(c[0]+(u[0]-c[0])*g),Mt(c[1]+(u[1]-c[1])*g)])}return p}),s)}function Cg(s,t){if(!t.length)return{covered:[],open:[s]};const e=s.every((f,u)=>{const d=s[(u+1)%s.length];return Math.abs(f[0]-d[0])<.001||Math.abs(f[1]-d[1])<.001}),n=s.map(f=>f[0]),i=s.map(f=>f[1]),r=(f,u)=>f>Math.min(...u)&&f<Math.max(...u),a=(f,u)=>[...new Set([...u,...t.flatMap(d=>d.map(m=>Mt(m[f]))).filter(d=>r(d,u))])].sort((d,m)=>d-m),o=a(0,n),l=a(1,i),h={covered:[],open:[]},c={covered:0,open:0};for(let f=0;f+1<l.length;f++){let u=null;const d=()=>{u&&h[u.kind].push([[u.x0,l[f]],[u.x1,l[f]],[u.x1,l[f+1]],[u.x0,l[f+1]]]),u=null};for(let m=0;m+1<o.length;m++){const p=[(o[m]+o[m+1])/2,(l[f]+l[f+1])/2];if(!e){const y=Ag(s,[o[m],l[f],o[m+1],l[f+1]]),v=y.length>=3?Math.abs(ps(y)):0;if(v<1e-4)continue;const _=[y.reduce((S,C)=>S+C[0],0)/y.length,y.reduce((S,C)=>S+C[1],0)/y.length],b=t.some(S=>Xe(_,S))?"covered":"open";c[b]+=v,h[b].push(y);continue}if(!Xe(p,s)){d();continue}const g=t.some(y=>Xe(p,y))?"covered":"open";c[g]+=(o[m+1]-o[m])*(l[f+1]-l[f]),u&&u.kind===g?u.x1=o[m+1]:(d(),u={kind:g,x0:o[m],x1:o[m+1]})}d()}return c.open<Ll&&c.covered>=c.open?{covered:[s],open:[]}:c.covered<Ll?{covered:[],open:[s]}:h}function Lg(s){const[t,e,n,i]=Pg(s),r=Math.min(.45,(n-t)/2),a=Math.min(.45,(i-e)/2);return{stand:[Mt(n-r),Mt(i-a)],look:[Mt(t),Mt(e)]}}function Pg(s){const t=[...new Set(s.map(o=>Mt(o[0])))].sort((o,l)=>o-l),e=[...new Set(s.map(o=>Mt(o[1])))].sort((o,l)=>o-l),n=[t[0],e[0],t[t.length-1],e[e.length-1]],i=e.slice(1).map((o,l)=>t.slice(1).map((h,c)=>{const f=(t[c]+h)/2,u=(e[l]+o)/2;return[0,.96].every(d=>[-1,1].every(m=>[-1,1].every(p=>Xe([f+(h-t[c])/2*d*m,u+(o-e[l])/2*d*p],s))))}));let r=n,a=0;for(let o=0;o+1<t.length;o++)for(let l=0;l+1<e.length;l++){let h=t.length-1;for(let c=l;c+1<e.length;c++){let f=o;for(;f<h&&i[c][f];)f++;if(h=f,h===o)break;const u=t[h]-t[o],d=e[c+1]-e[l],m=u*d*Math.min(u,d);m>a+1e-9&&(a=m,r=[t[o],e[l],t[h],e[c+1]])}}return r}function Rg(s){if(!s.name||s.whole)return"";const t=[],e=Math.abs(ps(s.polygon));return!s.void&&e>0&&t.push(`${(e/Mg.jo).toFixed(1)}帖`),s.floorOffset&&t.push(`${s.floorOffset>0?"+":""}${Math.round(s.floorOffset*1e3)}`),s.ceiling&&t.push(`CH${Math.round(s.ceiling*1e3)}`),t.join(" ")}function Dg(s){const t=Math.abs(ps(s.polygon));return Math.max(.8,Math.min(1.6,Math.sqrt(t)*.45))}const Ig=s=>/浴|ポーチ|玄関|土間/.test(s),zg=s=>/ガレージ|車庫|カーポート/.test(s),kg=/浴室|ユニットバス|バスルーム|^(UB|BATH)$/;function Ng(s,t){return s.openings.some(e=>e.type==="window"&&Math.max(e.from-t.to,t.from-e.to)<=Fg)}const Fg=Ec.opening.terraceGap/1e3;function Pl(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=(t.from+t.to)/2,a=s.thickness/2+.15,o=[s.a[0]+e/i*r,s.a[1]+n/i*r];return[1,-1].map(l=>[o[0]-n/i*a*l,o[1]+e/i*a*l])}function Og(s,t,e,n){const i=r=>n.reduce((a,o)=>a+o.openings.filter(l=>l.type!=="window"&&Pl(o,l).some(h=>Xe(h,r.polygon))).length,0);return e.filter(r=>Pl(s,t).some(a=>Xe(a,r.polygon))).some(r=>Ug.test(r.name)||Bg.test(r.name)&&i(r)===1)}const Ug=/物置|倉庫|納戸|外部収納/,Bg=/^(部屋)?$/;function Gg(s,t,e){const n=s.b[0]-s.a[0],i=s.b[1]-s.a[1],r=Math.hypot(n,i)||1,a=(t.from+t.to)/2,o=s.thickness/2+.15,l=[s.a[0]+n/r*a,s.a[1]+i/r*a];return[1,-1].some(h=>{const c=[l[0]-i/r*o*h,l[1]+n/r*o*h];return e.some(f=>kg.test(f.name)&&Xe(c,f.polygon))})}function Vg(s,t){const e=d=>Math.min(1/0,...t.map(m=>{const p=m.b[0]-m.a[0],g=m.b[1]-m.a[1],y=p*p+g*g||1,v=Math.min(1,Math.max(0,((d[0]-m.a[0])*p+(d[1]-m.a[1])*g)/y));return Math.hypot(d[0]-m.a[0]-p*v,d[1]-m.a[1]-g*v)-m.thickness/2})),n=s.map(d=>d[0]),i=s.map(d=>d[1]);let r=ho(s),a=-1;for(let d=Math.min(...n);d<Math.max(...n);d+=.3)for(let m=Math.min(...i);m<Math.max(...i);m+=.3){const p=Xe([d,m],s)?e([d,m]):-1;p>a&&([r,a]=[[d,m],p])}const o=24,l=d=>[Math.cos(d*2*Math.PI/o),Math.sin(d*2*Math.PI/o)],h=Array.from({length:o},(d,m)=>{const p=l(m);let g=0;for(;g<12;g+=.2){const y=[r[0]+p[0]*g,r[1]+p[1]*g];if(!Xe(y,s)||e(y)<.1)break}return g}),c=d=>[-2,-1,0,1,2].reduce((m,p)=>m+h[(d+p+o)%o],0),f=h.reduce((d,m,p)=>c(p)>c(d)?p:d,0),u=[r[0]+l(f)[0]*3,r[1]+l(f)[1]*3];return{stand:r,look:u}}function Hg(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=[-n/i,e/i],a=[(s.a[0]+s.b[0])/2,(s.a[1]+s.b[1])/2],o=[a[0]+r[0]*.3,a[1]+r[1]*.3];if(t.some(h=>Xe(o,h.polygon)))return 1;const l=[a[0]-r[0]*.3,a[1]-r[1]*.3];return t.some(h=>Xe(l,h.polygon))?-1:1}function Rl(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=[-n/i,e/i],a=new Set;for(const o of[.25,.5,.75]){const l=[s.a[0]+e*o,s.a[1]+n*o];for(const h of[1,-1]){const c=[l[0]+r[0]*(s.thickness/2+.05)*h,l[1]+r[1]*(s.thickness/2+.05)*h];t.filter(f=>!f.void&&Xe(c,f.polygon)).forEach(f=>a.add(f))}}return[...a]}function Wg(s){const t=[...s.walls.flatMap(i=>[i.a,i.b]),...s.rooms.flatMap(i=>i.polygon)];if(!t.length)return{minX:0,maxX:8,minZ:0,maxZ:8};const e=t.map(i=>i[0]),n=t.map(i=>i[1]);return{minX:Math.min(...e),maxX:Math.max(...e),minZ:Math.min(...n),maxZ:Math.max(...n)}}const uo=.5,Zi=s=>`${Math.round(s[0]/uo)}_${Math.round(s[1]/uo)}`;function jr(s,t,e){const n=e[0]-t[0],i=e[1]-t[1],r=n*n+i*i;if(r<1e-9)return null;const a=((s[0]-t[0])*n+(s[1]-t[1])*i)/r;if(a<=1e-6||a>=1-1e-6)return null;const o=t[0]+n*a,l=t[1]+i*a;return Math.hypot(s[0]-o,s[1]-l)<=uo?a:null}function Xg(s,t,e,n){const i=[t[0]-s[0],t[1]-s[1]],r=[n[0]-e[0],n[1]-e[1]],a=i[0]*r[1]-i[1]*r[0];if(Math.abs(a)<1e-9)return null;const o=((e[0]-s[0])*r[1]-(e[1]-s[1])*r[0])/a,l=((e[0]-s[0])*i[1]-(e[1]-s[1])*i[0])/a;return o<=1e-6||o>=1-1e-6||l<=1e-6||l>=1-1e-6?null:[s[0]+i[0]*o,s[1]+i[1]*o]}function qg(s){const t=s.map(()=>[]);s.forEach((i,r)=>{s.forEach((a,o)=>{if(r!==o){for(const l of[a.a,a.b]){const h=jr(l,i.a,i.b);h!==null&&t[r].push({t:h,p:l})}if(r<o){const l=Xg(i.a,i.b,a.a,a.b);if(l){const h=jr(l,i.a,i.b),c=jr(l,a.a,a.b);h!==null&&t[r].push({t:h,p:l}),c!==null&&t[o].push({t:c,p:l})}}}})});const e=[],n=new Set;return s.forEach((i,r)=>{const a=[i.a,...t[r].sort((o,l)=>o.t-l.t).map(o=>o.p),i.b];for(let o=0;o+1<a.length;o++){const l=a[o],h=a[o+1];if(Zi(l)===Zi(h))continue;const c=[Zi(l),Zi(h)].sort().join("|");n.has(c)||(n.add(c),e.push({a:l,b:h}))}}),e}function jg(s){const t=qg(s),e=new Map,n=new Map,i=l=>{const h=Zi(l);return e.has(h)||(e.set(h,l),n.set(h,[])),h};for(const l of t){const h=i(l.a),c=i(l.b);n.get(h).push(c),n.get(c).push(h)}const r=(l,h)=>{const c=e.get(l),f=e.get(h);return Math.atan2(f[1]-c[1],f[0]-c[0])};for(const[l,h]of n)h.sort((c,f)=>r(l,c)-r(l,f));const a=new Set,o=[];for(const[l,h]of n)for(const c of h){if(a.has(`${l}>${c}`))continue;const f=[];let u=l,d=c,m=0;for(;!a.has(`${u}>${d}`)&&m++<1e4;){a.add(`${u}>${d}`),f.push(e.get(u));const p=n.get(d),g=p.indexOf(u),y=p[(g-1+p.length)%p.length];u=d,d=y}f.length>=3&&fo(f)>1&&o.push(f)}return o}function fo(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[r,a]=s[(e+1)%s.length];t+=n*a-r*i}return t/2}function $g([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}function Zg(s,t){const e=[s,[s[0]+7,s[1]+11],[s[0]-11,s[1]-7],[s[0]+11,s[1]-7],[s[0]-7,s[1]+11]];for(const n of e){const i=t.filter(r=>$g(n,r)).sort((r,a)=>fo(r)-fo(a));if(i.length)return i[0]}return null}function Yg(s){const t=[];for(let e=0;e<s.length;e++){const n=s[(e-1+s.length)%s.length],i=s[e],r=s[(e+1)%s.length],a=(i[0]-n[0])*(r[1]-i[1])-(i[1]-n[1])*(r[0]-i[0]);Math.abs(a)>1e-6&&t.push(i)}return t}const Li=s=>{const t=s.p1[0]===s.p2[0],e=t?1:0;return{v:t,at:s.p1[1-e],from:Math.min(s.p1[e],s.p2[e]),to:Math.max(s.p1[e],s.p2[e]),t:s.thickness}};function Jg(s,t,e,n){const i=Re.outer,r=n.t/2+i.over,a=Math.ceil((n.from+i.trim)/e),o=Math.floor((n.to-i.trim)/e);if(o-a<3)return 2;const l=(f,u)=>{const d=Math.round(t.x+(n.v?u:f)),m=Math.round(t.y+t.height-(n.v?f:u));return d>=0&&m>=0&&d<s.width&&m<s.height&&s.data[m*s.width+d]<=i.dark};let h=0,c=-1/0;for(let f=Math.round((n.at-r)/e);f<=(n.at+r)/e;f++){let u=0;for(let d=a;d<=o;d++)(l(d,f)||l(d,f+1))&&u++;u<(o-a+1)*i.along||(f-c)*e<i.apart||(h++,c=f)}return h}function Kg(s,t,e,n){const i=Re.outer,r=(o,l)=>{let h=0,c=0;for(let f=Math.ceil((n.from+i.trim)/e);f<(n.to-i.trim)/e;f++)for(let u=Math.round((n.at+o)/e);u<(n.at+l)/e;u++){const d=Math.round(t.x+(n.v?u:f)),m=Math.round(t.y+t.height-(n.v?f:u));c++,d>=0&&m>=0&&d<s.width&&m<s.height&&s.data[m*s.width+d]>=i.white&&h++}return c?h/c:0},a=n.t/2;return r(-a*.6,a*.6)>=i.blank&&r(-a-300,-a-100)<.5&&r(a+100,a+300)<.5}function Qg(s){const t=Re.outer,e=[];for(const n of s)if(!(n.t<t.minThickness))for(const i of[-1,1]){const r=i>0?n.to:n.from;let a=1/0;for(const o of s)if(o!==n){if(o.v===n.v){if(Math.abs(o.at-n.at)>t.row)continue;const l=i>0?o.from-r:r-o.to;l>0&&(a=Math.min(a,l))}else if(n.at>=o.from-t.reach&&n.at<=o.to+t.reach){const l=(o.at-r)*i;l>o.t/2+t.near&&(a=Math.min(a,l))}}a>0&&a<=t.gap&&e.push({...n,from:i>0?r:r-a,to:i>0?r+a:r})}return e}function Gx(s,t,e,n){const i=Re.outer,r=e.map(Li);if(!r.length)return null;const a=Qg(r).filter(A=>{const x=A.to-A.from<=i.near?2:Jg(s,t,n,A);return x>=2||x===1&&A.t>=Re.exteriorThickness&&Kg(s,t,n,A)}),o=[...r,...a],l=A=>o.flatMap(x=>x.v===A?[x.at-x.t,x.at+x.t]:[x.from-x.t,x.to+x.t]),h=l(!0),c=l(!1),f=i.cell,u=i.open*2+f*4,d=Math.min(...h)-u,m=Math.min(...c)-u,p=Math.ceil((Math.max(...h)+u-d)/f),g=Math.ceil((Math.max(...c)+u-m)/f),y=new Uint8Array(p*g);for(const A of o){const x=A.t/2,w=x,[R,N,P,L]=A.v?[A.at-x,A.at+x,A.from-w,A.to+w]:[A.from-w,A.to+w,A.at-x,A.at+x];for(let T=Math.round((P-m)/f);T<(L-m)/f;T++)y.fill(1,T*p+Math.round((R-d)/f),T*p+Math.ceil((N-d)/f))}const v=new Uint8Array(p*g),_=[0];for(v[0]=1;_.length;){const A=_.pop(),x=A%p,w=(A-x)/p;for(const R of[x>0?A-1:-1,x<p-1?A+1:-1,w>0?A-p:-1,w<g-1?A+p:-1])R>=0&&!v[R]&&!y[R]&&(v[R]=1,_.push(R))}const b=Lc(v.map(A=>1-A),p,g,Math.round(i.open/f)),S=tx(b,p,g);if(!S||S.n*f*f<i.minArea*1e6)return null;const C=Go(S.mask,p,g).map(([A,x])=>[d+A*f,m+x*f]);return ex(C,r)}function Lc(s,t,e,n){const i=(r,a)=>{let o=r;for(const l of[1,t]){const h=o.slice();for(let c=0;c<o.length;c++)if(o[c]===a)for(let f=-n;f<=n;f++){const u=c+f*l;u>=0&&u<h.length&&(l!==1||Math.floor(u/t)===Math.floor(c/t))&&(h[u]=a)}o=h}return o};return i(i(s,0),1)}function tx(s,t,e){const n=new Uint8Array(t*e);let i=[];for(let a=0;a<s.length;a++){if(!s[a]||n[a])continue;const o=[a];n[a]=1;for(let l=0;l<o.length;l++){const h=o[l],c=h%t;for(const f of[c>0?h-1:-1,c<t-1?h+1:-1,h-t,h+t])f>=0&&f<s.length&&s[f]&&!n[f]&&(n[f]=1,o.push(f))}o.length>i.length&&(i=o)}if(!i.length)return null;const r=new Uint8Array(t*e);for(const a of i)r[a]=1;return{mask:r,n:i.length}}function Go(s,t,e){const n=(u,d)=>u>=0&&d>=0&&u<t&&d<e&&s[d*t+u]===1,i=s.indexOf(1),r=i%t,a=(i-r)/t;let o=r,l=a,h=1,c=0;const f=[];do{const u=o+(h>0?0:h<0||c>0?-1:0),d=l+(c>0?0:c<0?-1:h>0?0:-1),m=o+(h>0?0:h<0?-1:c>0?0:-1),p=l+(c>0?0:c<0||h>0?-1:0);n(m,p)?(f.push([o,l]),[h,c]=[c,-h]):n(u,d)||(f.push([o,l]),[h,c]=[-c,h]),o+=h,l+=c}while(o!==r||l!==a||f.length>1e5);return f.push([r,a]),f}function ex(s,t){const e=Re.outer;let n=s;for(;;){let a=fs(n);if(a.length<4)return null;if(a=ns(a),n=is(a),a.length<=4)break;const o=a.reduce((f,u,d)=>Xn(u)<Xn(a[f])?d:f,0);if(Xn(a[o])>=e.jog)break;const l=a[(o+a.length-1)%a.length],h=a[(o+1)%a.length],c=Xn(l)>=Xn(h)?l.at:h.at;l.at=h.at=c,a.splice(o,1),n=is(ns(a))}const i=fs(n);for(const a of i){const o=Math.min(a.a,a.b),l=Math.max(a.a,a.b),h=new Map;for(const f of t){const u=Math.min(l,f.to)-Math.max(o,f.from);f.v!==a.v||u<e.overlap||Math.abs(f.at-a.at)>f.t/2+e.off||h.set(f.at,(h.get(f.at)??0)+u)}const c=[...h].sort((f,u)=>u[1]-f[1])[0];c&&(a.at=c[0])}const r=is(ns(i)).map(([a,o])=>[Math.round(a),Math.round(o)]);return r.length>=4?r:null}const Xn=s=>Math.abs(s.b-s.a);function fs(s){return s.map((t,e)=>{const n=s[(e+1)%s.length],i=t[0]===n[0];return i?{v:i,at:t[0],a:t[1],b:n[1]}:{v:i,at:t[1],a:t[0],b:n[0]}}).filter(t=>t.a!==t.b)}function ns(s){const t=s.map(e=>({...e}));for(let e=0;t.length>1&&e<t.length;){const n=t[(e+1)%t.length];if(t[e].v!==n.v){e++;continue}const i=t[e],r=Xn(i)>=Xn(n)?i.at:n.at;t[e]={v:i.v,at:r,a:i.a,b:n.b},t.splice((e+1)%t.length,1),e=0}return t}function is(s){const t=s.map((e,n)=>{const i=s[(n+s.length-1)%s.length];return e.v?[e.at,i.at]:[i.at,e.at]});return s.forEach((e,n)=>{const i=t[n],r=t[(n+1)%t.length],a=e.v?1:0;e.a=i[a],e.b=r[a]}),t}const Vo=s=>fs(s).map(t=>({v:t.v,at:t.at,from:Math.min(t.a,t.b),to:Math.max(t.a,t.b)}));function Vx(s,t,e,n,i,r){const a=Re.outer,o=n.map(Li),l=[];for(const h of Vo(i)){const c=o.filter(m=>m.v===h.v&&Math.abs(m.at-h.at)<=a.onEdge&&m.to>h.from&&m.from<h.to);if(!c.length)continue;const f=c.reduce((m,p)=>p.to-p.from>m.to-m.from?p:m).t,u=m=>c.some(g=>m>=g.from-f/2&&m<=g.to+f/2)?!1:[-.3,-.15,0,.15,.3].filter(g=>{const y=h.at+f*g,v=Math.round(t.x+(h.v?y:m)/r),_=Math.round(t.y+t.height-(h.v?m:y)/r);return v>=0&&_>=0&&v<s.width&&_<s.height&&Math.abs(s.data[_*s.width+v]-e)<=Re.shadeRange}).length>=4;let d=null;for(let m=h.from;m<=h.to;m+=r){if(u(m)){d??(d=m);continue}if(d!==null&&m-d>=a.missed){const p=Math.round(d),g=Math.round(m);l.push(h.v?{p1:[h.at,p],p2:[h.at,g],thickness:f}:{p1:[p,h.at],p2:[g,h.at],thickness:f})}d=null}}return l}function nx(s,t,e,n,i,r){const a=Go(s,t,e).map(([l,h])=>[n+l*r,i+h*r]),o=ns(fs(a));return o.length>=4?is(o).map(([l,h])=>[Math.round(l),Math.round(h)]):null}function Hx(s,t){const e=Re.outer,n=Re.balcony,i=[...s.map(Li),...Vo(t).map(C=>({...C,t:n.edge}))];if(!i.length)return[];const r=C=>i.flatMap(A=>A.v===C?[A.at-A.t,A.at+A.t]:[A.from-A.t,A.to+A.t]),a=r(!0),o=r(!1),l=e.cell,h=l*4,c=Math.min(...a)-h,f=Math.min(...o)-h,u=Math.ceil((Math.max(...a)+h-c)/l),d=Math.ceil((Math.max(...o)+h-f)/l),m=new Uint8Array(u*d);for(const C of i){const A=Math.max(C.t/2,l),[x,w,R,N]=C.v?[C.at-A,C.at+A,C.from-A,C.to+A]:[C.from-A,C.to+A,C.at-A,C.at+A];for(let P=Math.max(0,Math.round((R-f)/l));P<Math.min(d,(N-f)/l);P++)m.fill(1,P*u+Math.max(0,Math.round((x-c)/l)),P*u+Math.min(u,Math.ceil((w-c)/l)))}const p=new Uint8Array(u*d),g=[0];for(p[0]=1;g.length;){const C=g.pop(),A=C%u,x=(C-A)/u;for(const w of[A>0?C-1:-1,A<u-1?C+1:-1,x>0?C-u:-1,x<d-1?C+u:-1])w>=0&&!p[w]&&!m[w]&&(p[w]=1,g.push(w))}const y=new Uint8Array(u*d);for(let C=0;C<y.length;C++){if(p[C]||m[C])continue;const A=C%u,x=(C-A)/u;Pc([c+(A+.5)*l,f+(x+.5)*l],t)||(y[C]=1)}const v=[],_=new Uint8Array(u*d),b=Math.round(n.narrow/l),S=Lc(y,u,d,b);for(let C=0;C<S.length;C++){if(!S[C]||_[C])continue;const A=[C];_[C]=1;for(let N=0;N<A.length;N++){const P=A[N],L=P%u;for(const T of[L>0?P-1:-1,L<u-1?P+1:-1,P-u,P+u])T>=0&&T<S.length&&S[T]&&!_[T]&&(_[T]=1,A.push(T))}if(A.length*l*l<n.minArea*1e6)continue;const x=new Uint8Array(u*d);for(const N of A)x[N]=1;const w=Go(x,u,d).map(([N,P])=>[c+N*l,f+P*l]),R=ns(fs(w));R.length<4||v.push(is(R).map(([N,P])=>[Math.round(N),Math.round(P)]))}return v}function Wx(s,t,e,n,i){const r=Re.outer,a=n.map(Li).filter(c=>c.t>=Re.exteriorThickness),o=[],l=(c,f)=>{const u=Math.round(t.x+c/i),d=Math.round(t.y+t.height-f/i);return u>=0&&d>=0&&u<s.width&&d<s.height&&Math.abs(s.data[d*s.width+u]-e)<=Re.shadeRange},h=(c,f)=>n.some(u=>{const d=Li(u),[m,p]=d.v?[f,c]:[c,f];return Math.abs(p-d.at)<=d.t/2&&m>=d.from-d.t/2&&m<=d.to+d.t/2});for(const c of a.filter(f=>!f.v))for(const f of a.filter(u=>u.v)){const u=f.at,d=c.at,m=Math.min(c.t,f.t);if(u>c.from-m&&u<c.to+m&&d>f.from-m&&d<f.to+m||Math.max(c.from-u,u-c.to)>r.post||Math.max(f.from-d,d-f.to)>r.post||h(u,d))continue;let p=0,g=0;for(let A=-.3;A<=.31;A+=.15)for(let x=-.3;x<=.31;x+=.15)g++,l(u+A*m,d+x*m)&&p++;if(p<g*r.postFill)continue;const y=(A,x)=>{let w=0;const R=A?f.t:c.t;for(;w<r.post&&[-.3,-.15,0,.15,.3].filter(N=>A?l(u+N*R,d+x*(w+i)):l(u+x*(w+i),d+N*R)).length>=4;)w+=i;return w},[v,_,b,S]=[y(!1,-1),y(!1,1),y(!0,-1),y(!0,1)],C=A=>Math.round(A);o.push({p1:[C(u-v),C(d)],p2:[C(u+_),C(d)],thickness:c.t},{p1:[C(u),C(d-b)],p2:[C(u),C(d+S)],thickness:f.t})}return o}function Xx(s,t){const e=Re.outer,n=Vo(t);return s.flatMap(i=>{const r=Li(i),a=r.v?1:0,o=t.filter(c=>Math.abs(c[1-a]-r.at)<=e.onEdge).map(c=>c[a]).concat(n.filter(c=>c.v!==r.v&&r.at>c.from&&r.at<c.to).map(c=>c.at)).filter(c=>c>r.from+e.piece&&c<r.to-e.piece).sort((c,f)=>c-f),l=[r.from,...o.filter((c,f)=>f===0||c-o[f-1]>e.piece),r.to],h=[];for(let c=0;c+1<l.length;c++){const f=(l[c]+l[c+1])/2,d=n.some(p=>p.v===r.v&&Math.abs(p.at-r.at)<=e.onEdge&&f>=p.from-20&&f<=p.to+20)||!Pc(r.v?[r.at,f]:[f,r.at],t),m=h[h.length-1];m&&m.exterior===d?m.to=l[c+1]:h.push({from:l[c],to:l[c+1],exterior:d})}return h.map(c=>({...i,p1:r.v?[r.at,c.from]:[c.from,r.at],p2:r.v?[r.at,c.to]:[c.to,r.at],exterior:c.exterior}))})}function Pc([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++)e[i][1]>t!=e[r][1]>t&&s<(e[r][0]-e[i][0])*(t-e[i][1])/(e[r][1]-e[i][1])+e[i][0]&&(n=!n);return n}function ix(s){const t=s;return!t||t.format!=="plan-interchange"||!Array.isArray(t.floors)?!1:"y_up"in t||t.floors.some(e=>(e.walls??[]).some(n=>Array.isArray(n.p1)))}const $r=vg,gn=(Tl.outer-Tl.inner)/2;function sx(s){var r,a,o,l,h;if(s.y_up===!1)throw new Error("y が下向きの座標には、まだ対応していません");const t=[],e=[],n=s.floors.map((c,f)=>{var w,R,N,P,L,T,z;const u=[],d=[],m=[],p=[],g=new Map((c.walls??[]).map(M=>[M.id,M])),y=new Map,v=Math.min(0,...(c.rooms??[]).map(M=>M.floor_level_mm??0));for(const M of c.walls??[]){if(M.kind==="kamachi"&&v===0)continue;const F=$r[M.kind],O=F??$r.interior;if(!O.render)continue;F||e.push({floor:c.id,message:`知らない壁の種類「${M.kind}」（${M.id}）を内壁として表示`,position:[(M.p1[0]+M.p2[0])/2,(M.p1[1]+M.p2[1])/2]});let E=[...M.p1],V=[...M.p2];if(M.kind==="exterior"&&M.outside){const B=V[0]-E[0],j=V[1]-E[1],X=Math.hypot(B,j)||1,H=M.outside==="right"?[j/X,-B/X]:[-j/X,B/X],$=[B/X,j/X];E=[E[0]+H[0]*gn-$[0]*gn,E[1]+H[1]*gn-$[1]*gn],V=[V[0]+H[0]*gn+$[0]*gn,V[1]+H[1]*gn+$[1]*gn],y.set(M.id,gn)}const W=M.kind==="exterior"?"exterior":M.kind==="koshikabe"||M.kind==="guard"?"wainscot":M.kind==="parapet"?"outdoor":"interior";u.push({id:M.id,kind:W,start:E,end:V,thickness:O.thickness,...(M.kind==="koshikabe"||M.kind==="guard")&&M.height_mm?{heightMm:M.height_mm}:{},...M.kind==="sagari"?{hanging:!0,hangMm:M.drop_mm??null}:{},...M.kind==="kamachi"?{baseMm:v,heightMm:-v}:{}})}for(const M of c.openings??[]){const F=g.get(M.wall),O=M.type,E=O.startsWith("window")?"window":O==="pass_through"?"opening":"door";if(F&&!((w=$r[F.kind])!=null&&w.render))continue;const V=M.height_mm==null&&E==="window"?yg(M.code):null,W=M.height_mm??V;d.push({id:M.id,category:E,type:O,wallId:M.wall,offset:M.from_mm+M.width_mm/2+(y.get(M.wall)??0),width:M.width_mm,height:W,sillHeight:M.sill_mm??null,symbol:null,isEntrance:O.startsWith("entrance"),hinge:M.hinge??null,...M.split_mm!=null?{split:M.split_mm+(y.get(M.wall)??0)}:{},...V!=null?{heightSource:"code"}:{}})}const _=(c.walls??[]).filter(M=>M.kind!=="guard"&&M.kind!=="parapet").map(M=>({a:M.p1,b:M.p2})),b=jg(_);for(const M of c.rooms??[]){const F=M.points&&M.points.length>=3?M.points:Zg(M.seed,b);F||e.push({floor:c.id,message:`部屋「${M.name}」が壁で閉じていない（床を作れない）`,position:M.seed}),m.push({id:`${c.id}-${M.id}`,name:M.name,polygon:F?Yg(F).map(O=>[Math.round(O[0]),Math.round(O[1])]):null,labelPosition:M.seed,floorLevelMm:M.floor_level_mm??0,ceilingMm:M.ceiling_mm??null})}if(c.outline&&c.outline.length>=3&&(c.rooms??[]).every(M=>M.points)){const M=(c.lowered??[]).filter(E=>E.points.length>=4),F=[...M.map(E=>E.points),...(c.rooms??[]).map(E=>E.points)];(F.length?ox(c.outline,F):[{ring:c.outline,holes:[]}]).forEach(({ring:E,holes:V},W)=>m.push({id:`${c.id}-outline${W?W+1:""}`,name:`${f+1}階`,polygon:E,whole:!0,...V.length?{holes:V}:{}}));for(const E of M)m.push({id:`${c.id}-${E.id}`,name:E.name,polygon:E.points,labelPosition:null,floorLevelMm:E.floor_level_mm,ceilingMm:Math.round(Bo.ceiling*1e3-E.floor_level_mm)})}for(const M of[...c.fixtures??[],...c.storage??[],...c.furniture??[]]){if(!M.size_mm){e.push({floor:c.id,message:`設備 ${M.id}（${M.kind??M.part??"?"}）は大きさ（size_mm）がないので置けない`,position:M.pos});continue}const[F,O]=M.size_mm;p.push({id:M.id,type:rx(M.kind),position:[M.pos[0],M.pos[1]],size:[F,O],rotation:M.rot_deg??0,height:M.height_mm??null,...M.back?{back:M.back,parts:(M.parts??[]).map(E=>({kind:E.kind,position:E.pos,size:E.size_mm}))}:{}})}const S=[];for(const M of c.stairs??[]){if(!((R=M.cells)!=null&&R.length)&&!((N=M.steps)!=null&&N.length)){e.push({floor:c.id,message:`階段 ${M.id} にマスがない（作らない）`});continue}S.push({id:M.id,cells:M.cells??[],rail:M.rail??null,...(P=M.steps)!=null&&P.length?{steps:M.steps,open:!!M.open,...(L=M.guards)!=null&&L.length?{guards:M.guards}:{},...(T=M.holes)!=null&&T.length?{holes:M.holes}:{}}:{}})}const C=(c.roofs??[]).map(M=>({id:M.id,kind:M.kind,points:M.points,pitch:M.pitch??null,eaveMm:M.eave_mm??null,ridge:M.ridge??null,slope:M.slope??null})),A=(c.ceilings??[]).map(M=>({id:M.id,kind:M.kind,points:M.points,heightMm:M.height_mm??null})),x=(c.outdoor??[]).filter(M=>{var F;return(M.kind==="porch"||M.kind==="step"||M.kind==="balcony")&&(((F=M.points)==null?void 0:F.length)??0)>=3}).map(M=>({kind:M.kind,points:M.points}));return{id:c.id,level:f+1,levelMm:c.level_mm??null,floorHeightMm:c.floor_height_mm??null,walls:u,openings:d,rooms:m,fixtures:p,stairs:S,roofs:C,ceilings:A,outdoor:x,voids:(c.voids??[]).map(M=>M.points),...(z=c.steps)!=null&&z.length?{steps:c.steps.map(M=>M.points)}:{}}});return{pi:{format:"plan-interchange",version:s.version,units:"mm",source:{tool:((r=s.meta)==null?void 0:r.created_by)??"jw-auto-plan",cad:"walkinhome",stage:s.stage??"detected",title:((a=s.meta)==null?void 0:a.title)??null,projectId:((o=s.meta)==null?void 0:o.project_id)??null},glToFlMm:((l=s.meta)==null?void 0:l.gl_to_fl_mm)??null,northDeg:((h=s.meta)==null?void 0:h.north_deg)??null,floors:n,warnings:[...s.warnings??[],...e,...t.map(c=>{const f=/^([^：]+)：(.*)$/.exec(c);return f?{floor:f[1],message:f[2]}:{message:c}})]},notes:t}}function rx(s){return s?/kitchen/i.test(s)?"kitchen":/^ub$|unit_?bath|^bath/i.test(s)?"unit_bath":/toilet|^wc$/i.test(s)?"toilet":/slop/i.test(s)?"slop_sink":/^washer$/i.test(s)?"washer":/vanity|wash|sink/i.test(s)?"vanity":s:"other"}function ox(s,t){const n=s.map(d=>d[0]),i=s.map(d=>d[1]),r=Math.min(...n)-25,a=Math.min(...i)-25,o=Math.ceil((Math.max(...n)+25-r)/25),l=Math.ceil((Math.max(...i)+25-a)/25),h=(d,m,p)=>{let g=!1;for(let y=0,v=d.length-1;y<d.length;v=y++)d[y][1]>p!=d[v][1]>p&&m<(d[v][0]-d[y][0])*(p-d[y][1])/(d[v][1]-d[y][1])+d[y][0]&&(g=!g);return g},c=new Uint8Array(o*l);for(let d=0;d<l;d++)for(let m=0;m<o;m++){const p=r+(m+.5)*25,g=a+(d+.5)*25;h(s,p,g)&&!t.some(y=>h(y,p,g))&&(c[d*o+m]=1)}const f=[],u=new Uint8Array(o*l);for(let d=0;d<c.length;d++){if(!c[d]||u[d])continue;const m=new Uint8Array(o*l),p=[d];u[d]=1;for(let v=0;v<p.length;v++){const _=p[v],b=_%o;m[_]=1;for(const S of[b>0?_-1:-1,b<o-1?_+1:-1,_-o,_+o])S>=0&&S<c.length&&c[S]&&!u[S]&&(u[S]=1,p.push(S))}if(p.length<16)continue;const g=nx(m,o,l,r,a,25);if(!g)continue;const y=t.filter(v=>v.every(_=>h(g,_[0],_[1])));f.push({ring:g,holes:y})}return f}const ae=s=>Math.round(s*1e4)/1e4,Vt={front:{color:"#ece9e3",roughness:.28},counter:{color:"#f3f2ef",roughness:.22},plinth:{color:"#3b3c3e",roughness:.6},carcass:{color:"#4a4b4d",roughness:.7},seam:{color:"#2b2c2e",roughness:.8},china:{color:"#f7f7f5",roughness:.12},seat:{color:"#efefec",roughness:.3},hob:{color:"#161718",roughness:.08,metalness:.2},ring:{color:"#55585c",roughness:.3},mirror:{color:"#d3dadd",roughness:.08,metalness:.55},ubFloor:{color:"#c9cbca",roughness:.7},apron:{color:"#eeeeeb",roughness:.25},fridge:{color:"#e4e5e4",roughness:.25,metalness:.15},washer:{color:"#f1f1ef",roughness:.3},shoe:{color:"#d9cbb6",roughness:.55},leg:{color:"#4a3a2c",roughness:.6}};function ax(s,t,e){const n=(P,L)=>{const[T,z]=e(P),M=L[0]/2e3,F=L[1]/2e3;return[T-M,T+M,z-F,z+F]},i=n(s.position,s.size),r=P=>{var T;const L=(T=s.parts)==null?void 0:T.find(z=>z.kind===P);return L?n(L.position,L.size):null},a=[],o=([P,L,T,z],M,F,O,E=0)=>{L-P>.002&&z-T>.002&&F-M>.001&&a.push({type:"box",layer:t,level:t,material:O,box:[ae(P),ae(L),ae(M),ae(F),ae(T),ae(z)],...E?{radius:E}:{}})},l=(P,L,T,z,M,F)=>a.push({type:"cylinder",layer:t,level:t,material:F,at:[ae(P),ae((z+M)/2),ae(L)],radius:ae(T),height:ae(M-z)}),h=([P,L,T,z],M)=>[P+M,L-M,T+M,z-M],c=s.back??"n",f=c==="n"||c==="s",u=f?i[1]-i[0]:i[3]-i[2],d=f?i[3]-i[2]:i[1]-i[0],m=f?(i[0]+i[1])/2:(i[2]+i[3])/2,p=c==="n"?i[2]:c==="s"?i[3]:c==="w"?i[0]:i[1],g=c==="n"||c==="w"?1:-1,y=(P,L)=>f?[m+P,p+g*L]:[p+g*L,m+P],v=(P,L,T,z)=>{const[M,F]=y(P,T),[O,E]=y(L,z);return[Math.min(M,O),Math.max(M,O),Math.min(F,E),Math.max(F,E)]},_=(P,L,T,z,M,F,O)=>{const V=[],W=($,it)=>{const et=$/32*Math.PI*2,[nt,Q]=y(P+Math.cos(et)*T,L+Math.sin(et)*z);return[ae(nt),ae(it),ae(Q)]},[B,j]=y(P,L),X=(f?1:-1)*g<0,H=($,it,et)=>V.push(...X?[$,et,it]:[$,it,et]);for(let $=0;$<32;$++)H([ae(B),ae(F),ae(j)],W($+1,F),W($,F)),H([ae(B),ae(M),ae(j)],W($,M),W($+1,M)),H(W($,M),W($+1,F),W($+1,M)),H(W($,M),W($,F),W($+1,F));a.push({type:"mesh",layer:t,level:t,triangles:V,material:O})},b=(P,L,T,z)=>P.forEach(M=>o(v(M-.002,M+.002,L,L+.003),T,z,Vt.seam)),S=(P,L,T,z)=>P.forEach(M=>o(v(T,z,L,L+.003),M-.002,M+.002,Vt.seam)),C=(P,L,T,z)=>o(v(P,L,T,T+.022),z-.008,z+.008,"stainless",.006),A=(P,L,T,z)=>o(v(P-.008,P+.008,L,L+.022),T,z,"stainless",.006),x=(P,L,T,z,M,F=0)=>{const[O,E,V,W]=P,B=[O,E,...L.flatMap(X=>[X[0],X[1]])].map(X=>Math.min(E,Math.max(O,X))).sort((X,H)=>X-H),j=[V,W,...L.flatMap(X=>[X[2],X[3]])].map(X=>Math.min(W,Math.max(V,X))).sort((X,H)=>X-H);for(let X=0;X+1<B.length;X++)for(let H=0;H+1<j.length;H++){const $=(B[X]+B[X+1])/2,it=(j[H]+j[H+1])/2;L.some(et=>$>et[0]&&$<et[1]&&it>et[2]&&it<et[3])||o([B[X],B[X+1],j[H],j[H+1]],T,z,M,F)}},w=(P,L,T,z)=>{const[M,F,O,E]=P,V=.006,W=L-T;o(P,W-V,W,z),o([M,F,O,O+V],W,L,z),o([M,F,E-V,E],W,L,z),o([M,M+V,O,E],W,L,z),o([F-V,F,O,E],W,L,z),l((M+F)/2,(O+E)/2,.035,W,W+.002,"steel")},R=(P,L,T,z,M)=>{const[F,O]=y(P,L);l(F,O,.024,T,T+.04,"stainless"),l(F,O,.013,T+.04,T+z,"stainless"),o(v(P-.011,P+.011,L,L+M),T+z-.022,T+z,"stainless"),o(v(P+.012,P+.11,L-.008,L+.008),T+z*.55,T+z*.55+.014,"stainless")},N=(P,L,T,z,M,F,O={})=>{var $,it;const E=O.plinth??0,V=.018,W=.0025;E&&o(v(P+.01,L-.01,0,T-.06),z,z+E,Vt.plinth);const B=z+E;o(v(P,L,0,T-V),B,M,Vt.carcass);const j=Math.max(1,Math.round((L-P)/.6)),X=(L-P)/j,H=($=O.drawers)!=null&&$.length?[B,...O.drawers.map(et=>B+(M-B)*et),M]:[B,M];for(let et=0;et<j;et++)for(let nt=0;nt+1<H.length;nt++){const Q=P+X*et+W,ut=P+X*(et+1)-W;o(v(Q,ut,T-V,T),H[nt]+W,H[nt+1]-W,F,.003)}if((it=O.drawers)!=null&&it.length)for(const et of H.slice(1))for(let nt=0;nt<j;nt++)C(P+X*nt+.06,P+X*(nt+1)-.06,T,et-.04);else for(let et=0;et<j;et++){const nt=P+X*(et+.5),Q=et%2===0?1:-1,ut=O.tall?[B+(M-B)*.42,B+(M-B)*.58]:[M-.2,M-.05];A(nt+Q*(X/2-.05),T,ut[0],ut[1])}};if(s.type==="kitchen"||s.type==="counter"){const P=ee.kitchen,L=d,T=r("sink"),z=r("cooktop");if(N(-u/2+.005,u/2-.005,L-.025,0,P-.04,Vt.front,{plinth:.08,drawers:[.38,.72]}),x(i,T?[T]:[],P-.04,P,Vt.counter,T?0:.006),T){w(h(T,.01),P,.2,"stainless"),o(T,P-.002,P+.001,"alu");const[M,F]=[(T[0]+T[1])/2,(T[2]+T[3])/2],O=f?M-m:F-m,E=f?Math.min(Math.abs(T[2]-p),Math.abs(T[3]-p)):Math.min(Math.abs(T[0]-p),Math.abs(T[1]-p));R(O,Math.max(.03,E-.05),P,.32,.2)}if(z){o(z,P,P+.006,Vt.hob);const[M,F,O,E]=z,V=F-M>=E-O,W=V?F-M:E-O,B=V?E-O:F-M;for(const[j,X,H]of[[.27,.42,1],[.73,.42,1],[.5,.78,.7]]){const $=V?M+W*j:M+B*X,it=V?O+B*X:O+W*j,et=Math.min(W,B)*.19*H;l($,it,et,P+.006,P+.0068,Vt.ring),l($,it,et-.006,P+.0068,P+.0072,Vt.hob)}}}else if(s.type==="unit_bath"){o(i,0,.05,Vt.ubFloor);const P=i[1]-i[0]>=i[3]-i[2],L=r("tub")??(P?[i[0]+.05,i[1]-.05,i[2]+.05,i[2]+(i[3]-i[2])*.5]:[i[0]+.05,i[0]+(i[1]-i[0])*.5,i[2]+.05,i[3]-.05]),[T,z,M,F]=L,O=ee.tubRim;o(L,.05,.12,"white"),o(h(L,O),.12,.13,Vt.china),o([T,z,M,M+O],.12,ee.tub,"white"),o([T,z,F-O,F],.12,ee.tub,"white"),o([T,T+O,M+O,F-O],.12,ee.tub,"white"),o([z-O,z,M+O,F-O],.12,ee.tub,"white");const E=P?M-i[2]>i[3]-F?"z0":"z1":T-i[0]>i[1]-z?"x0":"x1",V=E==="z0"?[T,z,M-.015,M]:E==="z1"?[T,z,F,F+.015]:E==="x0"?[T-.015,T,M,F]:[z,z+.015,M,F];o(V,.05,ee.tub-.01,Vt.apron);const W=E==="z0"?[i[0],i[1],i[2],M]:E==="z1"?[i[0],i[1],F,i[3]]:E==="x0"?[i[0],T,i[2],i[3]]:[z,i[1],i[2],i[3]];W[1]-W[0]>.2&&W[3]-W[2]>.2&&l((W[0]+W[1])/2,(W[2]+W[3])/2,.06,.05,.052,"steel")}else if(s.type==="toilet"){const P=Math.min(u-.02,.44),L=Math.min(d*.3,.2),T=Math.min(.24,(d-L)/2-.01),z=Math.min(u/2-.02,.19),M=L+T;o(v(-P/2,P/2,.01,L),.36,ee.toiletTank-.02,Vt.china,.03),o(v(-P/2-.005,P/2+.005,.005,L+.008),ee.toiletTank-.02,ee.toiletTank,Vt.seat,.01),o(v(-z*.55,z*.55,L-.02,L+.06),.3,.42,Vt.china,.03),_(0,M+.02,z*.6,T*.72,0,.3,Vt.china),_(0,M,z,T,.26,ee.toiletSeat-.03,Vt.china),_(0,M,z,T,ee.toiletSeat-.03,ee.toiletSeat-.01,Vt.seat),_(0,M-.01,z*.97,T*.97,ee.toiletSeat-.01,ee.toiletSeat+.02,Vt.seat)}else if(s.type==="bed"||s.type==="futon"){const P=s.type==="futon",L=P?ee.futon:ee.bed;if(!P){o(h(i,.01),.05,L*.45,"wood",.01),o(v(-u/2,u/2,0,.05),0,ee.headboard,"wood",.012);for(const[M,F]of[[-1,1],[1,1]])o(v(M*(u/2-.06)-.03,M*(u/2-.06)+.03,d-.08*F,d-.02),0,.05,Vt.leg)}o(v(-u/2+.025,u/2-.025,P?0:.05,d-.025),P?0:L*.45,L,"bed",.05),o(v(-u/2+.01,u/2-.01,d*.3,d-.01),L-.08,L+.05,"fabric",.04);const T=u>=1.2,z=T?u/2-.12:Math.min(.6,u-.2);for(const M of T?[-u/4,u/4]:[0]){const F=r("pillow")&&!T?r("pillow"):v(M-z/2,M+z/2,.1,.42);o(F,L,L+.12,"bed",.05)}}else if(s.type==="fridge"){const P=(s.height??1800)/1e3,L=d-.01;o(v(-u/2+.01,u/2-.01,.02,L),.02,P,Vt.fridge,.02),S([P*.36,P*.6-.01],L,-u/2+.01,u/2-.01),b([0],L,P*.6,P),A(-.04,L,P*.68,P*.86),A(.04,L,P*.68,P*.86),C(-u/2+.1,u/2-.1,L,P*.36-.05),C(-u/2+.1,u/2-.1,L,P*.6-.06)}else if(s.type==="washer"){const P=Math.min((s.height??1e3)/1e3,1.05),L=Math.min(u,d)/2-.02;o(v(-L,L,.04,d-.02),.06,P-.12,Vt.washer,.03),o(v(-L,L,.04,d-.02),P-.12,P-.1,Vt.seam),o(v(-L+.02,L-.02,.2,d-.04),P-.1,P-.07,Vt.washer,.012),o(v(-L,L,.04,.18),P-.1,P,Vt.washer,.02),o(v(-L+.04,L-.04,.17,.18),P-.08,P-.02,{color:"#5a6066",roughness:.2}),o(v(-L+.03,L-.03,.05,d-.05),0,.06,Vt.plinth)}else if(s.type==="shelf"){const P=(s.height??2e3)/1e3;for(const M of[P*.9,P*.9-.3])o(v(-u/2,u/2,0,Math.min(d,.45)),M-.024,M,"wood",.004);const[L,T]=y(0,Math.min(d,.6)/2),z=f?[i[0]+.03,i[1]-.03,T-.013,T+.013]:[L-.013,L+.013,i[2]+.03,i[3]-.03];o(z,P*.9-.36,P*.9-.334,"stainless")}else if(s.type==="genkan_tall"||s.type==="genkan_low"||s.type==="cupboard"){const P=(s.height??(s.type==="genkan_low"?900:2e3))/1e3,L=P>1.2,T=s.type==="genkan_tall"?.25:.04;N(-u/2+.005,u/2-.005,d-.01,T,Math.min(P,2.4),Vt.shoe,{tall:L})}else if(s.type==="dining"||s.type==="desk"){const P=(s.height??700)/1e3,L=.03,T=.05;o(i,P-L,P,"wood",.008);for(const[z,M]of[[0,0],[0,1],[1,0],[1,1]]){const F=z?i[1]-.05-T:i[0]+.05,O=M?i[3]-.05-T:i[2]+.05;o([F,F+T,O,O+T],0,P-L,Vt.leg,.006)}s.type==="desk"&&o(v(-u/2+.1,u/2-.1,.03,.05),P-.2,P-L,Vt.leg)}else if(s.type==="sofa3"||s.type==="sofa2"){const P=Math.min((s.height??800)/1e3,.85),L=Math.min(.12,u*.08),T=Math.min(.2,d*.24),z=.42,M=s.type==="sofa3"?3:2,F=(u-2*L)/M;o(v(-u/2+.01,u/2-.01,.01,d-.01),.1,.28,"upholsteryDark",.03);for(let O=0;O<M;O++){const E=-u/2+L+F*O+.006,V=-u/2+L+F*(O+1)-.006;o(v(E,V,T+.01,d-.015),.27,z,"upholstery",.045),o(v(E,V,.03,T+.06),z-.04,P-.06,"upholstery",.06),o(v(E+.01,V-.01,.02,T+.02),P-.12,P,"upholstery",.05)}o(v(-u/2+L,u/2-L,.005,.04),.27,P-.04,"upholsteryDark",.015);for(const O of[-1,1])o(v(O<0?-u/2:u/2-L,O<0?-u/2+L:u/2,.01,d-.01),.1,.6,"upholsteryDark",.05);for(const[O,E]of[[0,0],[0,1],[1,0],[1,1]]){const[V,W]=y(O?u/2-.08:-u/2+.08,E?d-.08:.08);l(V,W,.018,0,.1,Vt.leg)}}else if(s.type==="vanity"){const P=ee.vanity;N(-u/2+.01,u/2-.01,d-.03,0,P-.05,Vt.front,{plinth:.1});const L=r("basin")??v(-Math.min(.24,u/2-.08),Math.min(.24,u/2-.08),Math.max(.12,d-.42),d-.06);x(v(-u/2,u/2,0,d),[L],P-.05,P,Vt.counter),w(L,P,.13,Vt.china);const T=f?(L[0]+L[1])/2-m:(L[2]+L[3])/2-m;R(T,.06,P,.2,.13),o(v(-u/2+.03,u/2-.03,.002,.03),ee.mirror[0],ee.mirror[1],Vt.front),o(v(-u/2+.05,u/2-.05,.03,.034),ee.mirror[0]+.02,ee.mirror[1]-.02,Vt.mirror)}else{const P=(s.height??450)/1e3;N(-u/2,u/2,d-.005,0,P,"wood",{plinth:.04,drawers:[.55]})}return a}const Oe=s=>Math.round(s*1e4)/1e4,yi=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],Rc=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],lx=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2];function Le(s,t,e){const n=s.filter((i,r)=>r===0||Math.hypot(...yi(i,s[r-1]))>1e-6);n.length>2&&Math.hypot(...yi(n[0],n[n.length-1]))<1e-6&&n.pop();for(let i=1;i+1<n.length;i++){const r=n[0],a=n[i],o=n[i+1],l=Rc(yi(a,r),yi(o,r));if(Math.hypot(...l)<1e-9)continue;const h=lx(l,t)>=0?[r,a,o]:[r,o,a];e.push(...h.map(c=>c.map(Oe)))}}function wn(s,t,e,n){const i=s.reduce((a,o)=>a+o[0],0)/s.length,r=s.reduce((a,o)=>a+o[1],0)/s.length;Le(s.map(([a,o])=>[a,e,o]),[0,1,0],n),Le(s.map(([a,o])=>[a,t,o]),[0,-1,0],n);for(let a=0;a<s.length;a++){const o=s[a],l=s[(a+1)%s.length],h=[(o[0]+l[0])/2-i,0,(o[1]+l[1])/2-r];Le([[o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]]],h,n)}}function cx(s,t,e,n,i,r={}){const a=[],o=s.pitch??Vn.pitch,l=(s.eaveMm??Vn.eaveMm)/1e3;s.pitch==null&&a.push(`屋根の勾配：既定値 ${Vn.pitch} 寸`),s.eaveMm==null&&a.push(`軒の出：既定値 ${Vn.eaveMm}mm`);const h=s.points.map(n),c=h.map($=>$[0]),f=h.map($=>$[1]),u=Math.min(...c),d=Math.max(...c),m=Math.min(...f),p=Math.max(...f);h.length===4&&h.every(([$,it])=>(Math.abs($-u)<.002||Math.abs($-d)<.002)&&(Math.abs(it-m)<.002||Math.abs(it-p)<.002))||i.push(`屋根 ${s.id} が軸にそった四角でないので、外側を囲む四角で作った`);const y=o/10,v=Vn.thickness,_=Vn.wallOuter,b=e+y*_+.01,S=d-u,C=p-m,A=r.x0?u:u-l,x=r.x1?d:d+l,w=r.z0?m:m-l,R=r.z1?p:p+l,N=b-y*l,P=[],L=[],T=s.kind;if(T==="flat")P.push([[A,b,w],[x,b,w],[x,b,R],[A,b,R]]);else if(T==="shed"){const $=s.slope??"s";s.slope==null&&a.push("片流れの向き：既定値 南へ下がる");const et=$==="s"||$==="n"?C:S,nt=(ut,Y)=>b+y*($==="s"?p-Y:$==="n"?Y-m:$==="e"?d-ut:ut-u);P.push([[A,w],[x,w],[x,R],[A,R]].map(([ut,Y])=>[ut,nt(ut,Y),Y]));const Q=b+y*et;$==="s"&&L.push([[u,b,m],[u,Q,m],[u,b,p]],[[d,b,m],[d,Q,m],[d,b,p]],[[u,b,m],[d,b,m],[d,Q,m],[u,Q,m]]),$==="n"&&L.push([[u,b,p],[u,Q,p],[u,b,m]],[[d,b,p],[d,Q,p],[d,b,m]],[[u,b,p],[d,b,p],[d,Q,p],[u,Q,p]]),$==="e"&&L.push([[u,b,m],[u,Q,m],[d,b,m]],[[u,b,p],[u,Q,p],[d,b,p]],[[u,b,m],[u,b,p],[u,Q,p],[u,Q,m]]),$==="w"&&L.push([[d,b,m],[d,Q,m],[u,b,m]],[[d,b,p],[d,Q,p],[u,b,p]],[[d,b,m],[d,b,p],[d,Q,p],[d,Q,m]])}else{const $=s.ridge&&s.ridge!=="auto"?s.ridge:S>=C?"x":"y";!s.ridge&&T!=="hip"&&a.push("切妻の棟の向き：既定値 長い辺の向き");const it=T==="hip"?S>=C:$==="x",et=(it?C:S)/2,nt=b+y*et;if(it){const Q=(m+p)/2;if(T==="hip"){const ut=u+et,Y=d-et;P.push([[A,N,w],[x,N,w],[Y,nt,Q],[ut,nt,Q]]),P.push([[A,N,R],[x,N,R],[Y,nt,Q],[ut,nt,Q]]),P.push([[A,N,w],[ut,nt,Q],[A,N,R]]),P.push([[x,N,w],[Y,nt,Q],[x,N,R]])}else P.push([[A,b-y*(m-w),w],[x,b-y*(m-w),w],[x,nt,Q],[A,nt,Q]]),P.push([[A,b-y*(R-p),R],[x,b-y*(R-p),R],[x,nt,Q],[A,nt,Q]]),L.push([[u,b,m],[u,nt,Q],[u,b,p]],[[d,b,m],[d,nt,Q],[d,b,p]])}else{const Q=(u+d)/2;if(T==="hip"){const ut=m+et,Y=p-et;P.push([[A,N,w],[A,N,R],[Q,nt,Y],[Q,nt,ut]]),P.push([[x,N,w],[x,N,R],[Q,nt,Y],[Q,nt,ut]]),P.push([[A,N,w],[Q,nt,ut],[x,N,w]]),P.push([[A,N,R],[Q,nt,Y],[x,N,R]])}else P.push([[A,b-y*(u-A),w],[A,b-y*(u-A),R],[Q,nt,R],[Q,nt,w]]),P.push([[x,b-y*(x-d),w],[x,b-y*(x-d),R],[Q,nt,R],[Q,nt,w]]),L.push([[u,b,m],[Q,nt,m],[d,b,m]],[[u,b,p],[Q,nt,p],[d,b,p]])}T!=="gable"&&T!=="hip"&&i.push(`屋根 ${s.id} の種類「${T}」は知らないので、切妻として作った`)}const z=[],M=[],F=[],O=(A+x)/2,E=(w+R)/2,V=($,it)=>[$,it].map(et=>`${et[0].toFixed(3)},${et[1].toFixed(3)},${et[2].toFixed(3)}`).sort().join("|"),W=new Map;P.forEach($=>$.forEach((it,et)=>W.set(V(it,$[(et+1)%$.length]),(W.get(V(it,$[(et+1)%$.length]))??0)+1)));for(const $ of P){const it=Rc(yi($[1],$[0]),yi($[2],$[0])),et=it[1]>=0?it:[-it[0],-it[1],-it[2]];Le($,et,z);const nt=$.map(Q=>[Q[0],Q[1]-v,Q[2]]);Le(nt,[-et[0],-et[1],-et[2]],M),$.forEach((Q,ut)=>{const Y=$[(ut+1)%$.length];(W.get(V(Q,Y))??0)>1||Le([Q,Y,[Y[0],Y[1]-v,Y[2]],[Q[0],Q[1]-v,Q[2]]],[(Q[0]+Y[0])/2-O,0,(Q[2]+Y[2])/2-E],F)})}const B=[],j=[],X=1e-6;for(const $ of L){const it=$.every(Y=>Math.abs(Y[0]-$[0][0])<X),et=$.every(Y=>Math.abs(Y[2]-$[0][2])<X);if(et&&(r.z0&&Math.abs($[0][2]-m)<X||r.z1&&Math.abs($[0][2]-p)<X)||it&&(r.x0&&Math.abs($[0][0]-u)<X||r.x1&&Math.abs($[0][0]-d)<X))continue;const nt=$.map(([Y,Z,rt])=>[it?Y+(Y<(u+d)/2?-_:_):Y,Math.abs(Z-b)<X?e:Z,et?rt+(rt<(m+p)/2?-_:_):rt]),Q=nt.reduce((Y,Z)=>Y+Z[0],0)/nt.length,ut=nt.reduce((Y,Z)=>Y+Z[2],0)/nt.length;Le(nt,[Q-(u+d)/2,0,ut-(m+p)/2],it?j:B)}const H=[{type:"mesh",layer:"roof",level:t,triangles:z,material:"roof"},{type:"mesh",layer:"roof",level:t,triangles:[...M,...F],material:"ceil"}];return B.length&&H.push({type:"mesh",layer:"roof",level:t,triangles:B,material:"siding",uv:"x"}),j.length&&H.push({type:"mesh",layer:"roof",level:t,triangles:j,material:"siding",uv:"z"}),{prims:H,defaulted:a}}const sn=Dn.grid,Dc=s=>s.kind==="straight"&&s.len?s.len:sn,Dl=s=>s>0?1:s<0?-1:0;function Ic(s){const t=(n,i)=>[Dl(i.at[0]-n.at[0]),Dl(i.at[1]-n.at[1])],e=s.length;return s.map((n,i)=>{const r=i>0?t(s[i-1],s[i]):s[0].dir??(e>1?t(s[0],s[1]):[0,1]),a=i<e-1?t(s[i],s[i+1]):s[i].out??r;return{din:r,dout:a}})}function zc(s,t){const e=Dc(s);return[s.at[0],s.at[1],t[0]?e:sn,t[0]?sn:e]}const po=s=>s.reduce((t,e)=>t+(e.kind==="straight"?e.steps??0:e.kind==="winder3"?3:e.kind==="winder2"?2:1),0);function hx(s,t,e,n,i){var d;if((d=s.steps)!=null&&d.length)return fx(s.steps,!!s.open,t,e,n);const r=s.cells??[],a=po(r);if(!r.length||!a)return{prims:[],rails:[],rise:0,steps:0};const o=e/(a+1),l=Ic(r),h=[],c=[];let f=0;const u=m=>m.map(n);return r.forEach((m,p)=>{const{din:g,dout:y}=l[p],[v,_,b,S]=zc(m,g),C=g[0]!==y[0]||g[1]!==y[1];if(m.kind==="straight"){const A=m.steps??0,x=Dc(m);if(!A)return;const w=z=>g[0]>0?v+z:g[0]<0?v+b-z:g[1]>0?_+z:_+S-z;for(let z=1;z<=A;z++){const M=w(x*(z-1)/A),F=w(x*z/A),O=g[0]?[[M,_],[F,_],[F,_+S],[M,_+S]]:[[v,M],[v+b,M],[v+b,F],[v,F]];wn(Zn(u(O)),0,Oe((f+z)*o),h)}const R=m.rail??s.rail??null,N=[-g[1],g[0]],P=v+b/2,L=_+S/2,T=sn/2-Dn.railInset;for(const z of R==="both"?[1,-1]:R==="left"?[1]:R==="right"?[-1]:[]){const M=[P+N[0]*T*z,L+N[1]*T*z],F=[M[0]-g[0]*x/2,M[1]-g[1]*x/2],O=[M[0]+g[0]*x/2,M[1]+g[1]*x/2],[E,V]=[n(F),n(O)];c.push({layer:t,level:t,from:[E[0],Oe((f+1)*o),E[1]],to:[V[0],Oe((f+A)*o),V[1]],height:Dn.railHeight})}f+=A}else if(m.kind==="landing"||!C)wn(Zn(u([[v,_],[v+b,_],[v+b,_+S],[v,_+S]])),0,Oe((f+1)*o),h),m.kind!=="landing"&&i.push(`階段 ${s.id}：曲がらないマスに「${m.kind}」があるので、踊り場として作った`),f+=1;else{const A=m.kind==="winder2"?2:3,x=[v+b/2,_+S/2],w=[x[0]-g[0]*sn/2+y[0]*sn/2,x[1]-g[1]*sn/2+y[1]*sn/2],R=[-y[0],-y[1]],N=g,P=(T,z)=>[w[0]+sn*(T*R[0]+z*N[0]),w[1]+sn*(T*R[1]+z*N[1])],L=T=>{const z=Math.cos(T),M=Math.sin(T),F=Math.max(z,M);return P(z/F,M/F)};for(let T=0;T<A;T++){const z=Math.PI/2*(T/A),M=Math.PI/2*((T+1)/A),F=[w,L(z)];z<Math.PI/4&&M>Math.PI/4&&F.push(P(1,1)),F.push(L(M)),wn(Zn(u(F)),0,Oe((f+T+1)*o),h)}f+=A}}),{prims:[{type:"mesh",layer:t,level:t,triangles:h,material:"tread"}],rails:c,rise:o,steps:a}}function ux(s,t){let e=null,n=.05;return s.forEach((i,r)=>{const a=s[(r+1)%s.length],o=Math.hypot(a[0]-i[0],a[1]-i[1]);if(o<.05)return;const l=[(a[0]-i[0])/o,(a[1]-i[1])/o],h=f=>Math.abs((f[0]-i[0])*l[1]-(f[1]-i[1])*l[0]),c=f=>(f[0]-i[0])*l[0]+(f[1]-i[1])*l[1];t.forEach((f,u)=>{const d=t[(u+1)%t.length];if(h(f)>.006||h(d)>.006)return;const m=Math.max(0,Math.min(c(f),c(d))),p=Math.min(o,Math.max(c(f),c(d)));p-m>n&&(n=p-m,e=[[i[0]+l[0]*m,i[1]+l[1]*m],[i[0]+l[0]*p,i[1]+l[1]*p]])})}),e}function fx(s,t,e,n,i){const r=n/(s.length+1),a=[],o=[],l=s.map(u=>Zn(u.points.map(i))),h=s[0].points.slice(0,2).map(i),c=l.map((u,d)=>d?ux(u,l[d-1]):h);return l.forEach((u,d)=>{const m=Oe(r*(d+1)),p=Oe(m-Dn.tread),g=Oe(r*d),y=c[d],v=d+1<l.length?c[d+1]:null;wn(u,p,m,a);const _=u.reduce((x,w)=>x+w[0],0)/u.length,b=u.reduce((x,w)=>x+w[1],0)/u.length;if(y){const[x,w]=y,R=Math.hypot(w[0]-x[0],w[1]-x[1]);let N=[(w[1]-x[1])/R,-(w[0]-x[0])/R];(_-x[0])*N[0]+(b-x[1])*N[1]>0&&(N=[-N[0],-N[1]]);const P=L=>[x,w,[w[0]+N[0]*L,w[1]+N[1]*L],[x[0]+N[0]*L,x[1]+N[1]*L]];wn(P(Dn.nosing),p,m,a),wn(P(Dn.riser),g,p,a)}const S=(x,w)=>{if(!x)return!1;const R=Math.hypot(x[1][0]-x[0][0],x[1][1]-x[0][1]);return Math.abs((w[0]-x[0][0])*(x[1][1]-x[0][1])-(w[1]-x[0][1])*(x[1][0]-x[0][0]))/R<.006},C=x=>{const w=S(y,x),R=v?S(v,x):!w,N=w&&R?m-r/2:w?m-r:R?m:m-r/2;return t?Oe(Math.max(0,N-Dn.slab)):0},A=u.map(C);for(let x=1;x+1<u.length;x++)Le([0,x,x+1].map(w=>[u[w][0],A[w],u[w][1]]),[0,-1,0],o);u.forEach((x,w)=>{const R=(w+1)%u.length,N=u[R],P=[(x[0]+N[0])/2-_,0,(x[1]+N[1])/2-b];Le([[x[0],A[w],x[1]],[N[0],A[R],N[1]],[N[0],p,N[1]],[x[0],p,x[1]]],P,o)})}),{prims:[{type:"mesh",layer:e,level:e,triangles:a,material:"tread"},{type:"mesh",layer:e,level:e,triangles:o,material:"whiteBoard"}],rails:[],rise:r,steps:s.length}}function dx(s,t,e,n,i){const r=[],a=[];for(const o of s.guards??[]){const l=Zn(o.points.map(i));wn(l,o.between?0:-.5,Dn.guard,r),o.between&&wn(l,0,Oe(n),a)}return[...r.length?[{type:"mesh",layer:e,level:e,triangles:r,material:"ceil"}]:[],...a.length?[{type:"mesh",layer:t,level:t,triangles:a,material:"ceil"}]:[]]}function Zn(s){const t=s.reduce((n,i)=>n+i[0],0)/s.length,e=s.reduce((n,i)=>n+i[1],0)/s.length;return[...s].sort((n,i)=>Math.atan2(n[1]-e,n[0]-t)-Math.atan2(i[1]-e,i[0]-t))}function px(s){const t=(r,a,o)=>(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]),e=Math.sign(s.reduce((r,a,o)=>{const l=s[(o+1)%s.length];return r+a[0]*l[1]-l[0]*a[1]},0))||1,n=s.map((r,a)=>a),i=[];for(;n.length>3;){let r=-1;for(let a=0;a<n.length&&r<0;a++){const[o,l,h]=[n[(a+n.length-1)%n.length],n[a],n[(a+1)%n.length]];if(t(s[o],s[l],s[h])*e<=1e-12)continue;n.some(f=>f!==o&&f!==l&&f!==h&&t(s[o],s[l],s[f])*e>=0&&t(s[l],s[h],s[f])*e>=0&&t(s[h],s[o],s[f])*e>=0)||(i.push([o,l,h]),r=a)}n.splice(r<0?0:r,1)}return n.length===3&&i.push([n[0],n[1],n[2]]),i}function mx(s,t,e,n){const i=Math.sign(s.reduce((r,a,o)=>{const l=s[(o+1)%s.length];return r+a[0]*l[1]-l[0]*a[1]},0))||1;for(const r of px(s))Le(r.map(a=>[s[a][0],t,s[a][1]]),[0,-1,0],n),Le(r.map(a=>[s[a][0],e,s[a][1]]),[0,1,0],n);for(let r=0;r<s.length;r++){const a=s[r],o=s[(r+1)%s.length],l=[(o[1]-a[1])*i,0,-(o[0]-a[0])*i];Le([[a[0],t,a[1]],[o[0],t,o[1]],[o[0],e,o[1]],[a[0],e,a[1]]],l,n)}}function gx(s,t,e,n,i){const r=(s.heightMm??0)/1e3;if(!(r>0)||r>=e)return null;const a=[],o=s.points.map(i),l=Oe(n+r),h=Oe(n+e);return o.length<=4?wn(Zn(o),l,h,a):mx(o,l,h,a),{type:"mesh",layer:"roof",level:t,triangles:a,material:"ceil"}}function Il(s,t,e=!1){var i;if((i=s.steps)!=null&&i.length)return(e&&s.holes?s.holes:s.steps.map(r=>r.points)).map(r=>{const a=r.map(t),o=a.map(h=>h[0]),l=a.map(h=>h[1]);return[Math.min(...o),Math.min(...l),Math.max(...o),Math.max(...l)]});const n=Ic(s.cells??[]);return(s.cells??[]).map((r,a)=>{const[o,l,h,c]=zc(r,n[a].din),f=t([o,l]),u=t([o+h,l+c]);return[Math.min(f[0],u[0]),Math.min(f[1],u[1]),Math.max(f[0],u[0]),Math.max(f[1],u[1])]})}function Zr(s,t){const n=t.filter(([c,f,u,d])=>s.some(()=>!0)&&xx(s,c,f,u,d));if(!n.length||!s.every((c,f)=>{const u=s[(f+1)%s.length];return Math.abs(c[0]-u[0])<1e-4||Math.abs(c[1]-u[1])<1e-4}))return null;const r=[...new Set([...s.map(c=>c[0]),...n.flatMap(c=>[c[0],c[2]])].map(c=>Math.round(c*1e4)/1e4))].sort((c,f)=>c-f),a=[...new Set([...s.map(c=>c[1]),...n.flatMap(c=>[c[1],c[3]])].map(c=>Math.round(c*1e4)/1e4))].sort((c,f)=>c-f),o=(c,f)=>{const u=(r[c]+r[c+1])/2,d=(a[f]+a[f+1])/2;return kc(s,u,d)&&!n.some(([m,p,g,y])=>u>m&&u<g&&d>p&&d<y)},l=[];let h=[];for(let c=0;c+1<a.length;c++){const f=[];for(let d=0;d+1<r.length;d++){if(!o(d,c))continue;const m=f[f.length-1];m&&Math.abs(m.x1-r[d])<1e-4?m.x1=r[d+1]:f.push({x0:r[d],x1:r[d+1],z0:a[c],z1:a[c+1]})}const u=[];for(const d of f){const m=h.find(p=>Math.abs(p.x0-d.x0)<1e-4&&Math.abs(p.x1-d.x1)<1e-4&&Math.abs(p.z1-d.z0)<1e-4);m?(m.z1=d.z1,u.push(m)):(l.push(d),u.push(d))}h=u}return l.map(c=>[[c.x0,c.z0],[c.x1,c.z0],[c.x1,c.z1],[c.x0,c.z1]])}function kc(s,t,e){let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){const[a,o]=s[i],[l,h]=s[r];o>e!=h>e&&t<(l-a)*(e-o)/(h-o)+a&&(n=!n)}return n}function xx(s,t,e,n,i){for(let a=0;a<=4;a++)for(let o=0;o<=4;o++)if(kc(s,t+(n-t)*(a+.5)/5,e+(i-e)*(o+.5)/5))return!0;return s.some(([a,o])=>a>t&&a<n&&o>e&&o<i)}function _x(s,t,e,n,i){const r=Zn(s.points.map(i)),a=r.reduce((h,c)=>h+c[0],0)/r.length,o=r.reduce((h,c)=>h+c[1],0)/r.length,l=[];Le(r.map(([h,c])=>[h,n,c]),[0,-1,0],l);for(let h=0;h<r.length;h++){const c=r[h],f=r[(h+1)%r.length];Le([[c[0],e,c[1]],[f[0],e,f[1]],[f[0],n,f[1]],[c[0],n,c[1]]],[a-(c[0]+f[0])/2,0,o-(c[1]+f[1])/2],l)}return{type:"mesh",layer:"roof",level:t,triangles:l,material:"ceil"}}function vx(s,t){const e=s.points.map(t),n=e.map(r=>r[0]),i=e.map(r=>r[1]);return[Math.min(...n),Math.min(...i),Math.max(...n),Math.max(...i)]}const Ct=s=>Math.round(s*1e4)/1e4;function zl(s){const t=s;if(!t||t.format!=="plan-interchange")throw new Error("plan-interchange の形式ではありません");const e=/^(\d+)\.(\d+)\./.exec(String(t.version??""));if(!e)throw new Error(`バージョンが読めません：${t.version}`);if(e[1]!=="0"||e[2]!=="1")throw new Error(`このバージョン（${t.version}）にはまだ対応していません。対応しているのは 0.1.x です`);if(t.units&&t.units!=="mm")throw new Error(`単位が mm ではありません：${t.units}`);if(!Array.isArray(t.floors)||!t.floors.length)throw new Error("階のデータがありません")}function qx(s,t=Bo){var x,w,R,N,P,L,T,z;ix(s)&&(zl(s),s=sx(s).pi),zl(s);const e=s,n=[],i=new bg,r=e.glToFlMm!=null?e.glToFlMm/1e3:t.firstFloorHeight;e.glToFlMm==null&&i.add(`地面から 1 階の床まで：既定値 ${t.firstFloorHeight}m`);const a=[...e.floors].sort((M,F)=>M.level-F.level),o=a.flatMap(M=>[...(M.walls??[]).flatMap(F=>[F.start,F.end]),...(M.rooms??[]).flatMap(F=>F.polygon??[])]);if(!o.length)throw new Error("壁も部屋もありません");const l=Math.min(...o.map(M=>M[0])),h=Math.max(...o.map(M=>M[1])),c=M=>[Ct((M[0]-l)/1e3),Ct((h-M[1])/1e3)],f=a.map(M=>(M.levelMm==null&&i.add(`階の床の高さ：既定値（階高 ${t.storyHeight}m × 下の階の数）`),M.floorHeightMm||i.add(`階高：既定値 ${t.storyHeight}m`),{id:M.id,name:`${M.level}階`,elevation:Ct(r+(M.levelMm!=null?M.levelMm/1e3:(M.level-1)*t.storyHeight)),height:M.floorHeightMm?Ct(M.floorHeightMm/1e3):t.storyHeight,ceiling:t.ceiling})),u=[],d=[],m=[],p=[],g=M=>M!=null&&M<t.lowConfidence;for(const M of a){const F=new Map;for(const E of M.walls??[]){const V=E.kind==="exterior"||E.kind==="outdoor";E.thickness||i.add(`壁の厚み：既定値 ${V?t.extThickness:t.intThickness}m`),E.kind==="wainscot"&&!E.heightMm&&i.add(`腰壁の高さ：既定値 ${t.wainscotHeight}m`),E.hanging&&!E.hangMm&&i.add(`下がり壁の下がり量：既定値 ${t.hangingDrop}m`);const W=E.hanging?E.hangMm?E.hangMm/1e3:t.hangingDrop:E.hangMm?E.hangMm/1e3:0,B={id:E.id,level:M.id,a:c(E.start),b:c(E.end),kind:V?"ext":"int",thickness:E.thickness?Ct(E.thickness/1e3):V?t.extThickness:t.intThickness,openings:[],...E.kind==="wainscot"?{height:E.heightMm?Ct(E.heightMm/1e3):t.wainscotHeight}:E.kind==="outdoor"?{height:t.parapetHeight}:{},...W?{base:Ct(t.ceiling-W),height:Ct(W)}:{},...E.baseMm!=null&&E.heightMm?{base:Ct(E.baseMm/1e3),height:Ct(E.heightMm/1e3)}:{}};u.push(B),F.set(E.id,B),g(E.confidence)&&n.push({level:M.id,at:Rx(B.a,B.b),message:`壁 ${E.id} の読み取りに自信がない（${E.confidence}）`})}for(const E of M.openings??[]){const V=F.get(E.wallId);if(!V){n.push({level:M.id,message:`開口 ${E.id} の壁 ${E.wallId} が見つからない（表示しない）`});continue}const W=Math.hypot(V.b[0]-V.a[0],V.b[1]-V.a[1]);let B=(E.offset-E.width/2)/1e3,j=(E.offset+E.width/2)/1e3;if((B<-.01||j>W+.01)&&n.push({level:M.id,at:kl(V,Math.min(Math.max(E.offset/1e3,0),W)),message:`開口 ${E.id} が壁からはみ出している（はみ出した分は切った）`}),B=Math.max(0,B),j=Math.min(W,j),j-B<.05)continue;const{sill:X,head:H}=bx(E,t);yx(E,i,t);const $={id:E.id,type:E.category==="window"?"window":E.category==="door"?"door":"opening",from:Ct(B),to:Ct(j),sill:Ct(X),head:Ct(H),...E.type?{style:E.type}:{},...E.hinge?{hinge:E.hinge}:{},...E.split!=null?{split:Ct(E.split/1e3)}:{}};V.openings.push($),g(E.confidence)&&n.push({level:M.id,at:kl(V,(B+j)/2),message:`${E.category==="window"?"窓":"建具"} ${E.id} の読み取りに自信がない（${E.confidence}）`})}for(const E of M.rooms??[]){if(!E.polygon||E.polygon.length<3){n.push({level:M.id,at:E.labelPosition?c(E.labelPosition):void 0,message:`部屋「${E.name}」の範囲がない（床を作らない）`});continue}const V=/吹抜|吹き抜け/.test(E.name)||M.level>1&&/階段/.test(E.name);!E.ceilingMm&&!V&&i.add(`天井高：既定値 ${t.ceiling}m`),d.push({id:E.id,level:M.id,name:E.name,polygon:E.polygon.map(c),floorOffset:M.level===a[0].level&&/ガレージ|車庫|カーポート/.test(E.name)?Ct(-r+Ec.garage.aboveGround/1e3):Ct((E.floorLevelMm??0)/1e3),...E.ceilingMm?{ceiling:Ct(E.ceilingMm/1e3)}:{},...V?{void:!0}:{},...E.whole?{whole:!0}:{},...(x=E.holes)!=null&&x.length?{holes:E.holes.map(W=>W.map(c))}:{}})}const O=(M.walls??[]).filter(E=>E.kind!=="outdoor").map(E=>[c(E.start),c(E.end)]);for(const E of M.fixtures??[]){const V=Lx(Cx(E,O,c),M.id,c,i),W=Ax(E.type);if(W&&V.length){const B=`fx:${M.id}:${E.id}`,j=Math.round(((E.rotation??0)%360+360)%360/90)%2===1;V.forEach(X=>X.piece=B),p.push({id:B,type:E.type,name:W,level:M.id,at:c(E.position),size:[Ct((j?E.size[1]:E.size[0])/1e3),Ct((j?E.size[0]:E.size[1])/1e3)]})}m.push(...V),g(E.confidence)&&n.push({level:M.id,at:c(E.position),message:`設備 ${E.id}（${E.type}）の読み取りに自信がない（${E.confidence}）`})}}for(const M of e.warnings??[])n.push({level:M.floor,at:M.position?c(M.position):void 0,message:M.message??M.code??"警告"});e.northDeg==null&&i.add("方位：方位マークがないので、図面の上を北にしました");const y={version:1,name:"間取り",levels:f,walls:u,rooms:d,...e.northDeg?{north:e.northDeg}:{}},v=Eg(y),_=v.walls.flatMap(M=>(M.openings??[]).filter(F=>F.storage).map(F=>{const O=M.b[0]-M.a[0],E=M.b[1]-M.a[1],V=Math.hypot(O,E)||1,W=(F.from+F.to)/2;return{level:M.level,at:[M.a[0]+O/V*W,M.a[1]+E/V*W]}}));for(let M=n.length-1;M>=0;M--){const F=n[M];F.at&&F.message.startsWith("外壁のドアです")&&_.some(O=>O.level===F.level&&Math.hypot(O.at[0]-F.at[0],O.at[1]-F.at[1])<.5)&&n.splice(M,1)}const b=(w=f[f.length-1])==null?void 0:w.id,S=[];for(const M of a){const F=f.find(E=>E.id===M.id),O=[];if(!((R=M.roofs)!=null&&R.length)&&((N=v.primitives)!=null&&N.some(E=>E.type==="box"&&E.tag===Ys&&E.level===M.id))&&i.add("屋根の形：指定がないので無落雪屋根（平らな屋根・笠木・スノーダクト）"),(P=M.roofs)!=null&&P.length){const E=M.id===b?F.ceiling+Vn.aboveCeiling:F.height;for(const V of M.roofs){const W=a.find(rt=>rt.level===M.level+1),B=V.points.map(c),j=B.map(rt=>rt[0]),X=B.map(rt=>rt[1]),H=Math.min(...j),$=Math.max(...j),it=Math.min(...X),et=Math.max(...X),nt=((W==null?void 0:W.walls)??[]).filter(rt=>rt.kind==="exterior").map(rt=>[c(rt.start),c(rt.end)]),Q=(rt,ht)=>{const lt=rt===0?1:0,yt=lt===0?H:it,St=lt===0?$:et;return nt.some(([Lt,Nt])=>Math.abs(Lt[rt]-ht)>.05||Math.abs(Nt[rt]-ht)>.05?!1:Math.min(St,Math.max(Lt[lt],Nt[lt]))-Math.max(yt,Math.min(Lt[lt],Nt[lt]))>.1)},ut=W?{x0:Q(0,H),x1:Q(0,$),z0:Q(1,it),z1:Q(1,et)}:{},{prims:Y,defaulted:Z}=cx(V,M.id,E,c,O,ut);m.push(...Y),Z.forEach(rt=>i.add(rt))}v.slabs=v.slabs.filter(V=>!(V.layer==="roof"&&V.material==="roof"&&V.level===M.id)),v.primitives=(v.primitives??[]).filter(V=>!(V.type==="box"&&V.tag===Ys&&V.level===M.id))}for(const E of M.stairs??[]){M.floorHeightMm||i.add(`階段の蹴上：階高の既定値 ${t.storyHeight}m から計算`);const V=hx(E,M.id,F.height,c,O);m.push(...V.prims),S.push(...V.rails);const W=a.find(B=>B.level===M.level+1);if(W){m.push(...dx(E,M.id,W.id,F.height,c));const B=Il(E,c,!0);v.slabs=v.slabs.flatMap(j=>{const X=j.level===W.id&&j.layer===W.id,H=j.level===M.id&&j.layer==="roof"&&j.material==="ceil";if(!X&&!H)return[j];const $=Zr(j.polygon,B);return $?$.map(it=>({...j,polygon:it})):[j]})}}for(const E of M.ceilings??[]){const V=c(E.points.reduce((j,X)=>[j[0]+X[0]/E.points.length,j[1]+X[1]/E.points.length],[0,0])),W=d.find(j=>j.level===M.id&&!j.void&&Yr(V,j.polygon)),B=(W==null?void 0:W.ceiling)??F.ceiling;if(E.kind==="drop"){const j=gx(E,M.id,B,(W==null?void 0:W.floorOffset)??0,c);j?m.push(j):n.push({level:M.id,at:V,message:`下がり天井 ${E.id} の高さ（${E.heightMm??"なし"}）が部屋の天井より低くないので作らない`})}else if(E.kind==="raise"){const j=(W==null?void 0:W.floorOffset)??0,X=j+B,H=f[f.findIndex(nt=>nt.id===M.id)+1],$=!!H&&d.some(nt=>nt.level===H.id&&!nt.void&&Yr(V,nt.polygon)),it=$?H.elevation-F.elevation-.4:X+.3,et=j+(E.heightMm??0)/1e3;if(!(et>X))n.push({level:M.id,at:V,message:`折り上げ天井 ${E.id} の高さ（${E.heightMm??"なし"}）が部屋の天井より高くないので作らない`});else{const nt=Math.min(et,it);et>it+1e-6&&n.push({level:M.id,at:V,message:`折り上げ天井 ${E.id}：${$?"上の階の床":"屋根"}に当たるので、天井高 ${Math.round((nt-j)*1e3)} までにした（指定 ${E.heightMm}）`});const Q=vx(E,c);v.slabs=v.slabs.flatMap(Z=>{if(!(Z.level===M.id&&Z.layer==="roof"&&Z.material==="ceil"&&Math.abs(Z.y-X)<.005))return[Z];const rt=Zr(Z.polygon,[Q]);return rt?rt.map(ht=>({...Z,polygon:ht})):[Z]}),m.push(_x(E,M.id,Ct(X),Ct(nt),c));const ut=(Z,rt)=>Z>Q[0]&&Z<Q[2]&&rt>Q[1]&&rt<Q[3],Y=Ct(nt-X);v.primitives=(v.primitives??[]).map(Z=>Z.type==="downlight"&&Z.level===M.id&&ut(Z.at[0],Z.at[2])?{...Z,at:[Z.at[0],Ct(Z.at[1]+Y),Z.at[2]]}:Z),v.lights=(v.lights??[]).map(Z=>Z.level===M.id&&ut(Z.at[0],Z.at[2])?{...Z,at:[Z.at[0],Ct(Z.at[1]+Y),Z.at[2]]}:Z)}}else n.push({level:M.id,at:V,message:`天井区画 ${E.id} の種類「${E.kind}」は知らないので作らない`})}for(const E of O)n.push({level:M.id,message:E})}for(const M of a){const F=f.find(O=>O.id===M.id);for(const O of M.stairs??[]){const E=Il(O,c),V=((L=O.steps)==null?void 0:L.length)??po(O.cells??[]),W=F.height/(V+1),B=(T=O.steps)!=null&&T.length?O.steps.map((X,H)=>H):(O.cells??[]).map((X,H)=>po(O.cells.slice(0,H))),j=(X,H)=>E.findIndex(([$,it,et,nt])=>X>$&&X<et&&H>it&&H<nt);if((z=O.steps)!=null&&z.length){v.walls=v.walls.flatMap(X=>{var Y;const H=Math.hypot(X.b[0]-X.a[0],X.b[1]-X.a[1]);if(X.level!==M.id||X.kind!=="int"||(Y=X.openings)!=null&&Y.length||H<.1)return[X];const $=[(X.b[0]-X.a[0])/H,(X.b[1]-X.a[1])/H],it=.12,et=Math.ceil(H/.05),nt=(Z,rt)=>j(X.a[0]+$[0]*Z-$[1]*rt,X.a[1]+$[1]*Z+$[0]*rt),Q=Array.from({length:et},(Z,rt)=>{const ht=(rt+.5)*H/et,lt=[nt(ht,0),nt(ht,it),nt(ht,-it)];return lt.some(yt=>yt<0)?-1:Math.min(...lt.map(yt=>B[yt]))}),ut=[];return Q.forEach((Z,rt)=>{const ht=ut[ut.length-1];ht&&ht.low<0==Z<0?(ht.to=rt+1,Z>=0&&(ht.low=Math.min(ht.low,Z))):ut.push({from:rt,to:rt+1,low:Z})}),ut.some(Z=>Z.low>=0&&(Z.to-Z.from)*.05>=.09)?(ut.forEach((Z,rt)=>{const ht=[ut[rt-1],ut[rt+1]].filter(lt=>lt&&lt.low>=0);Z.low<0&&(Z.to-Z.from)*.05<.25&&ht.length&&(Z.low=Math.min(...ht.map(lt=>lt.low)))}),ut.flatMap(Z=>{const rt=yt=>[Ct(X.a[0]+$[0]*H*yt/et),Ct(X.a[1]+$[1]*H*yt/et)],ht=X.height??F.ceiling,lt=Z.low<0?ht:Math.min(ht,Ct(W*Z.low-.02));return lt<.1?[]:[{...X,a:Z.from?rt(Z.from):X.a,b:Z.to<et?rt(Z.to):X.b,height:lt}]})):[X]});continue}for(const X of v.walls){if(X.level!==M.id||X.kind!=="int")continue;const H=X.b[0]-X.a[0],$=X.b[1]-X.a[1],it=Math.hypot(H,$)||1,et=[-$/it*.12,H/it*.12],Q=[.25,.5,.75].map(Y=>[1,-1].map(Z=>j(X.a[0]+H*Y+et[0]*Z,X.a[1]+$*Y+et[1]*Z))).filter(([Y,Z])=>Y>=0&&Z>=0);if(Q.length<2)continue;const ut=Ct(Math.max(.1,W*Math.min(...Q.flat().map(Y=>B[Y]))-.02));ut>=(X.height??F.ceiling)||(X.height=ut,X.openings=(X.openings??[]).filter(Y=>Y.head<=ut))}}}for(const M of a){const F=(M.voids??[]).map(E=>{const V=E.map(c),W=V.map(j=>j[0]),B=V.map(j=>j[1]);return[Math.min(...W),Math.min(...B),Math.max(...W),Math.max(...B)]});if(!F.length)continue;const O=a.find(E=>E.level===M.level-1);v.slabs=v.slabs.flatMap(E=>{const V=E.level===M.id&&E.layer===M.id,W=O&&E.level===O.id&&E.layer==="roof"&&E.material==="ceil";if(!V&&!W)return[E];const B=Zr(E.polygon,F);return B?B.map(j=>({...E,polygon:j})):[E]})}for(const M of a)for(const F of M.steps??[]){const O=F.map(c),E=[(Math.min(...O.map(B=>B[0]))+Math.max(...O.map(B=>B[0])))/2,(Math.min(...O.map(B=>B[1]))+Math.max(...O.map(B=>B[1])))/2],V=v.rooms.find(B=>B.level===M.id&&(B.floorOffset??0)<0&&B.polygon&&Yr(E,B.polygon));if(!V)continue;const W=V.floorOffset;v.slabs.push({layer:M.id,level:M.id,polygon:O,y:Ct(W-.03),thickness:Ct(-W/2+.03),material:/ガレージ|車庫|カーポート/.test(V.name)?"concrete":"tile"})}for(const M of a){const F=f.find(O=>O.id===M.id);for(const O of M.outdoor??[]){if(O.kind==="balcony"){v.slabs.push({layer:M.id,level:M.id,polygon:O.points.map(c),y:-.03,thickness:.05,material:"tile"});continue}const E=a.find(H=>H.level===M.level+1),V=E?v.rooms.filter(H=>H.level===E.id).flatMap(H=>H.polygon??[]):[];if(O.kind==="porch"&&V.length){const H=O.points.map(c),$=(ht,lt)=>[Math.min(...ht.map(yt=>yt[lt])),Math.max(...ht.map(yt=>yt[lt]))],[it,et]=[$(H,0),$(V,0)],[nt,Q]=[$(H,1),$(V,1)],ut=Math.max(it[0],et[0]),Y=Math.min(it[1],et[1]),Z=Math.max(nt[0],Q[0]),rt=Math.min(nt[1],Q[1]);if(Y-ut>.2&&rt-Z>.2){v.slabs.push({layer:"roof",level:M.id,polygon:[[ut,Z],[Y,Z],[Y,rt],[ut,rt]],y:t.ceiling,thickness:Ct(Math.max(.05,F.height-t.ceiling-.04)),material:"ceil"});for(const ht of v.walls.filter(lt=>lt.level===E.id&&lt.kind==="ext"&&lt.base==null)){const lt=Math.abs(ht.a[1]-ht.b[1])<.001?0:1,yt=lt?0:1;if(Math.abs(ht.a[yt]-ht.b[yt])>.001)continue;const[St,Lt]=lt?[Z,rt]:[ut,Y],[Nt,kt]=lt?[ut,Y]:[Z,rt],k=Math.max(St,Math.min(ht.a[lt],ht.b[lt])),D=Math.min(Lt,Math.max(ht.a[lt],ht.b[lt]));if(ht.a[yt]<Nt-.3||ht.a[yt]>kt+.3||D-k<.2)continue;const st=[ht.a[0],ht.a[1]],pt=[ht.b[0],ht.b[1]],mt=ht.a[lt]<=ht.b[lt];st[lt]=mt?k:D,pt[lt]=mt?D:k,v.walls.push({level:M.id,layer:M.id,kind:"ext",thickness:ht.thickness,inside:ht.inside,a:st,b:pt,base:t.ceiling,height:Ct(F.height-t.ceiling),openings:[]})}}}const W=F.elevation-Wi.drop,B=O.kind==="porch"?W:W/2;if(B<=Wi.tile)continue;const j=O.points.map(c),X=Ct(B-F.elevation);v.slabs.push({layer:M.id,level:M.id,polygon:j,y:Ct(-F.elevation),thickness:Ct(B-Wi.tile),material:"found"},{layer:M.id,level:M.id,polygon:j,y:Ct(X-Wi.tile),thickness:Wi.tile,material:"tile"})}}S.length&&(v.rails=[...v.rails??[],...S]),v.pieces=p,v.primitives=[...v.primitives??[],...m,...n.filter(M=>M.at).map(M=>Px(M,f))];const C=e.source??{};v.meta={name:C.title??"間取り",subtitle:`${Mx(C.stage)}／${C.tool??"不明なツール"}${C.toolVersion?" "+C.toolVersion:""}`,specs:f.map(M=>({label:M.name,value:`壁 ${u.filter(F=>F.level===M.id).length}・部屋 ${d.filter(F=>F.level===M.id).length}`})),note:"高さ（床・天井・建具・窓）は、JSON に値がないものを既定値で補っています（「修正」タブの「既定値で補ったところ」）。設備は仮の形です。"};const A=`階 ${f.length}・壁 ${u.length}・開口 ${u.reduce((M,F)=>M+F.openings.length,0)}・部屋 ${d.length}・設備 ${a.reduce((M,F)=>{var O;return M+(((O=F.fixtures)==null?void 0:O.length)??0)},0)}・警告 ${n.length}`;return{model:v,sketch:y,issues:n,summary:A,defaulted:i.list()}}function Mx(s){return s==="confirmed"?"確認済み":"読み取り直後（未確認）"}function yx(s,t,e){if(s.category==="door"){s.height==null&&t.add(s.isEntrance?`玄関ドアの高さ：既定値 ${e.entranceDoorHead}m`:`建具の高さ：既定値 ${e.doorHead}m`);return}if(s.category!=="window"){s.height==null&&t.add(`建具のない開口の高さ：既定値 ${e.openingHead}m`);return}s.heightSource==="code"?t.add("窓の高さ：呼称（code）から計算"):s.height==null&&!Tc(s.symbol)&&t.add(`窓の高さ：既定値 ${e.windowHeight}m`),s.sillHeight==null&&t.add(`窓の下端：上端を ${e.windowHead}m にそろえて計算（掃き出し窓は 0）`)}function bx(s,t=Bo){const e=wx(s,t);return{sill:Ct(e.sill),head:Ct(e.head)}}function wx(s,t){var a;const e=s.height!=null?s.height/1e3:null;if(s.category==="door")return{sill:0,head:e??(s.isEntrance?t.entranceDoorHead:t.doorHead)};if(s.category!=="window")return{sill:0,head:e??t.openingHead};const n=(a=Tc(s.symbol))==null?void 0:a.height,i=e??(n?n/1e3:null);if(s.sillHeight!=null){const o=s.sillHeight/1e3;return{sill:o,head:o+(i??t.windowHeight)}}const r=i??t.windowHeight;return r>=t.sweepWindowMin?{sill:0,head:Math.max(t.windowHead,r)}:{sill:Math.max(0,t.windowHead-r),head:t.windowHead}}function Yr([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}const Sx=["bed","futon","toilet"],Tx=["fridge","washer","dining","unit_bath"],Nc=["kitchen","counter","unit_bath","toilet","vanity","bed","futon","fridge","washer","shelf","genkan_tall","genkan_low","cupboard","dining","desk","sofa3","sofa2","furniture","tvboard"],Ex=[[/^sofa/,"ソファ"],[/^bed/,"ベッド"],[/^futon/,"布団"],[/^dining|^table/,"テーブル"],[/^desk/,"机"],[/^chair/,"いす"],[/^tvboard/,"テレビ台"],[/^furniture/,"家具"]],Ax=s=>{var t;return((t=Ex.find(([e])=>e.test(s)))==null?void 0:t[1])??null};function Cx(s,t,e){if(s.back||!Nc.includes(s.type))return s;const n=((s.rotation??0)%360+360)%360,r=Math.round(n/90)%2===1?[s.size[1],s.size[0]]:s.size,[a,o]=e(s.position),l=r[0]/2e3,h=r[1]/2e3,c=[["n",[a,o-h]],["s",[a,o+h]],["w",[a-l,o]],["e",[a+l,o]]],f=(y,[v,_])=>{const b=_[0]-v[0],S=_[1]-v[1],C=b*b+S*S||1,A=Math.max(0,Math.min(1,((y[0]-v[0])*b+(y[1]-v[1])*S)/C));return Math.hypot(y[0]-v[0]-b*A,y[1]-v[1]-S*A)},u=y=>(y==="n"||y==="s")==l>=h,d=Sx.includes(s.type)?"short":Tx.includes(s.type)?"any":"long",m=c.filter(([y])=>d==="any"||u(y)===(d==="long")),p=([,y])=>Math.min(1/0,...t.map(v=>f(y,v))),g=t.length?m.reduce((y,v)=>p(v)<p(y)?v:y)[0]:m[0][0];return{...s,size:r,rotation:0,back:g}}function Lx(s,t,e,n){if(s.back&&Nc.includes(s.type))return n==null||n.add("設備と寝具：位置と大きさは図面から。高さと形は決まった値（rules.ts）"),ax(s,t,e);const[i,r]=e(s.position),a=((s.rotation??0)%360+360)%360,o=Math.round(a/90)%2===1,l=(o?s.size[1]:s.size[0])/1e3,h=(o?s.size[0]:s.size[1])/1e3,c=(d,m,p=0,g=0)=>({type:"box",layer:t,level:t,material:m,box:[Ct(i-l/2+g),Ct(i+l/2-g),Ct(p),Ct(p+d),Ct(r-h/2+g),Ct(r+h/2-g)]});if(s.type==="unit_bath"){s.height&&(n==null||n.add("ユニットバス：中が見えるよう、床の段と浴槽だけを描く（height_mm は使わない）"));const d=Math.min(h,l)*.45,m=l>=h,p={type:"box",layer:t,level:t,material:"white",box:m?[Ct(i-l/2+.05),Ct(i+l/2-.05),0,Ct(Al/1e3),Ct(r-h/2+.05),Ct(r-h/2+.05+d)]:[Ct(i-l/2+.05),Ct(i-l/2+.05+d),0,Ct(Al/1e3),Ct(r-h/2+.05),Ct(r+h/2-.05)]};return[c(.05,"white"),p]}const f=wg[s.type];s.height==null&&(n==null||n.add(f?"設備・家具の高さ：既定値（種類ごと、rules.ts）":"設備・家具の高さ：種類がわからないので既定値 "+El+"mm"));const u=(s.height??f??El)/1e3;switch(s.type){case"kitchen":case"vanity":case"counter":return[c(u-.03,"wood"),c(.03,"white",u-.03)];case"toilet":case"slop_sink":case"fridge":case"washer":return[c(u,"white",0,.02)];case"sofa3":case"sofa2":return[c(u*.5,"fabric"),c(u*.5,"fabric",u*.5,0)];case"bed_s":case"bed_sd":case"bed_d":return[c(u,"bed")];default:return[c(u,"wood")]}}function Px(s,t){const e=t.find(n=>n.id===s.level)??t[0];return{type:"sphere",layer:e.id,level:e.id,at:[s.at[0],1.2,s.at[1]],radius:.12,material:{color:"#d8432f",roughness:.4},tag:"issue"}}const Rx=(s,t)=>[Ct((s[0]+t[0])/2),Ct((s[1]+t[1])/2)];function kl(s,t){const e=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1])||1;return[Ct(s.a[0]+(s.b[0]-s.a[0])*t/e),Ct(s.a[1]+(s.b[1]-s.a[1])*t/e)]}export{yh as $,Mg as A,Pi as B,Ht as C,Bo as D,Pe as E,Mc as F,Mn as G,Sn as H,Re as I,hc as J,gh as K,Fx as L,io as M,ve as N,Yn as O,Ec as P,Hl as Q,Je as R,Ks as S,on as T,qn as U,Bx as V,We as W,ph as X,mh as Y,Sh as Z,wh as _,fo as a,bh as a0,Xl as a1,ye as a2,Ee as a3,ug as a4,Ux as a5,Jt as a6,Fe as a7,Kr as a8,In as a9,Ye as aa,Ve as ab,ml as ac,Ix as ad,ds as ae,bn as af,Yl as ag,rs as ah,Ox as ai,Kn as aj,Fo as ak,Nx as al,yo as am,cc as an,Zm as ao,Ze as ap,kx as aq,zx as ar,Ke as as,Ao as at,qx as b,Kg as c,Wx as d,Vo as e,jg as f,Gx as g,Vx as h,$g as i,Hx as j,vc as k,gg as l,nx as m,ft as n,U as o,He as p,ce as q,Zg as r,Xx as s,Pn as t,te as u,bi as v,Pc as w,Ae as x,Ln as y,Kt as z};
