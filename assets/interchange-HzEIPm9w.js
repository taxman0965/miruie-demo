var Hc=Object.defineProperty;var Wc=(s,t,e)=>t in s?Hc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Rt=(s,t,e)=>Wc(s,typeof t!="symbol"?t+"":t,e);/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xo="150",ii={ROTATE:0,DOLLY:1,PAN:2},si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xc=0,jo=1,qc=2,vo=1,jc=2,ji=3,Sn=0,Pe=1,Mn=2,_e=0,bi=1,$o=2,Zo=3,Yo=4,_o=5,vn=100,$c=101,Zc=102,Jo=103,Ko=104,$s=200,Yc=201,Jc=202,Kc=203,Fl=204,Ul=205,Bl=206,Qc=207,Mo=208,th=209,eh=210,nh=0,ih=1,sh=2,Kr=3,rh=4,oh=5,ah=6,lh=7,Gl=0,ch=1,hh=2,bn=0,uh=1,fh=2,dh=3,Vl=4,ph=5,Hl=300,Ai=301,Ci=302,Qr=303,to=304,Qs=306,In=1e3,Ye=1001,eo=1002,ce=1003,Qo=1004,cr=1005,He=1006,mh=1007,os=1008,Yn=1009,gh=1010,xh=1011,Wl=1012,vh=1013,qn=1014,Pn=1015,as=1016,_h=1017,Mh=1018,jn=1020,yh=1021,Je=1023,Xl=1024,bh=1025,$n=1026,Jn=1027,ql=1028,wh=1029,Sh=1030,Th=1031,Eh=1033,hr=33776,ur=33777,fr=33778,dr=33779,ta=35840,ea=35841,na=35842,ia=35843,Ah=36196,sa=37492,ra=37496,oa=37808,aa=37809,la=37810,ca=37811,ha=37812,ua=37813,fa=37814,da=37815,pa=37816,ma=37817,ga=37818,xa=37819,va=37820,_a=37821,pr=36492,Ch=36283,Ma=36284,ya=36285,ba=36286,an=3e3,Zt=3001,Lh=3200,Ph=3201,yo=0,Rh=1,nn="srgb",ls="srgb-linear",jl="display-p3",mr=7680,Dh=519,wa=35044,Sa="300 es",no=1035;class ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ta=1234567;const wi=Math.PI/180,Zs=180/Math.PI;function ei(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xe[s&255]+xe[s>>8&255]+xe[s>>16&255]+xe[s>>24&255]+"-"+xe[t&255]+xe[t>>8&255]+"-"+xe[t>>16&15|64]+xe[t>>24&255]+"-"+xe[e&63|128]+xe[e>>8&255]+"-"+xe[e>>16&255]+xe[e>>24&255]+xe[n&255]+xe[n>>8&255]+xe[n>>16&255]+xe[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function bo(s,t){return(s%t+t)%t}function Ih(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function zh(s,t,e){return s!==t?(e-s)/(t-s):0}function Ki(s,t,e){return(1-e)*s+e*t}function kh(s,t,e,n){return Ki(s,t,1-Math.exp(-e*n))}function Nh(s,t=1){return t-Math.abs(bo(s,t*2)-t)}function Oh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Fh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Uh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Bh(s,t){return s+Math.random()*(t-s)}function Gh(s){return s*(.5-Math.random())}function Vh(s){s!==void 0&&(Ta=s);let t=Ta+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hh(s){return s*wi}function Wh(s){return s*Zs}function io(s){return(s&s-1)===0&&s!==0}function Xh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function $l(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qh(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),c=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*c,l*f,l*u,o*h);break;case"YZY":s.set(l*u,o*c,l*f,o*h);break;case"ZXZ":s.set(l*f,l*u,o*c,o*h);break;case"XZX":s.set(o*c,l*m,l*d,o*h);break;case"YXY":s.set(l*d,o*c,l*m,o*h);break;case"ZYZ":s.set(l*m,l*d,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $i(s,t){switch(t.constructor){case Float32Array:return s;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const so={DEG2RAD:wi,RAD2DEG:Zs,generateUUID:ei,clamp:le,euclideanModulo:bo,mapLinear:Ih,inverseLerp:zh,lerp:Ki,damp:kh,pingpong:Nh,smoothstep:Oh,smootherstep:Fh,randInt:Uh,randFloat:Bh,randFloatSpread:Gh,seededRandom:Vh,degToRad:Hh,radToDeg:Wh,isPowerOfTwo:io,ceilPowerOfTwo:Xh,floorPowerOfTwo:$l,setQuaternionFromProperEuler:qh,normalize:Ce,denormalize:$i};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ee{constructor(){Ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(t,e,n,i,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],f=n[7],u=n[2],d=n[5],m=n[8],p=i[0],g=i[3],M=i[6],y=i[1],x=i[4],b=i[7],w=i[2],E=i[5],S=i[8];return r[0]=a*p+o*y+l*w,r[3]=a*g+o*x+l*E,r[6]=a*M+o*b+l*S,r[1]=h*p+c*y+f*w,r[4]=h*g+c*x+f*E,r[7]=h*M+c*b+f*S,r[2]=u*p+d*y+m*w,r[5]=u*g+d*x+m*E,r[8]=u*M+d*b+m*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+i*r*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=c*a-o*h,u=o*l-c*r,d=h*r-a*l,m=e*f+n*u+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/m;return t[0]=f*p,t[1]=(i*h-c*n)*p,t[2]=(o*n-i*a)*p,t[3]=u*p,t[4]=(c*e-i*l)*p,t[5]=(i*r-o*e)*p,t[6]=d*p,t[7]=(n*l-h*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(gr.makeScale(t,e)),this}rotate(t){return this.premultiply(gr.makeRotation(-t)),this}translate(t,e){return this.premultiply(gr.makeTranslation(t,e)),this}makeTranslation(t,e){return this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const gr=new Ee;function Zl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function cs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}class Kn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],c=n[i+2],f=n[i+3];const u=r[a+0],d=r[a+1],m=r[a+2],p=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=p;return}if(f!==p||l!==u||h!==d||c!==m){let g=1-o;const M=l*u+h*d+c*m+f*p,y=M>=0?1:-1,x=1-M*M;if(x>Number.EPSILON){const w=Math.sqrt(x),E=Math.atan2(w,M*y);g=Math.sin(g*E)/w,o=Math.sin(o*E)/w}const b=o*y;if(l=l*g+u*b,h=h*g+d*b,c=c*g+m*b,f=f*g+p*b,g===1-o){const w=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=w,h*=w,c*=w,f*=w}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+c*f+l*d-h*u,t[e+1]=l*m+c*u+h*f-o*d,t[e+2]=h*m+c*d+o*u-l*f,t[e+3]=c*m-o*f-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"YXZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"ZXY":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"ZYX":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"YZX":this._x=u*c*f+h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f-u*d*m;break;case"XZY":this._x=u*c*f-h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-i)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(c-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+h)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+i*h-r*l,this._y=i*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-i*o,this._w=a*c-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this._onChangeCallback(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),f=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ea.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ea.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=l*e+a*i-o*n,c=l*n+o*e-r*i,f=l*i+r*n-a*e,u=-r*e-a*n-o*i;return this.x=h*l+u*-r+c*-o-f*-a,this.y=c*l+u*-a+f*-r-h*-o,this.z=f*l+u*-o+h*-a-c*-r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xr.copy(this).projectOnVector(t),this.sub(xr)}reflect(t){return this.sub(xr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xr=new F,Ea=new Kn;function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const jh=new Ee().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),$h=new Ee().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),Rn=new F;function Zh(s){return s.convertSRGBToLinear(),Rn.set(s.r,s.g,s.b).applyMatrix3($h),s.setRGB(Rn.x,Rn.y,Rn.z)}function Yh(s){return Rn.set(s.r,s.g,s.b).applyMatrix3(jh),s.setRGB(Rn.x,Rn.y,Rn.z).convertLinearToSRGB()}const Jh={[ls]:s=>s,[nn]:s=>s.convertSRGBToLinear(),[jl]:Zh},Kh={[ls]:s=>s,[nn]:s=>s.convertLinearToSRGB(),[jl]:Yh},Se={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(s){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!s},get workingColorSpace(){return ls},set workingColorSpace(s){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=Jh[t],i=Kh[e];if(n===void 0||i===void 0)throw new Error(`Unsupported color space conversion, "${t}" to "${e}".`);return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)}};let ri;class Yl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ri===void 0&&(ri=cs("canvas")),ri.width=t.width,ri.height=t.height;const n=ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=cs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}class Jl{constructor(t=null){this.isSource=!0,this.uuid=ei(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(_r(i[a].image)):r.push(_r(i[a]))}else r=_r(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function _r(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qh=0;class Me extends ti{constructor(t=Me.DEFAULT_IMAGE,e=Me.DEFAULT_MAPPING,n=Ye,i=Ye,r=He,a=os,o=Je,l=Yn,h=Me.DEFAULT_ANISOTROPY,c=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=ei(),this.name="",this.source=new Jl(t),this.mipmaps=[],this.mapping=e,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.encoding=t.encoding,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case Ye:t.x=t.x<0?0:1;break;case eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case Ye:t.y=t.y<0?0:1;break;case eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=Hl;Me.DEFAULT_ANISOTROPY=1;class te{constructor(t=0,e=0,n=0,i=1){te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],m=l[9],p=l[2],g=l[6],M=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-p)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+p)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+M-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(h+1)/2,b=(d+1)/2,w=(M+1)/2,E=(c+u)/4,S=(f+p)/4,v=(m+g)/4;return x>b&&x>w?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=S/n):b>w?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=E/i,r=v/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=S/r,i=v/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-p)*(f-p)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-p)/y,this.z=(u-c)/y,this.w=Math.acos((h+d+M-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xe extends ti{constructor(t=1,e=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);const i={width:t,height:e,depth:1};this.texture=new Me(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:He,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Jl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wo extends Me{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ce,this.minFilter=ce,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gx extends Xe{constructor(t=1,e=1,n=1){super(t,e),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new wo(null,t,e,n),this.texture.isRenderTargetTexture=!0}}class tu extends Me{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ce,this.minFilter=ce,this.wrapR=Ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let l=0,h=t.length;l<h;l+=3){const c=t[l],f=t[l+1],u=t[l+2];c<e&&(e=c),f<n&&(n=f),u<i&&(i=u),c>r&&(r=c),f>a&&(a=f),u>o&&(o=u)}return this.min.set(e,n,i),this.max.set(r,a,o),this}setFromBufferAttribute(t){let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let l=0,h=t.count;l<h;l++){const c=t.getX(l),f=t.getY(l),u=t.getZ(l);c<e&&(e=c),f<n&&(n=f),u<i&&(i=u),c>r&&(r=c),f>a&&(a=f),u>o&&(o=u)}return this.min.set(e,n,i),this.max.set(r,a,o),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0)if(e&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let a=0,o=r.count;a<o;a++)On.fromBufferAttribute(r,a).applyMatrix4(t.matrixWorld),this.expandByPoint(On)}else n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox),Mr.applyMatrix4(t.matrixWorld),this.union(Mr);const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zi),gs.subVectors(this.max,zi),oi.subVectors(t.a,zi),ai.subVectors(t.b,zi),li.subVectors(t.c,zi),Tn.subVectors(ai,oi),En.subVectors(li,ai),Fn.subVectors(oi,li);let e=[0,-Tn.z,Tn.y,0,-En.z,En.y,0,-Fn.z,Fn.y,Tn.z,0,-Tn.x,En.z,0,-En.x,Fn.z,0,-Fn.x,-Tn.y,Tn.x,0,-En.y,En.x,0,-Fn.y,Fn.x,0];return!yr(e,oi,ai,li,gs)||(e=[1,0,0,0,1,0,0,0,1],!yr(e,oi,ai,li,gs))?!1:(xs.crossVectors(Tn,En),e=[xs.x,xs.y,xs.z],yr(e,oi,ai,li,gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hn=[new F,new F,new F,new F,new F,new F,new F,new F],On=new F,Mr=new Ri,oi=new F,ai=new F,li=new F,Tn=new F,En=new F,Fn=new F,zi=new F,gs=new F,xs=new F,Un=new F;function yr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Un.fromArray(s,r);const o=i.x*Math.abs(Un.x)+i.y*Math.abs(Un.y)+i.z*Math.abs(Un.z),l=t.dot(Un),h=e.dot(Un),c=n.dot(Un);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const eu=new Ri,ki=new F,br=new F;class tr{constructor(t=new F,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):eu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ki.subVectors(t,this.center);const e=ki.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ki,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ki.copy(t.center).add(br)),this.expandByPoint(ki.copy(t.center).sub(br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const un=new F,wr=new F,vs=new F,An=new F,Sr=new F,_s=new F,Tr=new F;class So{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wr.copy(t).add(e).multiplyScalar(.5),vs.copy(e).sub(t).normalize(),An.copy(this.origin).sub(wr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(vs),o=An.dot(this.direction),l=-An.dot(vs),h=An.lengthSq(),c=Math.abs(1-a*a);let f,u,d,m;if(c>0)if(f=a*l-o,u=a*o-l,m=r*c,f>=0)if(u>=-m)if(u<=m){const p=1/c;f*=p,u*=p,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+h}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(wr).addScaledVector(vs,u),d}intersectSphere(t,e){un.subVectors(t.center,this.origin);const n=un.dot(this.direction),i=un.dot(un)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,i=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,i=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,n,i,r){Sr.subVectors(e,t),_s.subVectors(n,t),Tr.crossVectors(Sr,_s);let a=this.direction.dot(Tr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;An.subVectors(this.origin,t);const l=o*this.direction.dot(_s.crossVectors(An,_s));if(l<0)return null;const h=o*this.direction.dot(Sr.cross(An));if(h<0||l+h>a)return null;const c=-o*An.dot(Tr);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(t,e,n,i,r,a,o,l,h,c,f,u,d,m,p,g){const M=this.elements;return M[0]=t,M[4]=e,M[8]=n,M[12]=i,M[1]=r,M[5]=a,M[9]=o,M[13]=l,M[2]=h,M[6]=c,M[10]=f,M[14]=u,M[3]=d,M[7]=m,M[11]=p,M[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*c,d=a*f,m=o*c,p=o*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+m*h,e[5]=u-p*h,e[9]=-o*l,e[2]=p-u*h,e[6]=m+d*h,e[10]=a*l}else if(t.order==="YXZ"){const u=l*c,d=l*f,m=h*c,p=h*f;e[0]=u+p*o,e[4]=m*o-d,e[8]=a*h,e[1]=a*f,e[5]=a*c,e[9]=-o,e[2]=d*o-m,e[6]=p+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*c,d=l*f,m=h*c,p=h*f;e[0]=u-p*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*c,e[9]=p-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*c,d=a*f,m=o*c,p=o*f;e[0]=l*c,e[4]=m*h-d,e[8]=u*h+p,e[1]=l*f,e[5]=p*h+u,e[9]=d*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*h,m=o*l,p=o*h;e[0]=l*c,e[4]=p-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*f+m,e[10]=u-p*f}else if(t.order==="XZY"){const u=a*l,d=a*h,m=o*l,p=o*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=u*f+p,e[5]=a*c,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*c,e[10]=p*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nu,t,iu)}lookAt(t,e,n){const i=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Cn.crossVectors(n,ze),Cn.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Cn.crossVectors(n,ze)),Cn.normalize(),Ms.crossVectors(ze,Cn),i[0]=Cn.x,i[4]=Ms.x,i[8]=ze.x,i[1]=Cn.y,i[5]=Ms.y,i[9]=ze.y,i[2]=Cn.z,i[6]=Ms.z,i[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],f=n[5],u=n[9],d=n[13],m=n[2],p=n[6],g=n[10],M=n[14],y=n[3],x=n[7],b=n[11],w=n[15],E=i[0],S=i[4],v=i[8],_=i[12],C=i[1],N=i[5],P=i[9],D=i[13],A=i[2],z=i[6],T=i[10],H=i[14],V=i[3],R=i[7],U=i[11],W=i[15];return r[0]=a*E+o*C+l*A+h*V,r[4]=a*S+o*N+l*z+h*R,r[8]=a*v+o*P+l*T+h*U,r[12]=a*_+o*D+l*H+h*W,r[1]=c*E+f*C+u*A+d*V,r[5]=c*S+f*N+u*z+d*R,r[9]=c*v+f*P+u*T+d*U,r[13]=c*_+f*D+u*H+d*W,r[2]=m*E+p*C+g*A+M*V,r[6]=m*S+p*N+g*z+M*R,r[10]=m*v+p*P+g*T+M*U,r[14]=m*_+p*D+g*H+M*W,r[3]=y*E+x*C+b*A+w*V,r[7]=y*S+x*N+b*z+w*R,r[11]=y*v+x*P+b*T+w*U,r[15]=y*_+x*D+b*H+w*W,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],m=t[3],p=t[7],g=t[11],M=t[15];return m*(+r*l*f-i*h*f-r*o*u+n*h*u+i*o*d-n*l*d)+p*(+e*l*d-e*h*u+r*a*u-i*a*d+i*h*c-r*l*c)+g*(+e*h*f-e*o*d-r*a*f+n*a*d+r*o*c-n*h*c)+M*(-i*o*c-e*l*f+e*o*u+i*a*f-n*a*u+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],m=t[12],p=t[13],g=t[14],M=t[15],y=f*g*h-p*u*h+p*l*d-o*g*d-f*l*M+o*u*M,x=m*u*h-c*g*h-m*l*d+a*g*d+c*l*M-a*u*M,b=c*p*h-m*f*h+m*o*d-a*p*d-c*o*M+a*f*M,w=m*f*l-c*p*l-m*o*u+a*p*u+c*o*g-a*f*g,E=e*y+n*x+i*b+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/E;return t[0]=y*S,t[1]=(p*u*r-f*g*r-p*i*d+n*g*d+f*i*M-n*u*M)*S,t[2]=(o*g*r-p*l*r+p*i*h-n*g*h-o*i*M+n*l*M)*S,t[3]=(f*l*r-o*u*r-f*i*h+n*u*h+o*i*d-n*l*d)*S,t[4]=x*S,t[5]=(c*g*r-m*u*r+m*i*d-e*g*d-c*i*M+e*u*M)*S,t[6]=(m*l*r-a*g*r-m*i*h+e*g*h+a*i*M-e*l*M)*S,t[7]=(a*u*r-c*l*r+c*i*h-e*u*h-a*i*d+e*l*d)*S,t[8]=b*S,t[9]=(m*f*r-c*p*r-m*n*d+e*p*d+c*n*M-e*f*M)*S,t[10]=(a*p*r-m*o*r+m*n*h-e*p*h-a*n*M+e*o*M)*S,t[11]=(c*o*r-a*f*r-c*n*h+e*f*h+a*n*d-e*o*d)*S,t[12]=w*S,t[13]=(c*p*i-m*f*i+m*n*u-e*p*u-c*n*g+e*f*g)*S,t[14]=(m*o*i-a*p*i-m*n*l+e*p*l+a*n*g-e*o*g)*S,t[15]=(a*f*i-c*o*i+c*n*l-e*f*l-a*n*u+e*o*u)*S,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*a,0,h*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,f=o+o,u=r*h,d=r*c,m=r*f,p=a*c,g=a*f,M=o*f,y=l*h,x=l*c,b=l*f,w=n.x,E=n.y,S=n.z;return i[0]=(1-(p+M))*w,i[1]=(d+b)*w,i[2]=(m-x)*w,i[3]=0,i[4]=(d-b)*E,i[5]=(1-(u+M))*E,i[6]=(g+y)*E,i[7]=0,i[8]=(m+x)*S,i[9]=(g-y)*S,i[10]=(1-(u+p))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ci.set(i[0],i[1],i[2]).length();const a=ci.set(i[4],i[5],i[6]).length(),o=ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],qe.copy(this);const h=1/r,c=1/a,f=1/o;return qe.elements[0]*=h,qe.elements[1]*=h,qe.elements[2]*=h,qe.elements[4]*=c,qe.elements[5]*=c,qe.elements[6]*=c,qe.elements[8]*=f,qe.elements[9]*=f,qe.elements[10]*=f,e.setFromRotationMatrix(qe),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a){const o=this.elements,l=2*r/(e-t),h=2*r/(n-i),c=(e+t)/(e-t),f=(n+i)/(n-i),u=-(a+r)/(a-r),d=-2*a*r/(a-r);return o[0]=l,o[4]=0,o[8]=c,o[12]=0,o[1]=0,o[5]=h,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=d,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,r,a){const o=this.elements,l=1/(e-t),h=1/(n-i),c=1/(a-r),f=(e+t)*l,u=(n+i)*h,d=(a+r)*c;return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-f,o[1]=0,o[5]=2*h,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=-2*c,o[14]=-d,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ci=new F,qe=new Kt,nu=new F(0,0,0),iu=new F(1,1,1),Cn=new F,Ms=new F,ze=new F,Aa=new Kt,Ca=new Kn;class er{constructor(t=0,e=0,n=0,i=er.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],c=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-le(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Aa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Aa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ca.setFromEuler(this),this.setFromQuaternion(Ca,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}er.DEFAULT_ORDER="XYZ";class To{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let su=0;const La=new F,hi=new Kn,fn=new Kt,ys=new F,Ni=new F,ru=new F,ou=new Kn,Pa=new F(1,0,0),Ra=new F(0,1,0),Da=new F(0,0,1),au={type:"added"},Ia={type:"removed"};class ge extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new F,e=new er,n=new Kn,i=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Ee}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.multiply(hi),this}rotateOnWorldAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.premultiply(hi),this}rotateX(t){return this.rotateOnAxis(Pa,t)}rotateY(t){return this.rotateOnAxis(Ra,t)}rotateZ(t){return this.rotateOnAxis(Da,t)}translateOnAxis(t,e){return La.copy(t).applyQuaternion(this.quaternion),this.position.add(La.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pa,t)}translateY(t){return this.translateOnAxis(Ra,t)}translateZ(t){return this.translateOnAxis(Da,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ys.copy(t):ys.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Ni,ys,this.up):fn.lookAt(ys,Ni,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),hi.setFromRotationMatrix(fn),this.quaternion.premultiply(hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(au)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ia)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){for(let t=0;t<this.children.length;t++){const e=this.children[t];e.parent=null,e.dispatchEvent(Ia)}return this.children.length=0,this}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e){let n=[];this[t]===e&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectsByProperty(t,e);a.length>0&&(n=n.concat(a))}return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,t,ru),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,ou,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++){const o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ge.DEFAULT_UP=new F(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const je=new F,dn=new F,Er=new F,pn=new F,ui=new F,fi=new F,za=new F,Ar=new F,Cr=new F,Lr=new F;class on{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),je.subVectors(t,e),i.cross(je);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){je.subVectors(i,e),dn.subVectors(n,e),Er.subVectors(t,e);const a=je.dot(je),o=je.dot(dn),l=je.dot(Er),h=dn.dot(dn),c=dn.dot(Er),f=a*h-o*o;if(f===0)return r.set(-2,-1,-1);const u=1/f,d=(h*l-o*c)*u,m=(a*c-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,pn),pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getUV(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,pn),l.set(0,0),l.addScaledVector(r,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l}static isFrontFacing(t,e,n,i){return je.subVectors(n,e),dn.subVectors(t,e),je.cross(dn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),je.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return on.getUV(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ui.subVectors(i,n),fi.subVectors(r,n),Ar.subVectors(t,n);const l=ui.dot(Ar),h=fi.dot(Ar);if(l<=0&&h<=0)return e.copy(n);Cr.subVectors(t,i);const c=ui.dot(Cr),f=fi.dot(Cr);if(c>=0&&f<=c)return e.copy(i);const u=l*f-c*h;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(ui,a);Lr.subVectors(t,r);const d=ui.dot(Lr),m=fi.dot(Lr);if(m>=0&&d<=m)return e.copy(r);const p=d*h-l*m;if(p<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(fi,o);const g=c*m-d*f;if(g<=0&&f-c>=0&&d-m>=0)return za.subVectors(r,i),o=(f-c)/(f-c+(d-m)),e.copy(i).addScaledVector(za,o);const M=1/(g+p+u);return a=p*M,o=u*M,e.copy(n).addScaledVector(ui,a).addScaledVector(fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let lu=0;class ni extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=bi,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Fl,this.blendDst=Ul,this.blendEquation=vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}const i=this[e];if(i===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$e={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Pr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,e===void 0&&n===void 0?this.set(t):this.setRGB(t,e,n)}set(t){return t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t),this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Se.workingColorSpace){if(t=bo(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Pr(a,r,t+1/3),this.g=Pr(a,r,t),this.b=Pr(a,r,t-1/3)}return Se.toWorkingColorSpace(this,i),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,Se.toWorkingColorSpace(this,e),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,Se.toWorkingColorSpace(this,e),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const l=parseFloat(r[1])/360,h=parseFloat(r[2])/100,c=parseFloat(r[3])/100;return n(r[4]),this.setHSL(l,h,c,e)}break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,Se.toWorkingColorSpace(this,e),this;if(a===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,Se.toWorkingColorSpace(this,e),this;console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=Kl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Se.fromWorkingColorSpace(ve.copy(this),t),le(ve.r*255,0,255)<<16^le(ve.g*255,0,255)<<8^le(ve.b*255,0,255)<<0}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(ve.copy(this),e);const n=ve.r,i=ve.g,r=ve.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const f=a-o;switch(h=c<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(ve.copy(this),e),t.r=ve.r,t.g=ve.g,t.b=ve.b,t}getStyle(t=nn){Se.fromWorkingColorSpace(ve.copy(this),t);const e=ve.r,n=ve.g,i=ve.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${e*255|0},${n*255|0},${i*255|0})`}offsetHSL(t,e,n){return this.getHSL($e),$e.h+=t,$e.s+=e,$e.l+=n,this.setHSL($e.h,$e.s,$e.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($e),t.getHSL(bs);const n=Ki($e.h,bs.h,e),i=Ki($e.s,bs.s,e),r=Ki($e.l,bs.l,e);return this.setHSL(n,i,r),this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ve=new Ht;Ht.NAMES=Kl;class ps extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const oe=new F,ws=new ut;class Ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wa,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ws.fromBufferAttribute(this,e),ws.applyMatrix3(t),this.setXY(e,ws.x,ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array),r=Ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==wa&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class Ql extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class tc extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cu=0;const Ge=new Kt,Rr=new ge,di=new F,ke=new Ri,Oi=new Ri,pe=new F;class ye extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zl(t)?tc:Ql)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,n){return Ge.makeTranslation(t,e,n),this.applyMatrix4(Ge),this}scale(t,e,n){return Ge.makeScale(t,e,n),this.applyMatrix4(Ge),this}lookAt(t){return Rr.lookAt(t),Rr.updateMatrix(),this.applyMatrix4(Rr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];ke.setFromBufferAttribute(r),this.morphTargetsRelative?(pe.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(pe),pe.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(pe)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Oi.setFromBufferAttribute(o),this.morphTargetsRelative?(pe.addVectors(ke.min,Oi.min),ke.expandByPoint(pe),pe.addVectors(ke.max,Oi.max),ke.expandByPoint(pe)):(ke.expandByPoint(Oi.min),ke.expandByPoint(Oi.max))}ke.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)pe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)pe.fromBufferAttribute(o,h),l&&(di.fromBufferAttribute(t,h),pe.add(di)),i=Math.max(i,n.distanceToSquared(pe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,h=[],c=[];for(let C=0;C<o;C++)h[C]=new F,c[C]=new F;const f=new F,u=new F,d=new F,m=new ut,p=new ut,g=new ut,M=new F,y=new F;function x(C,N,P){f.fromArray(i,C*3),u.fromArray(i,N*3),d.fromArray(i,P*3),m.fromArray(a,C*2),p.fromArray(a,N*2),g.fromArray(a,P*2),u.sub(f),d.sub(f),p.sub(m),g.sub(m);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(M.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(D),y.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(D),h[C].add(M),h[N].add(M),h[P].add(M),c[C].add(y),c[N].add(y),c[P].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let C=0,N=b.length;C<N;++C){const P=b[C],D=P.start,A=P.count;for(let z=D,T=D+A;z<T;z+=3)x(n[z+0],n[z+1],n[z+2])}const w=new F,E=new F,S=new F,v=new F;function _(C){S.fromArray(r,C*3),v.copy(S);const N=h[C];w.copy(N),w.sub(S.multiplyScalar(S.dot(N))).normalize(),E.crossVectors(v,N);const D=E.dot(c[C])<0?-1:1;l[C*4]=w.x,l[C*4+1]=w.y,l[C*4+2]=w.z,l[C*4+3]=D}for(let C=0,N=b.length;C<N;++C){const P=b[C],D=P.start,A=P.count;for(let z=D,T=D+A;z<T;z+=3)_(n[z+0]),_(n[z+1]),_(n[z+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new F,r=new F,a=new F,o=new F,l=new F,h=new F,c=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){const m=t.getX(u+0),p=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,g),c.subVectors(a,r),f.subVectors(i,r),c.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),h.fromBufferAttribute(n,g),o.add(c),l.add(c),h.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),f.subVectors(i,r),c.cross(f),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pe.fromBufferAttribute(t,e),pe.normalize(),t.setXYZ(e,pe.x,pe.y,pe.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,f=o.normalized,u=new h.constructor(l.length*c);let d=0,m=0;for(let p=0,g=l.length;p<g;p++){o.isInterleavedBufferAttribute?d=l[p]*o.data.stride+o.offset:d=l[p]*c;for(let M=0;M<c;M++)u[m++]=h[d++]}return new Ae(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,f=h.length;c<f;c++){const u=h[c],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){const d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ka=new Kt,en=new So,Ss=new tr,Na=new F,Fi=new F,Ui=new F,Bi=new F,Dr=new F,Ts=new F,Es=new ut,As=new ut,Cs=new ut,Ir=new F,Ls=new F;class Jt extends ge{constructor(t=new ye,e=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Ts.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],f=r[l];c!==0&&(Dr.fromBufferAttribute(f,t),a?Ts.addScaledVector(Dr,c):Ts.addScaledVector(Dr.sub(e),c))}e.add(Ts)}return this.isSkinnedMesh&&this.boneTransform(t,e),e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(r),en.copy(t.ray).recast(t.near),Ss.containsPoint(en.origin)===!1&&(en.intersectSphere(Ss,Na)===null||en.origin.distanceToSquared(Na)>(t.far-t.near)**2))||(ka.copy(r).invert(),en.copy(t.ray).applyMatrix4(ka),n.boundingBox!==null&&en.intersectsBox(n.boundingBox)===!1))return;let a;const o=n.index,l=n.attributes.position,h=n.attributes.uv,c=n.attributes.uv2,f=n.groups,u=n.drawRange;if(o!==null)if(Array.isArray(i))for(let d=0,m=f.length;d<m;d++){const p=f[d],g=i[p.materialIndex],M=Math.max(p.start,u.start),y=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let x=M,b=y;x<b;x+=3){const w=o.getX(x),E=o.getX(x+1),S=o.getX(x+2);a=Ps(this,g,t,en,h,c,w,E,S),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const d=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let p=d,g=m;p<g;p+=3){const M=o.getX(p),y=o.getX(p+1),x=o.getX(p+2);a=Ps(this,i,t,en,h,c,M,y,x),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(i))for(let d=0,m=f.length;d<m;d++){const p=f[d],g=i[p.materialIndex],M=Math.max(p.start,u.start),y=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let x=M,b=y;x<b;x+=3){const w=x,E=x+1,S=x+2;a=Ps(this,g,t,en,h,c,w,E,S),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const d=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let p=d,g=m;p<g;p+=3){const M=p,y=p+1,x=p+2;a=Ps(this,i,t,en,h,c,M,y,x),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}}}function hu(s,t,e,n,i,r,a,o){let l;if(t.side===Pe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Sn,o),l===null)return null;Ls.copy(o),Ls.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Ls);return h<e.near||h>e.far?null:{distance:h,point:Ls.clone(),object:s}}function Ps(s,t,e,n,i,r,a,o,l){s.getVertexPosition(a,Fi),s.getVertexPosition(o,Ui),s.getVertexPosition(l,Bi);const h=hu(s,t,e,n,Fi,Ui,Bi,Ir);if(h){i&&(Es.fromBufferAttribute(i,a),As.fromBufferAttribute(i,o),Cs.fromBufferAttribute(i,l),h.uv=on.getUV(Ir,Fi,Ui,Bi,Es,As,Cs,new ut)),r&&(Es.fromBufferAttribute(r,a),As.fromBufferAttribute(r,o),Cs.fromBufferAttribute(r,l),h.uv2=on.getUV(Ir,Fi,Ui,Bi,Es,As,Cs,new ut));const c={a,b:o,c:l,normal:new F,materialIndex:0};on.getNormal(Fi,Ui,Bi,c.normal),h.face=c}return h}class Ke extends ye{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],f=[];let u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(f,2));function m(p,g,M,y,x,b,w,E,S,v,_){const C=b/S,N=w/v,P=b/2,D=w/2,A=E/2,z=S+1,T=v+1;let H=0,V=0;const R=new F;for(let U=0;U<T;U++){const W=U*N-D;for(let L=0;L<z;L++){const X=L*C-P;R[p]=X*y,R[g]=W*x,R[M]=A,h.push(R.x,R.y,R.z),R[p]=0,R[g]=0,R[M]=E>0?1:-1,c.push(R.x,R.y,R.z),f.push(L/S),f.push(1-U/v),H+=1}}for(let U=0;U<v;U++)for(let W=0;W<S;W++){const L=u+W+z*U,X=u+W+z*(U+1),$=u+(W+1)+z*(U+1),B=u+(W+1)+z*U;l.push(L,X,B),l.push(X,$,B),V+=6}o.addGroup(d,V,_),d+=V,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Li(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Te(s){const t={};for(let e=0;e<s.length;e++){const n=Li(s[e]);for(const i in n)t[i]=n[i]}return t}function uu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ec(s){return s.getRenderTarget()===null&&s.outputEncoding===Zt?nn:ls}const Zi={clone:Li,merge:Te};var fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class We extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fu,this.fragmentShader=du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=uu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nc extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Oe extends nc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(wi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wi*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pi=-90,mi=1;class pu extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new Oe(pi,mi,t,e);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new Oe(pi,mi,t,e);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const a=new Oe(pi,mi,t,e);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(0,1,0),this.add(a);const o=new Oe(pi,mi,t,e);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(0,-1,0),this.add(o);const l=new Oe(pi,mi,t,e);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const h=new Oe(pi,mi,t,e);h.layers=this.layers,h.up.set(0,1,0),h.lookAt(0,0,-1),this.add(h)}update(t,e){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,a,o,l,h]=this.children,c=t.getRenderTarget(),f=t.toneMapping,u=t.xr.enabled;t.toneMapping=bn,t.xr.enabled=!1;const d=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,i),t.setRenderTarget(n,1),t.render(e,r),t.setRenderTarget(n,2),t.render(e,a),t.setRenderTarget(n,3),t.render(e,o),t.setRenderTarget(n,4),t.render(e,l),n.texture.generateMipmaps=d,t.setRenderTarget(n,5),t.render(e,h),t.setRenderTarget(c),t.toneMapping=f,t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}}class ic extends Me{constructor(t,e,n,i,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Ai,super(t,e,n,i,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class mu extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ic(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.encoding=e.encoding,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ke(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:_e});r.uniforms.tEquirect.value=e;const a=new Jt(i,r),o=e.minFilter;return e.minFilter===os&&(e.minFilter=He),new pu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const zr=new F,gu=new F,xu=new Ee;class Ln{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=zr.subVectors(n,e).cross(gu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(zr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xu.getNormalMatrix(t),i=this.coplanarPoint(zr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new tr,Rs=new F;class Eo{constructor(t=new Ln,e=new Ln,n=new Ln,i=new Ln,r=new Ln,a=new Ln){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t){const e=this.planes,n=t.elements,i=n[0],r=n[1],a=n[2],o=n[3],l=n[4],h=n[5],c=n[6],f=n[7],u=n[8],d=n[9],m=n[10],p=n[11],g=n[12],M=n[13],y=n[14],x=n[15];return e[0].setComponents(o-i,f-l,p-u,x-g).normalize(),e[1].setComponents(o+i,f+l,p+u,x+g).normalize(),e[2].setComponents(o+r,f+h,p+d,x+M).normalize(),e[3].setComponents(o-r,f-h,p-d,x-M).normalize(),e[4].setComponents(o-a,f-c,p-m,x-y).normalize(),e[5].setComponents(o+a,f+c,p+m,x+y).normalize(),this}intersectsObject(t){const e=t.geometry;return e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Rs.x=i.normal.x>0?t.max.x:t.min.x,Rs.y=i.normal.y>0?t.max.y:t.min.y,Rs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sc(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function vu(s,t){const e=t.isWebGL2,n=new WeakMap;function i(h,c){const f=h.array,u=h.usage,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,f,u),h.onUploadCallback();let m;if(f instanceof Float32Array)m=5126;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)m=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else m=5123;else if(f instanceof Int16Array)m=5122;else if(f instanceof Uint32Array)m=5125;else if(f instanceof Int32Array)m=5124;else if(f instanceof Int8Array)m=5120;else if(f instanceof Uint8Array)m=5121;else if(f instanceof Uint8ClampedArray)m=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version}}function r(h,c,f){const u=c.array,d=c.updateRange;s.bindBuffer(f,h),d.count===-1?s.bufferSubData(f,0,u):(e?s.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):s.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);const c=n.get(h);c&&(s.deleteBuffer(c.buffer),n.delete(h))}function l(h,c){if(h.isGLBufferAttribute){const u=n.get(h);(!u||u.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const f=n.get(h);f===void 0?n.set(h,i(h,c)):f.version<h.version&&(r(f.buffer,h,c),f.version=h.version)}return{get:a,remove:o,update:l}}class nr extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,f=t/o,u=e/l,d=[],m=[],p=[],g=[];for(let M=0;M<c;M++){const y=M*u-a;for(let x=0;x<h;x++){const b=x*f-r;m.push(b,-y,0),p.push(0,0,1),g.push(x/o),g.push(1-M/l)}}for(let M=0;M<l;M++)for(let y=0;y<o;y++){const x=y+h*M,b=y+h*(M+1),w=y+1+h*(M+1),E=y+1+h*M;d.push(x,b,E),d.push(b,w,E)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.width,t.height,t.widthSegments,t.heightSegments)}}var _u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Mu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,bu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Su=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tu="vec3 transformed = vec3( position );",Eu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Au=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,Cu=`#ifdef USE_IRIDESCENCE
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
#endif`,Lu=`#ifdef USE_BUMPMAP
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
#endif`,Pu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Fu=`#define PI 3.141592653589793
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
}`,Uu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bu=`vec3 transformedNormal = objectNormal;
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
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Hu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xu="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ju=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nf=`#ifdef USE_GRADIENTMAP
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
}`,sf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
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
#endif`,cf=`#if defined( USE_ENVMAP )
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
#endif`,hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pf=`PhysicalMaterial material;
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
#endif`,mf=`struct PhysicalMaterial {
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
}`,gf=`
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,_f=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,bf=`#ifdef USE_LOGDEPTHBUF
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
#endif`,Sf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pf=`#ifdef USE_MORPHNORMALS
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
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,Df=`#ifdef USE_MORPHTARGETS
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
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,zf=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ff=`#ifdef USE_NORMALMAP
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
#endif`,Uf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Vf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,td=`float getShadowMask() {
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
}`,ed=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nd=`#ifdef USE_SKINNING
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
#endif`,id=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sd=`#ifdef USE_SKINNING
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
#endif`,rd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,od=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ad=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ld=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cd=`#ifdef USE_TRANSMISSION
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
#endif`,hd=`#ifdef USE_TRANSMISSION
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
#endif`,ud=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,fd=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,dd=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,pd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,md=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,gd=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,xd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_d=`uniform sampler2D t2D;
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
}`,Md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bd=`varying vec3 vWorldDirection;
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
}`,Sd=`#include <common>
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
}`,Td=`#if DEPTH_PACKING == 3200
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
}`,Ed=`#define DISTANCE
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
}`,Ad=`#define DISTANCE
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
}`,Cd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ld=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Pd=`uniform float scale;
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
}`,Rd=`uniform vec3 diffuse;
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
}`,Dd=`#include <common>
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
}`,Id=`uniform vec3 diffuse;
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
}`,zd=`#define LAMBERT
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
}`,kd=`#define LAMBERT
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
}`,Nd=`#define MATCAP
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
}`,Od=`#define MATCAP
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
}`,Fd=`#define NORMAL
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
}`,Ud=`#define NORMAL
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
}`,Bd=`#define PHONG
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
}`,Gd=`#define PHONG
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
}`,Vd=`#define STANDARD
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
}`,Hd=`#define STANDARD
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
}`,Wd=`#define TOON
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
}`,Xd=`#define TOON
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
}`,jd=`uniform vec3 diffuse;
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
}`,$d=`#include <common>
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
}`,Zd=`uniform vec3 color;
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
}`,Yd=`uniform float rotation;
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
}`,Jd=`uniform vec3 diffuse;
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
}`,Ft={alphamap_fragment:_u,alphamap_pars_fragment:Mu,alphatest_fragment:yu,alphatest_pars_fragment:bu,aomap_fragment:wu,aomap_pars_fragment:Su,begin_vertex:Tu,beginnormal_vertex:Eu,bsdfs:Au,iridescence_fragment:Cu,bumpmap_pars_fragment:Lu,clipping_planes_fragment:Pu,clipping_planes_pars_fragment:Ru,clipping_planes_pars_vertex:Du,clipping_planes_vertex:Iu,color_fragment:zu,color_pars_fragment:ku,color_pars_vertex:Nu,color_vertex:Ou,common:Fu,cube_uv_reflection_fragment:Uu,defaultnormal_vertex:Bu,displacementmap_pars_vertex:Gu,displacementmap_vertex:Vu,emissivemap_fragment:Hu,emissivemap_pars_fragment:Wu,encodings_fragment:Xu,encodings_pars_fragment:qu,envmap_fragment:ju,envmap_common_pars_fragment:$u,envmap_pars_fragment:Zu,envmap_pars_vertex:Yu,envmap_physical_pars_fragment:cf,envmap_vertex:Ju,fog_vertex:Ku,fog_pars_vertex:Qu,fog_fragment:tf,fog_pars_fragment:ef,gradientmap_pars_fragment:nf,lightmap_fragment:sf,lightmap_pars_fragment:rf,lights_lambert_fragment:of,lights_lambert_pars_fragment:af,lights_pars_begin:lf,lights_toon_fragment:hf,lights_toon_pars_fragment:uf,lights_phong_fragment:ff,lights_phong_pars_fragment:df,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:xf,lights_fragment_end:vf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:Mf,logdepthbuf_pars_vertex:yf,logdepthbuf_vertex:bf,map_fragment:wf,map_pars_fragment:Sf,map_particle_fragment:Tf,map_particle_pars_fragment:Ef,metalnessmap_fragment:Af,metalnessmap_pars_fragment:Cf,morphcolor_vertex:Lf,morphnormal_vertex:Pf,morphtarget_pars_vertex:Rf,morphtarget_vertex:Df,normal_fragment_begin:If,normal_fragment_maps:zf,normal_pars_fragment:kf,normal_pars_vertex:Nf,normal_vertex:Of,normalmap_pars_fragment:Ff,clearcoat_normal_fragment_begin:Uf,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:Gf,iridescence_pars_fragment:Vf,output_fragment:Hf,packing:Wf,premultiplied_alpha_fragment:Xf,project_vertex:qf,dithering_fragment:jf,dithering_pars_fragment:$f,roughnessmap_fragment:Zf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:Jf,shadowmap_pars_vertex:Kf,shadowmap_vertex:Qf,shadowmask_pars_fragment:td,skinbase_vertex:ed,skinning_pars_vertex:nd,skinning_vertex:id,skinnormal_vertex:sd,specularmap_fragment:rd,specularmap_pars_fragment:od,tonemapping_fragment:ad,tonemapping_pars_fragment:ld,transmission_fragment:cd,transmission_pars_fragment:hd,uv_pars_fragment:ud,uv_pars_vertex:fd,uv_vertex:dd,uv2_pars_fragment:pd,uv2_pars_vertex:md,uv2_vertex:gd,worldpos_vertex:xd,background_vert:vd,background_frag:_d,backgroundCube_vert:Md,backgroundCube_frag:yd,cube_vert:bd,cube_frag:wd,depth_vert:Sd,depth_frag:Td,distanceRGBA_vert:Ed,distanceRGBA_frag:Ad,equirect_vert:Cd,equirect_frag:Ld,linedashed_vert:Pd,linedashed_frag:Rd,meshbasic_vert:Dd,meshbasic_frag:Id,meshlambert_vert:zd,meshlambert_frag:kd,meshmatcap_vert:Nd,meshmatcap_frag:Od,meshnormal_vert:Fd,meshnormal_frag:Ud,meshphong_vert:Bd,meshphong_frag:Gd,meshphysical_vert:Vd,meshphysical_frag:Hd,meshtoon_vert:Wd,meshtoon_frag:Xd,points_vert:qd,points_frag:jd,shadow_vert:$d,shadow_frag:Zd,sprite_vert:Yd,sprite_frag:Jd},bt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new Ee},uv2Transform:{value:new Ee},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ee}}},rn={basic:{uniforms:Te([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Te([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Te([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Te([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Te([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Te([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Te([bt.points,bt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Te([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Te([bt.common,bt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Te([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Te([bt.sprite,bt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Te([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Te([bt.lights,bt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};rn.physical={uniforms:Te([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new ut(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const Ds={r:0,b:0,g:0};function Kd(s,t,e,n,i,r,a){const o=new Ht(0);let l=r===!0?0:1,h,c,f=null,u=0,d=null;function m(g,M){let y=!1,x=M.isScene===!0?M.background:null;x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x));const b=s.xr,w=b.getSession&&b.getSession();w&&w.environmentBlendMode==="additive"&&(x=null),x===null?p(o,l):x&&x.isColor&&(p(x,1),y=!0),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Qs)?(c===void 0&&(c=new Jt(new Ke(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Li(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=x.encoding!==Zt,(f!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new Jt(new nr(2,2),new We({name:"BackgroundMaterial",uniforms:Li(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=x.encoding!==Zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=s.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function p(g,M){g.getRGB(Ds,ec(s)),n.buffers.color.setClear(Ds.r,Ds.g,Ds.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(g,M=1){o.set(g),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(o,l)},render:m}}function Qd(s,t,e,n){const i=s.getParameter(34921),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=g(null);let h=l,c=!1;function f(A,z,T,H,V){let R=!1;if(a){const U=p(H,T,z);h!==U&&(h=U,d(h.object)),R=M(A,H,T,V),R&&y(A,H,T,V)}else{const U=z.wireframe===!0;(h.geometry!==H.id||h.program!==T.id||h.wireframe!==U)&&(h.geometry=H.id,h.program=T.id,h.wireframe=U,R=!0)}V!==null&&e.update(V,34963),(R||c)&&(c=!1,v(A,z,T,H),V!==null&&s.bindBuffer(34963,e.get(V).buffer))}function u(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(A){return n.isWebGL2?s.bindVertexArray(A):r.bindVertexArrayOES(A)}function m(A){return n.isWebGL2?s.deleteVertexArray(A):r.deleteVertexArrayOES(A)}function p(A,z,T){const H=T.wireframe===!0;let V=o[A.id];V===void 0&&(V={},o[A.id]=V);let R=V[z.id];R===void 0&&(R={},V[z.id]=R);let U=R[H];return U===void 0&&(U=g(u()),R[H]=U),U}function g(A){const z=[],T=[],H=[];for(let V=0;V<i;V++)z[V]=0,T[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:T,attributeDivisors:H,object:A,attributes:{},index:null}}function M(A,z,T,H){const V=h.attributes,R=z.attributes;let U=0;const W=T.getAttributes();for(const L in W)if(W[L].location>=0){const $=V[L];let B=R[L];if(B===void 0&&(L==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),L==="instanceColor"&&A.instanceColor&&(B=A.instanceColor)),$===void 0||$.attribute!==B||B&&$.data!==B.data)return!0;U++}return h.attributesNum!==U||h.index!==H}function y(A,z,T,H){const V={},R=z.attributes;let U=0;const W=T.getAttributes();for(const L in W)if(W[L].location>=0){let $=R[L];$===void 0&&(L==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),L==="instanceColor"&&A.instanceColor&&($=A.instanceColor));const B={};B.attribute=$,$&&$.data&&(B.data=$.data),V[L]=B,U++}h.attributes=V,h.attributesNum=U,h.index=H}function x(){const A=h.newAttributes;for(let z=0,T=A.length;z<T;z++)A[z]=0}function b(A){w(A,0)}function w(A,z){const T=h.newAttributes,H=h.enabledAttributes,V=h.attributeDivisors;T[A]=1,H[A]===0&&(s.enableVertexAttribArray(A),H[A]=1),V[A]!==z&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](A,z),V[A]=z)}function E(){const A=h.newAttributes,z=h.enabledAttributes;for(let T=0,H=z.length;T<H;T++)z[T]!==A[T]&&(s.disableVertexAttribArray(T),z[T]=0)}function S(A,z,T,H,V,R){n.isWebGL2===!0&&(T===5124||T===5125)?s.vertexAttribIPointer(A,z,T,V,R):s.vertexAttribPointer(A,z,T,H,V,R)}function v(A,z,T,H){if(n.isWebGL2===!1&&(A.isInstancedMesh||H.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();const V=H.attributes,R=T.getAttributes(),U=z.defaultAttributeValues;for(const W in R){const L=R[W];if(L.location>=0){let X=V[W];if(X===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),X!==void 0){const $=X.normalized,B=X.itemSize,q=e.get(X);if(q===void 0)continue;const Z=q.buffer,Y=q.type,K=q.bytesPerElement;if(X.isInterleavedBufferAttribute){const tt=X.data,ht=tt.stride,J=X.offset;if(tt.isInstancedInterleavedBuffer){for(let st=0;st<L.locationSize;st++)w(L.location+st,tt.meshPerAttribute);A.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let st=0;st<L.locationSize;st++)b(L.location+st);s.bindBuffer(34962,Z);for(let st=0;st<L.locationSize;st++)S(L.location+st,B/L.locationSize,Y,$,ht*K,(J+B/L.locationSize*st)*K)}else{if(X.isInstancedBufferAttribute){for(let tt=0;tt<L.locationSize;tt++)w(L.location+tt,X.meshPerAttribute);A.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let tt=0;tt<L.locationSize;tt++)b(L.location+tt);s.bindBuffer(34962,Z);for(let tt=0;tt<L.locationSize;tt++)S(L.location+tt,B/L.locationSize,Y,$,B*K,B/L.locationSize*tt*K)}}else if(U!==void 0){const $=U[W];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(L.location,$);break;case 3:s.vertexAttrib3fv(L.location,$);break;case 4:s.vertexAttrib4fv(L.location,$);break;default:s.vertexAttrib1fv(L.location,$)}}}}E()}function _(){P();for(const A in o){const z=o[A];for(const T in z){const H=z[T];for(const V in H)m(H[V].object),delete H[V];delete z[T]}delete o[A]}}function C(A){if(o[A.id]===void 0)return;const z=o[A.id];for(const T in z){const H=z[T];for(const V in H)m(H[V].object),delete H[V];delete z[T]}delete o[A.id]}function N(A){for(const z in o){const T=o[z];if(T[A.id]===void 0)continue;const H=T[A.id];for(const V in H)m(H[V].object),delete H[V];delete T[A.id]}}function P(){D(),c=!0,h!==l&&(h=l,d(h.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:P,resetDefaultState:D,dispose:_,releaseStatesOfGeometry:C,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:b,disableUnusedAttributes:E}}function tp(s,t,e,n){const i=n.isWebGL2;let r;function a(h){r=h}function o(h,c){s.drawArrays(r,h,c),e.update(c,r,1)}function l(h,c,f){if(f===0)return;let u,d;if(i)u=s,d="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[d](r,h,c,f),e.update(c,r,f)}this.setMode=a,this.render=o,this.renderInstances=l}function ep(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const h=a||t.has("WEBGL_draw_buffers"),c=e.logarithmicDepthBuffer===!0,f=s.getParameter(34930),u=s.getParameter(35660),d=s.getParameter(3379),m=s.getParameter(34076),p=s.getParameter(34921),g=s.getParameter(36347),M=s.getParameter(36348),y=s.getParameter(36349),x=u>0,b=a||t.has("OES_texture_float"),w=x&&b,E=a?s.getParameter(36183):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:f,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:w,maxSamples:E}}function np(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Ln,o=new Ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){const m=f.clippingPlanes,p=f.clipIntersection,g=f.clipShadows,M=s.get(f);if(!i||m===null||m.length===0||r&&!g)r?c(null):h();else{const y=r?0:n,x=y*4;let b=M.clippingState||null;l.value=b,b=c(m,u,x,d);for(let w=0;w!==x;++w)b[w]=e[w];M.clippingState=b,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,u,d,m){const p=f!==null?f.length:0;let g=null;if(p!==0){if(g=l.value,m!==!0||g===null){const M=d+p*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<M)&&(g=new Float32Array(M));for(let x=0,b=d;x!==p;++x,b+=4)a.copy(f[x]).applyMatrix4(y,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}function ip(s){let t=new WeakMap;function e(a,o){return o===Qr?a.mapping=Ai:o===to&&(a.mapping=Ci),a}function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){const o=a.mapping;if(o===Qr||o===to)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new mu(l.height/2);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ao extends nc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _i=4,Oa=[.125,.215,.35,.446,.526,.582],Hn=20,kr=new Ao,Fa=new Ht;let Nr=null;const Gn=(1+Math.sqrt(5))/2,xi=1/Gn,Ua=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Gn,xi),new F(0,Gn,-xi),new F(xi,0,Gn),new F(-xi,0,Gn),new F(Gn,xi,0),new F(-Gn,xi,0)];class ro{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Nr=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Va(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ga(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nr),t.scissorTest=!1,Is(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ci?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nr=this._renderer.getRenderTarget();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:as,format:Je,encoding:an,depthBuffer:!1},i=Ba(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ba(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sp(r)),this._blurMaterial=rp(r,t,e)}return i}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,kr)}_sceneToCubeUV(t,e,n,i){const o=new Oe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,u=c.toneMapping;c.getClearColor(Fa),c.toneMapping=bn,c.autoClear=!1;const d=new ps({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),m=new Jt(new Ke,d);let p=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,p=!0):(d.color.copy(Fa),p=!0);for(let M=0;M<6;M++){const y=M%3;y===0?(o.up.set(0,l[M],0),o.lookAt(h[M],0,0)):y===1?(o.up.set(0,0,l[M]),o.lookAt(0,h[M],0)):(o.up.set(0,l[M],0),o.lookAt(0,0,h[M]));const x=this._cubeSize;Is(i,y*x,M>2?x:0,x,x),c.setRenderTarget(i),p&&c.render(m,o),c.render(t,o)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=u,c.autoClear=f,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ai||t.mapping===Ci;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Va()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ga());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Is(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,kr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Ua[(i-1)%Ua.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,f=new Jt(this._lodPlanes[i],h),u=h.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hn-1),p=r/m,g=isFinite(r)?1+Math.floor(c*p):Hn;g>Hn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hn}`);const M=[];let y=0;for(let S=0;S<Hn;++S){const v=S/p,_=Math.exp(-v*v/2);M.push(_),S===0?y+=_:S<g&&(y+=2*_)}for(let S=0;S<M.length;S++)M[S]=M[S]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=M,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-n;const b=this._sizeLods[i],w=3*b*(i>x-_i?i-x+_i:0),E=4*(this._cubeSize-b);Is(e,w,E,3*b,2*b),l.setRenderTarget(e),l.render(f,kr)}}function sp(s){const t=[],e=[],n=[];let i=s;const r=s-_i+1+Oa.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-_i?l=Oa[a-s+_i-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,f=1+h,u=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,m=6,p=3,g=2,M=1,y=new Float32Array(p*m*d),x=new Float32Array(g*m*d),b=new Float32Array(M*m*d);for(let E=0;E<d;E++){const S=E%3*2/3-1,v=E>2?0:-1,_=[S,v,0,S+2/3,v,0,S+2/3,v+1,0,S,v,0,S+2/3,v+1,0,S,v+1,0];y.set(_,p*m*E),x.set(u,g*m*E);const C=[E,E,E,E,E,E];b.set(C,M*m*E)}const w=new ye;w.setAttribute("position",new Ae(y,p)),w.setAttribute("uv",new Ae(x,g)),w.setAttribute("faceIndex",new Ae(b,M)),t.push(w),i>_i&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ba(s,t,e){const n=new Xe(s,t,e);return n.texture.mapping=Qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Is(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function rp(s,t,e){const n=new Float32Array(Hn),i=new F(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Hn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Co(),fragmentShader:`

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
	`}function op(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===Qr||l===to,c=l===Ai||l===Ci;if(h||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new ro(s)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{const f=o.image;if(h&&f&&f.height>0||c&&f&&i(f)){e===null&&(e=new ro(s));const u=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function i(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ap(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function lp(s,t,e,n){const i={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const m in u)t.update(u[m],34962);const d=f.morphAttributes;for(const m in d){const p=d[m];for(let g=0,M=p.length;g<M;g++)t.update(p[g],34962)}}function h(f){const u=[],d=f.index,m=f.attributes.position;let p=0;if(d!==null){const y=d.array;p=d.version;for(let x=0,b=y.length;x<b;x+=3){const w=y[x+0],E=y[x+1],S=y[x+2];u.push(w,E,E,S,S,w)}}else{const y=m.array;p=m.version;for(let x=0,b=y.length/3-1;x<b;x+=3){const w=x+0,E=x+1,S=x+2;u.push(w,E,E,S,S,w)}}const g=new(Zl(u)?tc:Ql)(u,1);g.version=p;const M=r.get(f);M&&t.remove(M),r.set(f,g)}function c(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function cp(s,t,e,n){const i=n.isWebGL2;let r;function a(u){r=u}let o,l;function h(u){o=u.type,l=u.bytesPerElement}function c(u,d){s.drawElements(r,d,o,u*l),e.update(d,r,1)}function f(u,d,m){if(m===0)return;let p,g;if(i)p=s,g="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,d,o,u*l,m),e.update(d,r,m)}this.setMode=a,this.setIndex=h,this.render=c,this.renderInstances=f}function hp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case 4:e.triangles+=o*(r/3);break;case 1:e.lines+=o*(r/2);break;case 3:e.lines+=o*(r-1);break;case 2:e.lines+=o*r;break;case 0:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function up(s,t){return s[0]-t[0]}function fp(s,t){return Math.abs(t[1])-Math.abs(s[1])}function dp(s,t,e){const n={},i=new Float32Array(8),r=new WeakMap,a=new te,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,c,f){const u=h.morphTargetInfluences;if(t.isWebGL2===!0){const d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=d!==void 0?d.length:0;let p=r.get(c);if(p===void 0||p.count!==m){let A=function(){P.dispose(),r.delete(c),c.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();const y=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,w=c.morphAttributes.position||[],E=c.morphAttributes.normal||[],S=c.morphAttributes.color||[];let v=0;y===!0&&(v=1),x===!0&&(v=2),b===!0&&(v=3);let _=c.attributes.position.count*v,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const N=new Float32Array(_*C*4*m),P=new wo(N,_,C,m);P.type=Pn,P.needsUpdate=!0;const D=v*4;for(let z=0;z<m;z++){const T=w[z],H=E[z],V=S[z],R=_*C*4*z;for(let U=0;U<T.count;U++){const W=U*D;y===!0&&(a.fromBufferAttribute(T,U),N[R+W+0]=a.x,N[R+W+1]=a.y,N[R+W+2]=a.z,N[R+W+3]=0),x===!0&&(a.fromBufferAttribute(H,U),N[R+W+4]=a.x,N[R+W+5]=a.y,N[R+W+6]=a.z,N[R+W+7]=0),b===!0&&(a.fromBufferAttribute(V,U),N[R+W+8]=a.x,N[R+W+9]=a.y,N[R+W+10]=a.z,N[R+W+11]=V.itemSize===4?a.w:1)}}p={count:m,texture:P,size:new ut(_,C)},r.set(c,p),c.addEventListener("dispose",A)}let g=0;for(let y=0;y<u.length;y++)g+=u[y];const M=c.morphTargetsRelative?1:1-g;f.getUniforms().setValue(s,"morphTargetBaseInfluence",M),f.getUniforms().setValue(s,"morphTargetInfluences",u),f.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),f.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}else{const d=u===void 0?0:u.length;let m=n[c.id];if(m===void 0||m.length!==d){m=[];for(let x=0;x<d;x++)m[x]=[x,0];n[c.id]=m}for(let x=0;x<d;x++){const b=m[x];b[0]=x,b[1]=u[x]}m.sort(fp);for(let x=0;x<8;x++)x<d&&m[x][1]?(o[x][0]=m[x][0],o[x][1]=m[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(up);const p=c.morphAttributes.position,g=c.morphAttributes.normal;let M=0;for(let x=0;x<8;x++){const b=o[x],w=b[0],E=b[1];w!==Number.MAX_SAFE_INTEGER&&E?(p&&c.getAttribute("morphTarget"+x)!==p[w]&&c.setAttribute("morphTarget"+x,p[w]),g&&c.getAttribute("morphNormal"+x)!==g[w]&&c.setAttribute("morphNormal"+x,g[w]),i[x]=E,M+=E):(p&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),g&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),i[x]=0)}const y=c.morphTargetsRelative?1:1-M;f.getUniforms().setValue(s,"morphTargetBaseInfluence",y),f.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function pp(s,t,e,n){let i=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,f=t.get(l,c);return i.get(f)!==h&&(t.update(f),i.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),e.update(l.instanceMatrix,34962),l.instanceColor!==null&&e.update(l.instanceColor,34962)),f}function a(){i=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const rc=new Me,oc=new wo,ac=new tu,lc=new ic,Ha=[],Wa=[],Xa=new Float32Array(16),qa=new Float32Array(9),ja=new Float32Array(4);function Di(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ha[i];if(r===void 0&&(r=new Float32Array(i),Ha[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function he(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ir(s,t){let e=Wa[t];e===void 0&&(e=new Int32Array(t),Wa[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function mp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2fv(this.addr,t),ue(e,t)}}function xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(he(e,t))return;s.uniform3fv(this.addr,t),ue(e,t)}}function vp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4fv(this.addr,t),ue(e,t)}}function _p(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;ja.set(n),s.uniformMatrix2fv(this.addr,!1,ja),ue(e,n)}}function Mp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;qa.set(n),s.uniformMatrix3fv(this.addr,!1,qa),ue(e,n)}}function yp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(he(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ue(e,t)}else{if(he(e,n))return;Xa.set(n),s.uniformMatrix4fv(this.addr,!1,Xa),ue(e,n)}}function bp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2iv(this.addr,t),ue(e,t)}}function Sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;s.uniform3iv(this.addr,t),ue(e,t)}}function Tp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4iv(this.addr,t),ue(e,t)}}function Ep(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ap(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(he(e,t))return;s.uniform2uiv(this.addr,t),ue(e,t)}}function Cp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(he(e,t))return;s.uniform3uiv(this.addr,t),ue(e,t)}}function Lp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(he(e,t))return;s.uniform4uiv(this.addr,t),ue(e,t)}}function Pp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2D(t||rc,i)}function Rp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ac,i)}function Dp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||lc,i)}function Ip(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||oc,i)}function zp(s){switch(s){case 5126:return mp;case 35664:return gp;case 35665:return xp;case 35666:return vp;case 35674:return _p;case 35675:return Mp;case 35676:return yp;case 5124:case 35670:return bp;case 35667:case 35671:return wp;case 35668:case 35672:return Sp;case 35669:case 35673:return Tp;case 5125:return Ep;case 36294:return Ap;case 36295:return Cp;case 36296:return Lp;case 35678:case 36198:case 36298:case 36306:case 35682:return Pp;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Dp;case 36289:case 36303:case 36311:case 36292:return Ip}}function kp(s,t){s.uniform1fv(this.addr,t)}function Np(s,t){const e=Di(t,this.size,2);s.uniform2fv(this.addr,e)}function Op(s,t){const e=Di(t,this.size,3);s.uniform3fv(this.addr,e)}function Fp(s,t){const e=Di(t,this.size,4);s.uniform4fv(this.addr,e)}function Up(s,t){const e=Di(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Bp(s,t){const e=Di(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Gp(s,t){const e=Di(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Vp(s,t){s.uniform1iv(this.addr,t)}function Hp(s,t){s.uniform2iv(this.addr,t)}function Wp(s,t){s.uniform3iv(this.addr,t)}function Xp(s,t){s.uniform4iv(this.addr,t)}function qp(s,t){s.uniform1uiv(this.addr,t)}function jp(s,t){s.uniform2uiv(this.addr,t)}function $p(s,t){s.uniform3uiv(this.addr,t)}function Zp(s,t){s.uniform4uiv(this.addr,t)}function Yp(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||rc,r[a])}function Jp(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ac,r[a])}function Kp(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||lc,r[a])}function Qp(s,t,e){const n=this.cache,i=t.length,r=ir(e,i);he(n,r)||(s.uniform1iv(this.addr,r),ue(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||oc,r[a])}function tm(s){switch(s){case 5126:return kp;case 35664:return Np;case 35665:return Op;case 35666:return Fp;case 35674:return Up;case 35675:return Bp;case 35676:return Gp;case 5124:case 35670:return Vp;case 35667:case 35671:return Hp;case 35668:case 35672:return Wp;case 35669:case 35673:return Xp;case 5125:return qp;case 36294:return jp;case 36295:return $p;case 36296:return Zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Yp;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return Kp;case 36289:case 36303:case 36311:case 36292:return Qp}}class em{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=zp(e.type)}}class nm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=tm(e.type)}}class im{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Or=/(\w+)(\])?(\[|\.)?/g;function $a(s,t){s.seq.push(t),s.map[t.id]=t}function sm(s,t,e){const n=s.name,i=n.length;for(Or.lastIndex=0;;){const r=Or.exec(n),a=Or.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){$a(e,h===void 0?new em(o,s,t):new nm(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new im(o),$a(e,f)),e=f}}}class js{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,35718);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);sm(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Za(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}let rm=0;function om(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function am(s){switch(s){case an:return["Linear","( value )"];case Zt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function Ya(s,t,e){const n=s.getShaderParameter(t,35713),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+om(s.getShaderSource(t),a)}else return i}function lm(s,t){const e=am(t);return"vec4 "+s+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function cm(s,t){let e;switch(t){case uh:e="Linear";break;case fh:e="Reinhard";break;case dh:e="OptimizedCineon";break;case Vl:e="ACESFilmic";break;case ph:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function hm(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Yi).join(`
`)}function um(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fm(s,t){const e={},n=s.getProgramParameter(t,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===35674&&(o=2),r.type===35675&&(o=3),r.type===35676&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Yi(s){return s!==""}function Ja(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ka(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(s){return s.replace(dm,pm)}function pm(s,t){const e=Ft[t];if(e===void 0)throw new Error("Can not resolve #include <"+t+">");return oo(e)}const mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qa(s){return s.replace(mm,gm)}function gm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function tl(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function xm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===vo?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===jc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function vm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ai:case Ci:t="ENVMAP_TYPE_CUBE";break;case Qs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _m(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ci:t="ENVMAP_MODE_REFRACTION";break}return t}function Mm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Gl:t="ENVMAP_BLENDING_MULTIPLY";break;case ch:t="ENVMAP_BLENDING_MIX";break;case hh:t="ENVMAP_BLENDING_ADD";break}return t}function ym(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function bm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=xm(e),h=vm(e),c=_m(e),f=Mm(e),u=ym(e),d=e.isWebGL2?"":hm(e),m=um(r),p=i.createProgram();let g,M,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=[m].filter(Yi).join(`
`),g.length>0&&(g+=`
`),M=[d,m].filter(Yi).join(`
`),M.length>0&&(M+=`
`)):(g=[tl(e),"#define SHADER_NAME "+e.shaderName,m,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.supportsVertexTextures?"#define VERTEX_TEXTURES":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.displacementMap&&e.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yi).join(`
`),M=[d,tl(e),"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==bn?cm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.encodings_pars_fragment,lm("linearToOutputTexel",e.outputEncoding),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yi).join(`
`)),a=oo(a),a=Ja(a,e),a=Ka(a,e),o=oo(o),o=Ja(o,e),o=Ka(o,e),a=Qa(a),o=Qa(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,M=["#define varying in",e.glslVersion===Sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const x=y+g+a,b=y+M+o,w=Za(i,35633,x),E=Za(i,35632,b);if(i.attachShader(p,w),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),s.debug.checkShaderErrors){const _=i.getProgramInfoLog(p).trim(),C=i.getShaderInfoLog(w).trim(),N=i.getShaderInfoLog(E).trim();let P=!0,D=!0;if(i.getProgramParameter(p,35714)===!1){P=!1;const A=Ya(i,w,"vertex"),z=Ya(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+_+`
`+A+`
`+z)}else _!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_):(C===""||N==="")&&(D=!1);D&&(this.diagnostics={runnable:P,programLog:_,vertexShader:{log:C,prefix:g},fragmentShader:{log:N,prefix:M}})}i.deleteShader(w),i.deleteShader(E);let S;this.getUniforms=function(){return S===void 0&&(S=new js(i,p)),S};let v;return this.getAttributes=function(){return v===void 0&&(v=fm(i,p)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=e.shaderName,this.id=rm++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=E,this}let wm=0;class Sm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Tm(t),e.set(t,n)),n}}class Tm{constructor(t){this.id=wm++,this.code=t,this.usedTimes=0}}function Em(s,t,e,n,i,r,a){const o=new To,l=new Sm,h=[],c=i.isWebGL2,f=i.logarithmicDepthBuffer,u=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v,_,C,N,P){const D=N.fog,A=P.geometry,z=v.isMeshStandardMaterial?N.environment:null,T=(v.isMeshStandardMaterial?e:t).get(v.envMap||z),H=T&&T.mapping===Qs?T.image.height:null,V=m[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const R=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,U=R!==void 0?R.length:0;let W=0;A.morphAttributes.position!==void 0&&(W=1),A.morphAttributes.normal!==void 0&&(W=2),A.morphAttributes.color!==void 0&&(W=3);let L,X,$,B;if(V){const ht=rn[V];L=ht.vertexShader,X=ht.fragmentShader}else L=v.vertexShader,X=v.fragmentShader,l.update(v),$=l.getVertexShaderID(v),B=l.getFragmentShaderID(v);const q=s.getRenderTarget(),Z=v.alphaTest>0,Y=v.clearcoat>0,K=v.iridescence>0;return{isWebGL2:c,shaderID:V,shaderName:v.type,vertexShader:L,fragmentShader:X,defines:v.defines,customVertexShaderID:$,customFragmentShaderID:B,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,instancing:P.isInstancedMesh===!0,instancingColor:P.isInstancedMesh===!0&&P.instanceColor!==null,supportsVertexTextures:u,outputEncoding:q===null?s.outputEncoding:q.isXRRenderTarget===!0?q.texture.encoding:an,map:!!v.map,matcap:!!v.matcap,envMap:!!T,envMapMode:T&&T.mapping,envMapCubeUVHeight:H,lightMap:!!v.lightMap,aoMap:!!v.aoMap,emissiveMap:!!v.emissiveMap,bumpMap:!!v.bumpMap,normalMap:!!v.normalMap,objectSpaceNormalMap:v.normalMapType===Rh,tangentSpaceNormalMap:v.normalMapType===yo,decodeVideoTexture:!!v.map&&v.map.isVideoTexture===!0&&v.map.encoding===Zt,clearcoat:Y,clearcoatMap:Y&&!!v.clearcoatMap,clearcoatRoughnessMap:Y&&!!v.clearcoatRoughnessMap,clearcoatNormalMap:Y&&!!v.clearcoatNormalMap,iridescence:K,iridescenceMap:K&&!!v.iridescenceMap,iridescenceThicknessMap:K&&!!v.iridescenceThicknessMap,displacementMap:!!v.displacementMap,roughnessMap:!!v.roughnessMap,metalnessMap:!!v.metalnessMap,specularMap:!!v.specularMap,specularIntensityMap:!!v.specularIntensityMap,specularColorMap:!!v.specularColorMap,opaque:v.transparent===!1&&v.blending===bi,alphaMap:!!v.alphaMap,alphaTest:Z,gradientMap:!!v.gradientMap,sheen:v.sheen>0,sheenColorMap:!!v.sheenColorMap,sheenRoughnessMap:!!v.sheenRoughnessMap,transmission:v.transmission>0,transmissionMap:!!v.transmissionMap,thicknessMap:!!v.thicknessMap,combine:v.combine,vertexTangents:!!v.normalMap&&!!A.attributes.tangent,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,vertexUvs:!!v.map||!!v.bumpMap||!!v.normalMap||!!v.specularMap||!!v.alphaMap||!!v.emissiveMap||!!v.roughnessMap||!!v.metalnessMap||!!v.clearcoatMap||!!v.clearcoatRoughnessMap||!!v.clearcoatNormalMap||!!v.iridescenceMap||!!v.iridescenceThicknessMap||!!v.displacementMap||!!v.transmissionMap||!!v.thicknessMap||!!v.specularIntensityMap||!!v.specularColorMap||!!v.sheenColorMap||!!v.sheenRoughnessMap,uvsVertexOnly:!(v.map||v.bumpMap||v.normalMap||v.specularMap||v.alphaMap||v.emissiveMap||v.roughnessMap||v.metalnessMap||v.clearcoatNormalMap||v.iridescenceMap||v.iridescenceThicknessMap||v.transmission>0||v.transmissionMap||v.thicknessMap||v.specularIntensityMap||v.specularColorMap||v.sheen>0||v.sheenColorMap||v.sheenRoughnessMap)&&!!v.displacementMap,fog:!!D,useFog:v.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:!!v.flatShading,sizeAttenuation:v.sizeAttenuation,logarithmicDepthBuffer:f,skinning:P.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:W,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:v.toneMapped?s.toneMapping:bn,useLegacyLights:s.useLegacyLights,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mn,flipSided:v.side===Pe,useDepthPacking:!!v.depthPacking,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:v.extensions&&v.extensions.derivatives,extensionFragDepth:v.extensions&&v.extensions.fragDepth,extensionDrawBuffers:v.extensions&&v.extensions.drawBuffers,extensionShaderTextureLOD:v.extensions&&v.extensions.shaderTextureLOD,rendererExtensionFragDepth:c||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||n.has("EXT_shader_texture_lod"),customProgramCacheKey:v.customProgramCacheKey()}}function g(v){const _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)_.push(C),_.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(M(_,v),y(_,v),_.push(s.outputEncoding)),_.push(v.customProgramCacheKey),_.join()}function M(v,_){v.push(_.precision),v.push(_.outputEncoding),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.combine),v.push(_.vertexUvs),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function y(v,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.map&&o.enable(4),_.matcap&&o.enable(5),_.envMap&&o.enable(6),_.lightMap&&o.enable(7),_.aoMap&&o.enable(8),_.emissiveMap&&o.enable(9),_.bumpMap&&o.enable(10),_.normalMap&&o.enable(11),_.objectSpaceNormalMap&&o.enable(12),_.tangentSpaceNormalMap&&o.enable(13),_.clearcoat&&o.enable(14),_.clearcoatMap&&o.enable(15),_.clearcoatRoughnessMap&&o.enable(16),_.clearcoatNormalMap&&o.enable(17),_.iridescence&&o.enable(18),_.iridescenceMap&&o.enable(19),_.iridescenceThicknessMap&&o.enable(20),_.displacementMap&&o.enable(21),_.specularMap&&o.enable(22),_.roughnessMap&&o.enable(23),_.metalnessMap&&o.enable(24),_.gradientMap&&o.enable(25),_.alphaMap&&o.enable(26),_.alphaTest&&o.enable(27),_.vertexColors&&o.enable(28),_.vertexAlphas&&o.enable(29),_.vertexUvs&&o.enable(30),_.vertexTangents&&o.enable(31),_.uvsVertexOnly&&o.enable(32),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.specularIntensityMap&&o.enable(15),_.specularColorMap&&o.enable(16),_.transmission&&o.enable(17),_.transmissionMap&&o.enable(18),_.thicknessMap&&o.enable(19),_.sheen&&o.enable(20),_.sheenColorMap&&o.enable(21),_.sheenRoughnessMap&&o.enable(22),_.decodeVideoTexture&&o.enable(23),_.opaque&&o.enable(24),v.push(o.mask)}function x(v){const _=m[v.type];let C;if(_){const N=rn[_];C=Zi.clone(N.uniforms)}else C=v.uniforms;return C}function b(v,_){let C;for(let N=0,P=h.length;N<P;N++){const D=h[N];if(D.cacheKey===_){C=D,++C.usedTimes;break}}return C===void 0&&(C=new bm(s,_,v,r),h.push(C)),C}function w(v){if(--v.usedTimes===0){const _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function E(v){l.remove(v)}function S(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:x,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:S}}function Am(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Cm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function el(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function nl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f,u,d,m,p,g){let M=s[t];return M===void 0?(M={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:p,group:g},s[t]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=d,M.groupOrder=m,M.renderOrder=f.renderOrder,M.z=p,M.group=g),t++,M}function o(f,u,d,m,p,g){const M=a(f,u,d,m,p,g);d.transmission>0?n.push(M):d.transparent===!0?i.push(M):e.push(M)}function l(f,u,d,m,p,g){const M=a(f,u,d,m,p,g);d.transmission>0?n.unshift(M):d.transparent===!0?i.unshift(M):e.unshift(M)}function h(f,u){e.length>1&&e.sort(f||Cm),n.length>1&&n.sort(u||el),i.length>1&&i.sort(u||el)}function c(){for(let f=t,u=s.length;f<u;f++){const d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:c,sort:h}}function Lm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new nl,s.set(n,[a])):i>=r.length?(a=new nl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Pm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ht};break;case"SpotLight":e={position:new F,direction:new F,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function Rm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Dm=0;function Im(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function zm(s,t){const e=new Pm,n=Rm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,a=new Kt,o=new Kt;function l(c,f){let u=0,d=0,m=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,g=0,M=0,y=0,x=0,b=0,w=0,E=0,S=0,v=0;c.sort(Im);const _=f===!0?Math.PI:1;for(let N=0,P=c.length;N<P;N++){const D=c[N],A=D.color,z=D.intensity,T=D.distance,H=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=A.r*z*_,d+=A.g*z*_,m+=A.b*z*_;else if(D.isLightProbe)for(let V=0;V<9;V++)i.probe[V].addScaledVector(D.sh.coefficients[V],z);else if(D.isDirectionalLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity*_),D.castShadow){const R=D.shadow,U=n.get(D);U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=D.shadow.matrix,b++}i.directional[p]=V,p++}else if(D.isSpotLight){const V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(A).multiplyScalar(z*_),V.distance=T,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,i.spot[M]=V;const R=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,R.updateMatrices(D),D.castShadow&&v++),i.spotLightMatrix[M]=R.matrix,D.castShadow){const U=n.get(D);U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,i.spotShadow[M]=U,i.spotShadowMap[M]=H,E++}M++}else if(D.isRectAreaLight){const V=e.get(D);V.color.copy(A).multiplyScalar(z),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=V,y++}else if(D.isPointLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity*_),V.distance=D.distance,V.decay=D.decay,D.castShadow){const R=D.shadow,U=n.get(D);U.shadowBias=R.bias,U.shadowNormalBias=R.normalBias,U.shadowRadius=R.radius,U.shadowMapSize=R.mapSize,U.shadowCameraNear=R.camera.near,U.shadowCameraFar=R.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=D.shadow.matrix,w++}i.point[g]=V,g++}else if(D.isHemisphereLight){const V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(z*_),V.groundColor.copy(D.groundColor).multiplyScalar(z*_),i.hemi[x]=V,x++}}y>0&&(t.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=m;const C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==M||C.rectAreaLength!==y||C.hemiLength!==x||C.numDirectionalShadows!==b||C.numPointShadows!==w||C.numSpotShadows!==E||C.numSpotMaps!==S)&&(i.directional.length=p,i.spot.length=M,i.rectArea.length=y,i.point.length=g,i.hemi.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=E+S-v,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=v,C.directionalLength=p,C.pointLength=g,C.spotLength=M,C.rectAreaLength=y,C.hemiLength=x,C.numDirectionalShadows=b,C.numPointShadows=w,C.numSpotShadows=E,C.numSpotMaps=S,i.version=Dm++)}function h(c,f){let u=0,d=0,m=0,p=0,g=0;const M=f.matrixWorldInverse;for(let y=0,x=c.length;y<x;y++){const b=c[y];if(b.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(M),u++}else if(b.isSpotLight){const w=i.spot[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(M),m++}else if(b.isRectAreaLight){const w=i.rectArea[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(M),o.identity(),a.copy(b.matrixWorld),a.premultiply(M),o.extractRotation(a),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const w=i.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(M),d++}else if(b.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(M),g++}}}return{setup:l,setupView:h,state:i}}function il(s,t){const e=new zm(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(f){n.push(f)}function o(f){i.push(f)}function l(f){e.setup(n,f)}function h(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function km(s,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new il(s,t),e.set(r,[l])):a>=o.length?(l=new il(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class Nm extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Om extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new F,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.referencePosition.copy(t.referencePosition),this.nearDistance=t.nearDistance,this.farDistance=t.farDistance,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Fm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Um=`uniform sampler2D shadow_pass;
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
}`;function Bm(s,t,e){let n=new Eo;const i=new ut,r=new ut,a=new te,o=new Nm({depthPacking:Ph}),l=new Om,h={},c=e.maxTextureSize,f={[Sn]:Pe,[Pe]:Sn,[Mn]:Mn},u=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Fm,fragmentShader:Um}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const m=new ye;m.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Jt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo,this.render=function(b,w,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;const S=s.getRenderTarget(),v=s.getActiveCubeFace(),_=s.getActiveMipmapLevel(),C=s.state;C.setBlending(_e),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);for(let N=0,P=b.length;N<P;N++){const D=b[N],A=D.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);const z=A.getFrameExtents();if(i.multiply(z),r.copy(A.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/z.x),i.x=r.x*z.x,A.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/z.y),i.y=r.y*z.y,A.mapSize.y=r.y)),A.map===null){const H=this.type!==ji?{minFilter:ce,magFilter:ce}:{};A.map=new Xe(i.x,i.y,H),A.map.texture.name=D.name+".shadowMap",A.camera.updateProjectionMatrix()}s.setRenderTarget(A.map),s.clear();const T=A.getViewportCount();for(let H=0;H<T;H++){const V=A.getViewport(H);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),C.viewport(a),A.updateMatrices(D,H),n=A.getFrustum(),x(w,E,A.camera,D,this.type)}A.isPointLightShadow!==!0&&this.type===ji&&M(A,E),A.needsUpdate=!1}g.needsUpdate=!1,s.setRenderTarget(S,v,_)};function M(b,w){const E=t.update(p);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xe(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(w,null,E,u,p,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(w,null,E,d,p,null)}function y(b,w,E,S,v,_){let C=null;const N=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)C=N;else if(C=E.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const P=C.uuid,D=w.uuid;let A=h[P];A===void 0&&(A={},h[P]=A);let z=A[D];z===void 0&&(z=C.clone(),A[D]=z),C=z}return C.visible=w.visible,C.wireframe=w.wireframe,_===ji?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:f[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(C.referencePosition.setFromMatrixPosition(E.matrixWorld),C.nearDistance=S,C.farDistance=v),C}function x(b,w,E,S,v){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===ji)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const N=t.update(b),P=b.material;if(Array.isArray(P)){const D=N.groups;for(let A=0,z=D.length;A<z;A++){const T=D[A],H=P[T.materialIndex];if(H&&H.visible){const V=y(b,H,S,E.near,E.far,v);s.renderBufferDirect(E,null,N,V,b,T)}}}else if(P.visible){const D=y(b,P,S,E.near,E.far,v);s.renderBufferDirect(E,null,N,D,b,null)}}const C=b.children;for(let N=0,P=C.length;N<P;N++)x(C[N],w,E,S,v)}}function Gm(s,t,e){const n=e.isWebGL2;function i(){let j=!1;const at=new te;let pt=null;const Tt=new te(0,0,0,0);return{setMask:function(Lt){pt!==Lt&&!j&&(s.colorMask(Lt,Lt,Lt,Lt),pt=Lt)},setLocked:function(Lt){j=Lt},setClear:function(Lt,Yt,fe,be,Qe){Qe===!0&&(Lt*=be,Yt*=be,fe*=be),at.set(Lt,Yt,fe,be),Tt.equals(at)===!1&&(s.clearColor(Lt,Yt,fe,be),Tt.copy(at))},reset:function(){j=!1,pt=null,Tt.set(-1,0,0,0)}}}function r(){let j=!1,at=null,pt=null,Tt=null;return{setTest:function(Lt){Lt?Z(2929):Y(2929)},setMask:function(Lt){at!==Lt&&!j&&(s.depthMask(Lt),at=Lt)},setFunc:function(Lt){if(pt!==Lt){switch(Lt){case nh:s.depthFunc(512);break;case ih:s.depthFunc(519);break;case sh:s.depthFunc(513);break;case Kr:s.depthFunc(515);break;case rh:s.depthFunc(514);break;case oh:s.depthFunc(518);break;case ah:s.depthFunc(516);break;case lh:s.depthFunc(517);break;default:s.depthFunc(515)}pt=Lt}},setLocked:function(Lt){j=Lt},setClear:function(Lt){Tt!==Lt&&(s.clearDepth(Lt),Tt=Lt)},reset:function(){j=!1,at=null,pt=null,Tt=null}}}function a(){let j=!1,at=null,pt=null,Tt=null,Lt=null,Yt=null,fe=null,be=null,Qe=null;return{setTest:function(ie){j||(ie?Z(2960):Y(2960))},setMask:function(ie){at!==ie&&!j&&(s.stencilMask(ie),at=ie)},setFunc:function(ie,Be,tn){(pt!==ie||Tt!==Be||Lt!==tn)&&(s.stencilFunc(ie,Be,tn),pt=ie,Tt=Be,Lt=tn)},setOp:function(ie,Be,tn){(Yt!==ie||fe!==Be||be!==tn)&&(s.stencilOp(ie,Be,tn),Yt=ie,fe=Be,be=tn)},setLocked:function(ie){j=ie},setClear:function(ie){Qe!==ie&&(s.clearStencil(ie),Qe=ie)},reset:function(){j=!1,at=null,pt=null,Tt=null,Lt=null,Yt=null,fe=null,be=null,Qe=null}}}const o=new i,l=new r,h=new a,c=new WeakMap,f=new WeakMap;let u={},d={},m=new WeakMap,p=[],g=null,M=!1,y=null,x=null,b=null,w=null,E=null,S=null,v=null,_=!1,C=null,N=null,P=null,D=null,A=null;const z=s.getParameter(35661);let T=!1,H=0;const V=s.getParameter(7938);V.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(V)[1]),T=H>=1):V.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),T=H>=2);let R=null,U={};const W=s.getParameter(3088),L=s.getParameter(2978),X=new te().fromArray(W),$=new te().fromArray(L);function B(j,at,pt){const Tt=new Uint8Array(4),Lt=s.createTexture();s.bindTexture(j,Lt),s.texParameteri(j,10241,9728),s.texParameteri(j,10240,9728);for(let Yt=0;Yt<pt;Yt++)s.texImage2D(at+Yt,0,6408,1,1,0,6408,5121,Tt);return Lt}const q={};q[3553]=B(3553,3553,1),q[34067]=B(34067,34069,6),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Z(2929),l.setFunc(Kr),nt(!1),ft(jo),Z(2884),ot(_e);function Z(j){u[j]!==!0&&(s.enable(j),u[j]=!0)}function Y(j){u[j]!==!1&&(s.disable(j),u[j]=!1)}function K(j,at){return d[j]!==at?(s.bindFramebuffer(j,at),d[j]=at,n&&(j===36009&&(d[36160]=at),j===36160&&(d[36009]=at)),!0):!1}function tt(j,at){let pt=p,Tt=!1;if(j)if(pt=m.get(at),pt===void 0&&(pt=[],m.set(at,pt)),j.isWebGLMultipleRenderTargets){const Lt=j.texture;if(pt.length!==Lt.length||pt[0]!==36064){for(let Yt=0,fe=Lt.length;Yt<fe;Yt++)pt[Yt]=36064+Yt;pt.length=Lt.length,Tt=!0}}else pt[0]!==36064&&(pt[0]=36064,Tt=!0);else pt[0]!==1029&&(pt[0]=1029,Tt=!0);Tt&&(e.isWebGL2?s.drawBuffers(pt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(pt))}function ht(j){return g!==j?(s.useProgram(j),g=j,!0):!1}const J={[vn]:32774,[$c]:32778,[Zc]:32779};if(n)J[Jo]=32775,J[Ko]=32776;else{const j=t.get("EXT_blend_minmax");j!==null&&(J[Jo]=j.MIN_EXT,J[Ko]=j.MAX_EXT)}const st={[$s]:0,[Yc]:1,[Jc]:768,[Fl]:770,[eh]:776,[Mo]:774,[Bl]:772,[Kc]:769,[Ul]:771,[th]:775,[Qc]:773};function ot(j,at,pt,Tt,Lt,Yt,fe,be){if(j===_e){M===!0&&(Y(3042),M=!1);return}if(M===!1&&(Z(3042),M=!0),j!==_o){if(j!==y||be!==_){if((x!==vn||E!==vn)&&(s.blendEquation(32774),x=vn,E=vn),be)switch(j){case bi:s.blendFuncSeparate(1,771,1,771);break;case $o:s.blendFunc(1,1);break;case Zo:s.blendFuncSeparate(0,769,0,1);break;case Yo:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case bi:s.blendFuncSeparate(770,771,1,771);break;case $o:s.blendFunc(770,1);break;case Zo:s.blendFuncSeparate(0,769,0,1);break;case Yo:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}b=null,w=null,S=null,v=null,y=j,_=be}return}Lt=Lt||at,Yt=Yt||pt,fe=fe||Tt,(at!==x||Lt!==E)&&(s.blendEquationSeparate(J[at],J[Lt]),x=at,E=Lt),(pt!==b||Tt!==w||Yt!==S||fe!==v)&&(s.blendFuncSeparate(st[pt],st[Tt],st[Yt],st[fe]),b=pt,w=Tt,S=Yt,v=fe),y=j,_=!1}function gt(j,at){j.side===Mn?Y(2884):Z(2884);let pt=j.side===Pe;at&&(pt=!pt),nt(pt),j.blending===bi&&j.transparent===!1?ot(_e):ot(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.premultipliedAlpha),l.setFunc(j.depthFunc),l.setTest(j.depthTest),l.setMask(j.depthWrite),o.setMask(j.colorWrite);const Tt=j.stencilWrite;h.setTest(Tt),Tt&&(h.setMask(j.stencilWriteMask),h.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),h.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),_t(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Z(32926):Y(32926)}function nt(j){C!==j&&(j?s.frontFace(2304):s.frontFace(2305),C=j)}function ft(j){j!==Xc?(Z(2884),j!==N&&(j===jo?s.cullFace(1029):j===qc?s.cullFace(1028):s.cullFace(1032))):Y(2884),N=j}function xt(j){j!==P&&(T&&s.lineWidth(j),P=j)}function _t(j,at,pt){j?(Z(32823),(D!==at||A!==pt)&&(s.polygonOffset(at,pt),D=at,A=pt)):Y(32823)}function It(j){j?Z(3089):Y(3089)}function kt(j){j===void 0&&(j=33984+z-1),R!==j&&(s.activeTexture(j),R=j)}function k(j,at,pt){pt===void 0&&(R===null?pt=33984+z-1:pt=R);let Tt=U[pt];Tt===void 0&&(Tt={type:void 0,texture:void 0},U[pt]=Tt),(Tt.type!==j||Tt.texture!==at)&&(R!==pt&&(s.activeTexture(pt),R=pt),s.bindTexture(j,at||q[j]),Tt.type=j,Tt.texture=at)}function I(){const j=U[R];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function it(){try{s.compressedTexImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function dt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(){try{s.texSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Mt(){try{s.texSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Et(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function G(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(){try{s.texStorage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function yt(){try{s.texStorage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function vt(){try{s.texImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function At(){try{s.texImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ct(j){X.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),X.copy(j))}function Pt(j){$.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),$.copy(j))}function Bt(j,at){let pt=f.get(at);pt===void 0&&(pt=new WeakMap,f.set(at,pt));let Tt=pt.get(j);Tt===void 0&&(Tt=s.getUniformBlockIndex(at,j.name),pt.set(j,Tt))}function Ot(j,at){const Tt=f.get(at).get(j);c.get(at)!==Tt&&(s.uniformBlockBinding(at,Tt,j.__bindingPointIndex),c.set(at,Tt))}function Wt(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},R=null,U={},d={},m=new WeakMap,p=[],g=null,M=!1,y=null,x=null,b=null,w=null,E=null,S=null,v=null,_=!1,C=null,N=null,P=null,D=null,A=null,X.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Z,disable:Y,bindFramebuffer:K,drawBuffers:tt,useProgram:ht,setBlending:ot,setMaterial:gt,setFlipSided:nt,setCullFace:ft,setLineWidth:xt,setPolygonOffset:_t,setScissorTest:It,activeTexture:kt,bindTexture:k,unbindTexture:I,compressedTexImage2D:it,compressedTexImage3D:dt,texImage2D:vt,texImage3D:At,updateUBOMapping:Bt,uniformBlockBinding:Ot,texStorage2D:Q,texStorage3D:yt,texSubImage2D:mt,texSubImage3D:Mt,compressedTexSubImage2D:Et,compressedTexSubImage3D:G,scissor:Ct,viewport:Pt,reset:Wt}}function Vm(s,t,e,n,i,r,a){const o=i.isWebGL2,l=i.maxTextures,h=i.maxCubemapSize,c=i.maxTextureSize,f=i.maxSamples,u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new WeakMap;let p;const g=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(k,I){return M?new OffscreenCanvas(k,I):cs("canvas")}function x(k,I,it,dt){let mt=1;if((k.width>dt||k.height>dt)&&(mt=dt/Math.max(k.width,k.height)),mt<1||I===!0)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap){const Mt=I?$l:Math.floor,Et=Mt(mt*k.width),G=Mt(mt*k.height);p===void 0&&(p=y(Et,G));const Q=it?y(Et,G):p;return Q.width=Et,Q.height=G,Q.getContext("2d").drawImage(k,0,0,Et,G),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+Et+"x"+G+")."),Q}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),k;return k}function b(k){return io(k.width)&&io(k.height)}function w(k){return o?!1:k.wrapS!==Ye||k.wrapT!==Ye||k.minFilter!==ce&&k.minFilter!==He}function E(k,I){return k.generateMipmaps&&I&&k.minFilter!==ce&&k.minFilter!==He}function S(k){s.generateMipmap(k)}function v(k,I,it,dt,mt=!1){if(o===!1)return I;if(k!==null){if(s[k]!==void 0)return s[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Mt=I;return I===6403&&(it===5126&&(Mt=33326),it===5131&&(Mt=33325),it===5121&&(Mt=33321)),I===33319&&(it===5126&&(Mt=33328),it===5131&&(Mt=33327),it===5121&&(Mt=33323)),I===6408&&(it===5126&&(Mt=34836),it===5131&&(Mt=34842),it===5121&&(Mt=dt===Zt&&mt===!1?35907:32856),it===32819&&(Mt=32854),it===32820&&(Mt=32855)),(Mt===33325||Mt===33326||Mt===33327||Mt===33328||Mt===34842||Mt===34836)&&t.get("EXT_color_buffer_float"),Mt}function _(k,I,it){return E(k,it)===!0||k.isFramebufferTexture&&k.minFilter!==ce&&k.minFilter!==He?Math.log2(Math.max(I.width,I.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?I.mipmaps.length:1}function C(k){return k===ce||k===Qo||k===cr?9728:9729}function N(k){const I=k.target;I.removeEventListener("dispose",N),D(I),I.isVideoTexture&&m.delete(I)}function P(k){const I=k.target;I.removeEventListener("dispose",P),z(I)}function D(k){const I=n.get(k);if(I.__webglInit===void 0)return;const it=k.source,dt=g.get(it);if(dt){const mt=dt[I.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&A(k),Object.keys(dt).length===0&&g.delete(it)}n.remove(k)}function A(k){const I=n.get(k);s.deleteTexture(I.__webglTexture);const it=k.source,dt=g.get(it);delete dt[I.__cacheKey],a.memory.textures--}function z(k){const I=k.texture,it=n.get(k),dt=n.get(I);if(dt.__webglTexture!==void 0&&(s.deleteTexture(dt.__webglTexture),a.memory.textures--),k.depthTexture&&k.depthTexture.dispose(),k.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++)s.deleteFramebuffer(it.__webglFramebuffer[mt]),it.__webglDepthbuffer&&s.deleteRenderbuffer(it.__webglDepthbuffer[mt]);else{if(s.deleteFramebuffer(it.__webglFramebuffer),it.__webglDepthbuffer&&s.deleteRenderbuffer(it.__webglDepthbuffer),it.__webglMultisampledFramebuffer&&s.deleteFramebuffer(it.__webglMultisampledFramebuffer),it.__webglColorRenderbuffer)for(let mt=0;mt<it.__webglColorRenderbuffer.length;mt++)it.__webglColorRenderbuffer[mt]&&s.deleteRenderbuffer(it.__webglColorRenderbuffer[mt]);it.__webglDepthRenderbuffer&&s.deleteRenderbuffer(it.__webglDepthRenderbuffer)}if(k.isWebGLMultipleRenderTargets)for(let mt=0,Mt=I.length;mt<Mt;mt++){const Et=n.get(I[mt]);Et.__webglTexture&&(s.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(I[mt])}n.remove(I),n.remove(k)}let T=0;function H(){T=0}function V(){const k=T;return k>=l&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+l),T+=1,k}function R(k){const I=[];return I.push(k.wrapS),I.push(k.wrapT),I.push(k.wrapR||0),I.push(k.magFilter),I.push(k.minFilter),I.push(k.anisotropy),I.push(k.internalFormat),I.push(k.format),I.push(k.type),I.push(k.generateMipmaps),I.push(k.premultiplyAlpha),I.push(k.flipY),I.push(k.unpackAlignment),I.push(k.encoding),I.join()}function U(k,I){const it=n.get(k);if(k.isVideoTexture&&It(k),k.isRenderTargetTexture===!1&&k.version>0&&it.__version!==k.version){const dt=k.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(it,k,I);return}}e.bindTexture(3553,it.__webglTexture,33984+I)}function W(k,I){const it=n.get(k);if(k.version>0&&it.__version!==k.version){Y(it,k,I);return}e.bindTexture(35866,it.__webglTexture,33984+I)}function L(k,I){const it=n.get(k);if(k.version>0&&it.__version!==k.version){Y(it,k,I);return}e.bindTexture(32879,it.__webglTexture,33984+I)}function X(k,I){const it=n.get(k);if(k.version>0&&it.__version!==k.version){K(it,k,I);return}e.bindTexture(34067,it.__webglTexture,33984+I)}const $={[In]:10497,[Ye]:33071,[eo]:33648},B={[ce]:9728,[Qo]:9984,[cr]:9986,[He]:9729,[mh]:9985,[os]:9987};function q(k,I,it){if(it?(s.texParameteri(k,10242,$[I.wrapS]),s.texParameteri(k,10243,$[I.wrapT]),(k===32879||k===35866)&&s.texParameteri(k,32882,$[I.wrapR]),s.texParameteri(k,10240,B[I.magFilter]),s.texParameteri(k,10241,B[I.minFilter])):(s.texParameteri(k,10242,33071),s.texParameteri(k,10243,33071),(k===32879||k===35866)&&s.texParameteri(k,32882,33071),(I.wrapS!==Ye||I.wrapT!==Ye)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(k,10240,C(I.magFilter)),s.texParameteri(k,10241,C(I.minFilter)),I.minFilter!==ce&&I.minFilter!==He&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),t.has("EXT_texture_filter_anisotropic")===!0){const dt=t.get("EXT_texture_filter_anisotropic");if(I.magFilter===ce||I.minFilter!==cr&&I.minFilter!==os||I.type===Pn&&t.has("OES_texture_float_linear")===!1||o===!1&&I.type===as&&t.has("OES_texture_half_float_linear")===!1)return;(I.anisotropy>1||n.get(I).__currentAnisotropy)&&(s.texParameterf(k,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy)}}function Z(k,I){let it=!1;k.__webglInit===void 0&&(k.__webglInit=!0,I.addEventListener("dispose",N));const dt=I.source;let mt=g.get(dt);mt===void 0&&(mt={},g.set(dt,mt));const Mt=R(I);if(Mt!==k.__cacheKey){mt[Mt]===void 0&&(mt[Mt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,it=!0),mt[Mt].usedTimes++;const Et=mt[k.__cacheKey];Et!==void 0&&(mt[k.__cacheKey].usedTimes--,Et.usedTimes===0&&A(I)),k.__cacheKey=Mt,k.__webglTexture=mt[Mt].texture}return it}function Y(k,I,it){let dt=3553;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(dt=35866),I.isData3DTexture&&(dt=32879);const mt=Z(k,I),Mt=I.source;e.bindTexture(dt,k.__webglTexture,33984+it);const Et=n.get(Mt);if(Mt.version!==Et.__version||mt===!0){e.activeTexture(33984+it),s.pixelStorei(37440,I.flipY),s.pixelStorei(37441,I.premultiplyAlpha),s.pixelStorei(3317,I.unpackAlignment),s.pixelStorei(37443,0);const G=w(I)&&b(I.image)===!1;let Q=x(I.image,G,!1,c);Q=kt(I,Q);const yt=b(Q)||o,vt=r.convert(I.format,I.encoding);let At=r.convert(I.type),Ct=v(I.internalFormat,vt,At,I.encoding,I.isVideoTexture);q(dt,I,yt);let Pt;const Bt=I.mipmaps,Ot=o&&I.isVideoTexture!==!0,Wt=Et.__version===void 0||mt===!0,j=_(I,Q,yt);if(I.isDepthTexture)Ct=6402,o?I.type===Pn?Ct=36012:I.type===qn?Ct=33190:I.type===jn?Ct=35056:Ct=33189:I.type===Pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),I.format===$n&&Ct===6402&&I.type!==Wl&&I.type!==qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),I.type=qn,At=r.convert(I.type)),I.format===Jn&&Ct===6402&&(Ct=34041,I.type!==jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),I.type=jn,At=r.convert(I.type))),Wt&&(Ot?e.texStorage2D(3553,1,Ct,Q.width,Q.height):e.texImage2D(3553,0,Ct,Q.width,Q.height,0,vt,At,null));else if(I.isDataTexture)if(Bt.length>0&&yt){Ot&&Wt&&e.texStorage2D(3553,j,Ct,Bt[0].width,Bt[0].height);for(let at=0,pt=Bt.length;at<pt;at++)Pt=Bt[at],Ot?e.texSubImage2D(3553,at,0,0,Pt.width,Pt.height,vt,At,Pt.data):e.texImage2D(3553,at,Ct,Pt.width,Pt.height,0,vt,At,Pt.data);I.generateMipmaps=!1}else Ot?(Wt&&e.texStorage2D(3553,j,Ct,Q.width,Q.height),e.texSubImage2D(3553,0,0,0,Q.width,Q.height,vt,At,Q.data)):e.texImage2D(3553,0,Ct,Q.width,Q.height,0,vt,At,Q.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Ot&&Wt&&e.texStorage3D(35866,j,Ct,Bt[0].width,Bt[0].height,Q.depth);for(let at=0,pt=Bt.length;at<pt;at++)Pt=Bt[at],I.format!==Je?vt!==null?Ot?e.compressedTexSubImage3D(35866,at,0,0,0,Pt.width,Pt.height,Q.depth,vt,Pt.data,0,0):e.compressedTexImage3D(35866,at,Ct,Pt.width,Pt.height,Q.depth,0,Pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?e.texSubImage3D(35866,at,0,0,0,Pt.width,Pt.height,Q.depth,vt,At,Pt.data):e.texImage3D(35866,at,Ct,Pt.width,Pt.height,Q.depth,0,vt,At,Pt.data)}else{Ot&&Wt&&e.texStorage2D(3553,j,Ct,Bt[0].width,Bt[0].height);for(let at=0,pt=Bt.length;at<pt;at++)Pt=Bt[at],I.format!==Je?vt!==null?Ot?e.compressedTexSubImage2D(3553,at,0,0,Pt.width,Pt.height,vt,Pt.data):e.compressedTexImage2D(3553,at,Ct,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?e.texSubImage2D(3553,at,0,0,Pt.width,Pt.height,vt,At,Pt.data):e.texImage2D(3553,at,Ct,Pt.width,Pt.height,0,vt,At,Pt.data)}else if(I.isDataArrayTexture)Ot?(Wt&&e.texStorage3D(35866,j,Ct,Q.width,Q.height,Q.depth),e.texSubImage3D(35866,0,0,0,0,Q.width,Q.height,Q.depth,vt,At,Q.data)):e.texImage3D(35866,0,Ct,Q.width,Q.height,Q.depth,0,vt,At,Q.data);else if(I.isData3DTexture)Ot?(Wt&&e.texStorage3D(32879,j,Ct,Q.width,Q.height,Q.depth),e.texSubImage3D(32879,0,0,0,0,Q.width,Q.height,Q.depth,vt,At,Q.data)):e.texImage3D(32879,0,Ct,Q.width,Q.height,Q.depth,0,vt,At,Q.data);else if(I.isFramebufferTexture){if(Wt)if(Ot)e.texStorage2D(3553,j,Ct,Q.width,Q.height);else{let at=Q.width,pt=Q.height;for(let Tt=0;Tt<j;Tt++)e.texImage2D(3553,Tt,Ct,at,pt,0,vt,At,null),at>>=1,pt>>=1}}else if(Bt.length>0&&yt){Ot&&Wt&&e.texStorage2D(3553,j,Ct,Bt[0].width,Bt[0].height);for(let at=0,pt=Bt.length;at<pt;at++)Pt=Bt[at],Ot?e.texSubImage2D(3553,at,0,0,vt,At,Pt):e.texImage2D(3553,at,Ct,vt,At,Pt);I.generateMipmaps=!1}else Ot?(Wt&&e.texStorage2D(3553,j,Ct,Q.width,Q.height),e.texSubImage2D(3553,0,0,0,vt,At,Q)):e.texImage2D(3553,0,Ct,vt,At,Q);E(I,yt)&&S(dt),Et.__version=Mt.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function K(k,I,it){if(I.image.length!==6)return;const dt=Z(k,I),mt=I.source;e.bindTexture(34067,k.__webglTexture,33984+it);const Mt=n.get(mt);if(mt.version!==Mt.__version||dt===!0){e.activeTexture(33984+it),s.pixelStorei(37440,I.flipY),s.pixelStorei(37441,I.premultiplyAlpha),s.pixelStorei(3317,I.unpackAlignment),s.pixelStorei(37443,0);const Et=I.isCompressedTexture||I.image[0].isCompressedTexture,G=I.image[0]&&I.image[0].isDataTexture,Q=[];for(let at=0;at<6;at++)!Et&&!G?Q[at]=x(I.image[at],!1,!0,h):Q[at]=G?I.image[at].image:I.image[at],Q[at]=kt(I,Q[at]);const yt=Q[0],vt=b(yt)||o,At=r.convert(I.format,I.encoding),Ct=r.convert(I.type),Pt=v(I.internalFormat,At,Ct,I.encoding),Bt=o&&I.isVideoTexture!==!0,Ot=Mt.__version===void 0||dt===!0;let Wt=_(I,yt,vt);q(34067,I,vt);let j;if(Et){Bt&&Ot&&e.texStorage2D(34067,Wt,Pt,yt.width,yt.height);for(let at=0;at<6;at++){j=Q[at].mipmaps;for(let pt=0;pt<j.length;pt++){const Tt=j[pt];I.format!==Je?At!==null?Bt?e.compressedTexSubImage2D(34069+at,pt,0,0,Tt.width,Tt.height,At,Tt.data):e.compressedTexImage2D(34069+at,pt,Pt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?e.texSubImage2D(34069+at,pt,0,0,Tt.width,Tt.height,At,Ct,Tt.data):e.texImage2D(34069+at,pt,Pt,Tt.width,Tt.height,0,At,Ct,Tt.data)}}}else{j=I.mipmaps,Bt&&Ot&&(j.length>0&&Wt++,e.texStorage2D(34067,Wt,Pt,Q[0].width,Q[0].height));for(let at=0;at<6;at++)if(G){Bt?e.texSubImage2D(34069+at,0,0,0,Q[at].width,Q[at].height,At,Ct,Q[at].data):e.texImage2D(34069+at,0,Pt,Q[at].width,Q[at].height,0,At,Ct,Q[at].data);for(let pt=0;pt<j.length;pt++){const Lt=j[pt].image[at].image;Bt?e.texSubImage2D(34069+at,pt+1,0,0,Lt.width,Lt.height,At,Ct,Lt.data):e.texImage2D(34069+at,pt+1,Pt,Lt.width,Lt.height,0,At,Ct,Lt.data)}}else{Bt?e.texSubImage2D(34069+at,0,0,0,At,Ct,Q[at]):e.texImage2D(34069+at,0,Pt,At,Ct,Q[at]);for(let pt=0;pt<j.length;pt++){const Tt=j[pt];Bt?e.texSubImage2D(34069+at,pt+1,0,0,At,Ct,Tt.image[at]):e.texImage2D(34069+at,pt+1,Pt,At,Ct,Tt.image[at])}}}E(I,vt)&&S(34067),Mt.__version=mt.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function tt(k,I,it,dt,mt){const Mt=r.convert(it.format,it.encoding),Et=r.convert(it.type),G=v(it.internalFormat,Mt,Et,it.encoding);n.get(I).__hasExternalTextures||(mt===32879||mt===35866?e.texImage3D(mt,0,G,I.width,I.height,I.depth,0,Mt,Et,null):e.texImage2D(mt,0,G,I.width,I.height,0,Mt,Et,null)),e.bindFramebuffer(36160,k),_t(I)?u.framebufferTexture2DMultisampleEXT(36160,dt,mt,n.get(it).__webglTexture,0,xt(I)):(mt===3553||mt>=34069&&mt<=34074)&&s.framebufferTexture2D(36160,dt,mt,n.get(it).__webglTexture,0),e.bindFramebuffer(36160,null)}function ht(k,I,it){if(s.bindRenderbuffer(36161,k),I.depthBuffer&&!I.stencilBuffer){let dt=33189;if(it||_t(I)){const mt=I.depthTexture;mt&&mt.isDepthTexture&&(mt.type===Pn?dt=36012:mt.type===qn&&(dt=33190));const Mt=xt(I);_t(I)?u.renderbufferStorageMultisampleEXT(36161,Mt,dt,I.width,I.height):s.renderbufferStorageMultisample(36161,Mt,dt,I.width,I.height)}else s.renderbufferStorage(36161,dt,I.width,I.height);s.framebufferRenderbuffer(36160,36096,36161,k)}else if(I.depthBuffer&&I.stencilBuffer){const dt=xt(I);it&&_t(I)===!1?s.renderbufferStorageMultisample(36161,dt,35056,I.width,I.height):_t(I)?u.renderbufferStorageMultisampleEXT(36161,dt,35056,I.width,I.height):s.renderbufferStorage(36161,34041,I.width,I.height),s.framebufferRenderbuffer(36160,33306,36161,k)}else{const dt=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let mt=0;mt<dt.length;mt++){const Mt=dt[mt],Et=r.convert(Mt.format,Mt.encoding),G=r.convert(Mt.type),Q=v(Mt.internalFormat,Et,G,Mt.encoding),yt=xt(I);it&&_t(I)===!1?s.renderbufferStorageMultisample(36161,yt,Q,I.width,I.height):_t(I)?u.renderbufferStorageMultisampleEXT(36161,yt,Q,I.width,I.height):s.renderbufferStorage(36161,Q,I.width,I.height)}}s.bindRenderbuffer(36161,null)}function J(k,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(36160,k),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(I.depthTexture).__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),U(I.depthTexture,0);const dt=n.get(I.depthTexture).__webglTexture,mt=xt(I);if(I.depthTexture.format===$n)_t(I)?u.framebufferTexture2DMultisampleEXT(36160,36096,3553,dt,0,mt):s.framebufferTexture2D(36160,36096,3553,dt,0);else if(I.depthTexture.format===Jn)_t(I)?u.framebufferTexture2DMultisampleEXT(36160,33306,3553,dt,0,mt):s.framebufferTexture2D(36160,33306,3553,dt,0);else throw new Error("Unknown depthTexture format")}function st(k){const I=n.get(k),it=k.isWebGLCubeRenderTarget===!0;if(k.depthTexture&&!I.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");J(I.__webglFramebuffer,k)}else if(it){I.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)e.bindFramebuffer(36160,I.__webglFramebuffer[dt]),I.__webglDepthbuffer[dt]=s.createRenderbuffer(),ht(I.__webglDepthbuffer[dt],k,!1)}else e.bindFramebuffer(36160,I.__webglFramebuffer),I.__webglDepthbuffer=s.createRenderbuffer(),ht(I.__webglDepthbuffer,k,!1);e.bindFramebuffer(36160,null)}function ot(k,I,it){const dt=n.get(k);I!==void 0&&tt(dt.__webglFramebuffer,k,k.texture,36064,3553),it!==void 0&&st(k)}function gt(k){const I=k.texture,it=n.get(k),dt=n.get(I);k.addEventListener("dispose",P),k.isWebGLMultipleRenderTargets!==!0&&(dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture()),dt.__version=I.version,a.memory.textures++);const mt=k.isWebGLCubeRenderTarget===!0,Mt=k.isWebGLMultipleRenderTargets===!0,Et=b(k)||o;if(mt){it.__webglFramebuffer=[];for(let G=0;G<6;G++)it.__webglFramebuffer[G]=s.createFramebuffer()}else{if(it.__webglFramebuffer=s.createFramebuffer(),Mt)if(i.drawBuffers){const G=k.texture;for(let Q=0,yt=G.length;Q<yt;Q++){const vt=n.get(G[Q]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&k.samples>0&&_t(k)===!1){const G=Mt?I:[I];it.__webglMultisampledFramebuffer=s.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(36160,it.__webglMultisampledFramebuffer);for(let Q=0;Q<G.length;Q++){const yt=G[Q];it.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(36161,it.__webglColorRenderbuffer[Q]);const vt=r.convert(yt.format,yt.encoding),At=r.convert(yt.type),Ct=v(yt.internalFormat,vt,At,yt.encoding,k.isXRRenderTarget===!0),Pt=xt(k);s.renderbufferStorageMultisample(36161,Pt,Ct,k.width,k.height),s.framebufferRenderbuffer(36160,36064+Q,36161,it.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(36161,null),k.depthBuffer&&(it.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(it.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(36160,null)}}if(mt){e.bindTexture(34067,dt.__webglTexture),q(34067,I,Et);for(let G=0;G<6;G++)tt(it.__webglFramebuffer[G],k,I,36064,34069+G);E(I,Et)&&S(34067),e.unbindTexture()}else if(Mt){const G=k.texture;for(let Q=0,yt=G.length;Q<yt;Q++){const vt=G[Q],At=n.get(vt);e.bindTexture(3553,At.__webglTexture),q(3553,vt,Et),tt(it.__webglFramebuffer,k,vt,36064+Q,3553),E(vt,Et)&&S(3553)}e.unbindTexture()}else{let G=3553;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(o?G=k.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(G,dt.__webglTexture),q(G,I,Et),tt(it.__webglFramebuffer,k,I,36064,G),E(I,Et)&&S(G),e.unbindTexture()}k.depthBuffer&&st(k)}function nt(k){const I=b(k)||o,it=k.isWebGLMultipleRenderTargets===!0?k.texture:[k.texture];for(let dt=0,mt=it.length;dt<mt;dt++){const Mt=it[dt];if(E(Mt,I)){const Et=k.isWebGLCubeRenderTarget?34067:3553,G=n.get(Mt).__webglTexture;e.bindTexture(Et,G),S(Et),e.unbindTexture()}}}function ft(k){if(o&&k.samples>0&&_t(k)===!1){const I=k.isWebGLMultipleRenderTargets?k.texture:[k.texture],it=k.width,dt=k.height;let mt=16384;const Mt=[],Et=k.stencilBuffer?33306:36096,G=n.get(k),Q=k.isWebGLMultipleRenderTargets===!0;if(Q)for(let yt=0;yt<I.length;yt++)e.bindFramebuffer(36160,G.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+yt,36161,null),e.bindFramebuffer(36160,G.__webglFramebuffer),s.framebufferTexture2D(36009,36064+yt,3553,null,0);e.bindFramebuffer(36008,G.__webglMultisampledFramebuffer),e.bindFramebuffer(36009,G.__webglFramebuffer);for(let yt=0;yt<I.length;yt++){Mt.push(36064+yt),k.depthBuffer&&Mt.push(Et);const vt=G.__ignoreDepthValues!==void 0?G.__ignoreDepthValues:!1;if(vt===!1&&(k.depthBuffer&&(mt|=256),k.stencilBuffer&&(mt|=1024)),Q&&s.framebufferRenderbuffer(36008,36064,36161,G.__webglColorRenderbuffer[yt]),vt===!0&&(s.invalidateFramebuffer(36008,[Et]),s.invalidateFramebuffer(36009,[Et])),Q){const At=n.get(I[yt]).__webglTexture;s.framebufferTexture2D(36009,36064,3553,At,0)}s.blitFramebuffer(0,0,it,dt,0,0,it,dt,mt,9728),d&&s.invalidateFramebuffer(36008,Mt)}if(e.bindFramebuffer(36008,null),e.bindFramebuffer(36009,null),Q)for(let yt=0;yt<I.length;yt++){e.bindFramebuffer(36160,G.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+yt,36161,G.__webglColorRenderbuffer[yt]);const vt=n.get(I[yt]).__webglTexture;e.bindFramebuffer(36160,G.__webglFramebuffer),s.framebufferTexture2D(36009,36064+yt,3553,vt,0)}e.bindFramebuffer(36009,G.__webglMultisampledFramebuffer)}}function xt(k){return Math.min(f,k.samples)}function _t(k){const I=n.get(k);return o&&k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function It(k){const I=a.render.frame;m.get(k)!==I&&(m.set(k,I),k.update())}function kt(k,I){const it=k.encoding,dt=k.format,mt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||k.format===no||it!==an&&(it===Zt?o===!1?t.has("EXT_sRGB")===!0&&dt===Je?(k.format=no,k.minFilter=He,k.generateMipmaps=!1):I=Yl.sRGBToLinear(I):(dt!==Je||mt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",it)),I}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.setTexture2D=U,this.setTexture2DArray=W,this.setTexture3D=L,this.setTextureCube=X,this.rebindTextures=ot,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=_t}function Hm(s,t,e){const n=e.isWebGL2;function i(r,a=null){let o;if(r===Yn)return 5121;if(r===_h)return 32819;if(r===Mh)return 32820;if(r===gh)return 5120;if(r===xh)return 5122;if(r===Wl)return 5123;if(r===vh)return 5124;if(r===qn)return 5125;if(r===Pn)return 5126;if(r===as)return n?5131:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===yh)return 6406;if(r===Je)return 6408;if(r===Xl)return 6409;if(r===bh)return 6410;if(r===$n)return 6402;if(r===Jn)return 34041;if(r===no)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ql)return 6403;if(r===wh)return 36244;if(r===Sh)return 33319;if(r===Th)return 33320;if(r===Eh)return 36249;if(r===hr||r===ur||r===fr||r===dr)if(a===Zt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===hr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ur)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===fr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===hr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ur)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===fr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===dr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ta||r===ea||r===na||r===ia)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ta)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ea)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===na)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ia)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ah)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===sa||r===ra)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===sa)return a===Zt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ra)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===oa||r===aa||r===la||r===ca||r===ha||r===ua||r===fa||r===da||r===pa||r===ma||r===ga||r===xa||r===va||r===_a)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===oa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===aa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===la)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ca)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ha)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ua)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===da)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ma)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ga)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===xa)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===va)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_a)return a===Zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===pr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===pr)return a===Zt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(r===Ch||r===Ma||r===ya||r===ba)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===pr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Ma)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ya)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ba)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===jn?n?34042:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class Wm extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ze extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xm={type:"move"};class Fr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const p of t.hand.values()){const g=e.getJointPose(p,n),M=this._getHandJoint(h,p);g!==null&&(M.matrix.fromArray(g.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.jointRadius=g.radius),M.visible=g!==null}const c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class cc extends Me{constructor(t,e,n,i,r,a,o,l,h,c){if(c=c!==void 0?c:$n,c!==$n&&c!==Jn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===$n&&(n=qn),n===void 0&&c===Jn&&(n=jn),super(null,i,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ce,this.minFilter=l!==void 0?l:ce,this.flipY=!1,this.generateMipmaps=!1}}class qm extends ti{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,m=null;const p=e.getContextAttributes();let g=null,M=null;const y=[],x=[],b=new Set,w=new Map,E=new Oe;E.layers.enable(1),E.viewport=new te;const S=new Oe;S.layers.enable(2),S.viewport=new te;const v=[E,S],_=new Wm;_.layers.enable(1),_.layers.enable(2);let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let X=y[L];return X===void 0&&(X=new Fr,y[L]=X),X.getTargetRaySpace()},this.getControllerGrip=function(L){let X=y[L];return X===void 0&&(X=new Fr,y[L]=X),X.getGripSpace()},this.getHand=function(L){let X=y[L];return X===void 0&&(X=new Fr,y[L]=X),X.getHandSpace()};function P(L){const X=x.indexOf(L.inputSource);if(X===-1)return;const $=y[X];$!==void 0&&$.dispatchEvent({type:L.type,data:L.inputSource})}function D(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",A);for(let L=0;L<y.length;L++){const X=x[L];X!==null&&(x[L]=null,y[L].disconnect(X))}C=null,N=null,t.setRenderTarget(g),d=null,u=null,f=null,i=null,M=null,W.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(L){h=L},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(L){if(i=L,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",D),i.addEventListener("inputsourceschange",A),p.xrCompatible!==!0&&await e.makeXRCompatible(),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const X={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:p.alpha,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,X),i.updateRenderState({baseLayer:d}),M=new Xe(d.framebufferWidth,d.framebufferHeight,{format:Je,type:Yn,encoding:t.outputEncoding,stencilBuffer:p.stencil})}else{let X=null,$=null,B=null;p.depth&&(B=p.stencil?35056:33190,X=p.stencil?Jn:$n,$=p.stencil?jn:qn);const q={colorFormat:32856,depthFormat:B,scaleFactor:r};f=new XRWebGLBinding(i,e),u=f.createProjectionLayer(q),i.updateRenderState({layers:[u]}),M=new Xe(u.textureWidth,u.textureHeight,{format:Je,type:Yn,depthTexture:new cc(u.textureWidth,u.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:p.stencil,encoding:t.outputEncoding,samples:p.antialias?4:0});const Z=t.properties.get(M);Z.__ignoreDepthValues=u.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function A(L){for(let X=0;X<L.removed.length;X++){const $=L.removed[X],B=x.indexOf($);B>=0&&(x[B]=null,y[B].disconnect($))}for(let X=0;X<L.added.length;X++){const $=L.added[X];let B=x.indexOf($);if(B===-1){for(let Z=0;Z<y.length;Z++)if(Z>=x.length){x.push($),B=Z;break}else if(x[Z]===null){x[Z]=$,B=Z;break}if(B===-1)break}const q=y[B];q&&q.connect($)}}const z=new F,T=new F;function H(L,X,$){z.setFromMatrixPosition(X.matrixWorld),T.setFromMatrixPosition($.matrixWorld);const B=z.distanceTo(T),q=X.projectionMatrix.elements,Z=$.projectionMatrix.elements,Y=q[14]/(q[10]-1),K=q[14]/(q[10]+1),tt=(q[9]+1)/q[5],ht=(q[9]-1)/q[5],J=(q[8]-1)/q[0],st=(Z[8]+1)/Z[0],ot=Y*J,gt=Y*st,nt=B/(-J+st),ft=nt*-J;X.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(ft),L.translateZ(nt),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert();const xt=Y+nt,_t=K+nt,It=ot-ft,kt=gt+(B-ft),k=tt*K/_t*xt,I=ht*K/_t*xt;L.projectionMatrix.makePerspective(It,kt,k,I,xt,_t)}function V(L,X){X===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(X.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(i===null)return;_.near=S.near=E.near=L.near,_.far=S.far=E.far=L.far,(C!==_.near||N!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,N=_.far);const X=L.parent,$=_.cameras;V(_,X);for(let q=0;q<$.length;q++)V($[q],X);_.matrixWorld.decompose(_.position,_.quaternion,_.scale),L.matrix.copy(_.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale);const B=L.children;for(let q=0,Z=B.length;q<Z;q++)B[q].updateMatrixWorld(!0);$.length===2?H(_,E,S):_.projectionMatrix.copy(E.projectionMatrix)},this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(L){l=L,u!==null&&(u.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.getPlanes=function(){return b};let R=null;function U(L,X){if(c=X.getViewerPose(h||a),m=X,c!==null){const $=c.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let B=!1;$.length!==_.cameras.length&&(_.cameras.length=0,B=!0);for(let q=0;q<$.length;q++){const Z=$[q];let Y=null;if(d!==null)Y=d.getViewport(Z);else{const tt=f.getViewSubImage(u,Z);Y=tt.viewport,q===0&&(t.setRenderTargetTextures(M,tt.colorTexture,u.ignoreDepthValues?void 0:tt.depthStencilTexture),t.setRenderTarget(M))}let K=v[q];K===void 0&&(K=new Oe,K.layers.enable(q),K.viewport=new te,v[q]=K),K.matrix.fromArray(Z.transform.matrix),K.projectionMatrix.fromArray(Z.projectionMatrix),K.viewport.set(Y.x,Y.y,Y.width,Y.height),q===0&&_.matrix.copy(K.matrix),B===!0&&_.cameras.push(K)}}for(let $=0;$<y.length;$++){const B=x[$],q=y[$];B!==null&&q!==void 0&&q.update(B,X,h||a)}if(R&&R(L,X),X.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:X.detectedPlanes});let $=null;for(const B of b)X.detectedPlanes.has(B)||($===null&&($=[]),$.push(B));if($!==null)for(const B of $)b.delete(B),w.delete(B),n.dispatchEvent({type:"planeremoved",data:B});for(const B of X.detectedPlanes)if(!b.has(B))b.add(B),w.set(B,X.lastChangedTime),n.dispatchEvent({type:"planeadded",data:B});else{const q=w.get(B);B.lastChangedTime>q&&(w.set(B,B.lastChangedTime),n.dispatchEvent({type:"planechanged",data:B}))}}m=null}const W=new sc;W.setAnimationLoop(U),this.setAnimationLoop=function(L){R=L},this.dispose=function(){}}}function jm(s,t){function e(p,g){g.color.getRGB(p.fogColor.value,ec(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,M,y,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?i(p,g):g.isMeshToonMaterial?(i(p,g),c(p,g)):g.isMeshPhongMaterial?(i(p,g),h(p,g)):g.isMeshStandardMaterial?(i(p,g),f(p,g),g.isMeshPhysicalMaterial&&u(p,g,x)):g.isMeshMatcapMaterial?(i(p,g),d(p,g)):g.isMeshDepthMaterial?i(p,g):g.isMeshDistanceMaterial?(i(p,g),m(p,g)):g.isMeshNormalMaterial?i(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?o(p,g,M,y):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function i(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.bumpMap&&(p.bumpMap.value=g.bumpMap,p.bumpScale.value=g.bumpScale,g.side===Pe&&(p.bumpScale.value*=-1)),g.displacementMap&&(p.displacementMap.value=g.displacementMap,p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap),g.normalMap&&(p.normalMap.value=g.normalMap,p.normalScale.value.copy(g.normalScale),g.side===Pe&&p.normalScale.value.negate()),g.specularMap&&(p.specularMap.value=g.specularMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const M=t.get(g).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;const b=s.useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*b}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity);let y;g.map?y=g.map:g.specularMap?y=g.specularMap:g.displacementMap?y=g.displacementMap:g.normalMap?y=g.normalMap:g.bumpMap?y=g.bumpMap:g.roughnessMap?y=g.roughnessMap:g.metalnessMap?y=g.metalnessMap:g.alphaMap?y=g.alphaMap:g.emissiveMap?y=g.emissiveMap:g.clearcoatMap?y=g.clearcoatMap:g.clearcoatNormalMap?y=g.clearcoatNormalMap:g.clearcoatRoughnessMap?y=g.clearcoatRoughnessMap:g.iridescenceMap?y=g.iridescenceMap:g.iridescenceThicknessMap?y=g.iridescenceThicknessMap:g.specularIntensityMap?y=g.specularIntensityMap:g.specularColorMap?y=g.specularColorMap:g.transmissionMap?y=g.transmissionMap:g.thicknessMap?y=g.thicknessMap:g.sheenColorMap?y=g.sheenColorMap:g.sheenRoughnessMap&&(y=g.sheenRoughnessMap),y!==void 0&&(y.isWebGLRenderTarget&&(y=y.texture),y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uvTransform.value.copy(y.matrix));let x;g.aoMap?x=g.aoMap:g.lightMap&&(x=g.lightMap),x!==void 0&&(x.isWebGLRenderTarget&&(x=x.texture),x.matrixAutoUpdate===!0&&x.updateMatrix(),p.uv2Transform.value.copy(x.matrix))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function o(p,g,M,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=y*.5,g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x;g.map?x=g.map:g.alphaMap&&(x=g.alphaMap),x!==void 0&&(x.matrixAutoUpdate===!0&&x.updateMatrix(),p.uvTransform.value.copy(x.matrix))}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M;g.map?M=g.map:g.alphaMap&&(M=g.alphaMap),M!==void 0&&(M.matrixAutoUpdate===!0&&M.updateMatrix(),p.uvTransform.value.copy(M.matrix))}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function c(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.roughness.value=g.roughness,p.metalness.value=g.metalness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap),g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap),t.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,M){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap)),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap),g.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),p.clearcoatNormalMap.value=g.clearcoatNormalMap,g.side===Pe&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap)),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap)}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){p.referencePosition.value.copy(g.referencePosition),p.nearDistance.value=g.nearDistance,p.farDistance.value=g.farDistance}return{refreshFogUniforms:e,refreshMaterialUniforms:n}}function $m(s,t,e,n){let i={},r={},a=[];const o=e.isWebGL2?s.getParameter(35375):0;function l(y,x){const b=x.program;n.uniformBlockBinding(y,b)}function h(y,x){let b=i[y.id];b===void 0&&(m(y),b=c(y),i[y.id]=b,y.addEventListener("dispose",g));const w=x.program;n.updateUBOMapping(y,w);const E=t.render.frame;r[y.id]!==E&&(u(y),r[y.id]=E)}function c(y){const x=f();y.__bindingPointIndex=x;const b=s.createBuffer(),w=y.__size,E=y.usage;return s.bindBuffer(35345,b),s.bufferData(35345,w,E),s.bindBuffer(35345,null),s.bindBufferBase(35345,x,b),b}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const x=i[y.id],b=y.uniforms,w=y.__cache;s.bindBuffer(35345,x);for(let E=0,S=b.length;E<S;E++){const v=b[E];if(d(v,E,w)===!0){const _=v.__offset,C=Array.isArray(v.value)?v.value:[v.value];let N=0;for(let P=0;P<C.length;P++){const D=C[P],A=p(D);typeof D=="number"?(v.__data[0]=D,s.bufferSubData(35345,_+N,v.__data)):D.isMatrix3?(v.__data[0]=D.elements[0],v.__data[1]=D.elements[1],v.__data[2]=D.elements[2],v.__data[3]=D.elements[0],v.__data[4]=D.elements[3],v.__data[5]=D.elements[4],v.__data[6]=D.elements[5],v.__data[7]=D.elements[0],v.__data[8]=D.elements[6],v.__data[9]=D.elements[7],v.__data[10]=D.elements[8],v.__data[11]=D.elements[0]):(D.toArray(v.__data,N),N+=A.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(35345,_,v.__data)}}s.bindBuffer(35345,null)}function d(y,x,b){const w=y.value;if(b[x]===void 0){if(typeof w=="number")b[x]=w;else{const E=Array.isArray(w)?w:[w],S=[];for(let v=0;v<E.length;v++)S.push(E[v].clone());b[x]=S}return!0}else if(typeof w=="number"){if(b[x]!==w)return b[x]=w,!0}else{const E=Array.isArray(b[x])?b[x]:[b[x]],S=Array.isArray(w)?w:[w];for(let v=0;v<E.length;v++){const _=E[v];if(_.equals(S[v])===!1)return _.copy(S[v]),!0}}return!1}function m(y){const x=y.uniforms;let b=0;const w=16;let E=0;for(let S=0,v=x.length;S<v;S++){const _=x[S],C={boundary:0,storage:0},N=Array.isArray(_.value)?_.value:[_.value];for(let P=0,D=N.length;P<D;P++){const A=N[P],z=p(A);C.boundary+=z.boundary,C.storage+=z.storage}if(_.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=b,S>0){E=b%w;const P=w-E;E!==0&&P-C.boundary<0&&(b+=w-E,_.__offset=b)}b+=C.storage}return E=b%w,E>0&&(b+=w-E),y.__size=b,y.__cache={},this}function p(y){const x={boundary:0,storage:0};return typeof y=="number"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function M(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:h,dispose:M}}function Zm(){const s=cs("canvas");return s.style.display="block",s}function Lo(s={}){this.isWebGLRenderer=!0;const t=s.canvas!==void 0?s.canvas:Zm(),e=s.context!==void 0?s.context:null,n=s.depth!==void 0?s.depth:!0,i=s.stencil!==void 0?s.stencil:!0,r=s.antialias!==void 0?s.antialias:!1,a=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,o=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,l=s.powerPreference!==void 0?s.powerPreference:"default",h=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let c;e!==null?c=e.getContextAttributes().alpha:c=s.alpha!==void 0?s.alpha:!1;let f=null,u=null;const d=[],m=[];this.domElement=t,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=an,this.useLegacyLights=!0,this.toneMapping=bn,this.toneMappingExposure=1;const p=this;let g=!1,M=0,y=0,x=null,b=-1,w=null;const E=new te,S=new te;let v=null,_=t.width,C=t.height,N=1,P=null,D=null;const A=new te(0,0,_,C),z=new te(0,0,_,C);let T=!1;const H=new Eo;let V=!1,R=!1,U=null;const W=new Kt,L=new F,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $(){return x===null?N:1}let B=e;function q(O,rt){for(let lt=0;lt<O.length;lt++){const et=O[lt],ct=t.getContext(et,rt);if(ct!==null)return ct}return null}try{const O={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:a,preserveDrawingBuffer:o,powerPreference:l,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xo}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",Ct,!1),t.addEventListener("webglcontextcreationerror",Pt,!1),B===null){const rt=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&rt.shift(),B=q(rt,O),B===null)throw q(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let Z,Y,K,tt,ht,J,st,ot,gt,nt,ft,xt,_t,It,kt,k,I,it,dt,mt,Mt,Et,G,Q;function yt(){Z=new ap(B),Y=new ep(B,Z,s),Z.init(Y),Et=new Hm(B,Z,Y),K=new Gm(B,Z,Y),tt=new hp,ht=new Am,J=new Vm(B,Z,K,ht,Y,Et,tt),st=new ip(p),ot=new op(p),gt=new vu(B,Y),G=new Qd(B,Z,gt,Y),nt=new lp(B,gt,tt,G),ft=new pp(B,nt,gt,tt),dt=new dp(B,Y,J),k=new np(ht),xt=new Em(p,st,ot,Z,Y,G,k),_t=new jm(p,ht),It=new Lm,kt=new km(Z,Y),it=new Kd(p,st,ot,K,ft,c,a),I=new Bm(p,ft,Y),Q=new $m(B,tt,Y,K),mt=new tp(B,Z,tt,Y),Mt=new cp(B,Z,tt,Y),tt.programs=xt.programs,p.capabilities=Y,p.extensions=Z,p.properties=ht,p.renderLists=It,p.shadowMap=I,p.state=K,p.info=tt}yt();const vt=new qm(p,B);this.xr=vt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const O=Z.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=Z.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(O){O!==void 0&&(N=O,this.setSize(_,C,!1))},this.getSize=function(O){return O.set(_,C)},this.setSize=function(O,rt,lt=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}_=O,C=rt,t.width=Math.floor(O*N),t.height=Math.floor(rt*N),lt===!0&&(t.style.width=O+"px",t.style.height=rt+"px"),this.setViewport(0,0,O,rt)},this.getDrawingBufferSize=function(O){return O.set(_*N,C*N).floor()},this.setDrawingBufferSize=function(O,rt,lt){_=O,C=rt,N=lt,t.width=Math.floor(O*lt),t.height=Math.floor(rt*lt),this.setViewport(0,0,O,rt)},this.getCurrentViewport=function(O){return O.copy(E)},this.getViewport=function(O){return O.copy(A)},this.setViewport=function(O,rt,lt,et){O.isVector4?A.set(O.x,O.y,O.z,O.w):A.set(O,rt,lt,et),K.viewport(E.copy(A).multiplyScalar(N).floor())},this.getScissor=function(O){return O.copy(z)},this.setScissor=function(O,rt,lt,et){O.isVector4?z.set(O.x,O.y,O.z,O.w):z.set(O,rt,lt,et),K.scissor(S.copy(z).multiplyScalar(N).floor())},this.getScissorTest=function(){return T},this.setScissorTest=function(O){K.setScissorTest(T=O)},this.setOpaqueSort=function(O){P=O},this.setTransparentSort=function(O){D=O},this.getClearColor=function(O){return O.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(O=!0,rt=!0,lt=!0){let et=0;O&&(et|=16384),rt&&(et|=256),lt&&(et|=1024),B.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",Ct,!1),t.removeEventListener("webglcontextcreationerror",Pt,!1),It.dispose(),kt.dispose(),ht.dispose(),st.dispose(),ot.dispose(),ft.dispose(),G.dispose(),Q.dispose(),xt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",pt),vt.removeEventListener("sessionend",Tt),U&&(U.dispose(),U=null),Lt.stop()};function At(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;const O=tt.autoReset,rt=I.enabled,lt=I.autoUpdate,et=I.needsUpdate,ct=I.type;yt(),tt.autoReset=O,I.enabled=rt,I.autoUpdate=lt,I.needsUpdate=et,I.type=ct}function Pt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Bt(O){const rt=O.target;rt.removeEventListener("dispose",Bt),Ot(rt)}function Ot(O){Wt(O),ht.remove(O)}function Wt(O){const rt=ht.get(O).programs;rt!==void 0&&(rt.forEach(function(lt){xt.releaseProgram(lt)}),O.isShaderMaterial&&xt.releaseShaderCache(O))}this.renderBufferDirect=function(O,rt,lt,et,ct,zt){rt===null&&(rt=X);const Nt=ct.isMesh&&ct.matrixWorld.determinant()<0,Ut=Uc(O,rt,lt,et,ct);K.setMaterial(et,Nt);let Gt=lt.index,$t=1;et.wireframe===!0&&(Gt=nt.getWireframeAttribute(lt),$t=2);const Xt=lt.drawRange,qt=lt.attributes.position;let se=Xt.start*$t,De=(Xt.start+Xt.count)*$t;zt!==null&&(se=Math.max(se,zt.start*$t),De=Math.min(De,(zt.start+zt.count)*$t)),Gt!==null?(se=Math.max(se,0),De=Math.min(De,Gt.count)):qt!=null&&(se=Math.max(se,0),De=Math.min(De,qt.count));const cn=De-se;if(cn<0||cn===1/0)return;G.setup(ct,et,Ut,lt,Gt);let zn,re=mt;if(Gt!==null&&(zn=gt.get(Gt),re=Mt,re.setIndex(zn)),ct.isMesh)et.wireframe===!0?(K.setLineWidth(et.wireframeLinewidth*$()),re.setMode(1)):re.setMode(4);else if(ct.isLine){let jt=et.linewidth;jt===void 0&&(jt=1),K.setLineWidth(jt*$()),ct.isLineSegments?re.setMode(1):ct.isLineLoop?re.setMode(2):re.setMode(3)}else ct.isPoints?re.setMode(0):ct.isSprite&&re.setMode(4);if(ct.isInstancedMesh)re.renderInstances(se,cn,ct.count);else if(lt.isInstancedBufferGeometry){const jt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,rr=Math.min(lt.instanceCount,jt);re.renderInstances(se,cn,rr)}else re.render(se,cn)},this.compile=function(O,rt){function lt(et,ct,zt){et.transparent===!0&&et.side===Mn&&et.forceSinglePass===!1?(et.side=Pe,et.needsUpdate=!0,Be(et,ct,zt),et.side=Sn,et.needsUpdate=!0,Be(et,ct,zt),et.side=Mn):Be(et,ct,zt)}u=kt.get(O),u.init(),m.push(u),O.traverseVisible(function(et){et.isLight&&et.layers.test(rt.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),u.setupLights(p.useLegacyLights),O.traverse(function(et){const ct=et.material;if(ct)if(Array.isArray(ct))for(let zt=0;zt<ct.length;zt++){const Nt=ct[zt];lt(Nt,O,et)}else lt(ct,O,et)}),m.pop(),u=null};let j=null;function at(O){j&&j(O)}function pt(){Lt.stop()}function Tt(){Lt.start()}const Lt=new sc;Lt.setAnimationLoop(at),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(O){j=O,vt.setAnimationLoop(O),O===null?Lt.stop():Lt.start()},vt.addEventListener("sessionstart",pt),vt.addEventListener("sessionend",Tt),this.render=function(O,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(rt),rt=vt.getCamera()),O.isScene===!0&&O.onBeforeRender(p,O,rt,x),u=kt.get(O,m.length),u.init(),m.push(u),W.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),H.setFromProjectionMatrix(W),R=this.localClippingEnabled,V=k.init(this.clippingPlanes,R),f=It.get(O,d.length),f.init(),d.push(f),Yt(O,rt,0,p.sortObjects),f.finish(),p.sortObjects===!0&&f.sort(P,D),V===!0&&k.beginShadows();const lt=u.state.shadowsArray;if(I.render(lt,O,rt),V===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset(),it.render(f,O),u.setupLights(p.useLegacyLights),rt.isArrayCamera){const et=rt.cameras;for(let ct=0,zt=et.length;ct<zt;ct++){const Nt=et[ct];fe(f,O,Nt,Nt.viewport)}}else fe(f,O,rt);x!==null&&(J.updateMultisampleRenderTarget(x),J.updateRenderTargetMipmap(x)),O.isScene===!0&&O.onAfterRender(p,O,rt),G.resetDefaultState(),b=-1,w=null,m.pop(),m.length>0?u=m[m.length-1]:u=null,d.pop(),d.length>0?f=d[d.length-1]:f=null};function Yt(O,rt,lt,et){if(O.visible===!1)return;if(O.layers.test(rt.layers)){if(O.isGroup)lt=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(rt);else if(O.isLight)u.pushLight(O),O.castShadow&&u.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||H.intersectsSprite(O)){et&&L.setFromMatrixPosition(O.matrixWorld).applyMatrix4(W);const Nt=ft.update(O),Ut=O.material;Ut.visible&&f.push(O,Nt,Ut,lt,L.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(O.isSkinnedMesh&&O.skeleton.frame!==tt.render.frame&&(O.skeleton.update(),O.skeleton.frame=tt.render.frame),!O.frustumCulled||H.intersectsObject(O))){et&&L.setFromMatrixPosition(O.matrixWorld).applyMatrix4(W);const Nt=ft.update(O),Ut=O.material;if(Array.isArray(Ut)){const Gt=Nt.groups;for(let $t=0,Xt=Gt.length;$t<Xt;$t++){const qt=Gt[$t],se=Ut[qt.materialIndex];se&&se.visible&&f.push(O,Nt,se,lt,L.z,qt)}}else Ut.visible&&f.push(O,Nt,Ut,lt,L.z,null)}}const zt=O.children;for(let Nt=0,Ut=zt.length;Nt<Ut;Nt++)Yt(zt[Nt],rt,lt,et)}function fe(O,rt,lt,et){const ct=O.opaque,zt=O.transmissive,Nt=O.transparent;u.setupLightsView(lt),V===!0&&k.setGlobalState(p.clippingPlanes,lt),zt.length>0&&be(ct,rt,lt),et&&K.viewport(E.copy(et)),ct.length>0&&Qe(ct,rt,lt),zt.length>0&&Qe(zt,rt,lt),Nt.length>0&&Qe(Nt,rt,lt),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function be(O,rt,lt){const et=Y.isWebGL2;U===null&&(U=new Xe(1024,1024,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")?as:Yn,minFilter:os,samples:et&&r===!0?4:0}));const ct=p.getRenderTarget();p.setRenderTarget(U),p.clear();const zt=p.toneMapping;p.toneMapping=bn,Qe(O,rt,lt),p.toneMapping=zt,J.updateMultisampleRenderTarget(U),J.updateRenderTargetMipmap(U),p.setRenderTarget(ct)}function Qe(O,rt,lt){const et=rt.isScene===!0?rt.overrideMaterial:null;for(let ct=0,zt=O.length;ct<zt;ct++){const Nt=O[ct],Ut=Nt.object,Gt=Nt.geometry,$t=et===null?Nt.material:et,Xt=Nt.group;Ut.layers.test(lt.layers)&&ie(Ut,rt,lt,Gt,$t,Xt)}}function ie(O,rt,lt,et,ct,zt){O.onBeforeRender(p,rt,lt,et,ct,zt),O.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ct.onBeforeRender(p,rt,lt,et,O,zt),ct.transparent===!0&&ct.side===Mn&&ct.forceSinglePass===!1?(ct.side=Pe,ct.needsUpdate=!0,p.renderBufferDirect(lt,rt,et,ct,O,zt),ct.side=Sn,ct.needsUpdate=!0,p.renderBufferDirect(lt,rt,et,ct,O,zt),ct.side=Mn):p.renderBufferDirect(lt,rt,et,ct,O,zt),O.onAfterRender(p,rt,lt,et,ct,zt)}function Be(O,rt,lt){rt.isScene!==!0&&(rt=X);const et=ht.get(O),ct=u.state.lights,zt=u.state.shadowsArray,Nt=ct.state.version,Ut=xt.getParameters(O,ct.state,zt,rt,lt),Gt=xt.getProgramCacheKey(Ut);let $t=et.programs;et.environment=O.isMeshStandardMaterial?rt.environment:null,et.fog=rt.fog,et.envMap=(O.isMeshStandardMaterial?ot:st).get(O.envMap||et.environment),$t===void 0&&(O.addEventListener("dispose",Bt),$t=new Map,et.programs=$t);let Xt=$t.get(Gt);if(Xt!==void 0){if(et.currentProgram===Xt&&et.lightsStateVersion===Nt)return tn(O,Ut),Xt}else Ut.uniforms=xt.getUniforms(O),O.onBuild(lt,Ut,p),O.onBeforeCompile(Ut,p),Xt=xt.acquireProgram(Ut,Gt),$t.set(Gt,Xt),et.uniforms=Ut.uniforms;const qt=et.uniforms;(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(qt.clippingPlanes=k.uniform),tn(O,Ut),et.needsLights=Gc(O),et.lightsStateVersion=Nt,et.needsLights&&(qt.ambientLightColor.value=ct.state.ambient,qt.lightProbe.value=ct.state.probe,qt.directionalLights.value=ct.state.directional,qt.directionalLightShadows.value=ct.state.directionalShadow,qt.spotLights.value=ct.state.spot,qt.spotLightShadows.value=ct.state.spotShadow,qt.rectAreaLights.value=ct.state.rectArea,qt.ltc_1.value=ct.state.rectAreaLTC1,qt.ltc_2.value=ct.state.rectAreaLTC2,qt.pointLights.value=ct.state.point,qt.pointLightShadows.value=ct.state.pointShadow,qt.hemisphereLights.value=ct.state.hemi,qt.directionalShadowMap.value=ct.state.directionalShadowMap,qt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,qt.spotShadowMap.value=ct.state.spotShadowMap,qt.spotLightMatrix.value=ct.state.spotLightMatrix,qt.spotLightMap.value=ct.state.spotLightMap,qt.pointShadowMap.value=ct.state.pointShadowMap,qt.pointShadowMatrix.value=ct.state.pointShadowMatrix);const se=Xt.getUniforms(),De=js.seqWithValue(se.seq,qt);return et.currentProgram=Xt,et.uniformsList=De,Xt}function tn(O,rt){const lt=ht.get(O);lt.outputEncoding=rt.outputEncoding,lt.instancing=rt.instancing,lt.skinning=rt.skinning,lt.morphTargets=rt.morphTargets,lt.morphNormals=rt.morphNormals,lt.morphColors=rt.morphColors,lt.morphTargetsCount=rt.morphTargetsCount,lt.numClippingPlanes=rt.numClippingPlanes,lt.numIntersection=rt.numClipIntersection,lt.vertexAlphas=rt.vertexAlphas,lt.vertexTangents=rt.vertexTangents,lt.toneMapping=rt.toneMapping}function Uc(O,rt,lt,et,ct){rt.isScene!==!0&&(rt=X),J.resetTextureUnits();const zt=rt.fog,Nt=et.isMeshStandardMaterial?rt.environment:null,Ut=x===null?p.outputEncoding:x.isXRRenderTarget===!0?x.texture.encoding:an,Gt=(et.isMeshStandardMaterial?ot:st).get(et.envMap||Nt),$t=et.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Xt=!!et.normalMap&&!!lt.attributes.tangent,qt=!!lt.morphAttributes.position,se=!!lt.morphAttributes.normal,De=!!lt.morphAttributes.color,cn=et.toneMapped?p.toneMapping:bn,zn=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,re=zn!==void 0?zn.length:0,jt=ht.get(et),rr=u.state.lights;if(V===!0&&(R===!0||O!==w)){const Ie=O===w&&et.id===b;k.setState(et,O,Ie)}let de=!1;et.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==rr.state.version||jt.outputEncoding!==Ut||ct.isInstancedMesh&&jt.instancing===!1||!ct.isInstancedMesh&&jt.instancing===!0||ct.isSkinnedMesh&&jt.skinning===!1||!ct.isSkinnedMesh&&jt.skinning===!0||jt.envMap!==Gt||et.fog===!0&&jt.fog!==zt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==k.numPlanes||jt.numIntersection!==k.numIntersection)||jt.vertexAlphas!==$t||jt.vertexTangents!==Xt||jt.morphTargets!==qt||jt.morphNormals!==se||jt.morphColors!==De||jt.toneMapping!==cn||Y.isWebGL2===!0&&jt.morphTargetsCount!==re)&&(de=!0):(de=!0,jt.__version=et.version);let kn=jt.currentProgram;de===!0&&(kn=Be(et,rt,ct));let Xo=!1,Ii=!1,or=!1;const we=kn.getUniforms(),Nn=jt.uniforms;if(K.useProgram(kn.program)&&(Xo=!0,Ii=!0,or=!0),et.id!==b&&(b=et.id,Ii=!0),Xo||w!==O){if(we.setValue(B,"projectionMatrix",O.projectionMatrix),Y.logarithmicDepthBuffer&&we.setValue(B,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),w!==O&&(w=O,Ii=!0,or=!0),et.isShaderMaterial||et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshStandardMaterial||et.envMap){const Ie=we.map.cameraPosition;Ie!==void 0&&Ie.setValue(B,L.setFromMatrixPosition(O.matrixWorld))}(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&we.setValue(B,"isOrthographic",O.isOrthographicCamera===!0),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial||et.isShadowMaterial||ct.isSkinnedMesh)&&we.setValue(B,"viewMatrix",O.matrixWorldInverse)}if(ct.isSkinnedMesh){we.setOptional(B,ct,"bindMatrix"),we.setOptional(B,ct,"bindMatrixInverse");const Ie=ct.skeleton;Ie&&(Y.floatVertexTextures?(Ie.boneTexture===null&&Ie.computeBoneTexture(),we.setValue(B,"boneTexture",Ie.boneTexture,J),we.setValue(B,"boneTextureSize",Ie.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const ar=lt.morphAttributes;if((ar.position!==void 0||ar.normal!==void 0||ar.color!==void 0&&Y.isWebGL2===!0)&&dt.update(ct,lt,kn),(Ii||jt.receiveShadow!==ct.receiveShadow)&&(jt.receiveShadow=ct.receiveShadow,we.setValue(B,"receiveShadow",ct.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Nn.envMap.value=Gt,Nn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Ii&&(we.setValue(B,"toneMappingExposure",p.toneMappingExposure),jt.needsLights&&Bc(Nn,or),zt&&et.fog===!0&&_t.refreshFogUniforms(Nn,zt),_t.refreshMaterialUniforms(Nn,et,N,C,U),js.upload(B,jt.uniformsList,Nn,J)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(js.upload(B,jt.uniformsList,Nn,J),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&we.setValue(B,"center",ct.center),we.setValue(B,"modelViewMatrix",ct.modelViewMatrix),we.setValue(B,"normalMatrix",ct.normalMatrix),we.setValue(B,"modelMatrix",ct.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const Ie=et.uniformsGroups;for(let lr=0,Vc=Ie.length;lr<Vc;lr++)if(Y.isWebGL2){const qo=Ie[lr];Q.update(qo,kn),Q.bind(qo,kn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return kn}function Bc(O,rt){O.ambientLightColor.needsUpdate=rt,O.lightProbe.needsUpdate=rt,O.directionalLights.needsUpdate=rt,O.directionalLightShadows.needsUpdate=rt,O.pointLights.needsUpdate=rt,O.pointLightShadows.needsUpdate=rt,O.spotLights.needsUpdate=rt,O.spotLightShadows.needsUpdate=rt,O.rectAreaLights.needsUpdate=rt,O.hemisphereLights.needsUpdate=rt}function Gc(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return y},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(O,rt,lt){ht.get(O.texture).__webglTexture=rt,ht.get(O.depthTexture).__webglTexture=lt;const et=ht.get(O);et.__hasExternalTextures=!0,et.__hasExternalTextures&&(et.__autoAllocateDepthBuffer=lt===void 0,et.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(O,rt){const lt=ht.get(O);lt.__webglFramebuffer=rt,lt.__useDefaultFramebuffer=rt===void 0},this.setRenderTarget=function(O,rt=0,lt=0){x=O,M=rt,y=lt;let et=!0,ct=null,zt=!1,Nt=!1;if(O){const Gt=ht.get(O);Gt.__useDefaultFramebuffer!==void 0?(K.bindFramebuffer(36160,null),et=!1):Gt.__webglFramebuffer===void 0?J.setupRenderTarget(O):Gt.__hasExternalTextures&&J.rebindTextures(O,ht.get(O.texture).__webglTexture,ht.get(O.depthTexture).__webglTexture);const $t=O.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Nt=!0);const Xt=ht.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(ct=Xt[rt],zt=!0):Y.isWebGL2&&O.samples>0&&J.useMultisampledRTT(O)===!1?ct=ht.get(O).__webglMultisampledFramebuffer:ct=Xt,E.copy(O.viewport),S.copy(O.scissor),v=O.scissorTest}else E.copy(A).multiplyScalar(N).floor(),S.copy(z).multiplyScalar(N).floor(),v=T;if(K.bindFramebuffer(36160,ct)&&Y.drawBuffers&&et&&K.drawBuffers(O,ct),K.viewport(E),K.scissor(S),K.setScissorTest(v),zt){const Gt=ht.get(O.texture);B.framebufferTexture2D(36160,36064,34069+rt,Gt.__webglTexture,lt)}else if(Nt){const Gt=ht.get(O.texture),$t=rt||0;B.framebufferTextureLayer(36160,36064,Gt.__webglTexture,lt||0,$t)}b=-1},this.readRenderTargetPixels=function(O,rt,lt,et,ct,zt,Nt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=ht.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){K.bindFramebuffer(36160,Ut);try{const Gt=O.texture,$t=Gt.format,Xt=Gt.type;if($t!==Je&&Et.convert($t)!==B.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const qt=Xt===as&&(Z.has("EXT_color_buffer_half_float")||Y.isWebGL2&&Z.has("EXT_color_buffer_float"));if(Xt!==Yn&&Et.convert(Xt)!==B.getParameter(35738)&&!(Xt===Pn&&(Y.isWebGL2||Z.has("OES_texture_float")||Z.has("WEBGL_color_buffer_float")))&&!qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=O.width-et&&lt>=0&&lt<=O.height-ct&&B.readPixels(rt,lt,et,ct,Et.convert($t),Et.convert(Xt),zt)}finally{const Gt=x!==null?ht.get(x).__webglFramebuffer:null;K.bindFramebuffer(36160,Gt)}}},this.copyFramebufferToTexture=function(O,rt,lt=0){const et=Math.pow(2,-lt),ct=Math.floor(rt.image.width*et),zt=Math.floor(rt.image.height*et);J.setTexture2D(rt,0),B.copyTexSubImage2D(3553,lt,0,0,O.x,O.y,ct,zt),K.unbindTexture()},this.copyTextureToTexture=function(O,rt,lt,et=0){const ct=rt.image.width,zt=rt.image.height,Nt=Et.convert(lt.format),Ut=Et.convert(lt.type);J.setTexture2D(lt,0),B.pixelStorei(37440,lt.flipY),B.pixelStorei(37441,lt.premultiplyAlpha),B.pixelStorei(3317,lt.unpackAlignment),rt.isDataTexture?B.texSubImage2D(3553,et,O.x,O.y,ct,zt,Nt,Ut,rt.image.data):rt.isCompressedTexture?B.compressedTexSubImage2D(3553,et,O.x,O.y,rt.mipmaps[0].width,rt.mipmaps[0].height,Nt,rt.mipmaps[0].data):B.texSubImage2D(3553,et,O.x,O.y,Nt,Ut,rt.image),et===0&&lt.generateMipmaps&&B.generateMipmap(3553),K.unbindTexture()},this.copyTextureToTexture3D=function(O,rt,lt,et,ct=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const zt=O.max.x-O.min.x+1,Nt=O.max.y-O.min.y+1,Ut=O.max.z-O.min.z+1,Gt=Et.convert(et.format),$t=Et.convert(et.type);let Xt;if(et.isData3DTexture)J.setTexture3D(et,0),Xt=32879;else if(et.isDataArrayTexture)J.setTexture2DArray(et,0),Xt=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(37440,et.flipY),B.pixelStorei(37441,et.premultiplyAlpha),B.pixelStorei(3317,et.unpackAlignment);const qt=B.getParameter(3314),se=B.getParameter(32878),De=B.getParameter(3316),cn=B.getParameter(3315),zn=B.getParameter(32877),re=lt.isCompressedTexture?lt.mipmaps[0]:lt.image;B.pixelStorei(3314,re.width),B.pixelStorei(32878,re.height),B.pixelStorei(3316,O.min.x),B.pixelStorei(3315,O.min.y),B.pixelStorei(32877,O.min.z),lt.isDataTexture||lt.isData3DTexture?B.texSubImage3D(Xt,ct,rt.x,rt.y,rt.z,zt,Nt,Ut,Gt,$t,re.data):lt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(Xt,ct,rt.x,rt.y,rt.z,zt,Nt,Ut,Gt,re.data)):B.texSubImage3D(Xt,ct,rt.x,rt.y,rt.z,zt,Nt,Ut,Gt,$t,re),B.pixelStorei(3314,qt),B.pixelStorei(32878,se),B.pixelStorei(3316,De),B.pixelStorei(3315,cn),B.pixelStorei(32877,zn),ct===0&&et.generateMipmaps&&B.generateMipmap(Xt),K.unbindTexture()},this.initTexture=function(O){O.isCubeTexture?J.setTextureCube(O,0):O.isData3DTexture?J.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?J.setTexture2DArray(O,0):J.setTexture2D(O,0),K.unbindTexture()},this.resetState=function(){M=0,y=0,x=null,K.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}Object.defineProperties(Lo.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(s){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!s}}});class Ym extends Lo{}Ym.prototype.isWebGL1Renderer=!0;class Po{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new Po(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}}class hc extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(t){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=t}}class uc extends Me{constructor(t=null,e=1,n=1,i,r,a,o,l,h=ce,c=ce,f,u){super(null,a,o,l,h,c,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jm extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const sl=new F,rl=new F,ol=new Kt,Ur=new So,zs=new tr;class Km extends ge{constructor(t=new ye,e=new Jm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)sl.fromBufferAttribute(e,i-1),rl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=sl.distanceTo(rl);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(i),zs.radius+=r,t.ray.intersectsSphere(zs)===!1)return;ol.copy(i).invert(),Ur.copy(t.ray).applyMatrix4(ol);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new F,c=new F,f=new F,u=new F,d=this.isLineSegments?2:1,m=n.index,g=n.attributes.position;if(m!==null){const M=Math.max(0,a.start),y=Math.min(m.count,a.start+a.count);for(let x=M,b=y-1;x<b;x+=d){const w=m.getX(x),E=m.getX(x+1);if(h.fromBufferAttribute(g,w),c.fromBufferAttribute(g,E),Ur.distanceSqToSegment(h,c,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const v=t.ray.origin.distanceTo(u);v<t.near||v>t.far||e.push({distance:v,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const M=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let x=M,b=y-1;x<b;x+=d){if(h.fromBufferAttribute(g,x),c.fromBufferAttribute(g,x+1),Ur.distanceSqToSegment(h,c,u,f)>l)continue;u.applyMatrix4(this.matrixWorld);const E=t.ray.origin.distanceTo(u);E<t.near||E>t.far||e.push({distance:E,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const al=new F,ll=new F;class Vx extends Km{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)al.fromBufferAttribute(e,i),ll.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+al.distanceTo(ll);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ro extends Me{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const c=n[i],u=n[i+1]-c,d=(a-c)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ut:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new F,i=[],r=[],a=[],o=new F,l=new Kt;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let h=Number.MAX_VALUE;const c=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(le(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Do extends ln{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new ut,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*c-d*f+this.aX,h=u*f+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Qm extends Do{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Io(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){i(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,f){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+f)+(l-o)/f;u*=c,d*=c,i(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const ks=new F,Br=new Io,Gr=new Io,Vr=new Io;class t0 extends ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=i[(o-1)%r]:(ks.subVectors(i[0],i[1]).add(i[0]),h=ks);const f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?c=i[(o+2)%r]:(ks.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=ks),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(c),d);p<1e-4&&(p=1),m<1e-4&&(m=p),g<1e-4&&(g=p),Br.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,m,p,g),Gr.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,m,p,g),Vr.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,m,p,g)}else this.curveType==="catmullrom"&&(Br.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),Gr.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),Vr.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return n.set(Br.calc(l),Gr.calc(l),Vr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cl(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function e0(s,t){const e=1-s;return e*e*t}function n0(s,t){return 2*(1-s)*s*t}function i0(s,t){return s*s*t}function Qi(s,t,e,n){return e0(s,t)+n0(s,e)+i0(s,n)}function s0(s,t){const e=1-s;return e*e*e*t}function r0(s,t){const e=1-s;return 3*e*e*s*t}function o0(s,t){return 3*(1-s)*s*s*t}function a0(s,t){return s*s*s*t}function ts(s,t,e,n,i){return s0(s,t)+r0(s,e)+o0(s,n)+a0(s,i)}class fc extends ln{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ts(t,i.x,r.x,a.x,o.x),ts(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class l0 extends ln{constructor(t=new F,e=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ts(t,i.x,r.x,a.x,o.x),ts(t,i.y,r.y,a.y,o.y),ts(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zo extends ln{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class c0 extends ln{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dc extends ln{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Qi(t,i.x,r.x,a.x),Qi(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class h0 extends ln{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Qi(t,i.x,r.x,a.x),Qi(t,i.y,r.y,a.y),Qi(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pc extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],h=i[a],c=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(cl(o,l.x,h.x,c.x,f.x),cl(o,l.y,h.y,c.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ut().fromArray(i))}return this}}var mc=Object.freeze({__proto__:null,ArcCurve:Qm,CatmullRomCurve3:t0,CubicBezierCurve:fc,CubicBezierCurve3:l0,EllipseCurve:Do,LineCurve:zo,LineCurve3:c0,QuadraticBezierCurve:dc,QuadraticBezierCurve3:h0,SplineCurve:pc});class u0 extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);t.equals(e)||this.curves.push(new zo(e,t))}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new mc[i.type]().fromJSON(i))}return this}}class ao extends u0{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new zo(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new dc(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new fc(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new pc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const h=new Do(t,e,n,i,r,a,o,l);if(this.curves.length>0){const f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ti extends ye{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;i=Math.floor(i),r=Math.floor(r);const c=[],f=[],u=[],d=[];let m=0;const p=[],g=n/2;let M=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(d,2));function y(){const b=new F,w=new F;let E=0;const S=(e-t)/n;for(let v=0;v<=r;v++){const _=[],C=v/r,N=C*(e-t)+t;for(let P=0;P<=i;P++){const D=P/i,A=D*l+o,z=Math.sin(A),T=Math.cos(A);w.x=N*z,w.y=-C*n+g,w.z=N*T,f.push(w.x,w.y,w.z),b.set(z,S,T).normalize(),u.push(b.x,b.y,b.z),d.push(D,1-C),_.push(m++)}p.push(_)}for(let v=0;v<i;v++)for(let _=0;_<r;_++){const C=p[_][v],N=p[_+1][v],P=p[_+1][v+1],D=p[_][v+1];c.push(C,N,D),c.push(N,P,D),E+=6}h.addGroup(M,E,0),M+=E}function x(b){const w=m,E=new ut,S=new F;let v=0;const _=b===!0?t:e,C=b===!0?1:-1;for(let P=1;P<=i;P++)f.push(0,g*C,0),u.push(0,C,0),d.push(.5,.5),m++;const N=m;for(let P=0;P<=i;P++){const A=P/i*l+o,z=Math.cos(A),T=Math.sin(A);S.x=_*T,S.y=g*C,S.z=_*z,f.push(S.x,S.y,S.z),u.push(0,C,0),E.x=z*.5+.5,E.y=T*.5*C+.5,d.push(E.x,E.y),m++}for(let P=0;P<i;P++){const D=w+P,A=N+P;b===!0?c.push(A,A+1,D):c.push(A+1,A,D),v+=3}h.addGroup(M,v,b===!0?1:2),M+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ko extends Ti{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ko(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class No extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),h(n),c(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new F,b=new F,w=new F;for(let E=0;E<e.length;E+=3)d(e[E+0],x),d(e[E+1],b),d(e[E+2],w),l(x,b,w,y)}function l(y,x,b,w){const E=w+1,S=[];for(let v=0;v<=E;v++){S[v]=[];const _=y.clone().lerp(b,v/E),C=x.clone().lerp(b,v/E),N=E-v;for(let P=0;P<=N;P++)P===0&&v===E?S[v][P]=_:S[v][P]=_.clone().lerp(C,P/N)}for(let v=0;v<E;v++)for(let _=0;_<2*(E-v)-1;_++){const C=Math.floor(_/2);_%2===0?(u(S[v][C+1]),u(S[v+1][C]),u(S[v][C])):(u(S[v][C+1]),u(S[v+1][C+1]),u(S[v+1][C]))}}function h(y){const x=new F;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(y),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function c(){const y=new F;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const b=g(y)/2/Math.PI+.5,w=M(y)/Math.PI+.5;a.push(b,1-w)}m(),f()}function f(){for(let y=0;y<a.length;y+=6){const x=a[y+0],b=a[y+2],w=a[y+4],E=Math.max(x,b,w),S=Math.min(x,b,w);E>.9&&S<.1&&(x<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,x){const b=y*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function m(){const y=new F,x=new F,b=new F,w=new F,E=new ut,S=new ut,v=new ut;for(let _=0,C=0;_<r.length;_+=9,C+=6){y.set(r[_+0],r[_+1],r[_+2]),x.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),E.set(a[C+0],a[C+1]),S.set(a[C+2],a[C+3]),v.set(a[C+4],a[C+5]),w.copy(y).add(x).add(b).divideScalar(3);const N=g(w);p(E,C+0,y,N),p(S,C+2,x,N),p(v,C+4,b,N)}}function p(y,x,b,w){w<0&&y.x===1&&(a[x]=y.x-1),b.x===0&&b.z===0&&(a[x]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function M(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.vertices,t.indices,t.radius,t.details)}}const Ns=new F,Os=new F,Hr=new F,Fs=new on;class Hx extends ye{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(wi*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],f=new Array(3),u={},d=[];for(let m=0;m<l;m+=3){a?(h[0]=a.getX(m),h[1]=a.getX(m+1),h[2]=a.getX(m+2)):(h[0]=m,h[1]=m+1,h[2]=m+2);const{a:p,b:g,c:M}=Fs;if(p.fromBufferAttribute(o,h[0]),g.fromBufferAttribute(o,h[1]),M.fromBufferAttribute(o,h[2]),Fs.getNormal(Hr),f[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,f[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,f[2]=`${Math.round(M.x*i)},${Math.round(M.y*i)},${Math.round(M.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){const x=(y+1)%3,b=f[y],w=f[x],E=Fs[c[y]],S=Fs[c[x]],v=`${b}_${w}`,_=`${w}_${b}`;_ in u&&u[_]?(Hr.dot(u[_].normal)<=r&&(d.push(E.x,E.y,E.z),d.push(S.x,S.y,S.z)),u[_]=null):v in u||(u[v]={index0:h[y],index1:h[x],normal:Hr.clone()})}}for(const m in u)if(u[m]){const{index0:p,index1:g}=u[m];Ns.fromBufferAttribute(o,p),Os.fromBufferAttribute(o,g),d.push(Ns.x,Ns.y,Ns.z),d.push(Os.x,Os.y,Os.z)}this.setAttribute("position",new Qt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ys extends ao{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ao().fromJSON(i))}return this}}const f0={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=gc(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,f,u,d;if(n&&(r=x0(s,t,r,e)),s.length>80*e){o=h=s[0],l=c=s[1];for(let m=e;m<i;m+=e)f=s[m],u=s[m+1],f<o&&(o=f),u<l&&(l=u),f>h&&(h=f),u>c&&(c=u);d=Math.max(h-o,c-l),d=d!==0?32767/d:0}return hs(r,a,e,o,l,d,0),a}};function gc(s,t,e,n,i){let r,a;if(i===C0(s,t,e,n)>0)for(r=t;r<e;r+=n)a=hl(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=hl(r,s[r],s[r+1],a);return a&&sr(a,a.next)&&(fs(a),a=a.next),a}function Qn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||ne(e.prev,e,e.next)===0)){if(fs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hs(s,t,e,n,i,r,a){if(!s)return;!a&&r&&b0(s,n,i,r);let o=s,l,h;for(;s.prev!==s.next;){if(l=s.prev,h=s.next,r?p0(s,n,i,r):d0(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(h.i/e|0),fs(s),s=h.next,o=h.next;continue}if(s=h,s===o){a?a===1?(s=m0(Qn(s),t,e),hs(s,t,e,n,i,r,2)):a===2&&g0(s,t,e,n,i,r):hs(Qn(s),t,e,n,i,r,1);break}}}function d0(s){const t=s.prev,e=s,n=s.next;if(ne(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,c=i<r?i<a?i:a:r<a?r:a,f=o<l?o<h?o:h:l<h?l:h,u=i>r?i>a?i:a:r>a?r:a,d=o>l?o>h?o:h:l>h?l:h;let m=n.next;for(;m!==t;){if(m.x>=c&&m.x<=u&&m.y>=f&&m.y<=d&&Mi(i,o,r,l,a,h,m.x,m.y)&&ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function p0(s,t,e,n){const i=s.prev,r=s,a=s.next;if(ne(i,r,a)>=0)return!1;const o=i.x,l=r.x,h=a.x,c=i.y,f=r.y,u=a.y,d=o<l?o<h?o:h:l<h?l:h,m=c<f?c<u?c:u:f<u?f:u,p=o>l?o>h?o:h:l>h?l:h,g=c>f?c>u?c:u:f>u?f:u,M=lo(d,m,t,e,n),y=lo(p,g,t,e,n);let x=s.prevZ,b=s.nextZ;for(;x&&x.z>=M&&b&&b.z<=y;){if(x.x>=d&&x.x<=p&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Mi(o,c,l,f,h,u,x.x,x.y)&&ne(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=d&&b.x<=p&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&Mi(o,c,l,f,h,u,b.x,b.y)&&ne(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=M;){if(x.x>=d&&x.x<=p&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Mi(o,c,l,f,h,u,x.x,x.y)&&ne(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=p&&b.y>=m&&b.y<=g&&b!==i&&b!==a&&Mi(o,c,l,f,h,u,b.x,b.y)&&ne(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function m0(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!sr(i,r)&&xc(i,n,n.next,r)&&us(i,r)&&us(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),fs(n),fs(n.next),n=s=r),n=n.next}while(n!==s);return Qn(n)}function g0(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&T0(a,o)){let l=vc(a,o);a=Qn(a,a.next),l=Qn(l,l.next),hs(a,t,e,n,i,r,0),hs(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function x0(s,t,e,n){const i=[];let r,a,o,l,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,h=gc(s,o,l,n,!1),h===h.next&&(h.steiner=!0),i.push(S0(h));for(i.sort(v0),r=0;r<i.length;r++)e=_0(i[r],e);return e}function v0(s,t){return s.x-t.x}function _0(s,t){const e=M0(s,t);if(!e)return t;const n=vc(e,s);return Qn(n,n.next),Qn(e,e.next)}function M0(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,h=i.y;let c=1/0,f;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Mi(a<h?r:n,a,l,h,a<h?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),us(e,s)&&(f<c||f===c&&(e.x>i.x||e.x===i.x&&y0(i,e)))&&(i=e,c=f)),e=e.next;while(e!==o);return i}function y0(s,t){return ne(s.prev,s,t.prev)<0&&ne(t.next,s,s.next)<0}function b0(s,t,e,n){let i=s;do i.z===0&&(i.z=lo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,w0(i)}function w0(s){let t,e,n,i,r,a,o,l,h=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,h*=2}while(a>1);return s}function lo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function S0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Mi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function T0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!E0(s,t)&&(us(s,t)&&us(t,s)&&A0(s,t)&&(ne(s.prev,s,t.prev)||ne(s,t.prev,t))||sr(s,t)&&ne(s.prev,s,s.next)>0&&ne(t.prev,t,t.next)>0)}function ne(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function sr(s,t){return s.x===t.x&&s.y===t.y}function xc(s,t,e,n){const i=Bs(ne(s,t,e)),r=Bs(ne(s,t,n)),a=Bs(ne(e,n,s)),o=Bs(ne(e,n,t));return!!(i!==r&&a!==o||i===0&&Us(s,e,t)||r===0&&Us(s,n,t)||a===0&&Us(e,s,n)||o===0&&Us(e,t,n))}function Us(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Bs(s){return s>0?1:s<0?-1:0}function E0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&xc(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function us(s,t){return ne(s.prev,s,s.next)<0?ne(s,t,s.next)>=0&&ne(s,s.prev,t)>=0:ne(s,t,s.prev)<0||ne(s,s.next,t)<0}function A0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function vc(s,t){const e=new co(s.i,s.x,s.y),n=new co(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hl(s,t,e,n){const i=new co(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function co(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function C0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class es{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return es.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];ul(t),fl(n,t);let a=t.length;e.forEach(ul);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,fl(n,e[l]);const o=f0.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function ul(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function fl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ns extends ye{constructor(t=new Ys([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];a(h)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const M=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:L0;let x,b=!1,w,E,S,v;M&&(x=M.getSpacedPoints(c),b=!0,u=!1,w=M.computeFrenetFrames(c,!1),E=new F,S=new F,v=new F),u||(g=0,d=0,m=0,p=0);const _=o.extractPoints(h);let C=_.shape;const N=_.holes;if(!es.isClockWise(C)){C=C.reverse();for(let J=0,st=N.length;J<st;J++){const ot=N[J];es.isClockWise(ot)&&(N[J]=ot.reverse())}}const D=es.triangulateShape(C,N),A=C;for(let J=0,st=N.length;J<st;J++){const ot=N[J];C=C.concat(ot)}function z(J,st,ot){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(st,ot)}const T=C.length,H=D.length;function V(J,st,ot){let gt,nt,ft;const xt=J.x-st.x,_t=J.y-st.y,It=ot.x-J.x,kt=ot.y-J.y,k=xt*xt+_t*_t,I=xt*kt-_t*It;if(Math.abs(I)>Number.EPSILON){const it=Math.sqrt(k),dt=Math.sqrt(It*It+kt*kt),mt=st.x-_t/it,Mt=st.y+xt/it,Et=ot.x-kt/dt,G=ot.y+It/dt,Q=((Et-mt)*kt-(G-Mt)*It)/(xt*kt-_t*It);gt=mt+xt*Q-J.x,nt=Mt+_t*Q-J.y;const yt=gt*gt+nt*nt;if(yt<=2)return new ut(gt,nt);ft=Math.sqrt(yt/2)}else{let it=!1;xt>Number.EPSILON?It>Number.EPSILON&&(it=!0):xt<-Number.EPSILON?It<-Number.EPSILON&&(it=!0):Math.sign(_t)===Math.sign(kt)&&(it=!0),it?(gt=-_t,nt=xt,ft=Math.sqrt(k)):(gt=xt,nt=_t,ft=Math.sqrt(k/2))}return new ut(gt/ft,nt/ft)}const R=[];for(let J=0,st=A.length,ot=st-1,gt=J+1;J<st;J++,ot++,gt++)ot===st&&(ot=0),gt===st&&(gt=0),R[J]=V(A[J],A[ot],A[gt]);const U=[];let W,L=R.concat();for(let J=0,st=N.length;J<st;J++){const ot=N[J];W=[];for(let gt=0,nt=ot.length,ft=nt-1,xt=gt+1;gt<nt;gt++,ft++,xt++)ft===nt&&(ft=0),xt===nt&&(xt=0),W[gt]=V(ot[gt],ot[ft],ot[xt]);U.push(W),L=L.concat(W)}for(let J=0;J<g;J++){const st=J/g,ot=d*Math.cos(st*Math.PI/2),gt=m*Math.sin(st*Math.PI/2)+p;for(let nt=0,ft=A.length;nt<ft;nt++){const xt=z(A[nt],R[nt],gt);Z(xt.x,xt.y,-ot)}for(let nt=0,ft=N.length;nt<ft;nt++){const xt=N[nt];W=U[nt];for(let _t=0,It=xt.length;_t<It;_t++){const kt=z(xt[_t],W[_t],gt);Z(kt.x,kt.y,-ot)}}}const X=m+p;for(let J=0;J<T;J++){const st=u?z(C[J],L[J],X):C[J];b?(S.copy(w.normals[0]).multiplyScalar(st.x),E.copy(w.binormals[0]).multiplyScalar(st.y),v.copy(x[0]).add(S).add(E),Z(v.x,v.y,v.z)):Z(st.x,st.y,0)}for(let J=1;J<=c;J++)for(let st=0;st<T;st++){const ot=u?z(C[st],L[st],X):C[st];b?(S.copy(w.normals[J]).multiplyScalar(ot.x),E.copy(w.binormals[J]).multiplyScalar(ot.y),v.copy(x[J]).add(S).add(E),Z(v.x,v.y,v.z)):Z(ot.x,ot.y,f/c*J)}for(let J=g-1;J>=0;J--){const st=J/g,ot=d*Math.cos(st*Math.PI/2),gt=m*Math.sin(st*Math.PI/2)+p;for(let nt=0,ft=A.length;nt<ft;nt++){const xt=z(A[nt],R[nt],gt);Z(xt.x,xt.y,f+ot)}for(let nt=0,ft=N.length;nt<ft;nt++){const xt=N[nt];W=U[nt];for(let _t=0,It=xt.length;_t<It;_t++){const kt=z(xt[_t],W[_t],gt);b?Z(kt.x,kt.y+x[c-1].y,x[c-1].x+ot):Z(kt.x,kt.y,f+ot)}}}$(),B();function $(){const J=i.length/3;if(u){let st=0,ot=T*st;for(let gt=0;gt<H;gt++){const nt=D[gt];Y(nt[2]+ot,nt[1]+ot,nt[0]+ot)}st=c+g*2,ot=T*st;for(let gt=0;gt<H;gt++){const nt=D[gt];Y(nt[0]+ot,nt[1]+ot,nt[2]+ot)}}else{for(let st=0;st<H;st++){const ot=D[st];Y(ot[2],ot[1],ot[0])}for(let st=0;st<H;st++){const ot=D[st];Y(ot[0]+T*c,ot[1]+T*c,ot[2]+T*c)}}n.addGroup(J,i.length/3-J,0)}function B(){const J=i.length/3;let st=0;q(A,st),st+=A.length;for(let ot=0,gt=N.length;ot<gt;ot++){const nt=N[ot];q(nt,st),st+=nt.length}n.addGroup(J,i.length/3-J,1)}function q(J,st){let ot=J.length;for(;--ot>=0;){const gt=ot;let nt=ot-1;nt<0&&(nt=J.length-1);for(let ft=0,xt=c+g*2;ft<xt;ft++){const _t=T*ft,It=T*(ft+1),kt=st+gt+_t,k=st+nt+_t,I=st+nt+It,it=st+gt+It;K(kt,k,I,it)}}}function Z(J,st,ot){l.push(J),l.push(st),l.push(ot)}function Y(J,st,ot){tt(J),tt(st),tt(ot);const gt=i.length/3,nt=y.generateTopUV(n,i,gt-3,gt-2,gt-1);ht(nt[0]),ht(nt[1]),ht(nt[2])}function K(J,st,ot,gt){tt(J),tt(st),tt(gt),tt(st),tt(ot),tt(gt);const nt=i.length/3,ft=y.generateSideWallUV(n,i,nt-6,nt-3,nt-2,nt-1);ht(ft[0]),ht(ft[1]),ht(ft[3]),ht(ft[1]),ht(ft[2]),ht(ft[3])}function tt(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function ht(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return P0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new mc[i.type]().fromJSON(i)),new ns(n,t.options)}}const L0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[i*3],c=t[i*3+1];return[new ut(r,a),new ut(o,l),new ut(h,c)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],c=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],m=t[i*3+2],p=t[r*3],g=t[r*3+1],M=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new ut(a,1-l),new ut(h,1-f),new ut(u,1-m),new ut(p,1-M)]:[new ut(o,1-l),new ut(c,1-f),new ut(d,1-m),new ut(g,1-M)]}};function P0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Oo extends No{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Oo(t.radius,t.detail)}}class Fo extends ye{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],f=new F,u=new F,d=[],m=[],p=[],g=[];for(let M=0;M<=n;M++){const y=[],x=M/n;let b=0;M==0&&a==0?b=.5/e:M==n&&l==Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){const E=w/e;f.x=-t*Math.cos(i+E*r)*Math.sin(a+x*o),f.y=t*Math.cos(a+x*o),f.z=t*Math.sin(i+E*r)*Math.sin(a+x*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),p.push(u.x,u.y,u.z),g.push(E+b,1-x),y.push(h++)}c.push(y)}for(let M=0;M<n;M++)for(let y=0;y<e;y++){const x=c[M][y+1],b=c[M][y],w=c[M+1][y],E=c[M+1][y+1];(M!==0||a>0)&&d.push(x,b,E),(M!==n-1||l<Math.PI)&&d.push(b,w,E)}this.setIndex(d),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ei extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class R0 extends Ei{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._sheen=0,this._clearcoat=0,this._iridescence=0,this._transmission=0,this.setValues(t)}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class D0 extends ni{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}const Js={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class I0{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){const f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){const d=h[f],m=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null}}}const z0=new I0;class Uo{constructor(t){this.manager=t!==void 0?t:z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}const mn={};class k0 extends Error{constructor(t,e){super(t),this.response=e}}class Wx extends Uo{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Js.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(mn[t]!==void 0){mn[t].push({onLoad:e,onProgress:n,onError:i});return}mn[t]=[],mn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const c=mn[t],f=h.body.getReader(),u=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),d=u?parseInt(u):0,m=d!==0;let p=0;const g=new ReadableStream({start(M){y();function y(){f.read().then(({done:x,value:b})=>{if(x)M.close();else{p+=b.byteLength;const w=new ProgressEvent("progress",{lengthComputable:m,loaded:p,total:d});for(let E=0,S=c.length;E<S;E++){const v=c[E];v.onProgress&&v.onProgress(w)}M.enqueue(b),y()}})}}});return new Response(g)}else throw new k0(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o===void 0)return h.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return h.arrayBuffer().then(m=>d.decode(m))}}}).then(h=>{Js.add(t,h);const c=mn[t];delete mn[t];for(let f=0,u=c.length;f<u;f++){const d=c[f];d.onLoad&&d.onLoad(h)}}).catch(h=>{const c=mn[t];if(c===void 0)throw this.manager.itemError(t),h;delete mn[t];for(let f=0,u=c.length;f<u;f++){const d=c[f];d.onError&&d.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class N0 extends Uo{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Js.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=cs("img");function l(){c(),Js.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(f){c(),i&&i(f),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class O0 extends Uo{constructor(t){super(t)}load(t,e,n,i){const r=new Me,a=new N0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Bo extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class F0 extends Bo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wr=new Kt,dl=new F,pl=new F;class _c{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pl),e.updateMatrixWorld(),Wr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ml=new Kt,Gi=new F,Xr=new F;class U0 extends _c{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gi),Xr.copy(n.position),Xr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xr),n.updateMatrixWorld(),i.makeTranslation(-Gi.x,-Gi.y,-Gi.z),ml.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml)}}class Mc extends Bo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new U0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class B0 extends _c{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class G0 extends Bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new B0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class V0{constructor(t,e,n=0,i=1/0){this.ray=new So(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return ho(t,this,n,e),n.sort(gl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)ho(t[i],this,n,e);return n.sort(gl),n}}function gl(s,t){return s.distance-t.distance}function ho(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){const i=s.children;for(let r=0,a=i.length;r<a;r++)ho(i[r],t,e,!0)}}class xl{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const vl=new F,Gs=new F;class Xx{constructor(t=new F,e=new F){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){vl.subVectors(t,this.start),Gs.subVectors(this.end,this.start);const n=Gs.dot(Gs);let r=Gs.dot(vl)/n;return e&&(r=le(r,0,1)),r}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const _n=H0();function H0(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const h=l-127;h<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,i[l]=-h-1,i[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,i[l]=13,i[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(h&8388608);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function W0(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=le(s,-65504,65504),_n.floatView[0]=s;const t=_n.uint32View[0],e=t>>23&511;return _n.baseTable[e]+((t&8388607)>>_n.shiftTable[e])}function X0(s){const t=s>>10;return _n.uint32View[0]=_n.mantissaTable[_n.offsetTable[t]+(s&1023)]+_n.exponentTable[t],_n.floatView[0]}const qx={toHalfFloat:W0,fromHalfFloat:X0};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xo);const _l={type:"change"},qr={type:"start"},Ml={type:"end"};class q0 extends ti{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ii.ROTATE,MIDDLE:ii.DOLLY,RIGHT:ii.PAN},this.touches={ONE:si.ROTATE,TWO:si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(G){G.addEventListener("keydown",kt),this._domElementKeyEvents=G},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",kt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(_l),n.update(),r=i.NONE},this.update=function(){const G=new F,Q=new Kn().setFromUnitVectors(t.up,new F(0,1,0)),yt=Q.clone().invert(),vt=new F,At=new Kn,Ct=2*Math.PI;return function(){const Bt=n.object.position;G.copy(Bt).sub(n.target),G.applyQuaternion(Q),o.setFromVector3(G),n.autoRotate&&r===i.NONE&&_(S()),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Ot=n.minAzimuthAngle,Wt=n.maxAzimuthAngle;return isFinite(Ot)&&isFinite(Wt)&&(Ot<-Math.PI?Ot+=Ct:Ot>Math.PI&&(Ot-=Ct),Wt<-Math.PI?Wt+=Ct:Wt>Math.PI&&(Wt-=Ct),Ot<=Wt?o.theta=Math.max(Ot,Math.min(Wt,o.theta)):o.theta=o.theta>(Ot+Wt)/2?Math.max(Ot,o.theta):Math.min(Wt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),o.radius*=h,o.radius=Math.max(n.minDistance,Math.min(n.maxDistance,o.radius)),n.enableDamping===!0?n.target.addScaledVector(c,n.dampingFactor):n.target.add(c),G.setFromSpherical(o),G.applyQuaternion(yt),Bt.copy(n.target).add(G),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,c.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),c.set(0,0,0)),h=1,f||vt.distanceToSquared(n.object.position)>a||8*(1-At.dot(n.object.quaternion))>a?(n.dispatchEvent(_l),vt.copy(n.object.position),At.copy(n.object.quaternion),f=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",it),n.domElement.removeEventListener("pointerdown",ot),n.domElement.removeEventListener("pointercancel",ft),n.domElement.removeEventListener("wheel",It),n.domElement.removeEventListener("pointermove",gt),n.domElement.removeEventListener("pointerup",nt),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",kt),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const a=1e-6,o=new xl,l=new xl;let h=1;const c=new F;let f=!1;const u=new ut,d=new ut,m=new ut,p=new ut,g=new ut,M=new ut,y=new ut,x=new ut,b=new ut,w=[],E={};function S(){return 2*Math.PI/60/60*n.autoRotateSpeed}function v(){return Math.pow(.95,n.zoomSpeed)}function _(G){l.theta-=G}function C(G){l.phi-=G}const N=function(){const G=new F;return function(yt,vt){G.setFromMatrixColumn(vt,0),G.multiplyScalar(-yt),c.add(G)}}(),P=function(){const G=new F;return function(yt,vt){n.screenSpacePanning===!0?G.setFromMatrixColumn(vt,1):(G.setFromMatrixColumn(vt,0),G.crossVectors(n.object.up,G)),G.multiplyScalar(yt),c.add(G)}}(),D=function(){const G=new F;return function(yt,vt){const At=n.domElement;if(n.object.isPerspectiveCamera){const Ct=n.object.position;G.copy(Ct).sub(n.target);let Pt=G.length();Pt*=Math.tan(n.object.fov/2*Math.PI/180),N(2*yt*Pt/At.clientHeight,n.object.matrix),P(2*vt*Pt/At.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(N(yt*(n.object.right-n.object.left)/n.object.zoom/At.clientWidth,n.object.matrix),P(vt*(n.object.top-n.object.bottom)/n.object.zoom/At.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function A(G){n.object.isPerspectiveCamera?h/=G:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*G)),n.object.updateProjectionMatrix(),f=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function z(G){n.object.isPerspectiveCamera?h*=G:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/G)),n.object.updateProjectionMatrix(),f=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function T(G){u.set(G.clientX,G.clientY)}function H(G){y.set(G.clientX,G.clientY)}function V(G){p.set(G.clientX,G.clientY)}function R(G){d.set(G.clientX,G.clientY),m.subVectors(d,u).multiplyScalar(n.rotateSpeed);const Q=n.domElement;_(2*Math.PI*m.x/Q.clientHeight),C(2*Math.PI*m.y/Q.clientHeight),u.copy(d),n.update()}function U(G){x.set(G.clientX,G.clientY),b.subVectors(x,y),b.y>0?A(v()):b.y<0&&z(v()),y.copy(x),n.update()}function W(G){g.set(G.clientX,G.clientY),M.subVectors(g,p).multiplyScalar(n.panSpeed),D(M.x,M.y),p.copy(g),n.update()}function L(G){G.deltaY<0?z(v()):G.deltaY>0&&A(v()),n.update()}function X(G){let Q=!1;switch(G.code){case n.keys.UP:G.ctrlKey||G.metaKey||G.shiftKey?C(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):D(0,n.keyPanSpeed),Q=!0;break;case n.keys.BOTTOM:G.ctrlKey||G.metaKey||G.shiftKey?C(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):D(0,-n.keyPanSpeed),Q=!0;break;case n.keys.LEFT:G.ctrlKey||G.metaKey||G.shiftKey?_(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):D(n.keyPanSpeed,0),Q=!0;break;case n.keys.RIGHT:G.ctrlKey||G.metaKey||G.shiftKey?_(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):D(-n.keyPanSpeed,0),Q=!0;break}Q&&(G.preventDefault(),n.update())}function $(){if(w.length===1)u.set(w[0].pageX,w[0].pageY);else{const G=.5*(w[0].pageX+w[1].pageX),Q=.5*(w[0].pageY+w[1].pageY);u.set(G,Q)}}function B(){if(w.length===1)p.set(w[0].pageX,w[0].pageY);else{const G=.5*(w[0].pageX+w[1].pageX),Q=.5*(w[0].pageY+w[1].pageY);p.set(G,Q)}}function q(){const G=w[0].pageX-w[1].pageX,Q=w[0].pageY-w[1].pageY,yt=Math.sqrt(G*G+Q*Q);y.set(0,yt)}function Z(){n.enableZoom&&q(),n.enablePan&&B()}function Y(){n.enableZoom&&q(),n.enableRotate&&$()}function K(G){if(w.length==1)d.set(G.pageX,G.pageY);else{const yt=Et(G),vt=.5*(G.pageX+yt.x),At=.5*(G.pageY+yt.y);d.set(vt,At)}m.subVectors(d,u).multiplyScalar(n.rotateSpeed);const Q=n.domElement;_(2*Math.PI*m.x/Q.clientHeight),C(2*Math.PI*m.y/Q.clientHeight),u.copy(d)}function tt(G){if(w.length===1)g.set(G.pageX,G.pageY);else{const Q=Et(G),yt=.5*(G.pageX+Q.x),vt=.5*(G.pageY+Q.y);g.set(yt,vt)}M.subVectors(g,p).multiplyScalar(n.panSpeed),D(M.x,M.y),p.copy(g)}function ht(G){const Q=Et(G),yt=G.pageX-Q.x,vt=G.pageY-Q.y,At=Math.sqrt(yt*yt+vt*vt);x.set(0,At),b.set(0,Math.pow(x.y/y.y,n.zoomSpeed)),A(b.y),y.copy(x)}function J(G){n.enableZoom&&ht(G),n.enablePan&&tt(G)}function st(G){n.enableZoom&&ht(G),n.enableRotate&&K(G)}function ot(G){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(G.pointerId),n.domElement.addEventListener("pointermove",gt),n.domElement.addEventListener("pointerup",nt)),dt(G),G.pointerType==="touch"?k(G):xt(G))}function gt(G){n.enabled!==!1&&(G.pointerType==="touch"?I(G):_t(G))}function nt(G){mt(G),w.length===0&&(n.domElement.releasePointerCapture(G.pointerId),n.domElement.removeEventListener("pointermove",gt),n.domElement.removeEventListener("pointerup",nt)),n.dispatchEvent(Ml),r=i.NONE}function ft(G){mt(G)}function xt(G){let Q;switch(G.button){case 0:Q=n.mouseButtons.LEFT;break;case 1:Q=n.mouseButtons.MIDDLE;break;case 2:Q=n.mouseButtons.RIGHT;break;default:Q=-1}switch(Q){case ii.DOLLY:if(n.enableZoom===!1)return;H(G),r=i.DOLLY;break;case ii.ROTATE:if(G.ctrlKey||G.metaKey||G.shiftKey){if(n.enablePan===!1)return;V(G),r=i.PAN}else{if(n.enableRotate===!1)return;T(G),r=i.ROTATE}break;case ii.PAN:if(G.ctrlKey||G.metaKey||G.shiftKey){if(n.enableRotate===!1)return;T(G),r=i.ROTATE}else{if(n.enablePan===!1)return;V(G),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(qr)}function _t(G){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;R(G);break;case i.DOLLY:if(n.enableZoom===!1)return;U(G);break;case i.PAN:if(n.enablePan===!1)return;W(G);break}}function It(G){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(G.preventDefault(),n.dispatchEvent(qr),L(G),n.dispatchEvent(Ml))}function kt(G){n.enabled===!1||n.enablePan===!1||X(G)}function k(G){switch(Mt(G),w.length){case 1:switch(n.touches.ONE){case si.ROTATE:if(n.enableRotate===!1)return;$(),r=i.TOUCH_ROTATE;break;case si.PAN:if(n.enablePan===!1)return;B(),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case si.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Z(),r=i.TOUCH_DOLLY_PAN;break;case si.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Y(),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(qr)}function I(G){switch(Mt(G),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;K(G),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;tt(G),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;J(G),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;st(G),n.update();break;default:r=i.NONE}}function it(G){n.enabled!==!1&&G.preventDefault()}function dt(G){w.push(G)}function mt(G){delete E[G.pointerId];for(let Q=0;Q<w.length;Q++)if(w[Q].pointerId==G.pointerId){w.splice(Q,1);return}}function Mt(G){let Q=E[G.pointerId];Q===void 0&&(Q=new ut,E[G.pointerId]=Q),Q.set(G.pageX,G.pageY)}function Et(G){const Q=G.pointerId===w[0].pointerId?w[1]:w[0];return E[Q.pointerId]}n.domElement.addEventListener("contextmenu",it),n.domElement.addEventListener("pointerdown",ot),n.domElement.addEventListener("pointercancel",ft),n.domElement.addEventListener("wheel",It,{passive:!1}),this.update()}}class j0 extends hc{constructor(){super();const t=new Ke;t.deleteAttribute("uv");const e=new Ei({side:Pe}),n=new Ei,i=new Mc(16777215,5,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Jt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Jt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Jt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const h=new Jt(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);const c=new Jt(t,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);const f=new Jt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const u=new Jt(t,vi(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const d=new Jt(t,vi(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const m=new Jt(t,vi(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const p=new Jt(t,vi(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const g=new Jt(t,vi(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const M=new Jt(t,vi(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function vi(s){const t=new ps;return t.color.setScalar(s),t}class $0{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Z0=new Ao(-1,1,1,-1,0,1),Go=new ye;Go.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3));Go.setAttribute("uv",new Qt([0,2,0,0,2,0],2));class yc{constructor(t){this._mesh=new Jt(Go,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Z0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Y0{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}dot4(t,e,n,i,r){return t[0]*e+t[1]*n+t[2]*i+t[3]*r}noise(t,e){let n,i,r;const a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),h=Math.floor(e+o),c=(3-Math.sqrt(3))/6,f=(l+h)*c,u=l-f,d=h-f,m=t-u,p=e-d;let g,M;m>p?(g=1,M=0):(g=0,M=1);const y=m-g+c,x=p-M+c,b=m-1+2*c,w=p-1+2*c,E=l&255,S=h&255,v=this.perm[E+this.perm[S]]%12,_=this.perm[E+g+this.perm[S+M]]%12,C=this.perm[E+1+this.perm[S+1]]%12;let N=.5-m*m-p*p;N<0?n=0:(N*=N,n=N*N*this.dot(this.grad3[v],m,p));let P=.5-y*y-x*x;P<0?i=0:(P*=P,i=P*P*this.dot(this.grad3[_],y,x));let D=.5-b*b-w*w;return D<0?r=0:(D*=D,r=D*D*this.dot(this.grad3[C],b,w)),70*(n+i+r)}noise3d(t,e,n){let i,r,a,o;const h=(t+e+n)*.3333333333333333,c=Math.floor(t+h),f=Math.floor(e+h),u=Math.floor(n+h),d=1/6,m=(c+f+u)*d,p=c-m,g=f-m,M=u-m,y=t-p,x=e-g,b=n-M;let w,E,S,v,_,C;y>=x?x>=b?(w=1,E=0,S=0,v=1,_=1,C=0):y>=b?(w=1,E=0,S=0,v=1,_=0,C=1):(w=0,E=0,S=1,v=1,_=0,C=1):x<b?(w=0,E=0,S=1,v=0,_=1,C=1):y<b?(w=0,E=1,S=0,v=0,_=1,C=1):(w=0,E=1,S=0,v=1,_=1,C=0);const N=y-w+d,P=x-E+d,D=b-S+d,A=y-v+2*d,z=x-_+2*d,T=b-C+2*d,H=y-1+3*d,V=x-1+3*d,R=b-1+3*d,U=c&255,W=f&255,L=u&255,X=this.perm[U+this.perm[W+this.perm[L]]]%12,$=this.perm[U+w+this.perm[W+E+this.perm[L+S]]]%12,B=this.perm[U+v+this.perm[W+_+this.perm[L+C]]]%12,q=this.perm[U+1+this.perm[W+1+this.perm[L+1]]]%12;let Z=.6-y*y-x*x-b*b;Z<0?i=0:(Z*=Z,i=Z*Z*this.dot3(this.grad3[X],y,x,b));let Y=.6-N*N-P*P-D*D;Y<0?r=0:(Y*=Y,r=Y*Y*this.dot3(this.grad3[$],N,P,D));let K=.6-A*A-z*z-T*T;K<0?a=0:(K*=K,a=K*K*this.dot3(this.grad3[B],A,z,T));let tt=.6-H*H-V*V-R*R;return tt<0?o=0:(tt*=tt,o=tt*tt*this.dot3(this.grad3[q],H,V,R)),32*(i+r+a+o)}noise4d(t,e,n,i){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let c,f,u,d,m;const p=(t+e+n+i)*l,g=Math.floor(t+p),M=Math.floor(e+p),y=Math.floor(n+p),x=Math.floor(i+p),b=(g+M+y+x)*h,w=g-b,E=M-b,S=y-b,v=x-b,_=t-w,C=e-E,N=n-S,P=i-v,D=_>C?32:0,A=_>N?16:0,z=C>N?8:0,T=_>P?4:0,H=C>P?2:0,V=N>P?1:0,R=D+A+z+T+H+V,U=a[R][0]>=3?1:0,W=a[R][1]>=3?1:0,L=a[R][2]>=3?1:0,X=a[R][3]>=3?1:0,$=a[R][0]>=2?1:0,B=a[R][1]>=2?1:0,q=a[R][2]>=2?1:0,Z=a[R][3]>=2?1:0,Y=a[R][0]>=1?1:0,K=a[R][1]>=1?1:0,tt=a[R][2]>=1?1:0,ht=a[R][3]>=1?1:0,J=_-U+h,st=C-W+h,ot=N-L+h,gt=P-X+h,nt=_-$+2*h,ft=C-B+2*h,xt=N-q+2*h,_t=P-Z+2*h,It=_-Y+3*h,kt=C-K+3*h,k=N-tt+3*h,I=P-ht+3*h,it=_-1+4*h,dt=C-1+4*h,mt=N-1+4*h,Mt=P-1+4*h,Et=g&255,G=M&255,Q=y&255,yt=x&255,vt=o[Et+o[G+o[Q+o[yt]]]]%32,At=o[Et+U+o[G+W+o[Q+L+o[yt+X]]]]%32,Ct=o[Et+$+o[G+B+o[Q+q+o[yt+Z]]]]%32,Pt=o[Et+Y+o[G+K+o[Q+tt+o[yt+ht]]]]%32,Bt=o[Et+1+o[G+1+o[Q+1+o[yt+1]]]]%32;let Ot=.6-_*_-C*C-N*N-P*P;Ot<0?c=0:(Ot*=Ot,c=Ot*Ot*this.dot4(r[vt],_,C,N,P));let Wt=.6-J*J-st*st-ot*ot-gt*gt;Wt<0?f=0:(Wt*=Wt,f=Wt*Wt*this.dot4(r[At],J,st,ot,gt));let j=.6-nt*nt-ft*ft-xt*xt-_t*_t;j<0?u=0:(j*=j,u=j*j*this.dot4(r[Ct],nt,ft,xt,_t));let at=.6-It*It-kt*kt-k*k-I*I;at<0?d=0:(at*=at,d=at*at*this.dot4(r[Pt],It,kt,k,I));let pt=.6-it*it-dt*dt-mt*mt-Mt*Mt;return pt<0?m=0:(pt*=pt,m=pt*pt*this.dot4(r[Bt],it,dt,mt,Mt)),27*(c+f+u+d+m)}}const Vs={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new ut},cameraProjectionMatrix:{value:new Kt},cameraInverseProjectionMatrix:{value:new Kt},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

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

		}`},Hs={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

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

		}`},Ws={uniforms:{tDiffuse:{value:null},resolution:{value:new ut}},vertexShader:`varying vec2 vUv;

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

		}`},jr={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class xn extends $0{constructor(t,e,n,i){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=e,this.scene=t,this.kernelRadius=8,this.kernelSize=32,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=new Map,this.generateSampleKernel(),this.generateRandomKernelRotations();const r=new cc;r.format=Jn,r.type=jn,this.beautyRenderTarget=new Xe(this.width,this.height),this.normalRenderTarget=new Xe(this.width,this.height,{minFilter:ce,magFilter:ce,depthTexture:r}),this.ssaoRenderTarget=new Xe(this.width,this.height),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new We({defines:Object.assign({},Vs.defines),uniforms:Zi.clone(Vs.uniforms),vertexShader:Vs.vertexShader,fragmentShader:Vs.fragmentShader,blending:_e}),this.ssaoMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new D0,this.normalMaterial.blending=_e,this.blurMaterial=new We({defines:Object.assign({},Ws.defines),uniforms:Zi.clone(Ws.uniforms),vertexShader:Ws.vertexShader,fragmentShader:Ws.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new We({defines:Object.assign({},Hs.defines),uniforms:Zi.clone(Hs.uniforms),vertexShader:Hs.vertexShader,fragmentShader:Hs.fragmentShader,blending:_e}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new We({uniforms:Zi.clone(jr.uniforms),vertexShader:jr.vertexShader,fragmentShader:jr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Mo,blendDst:$s,blendEquation:vn,blendSrcAlpha:Bl,blendDstAlpha:$s,blendEquationAlpha:vn}),this.fsQuad=new yc(null),this.originalClearColor=new Ht}dispose(){this.beautyRenderTarget.dispose(),this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(t,e){switch(t.capabilities.isWebGL2===!1&&(this.noiseTexture.format=Xl),t.setRenderTarget(this.beautyRenderTarget),t.clear(),t.render(this.scene,this.camera),this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this.renderPass(t,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(t,this.blurMaterial,this.blurRenderTarget),this.output){case xn.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Beauty:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Depth:this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case xn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=_e,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=_o,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}renderPass(t,e,n,i,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,e,n,i,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,r=e.clearAlpha||r,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,e){this.width=t,this.height=e,this.beautyRenderTarget.setSize(t,e),this.ssaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.blurRenderTarget.setSize(t,e),this.ssaoMaterial.uniforms.resolution.value.set(t,e),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(t,e)}generateSampleKernel(){const t=this.kernelSize,e=this.kernel;for(let n=0;n<t;n++){const i=new F;i.x=Math.random()*2-1,i.y=Math.random()*2-1,i.z=Math.random(),i.normalize();let r=n/t;r=so.lerp(.1,1,r*r),i.multiplyScalar(r),e.push(i)}}generateRandomKernelRotations(){const n=new Y0,i=4*4,r=new Float32Array(i);for(let a=0;a<i;a++){const o=Math.random()*2-1,l=Math.random()*2-1,h=0;r[a]=n.noise3d(o,l,h)}this.noiseTexture=new uc(r,4,4,ql,Pn),this.noiseTexture.wrapS=In,this.noiseTexture.wrapT=In,this.noiseTexture.needsUpdate=!0}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){const i=e.get(n);n.visible=i}),e.clear()}}xn.OUTPUT={Default:0,SSAO:1,Blur:2,Beauty:3,Depth:4,Normal:5};const bc=(s=0)=>{const t=s*Math.PI/180;return[Math.sin(t),-Math.cos(t)]};let Dt=Math.random;function J0(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const wc=s=>{const t=new uc(new Uint8Array([s,s,s,255]),1,1);return t.needsUpdate=!0,t},Sc=wc(255);Sc.encoding=Zt;const K0=wc(128),yl=new WeakMap,Ne={planks:1101,siding:1102,plaster:1103,ground:1104,concrete:1105,woodBoards:1106,tile:1107,plankBump:1108,plankRough:1109,cloth:1110,grain:1111},bl=1/(8*.303);class Wn{constructor(t){Rt(this,"lib",{});Rt(this,"sidingTex");Rt(this,"sidingMats",new Map);Rt(this,"custom",new Map);Rt(this,"plankTex");Rt(this,"plasterBump");Rt(this,"plankBump");Rt(this,"plankRough");Rt(this,"clothBump");Rt(this,"grainTex");Rt(this,"variantMats",new Map);Rt(this,"photo",null);Rt(this,"tileSet");Rt(this,"plankMats",new Set);Rt(this,"defaults",new Map);Rt(this,"accentMat");this.renderer=t;const e=Wn.std;this.plankTex=this.canvasTex(1024,1024,Q0,Ne.planks),this.plankTex.repeat.set(bl,bl),this.plankBump=this.linearTex(1024,1024,tg,Ne.plankBump),this.plankRough=this.linearTex(512,512,eg,Ne.plankRough),this.clothBump=this.linearTex(1024,1024,ig,Ne.cloth),this.clothBump.repeat.set(1/wl,1/wl),this.grainTex=this.canvasTex(256,1024,Sl,Ne.grain),this.loadPhotoTextures(),this.sidingTex=this.canvasTex(64,8,og,Ne.siding);const n=this.plasterBump=this.noiseTex(256,110,150,40,Ne.plaster);this.tileSet={color:this.canvasTex(1024,1024,sg,Ne.tile),bump:this.linearTex(1024,1024,rg,Ne.tile)},n.encoding=an,n.repeat.set(3,3);const i=this.noiseTex(256,218,255,120,Ne.ground);i.repeat.set(20,20);const r=this.noiseTex(256,228,255,80,Ne.concrete);r.repeat.set(2,2);const a=this.canvasTex(256,256,ag,Ne.woodBoards);Object.assign(this.lib,{ext:e(13882835),lining:e(15987180,{roughness:.9,envMapIntensity:.4,bumpMap:this.clothBump,bumpScale:Bn}),floor:this.floorMaterial(12556908,.42),tread:e(11766108,{roughness:.6,map:this.plankTex}),ceil:e(16184817,{roughness:.95}),whiteBoard:e(16184817,{roughness:.95}),roof:e(3948097,{roughness:.6}),found:e(9342860,{map:r}),glass:new Ei({color:10468556,transparent:!0,opacity:.22,roughness:.02,metalness:.25,envMapIntensity:2.2,depthWrite:!1}),frame:e(14606301,{roughness:.5}),frosted:new Ei({color:13622752,transparent:!0,opacity:.45,roughness:.55,metalness:.1,depthWrite:!1}),door:e(6965812,{roughness:.55,map:this.grainTex}),steel:e(3026995,{roughness:.45,metalness:.3}),flatSteel:e(2303015,{roughness:.45,metalness:.35}),white:e(16053490,{roughness:.3}),lamp:new ps({color:16774884}),rug:e(12169635,{roughness:1}),cushion:e(9211782),wood:e(12886650,{roughness:.55,map:this.canvasTex(256,1024,(o,l,h)=>{Sl(o,l,h),o.fillStyle="rgba(255,255,255,0.7)",o.fillRect(0,0,l,h)},Ne.grain)}),upholstery:e(9276035,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),upholsteryDark:e(8091761,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),woodExt:e(16777215,{map:a,roughness:.75}),fabric:e(11117722,{roughness:.95,bumpMap:this.clothBump,bumpScale:Bn*2}),bed:e(15921386,{roughness:.9,bumpMap:this.clothBump,bumpScale:Bn}),black:e(1908256,{roughness:.4}),tile:e(14868182,{roughness:.38}),alu:e(13224909,{roughness:.4,metalness:.4}),concrete:e(11119270,{roughness:.95,map:r}),grass:e(9085548,{roughness:1,map:i}),gravel:e(11770746,{roughness:1,map:i}),asphalt:e(4540493,{roughness:.95,map:i}),road:e(5593181,{roughness:.95,map:i}),leaf:e(6984783),trunk:e(7032633),stainless:e(9409173,{roughness:.25,metalness:.6})}),this.useTile(this.lib.tile)}floorMaterial(t,e){const n=new R0({color:t,map:this.plankTex,bumpMap:this.plankBump,bumpScale:.0016,roughnessMap:this.plankRough,roughness:Math.min(1,e*1.25),clearcoat:.35,clearcoatRoughness:.22,envMapIntensity:.75});return this.plankMats.add(n),this.photo&&this.usePhotoWood(n),n}loadPhotoTextures(){const t=new O0,e="./textures/",n=(i,r)=>t.loadAsync(e+i).then(a=>(a.wrapS=a.wrapT=In,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),a.encoding=r?Zt:an,a));Promise.all([n("tex-wood-color.jpg",!0),n("tex-wood-normal.jpg",!1),n("tex-wood-rough.jpg",!1)]).then(([i,r,a])=>{i.repeat.set(1/3.6,1/3.6),this.photo={woodColor:i,woodNormal:r,woodRough:a},this.plankMats.forEach(o=>this.usePhotoWood(o))}).catch(i=>console.warn("写真の質感を読み込めなかったので、計算で作った模様を使います",i))}usePhotoWood(t){const e=this.photo;Object.assign(t,{map:e.woodColor,normalMap:e.woodNormal,roughnessMap:e.woodRough,bumpMap:null}),t.normalScale.set(.6,.6),t.needsUpdate=!0}useTile(t,e=.3,n=.3){const i=r=>{const a=r.clone();return a.needsUpdate=!0,a.repeat.set(1/(4*e),1/(4*n)),a};Object.assign(t,{map:i(this.tileSet.color),bumpMap:i(this.tileSet.bump),bumpScale:ng,normalMap:null,roughnessMap:null}),t.needsUpdate=!0}evenOut(t){var i,r,a,o;const e=t;if(e.type!=="MeshStandardMaterial"||e.transparent||e.normalMap||e.roughnessMap)return;const n=`${(i=e.map)==null?void 0:i.uuid}|${(r=e.bumpMap)==null?void 0:r.uuid}`;if(e.bumpMap||(e.bumpMap=K0),!e.map||e.map.userData.blank){let l=yl.get(e);l||yl.set(e,l=Sc.clone()),l.userData.blank=!0;for(const h of["repeat","offset","center"])l[h].copy(e.bumpMap[h]);l.rotation=e.bumpMap.rotation,l.wrapS=e.bumpMap.wrapS,l.wrapT=e.bumpMap.wrapT,e.map=l}`${(a=e.map)==null?void 0:a.uuid}|${(o=e.bumpMap)==null?void 0:o.uuid}`!==n&&(e.needsUpdate=!0)}static std(t,e={}){return new Ei(Object.assign({color:t,roughness:.85,metalness:0,envMapIntensity:.3},e))}get(t,e="white"){if(t==null)return this.lib[e];if(typeof t=="string"){const r=this.lib[t];return r||console.warn("未登録の材質:",t),r??this.lib[e]}const n=JSON.stringify(t);let i=this.custom.get(n);return i||(i=Wn.std(t.color,{roughness:t.roughness??.85,metalness:t.metalness??0,side:t.side==="double"?Mn:Sn}),this.custom.set(n,i)),i}siding(t){const e=Math.round(t*20)/20;let n=this.sidingMats.get(e);if(!n){const i=this.sidingTex.clone();i.needsUpdate=!0,i.repeat.set(Math.max(1,e/.42),1),n=Wn.std(this.lib.ext.color.getHex(),{map:i,bumpMap:i,bumpScale:.012,roughness:.55}),this.sidingMats.set(e,n)}return n}sidingWorld(){let t=this.sidingMats.get(-1);if(!t){const e=this.sidingTex.clone();e.needsUpdate=!0,e.wrapS=e.wrapT=In,e.repeat.set(1/.42,1),t=Wn.std(this.lib.ext.color.getHex(),{map:e,bumpMap:e,bumpScale:.012,roughness:.55}),this.sidingMats.set(-1,t)}return t}setCeilingColor(t){this.lib.ceil.color.set(t)}setRoofColor(t){this.lib.roof.color.set(t)}accent(){return this.accentMat||(this.accentMat=this.sidingWorld().clone()),this.accentMat}setAccentColor(t){this.accent().color.set(t)}setExteriorColor(t){this.lib.ext.color.set(t),this.sidingMats.forEach(e=>e.color.set(t))}variantMaterial(t,e){let n=this.variantMats.get(t);return n||(n=e.pattern==="planks"?this.floorMaterial($r(e.color).getHex(),e.roughness??.45):Wn.std($r(e.color).getHex(),{roughness:e.roughness??.6,envMapIntensity:.5}),this.dress(n,e),this.variantMats.set(t,n)),n}resetLibrary(){for(const[t,e]of this.defaults){const n=this.lib[t];n.color.setHex(e.color),n.roughness=e.roughness,n.bumpMap=e.bumpMap,n.map=e.map,n.needsUpdate=!0,this.evenOut(n)}}applyToLibrary(t,e){const n=this.lib[t];this.defaults.has(t)||this.defaults.set(t,{color:n.color.getHex(),roughness:n.roughness,bumpMap:n.bumpMap,map:n.map}),n.color.copy($r(e.color)),n.roughness=e.roughness??n.roughness,t==="lining"&&(n.bumpMap=e.pattern==="cloth"?this.clothBump:null,n.bumpScale=Bn,n.normalMap=null),t==="door"&&(n.map=e.pattern==="woodgrain"?this.grainTex:null),n.needsUpdate=!0,this.evenOut(n)}dress(t,e){if(e.pattern!=="planks")if(e.pattern==="tile"){const[n,i]=e.size??[.3,.3];this.useTile(t,n,i)}else e.pattern==="cloth"?(t.bumpMap=this.clothBump,t.bumpScale=Bn):e.pattern==="woodgrain"&&(t.map=this.grainTex)}setFloorColor(t){this.lib.floor.color.set(t)}canvasTex(t,e,n,i){const r=document.createElement("canvas");r.width=t,r.height=e,Dt=J0(i),n(r.getContext("2d"),t,e),Dt=Math.random;const a=new Ro(r);return a.wrapS=a.wrapT=In,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),a.encoding=Zt,a}linearTex(t,e,n,i){const r=this.canvasTex(t,e,n,i);return r.encoding=an,r}noiseTex(t,e,n,i,r){return this.canvasTex(t,t,(a,o,l)=>{const h=a.createImageData(o,l);for(let c=0;c<o*l;c++){const f=e+Dt()*(n-e);h.data[c*4]=h.data[c*4+1]=h.data[c*4+2]=f,h.data[c*4+3]=255}a.putImageData(h,0,0);for(let c=0;c<i;c++){const f=Dt()*o,u=Dt()*l,d=8+Dt()*o/6,m=Dt()<.5,p=a.createRadialGradient(f,u,0,f,u,d);p.addColorStop(0,m?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"),p.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=p,a.fillRect(f-d,u-d,d*2,d*2)}},r)}}function Q0(s){for(let n=0;n<8;n++){let i=-(n*346%800);for(;i<1024;){const r=520+(n*194+i)%360,a=196+Math.floor(Dt()*44);s.fillStyle=`rgb(${a},${a},${a})`,s.fillRect(i,n*128,r,128);for(let o=0;o<26;o++){const l=n*128+4+Dt()*120,h=.03+Dt()*.07;s.strokeStyle=`rgba(60,40,20,${h})`,s.lineWidth=.6+Dt()*1.6,s.beginPath(),s.moveTo(i,l);for(let c=0;c<=r;c+=40)s.lineTo(i+c,l+Math.sin((c+o*37)/(60+o*3))*2.2);s.stroke()}s.fillStyle="rgba(0,0,0,.2)",s.fillRect(i,n*128,3,128),i+=r}s.fillStyle="rgba(0,0,0,.22)",s.fillRect(0,n*128,1024,3)}}function $r(s){return new Ht(s).convertSRGBToLinear()}function Tc(s){for(let n=0;n<8;n++){let i=-(n*346%800);for(;i<1024;){const r=520+(n*194+i)%360;s(i,n*128,r,n),i+=r}}}function tg(s){s.fillStyle="rgb(200,200,200)",s.fillRect(0,0,1024,1024),Tc((t,e,n)=>{for(let i=0;i<18;i++){const r=e+6+Dt()*116;s.strokeStyle=`rgba(0,0,0,${.05+Dt()*.08})`,s.lineWidth=.8+Dt()*1.5,s.beginPath(),s.moveTo(t,r);for(let a=0;a<=n;a+=40)s.lineTo(t+a,r+Math.sin((a+i*41)/(55+i*4))*2);s.stroke()}s.fillStyle="rgb(70,70,70)",s.fillRect(t,e,3,128),s.fillRect(t,e,n,3)})}function eg(s,t,e){const n=t/1024;s.scale(n,n),Tc((i,r,a)=>{const o=175+Math.floor(Dt()*55);s.fillStyle=`rgb(${o},${o},${o})`,s.fillRect(i,r,a,128);for(let l=0;l<10;l++)s.fillStyle=`rgba(255,255,255,${.04+Dt()*.06})`,s.fillRect(i,r+Dt()*128,a,1+Dt()*2)})}const wl=.3,Bn=9e-4,ng=.0035;function ig(s,t,e){s.fillStyle="rgb(128,128,128)",s.fillRect(0,0,t,e);const n=3;for(let i=0;i<e;i+=n)s.fillStyle=`rgba(255,255,255,${.05+Dt()*.1})`,s.fillRect(0,i,t,1+(Dt()<.15?1:0));for(let i=0;i<t;i+=n)s.fillStyle=`rgba(0,0,0,${.04+Dt()*.09})`,s.fillRect(i,0,1+(Dt()<.15?1:0),e);for(let i=0;i<2600;i++){const r=Dt()*t,a=Dt()*e,o=4+Dt()*18,l=Dt()<.5;s.fillStyle=Dt()<.5?`rgba(255,255,255,${.06+Dt()*.1})`:`rgba(0,0,0,${.06+Dt()*.1})`,s.fillRect(r,a,l?o:1.5,l?1.5:o)}for(let i=0;i<40;i++){const r=Dt()*t,a=Dt()*e,o=40+Dt()*160,l=s.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,Dt()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.05)"),l.addColorStop(1,"rgba(128,128,128,0)"),s.fillStyle=l,s.fillRect(r-o,a-o,o*2,o*2)}}function sg(s,t,e){const i=t/4,r=3;s.fillStyle="rgb(196,194,190)",s.fillRect(0,0,t,e);for(let a=0;a<4;a++)for(let o=0;o<4;o++){const l=o*i+r/2,h=a*i+r/2,c=i-r,f=238+Math.floor((Dt()-.5)*10);s.save(),s.beginPath(),s.rect(l,h,c,c),s.clip(),s.fillStyle=`rgb(${f},${f-1},${f-3})`,s.fillRect(l,h,c,c);for(let u=0;u<14;u++){const d=l+Dt()*c,m=h+Dt()*c,p=20+Dt()*90,g=s.createRadialGradient(d,m,0,d,m,p);g.addColorStop(0,Dt()<.6?"rgba(120,112,100,.045)":"rgba(255,255,255,.07)"),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.fillRect(d-p,m-p,p*2,p*2)}for(let u=0;u<500;u++)s.fillStyle=Dt()<.5?`rgba(90,85,78,${.05+Dt()*.1})`:`rgba(255,255,255,${.1+Dt()*.15})`,s.fillRect(l+Dt()*c,h+Dt()*c,1+Dt()*1.5,1+Dt()*1.5);s.strokeStyle="rgba(0,0,0,.08)",s.lineWidth=2,s.strokeRect(l+1,h+1,c-2,c-2),s.restore()}}function rg(s,t,e){const i=t/4,r=3,a=4;s.fillStyle="rgb(40,40,40)",s.fillRect(0,0,t,e);for(let o=0;o<4;o++)for(let l=0;l<4;l++){const h=l*i+r/2,c=o*i+r/2,f=i-r;for(let u=0;u<=a;u++){const d=Math.round(120+135*u/a);s.fillStyle=`rgb(${d},${d},${d})`,s.fillRect(h+u,c+u,f-2*u,f-2*u)}}}function Sl(s,t,e){s.fillStyle="rgb(225,225,225)",s.fillRect(0,0,t,e);for(let n=0;n<70;n++){const i=Dt()*t,r=2+Dt()*6,a=80+Dt()*160;s.strokeStyle=`rgba(60,40,25,${.05+Dt()*.12})`,s.lineWidth=.6+Dt()*2.2,s.beginPath();for(let o=0;o<=e;o+=16)s.lineTo(i+Math.sin(o/a+n)*r,o);s.stroke()}}function og(s,t,e){s.fillStyle="#fff",s.fillRect(0,0,t,e),s.fillStyle="rgba(0,0,0,.22)",s.fillRect(0,0,3,e),s.fillStyle="rgba(255,255,255,1)",s.fillRect(3,0,2,e),s.fillStyle="rgba(0,0,0,.05)",s.fillRect(32,0,1,e)}function ag(s){for(let t=0;t<8;t++){const e=120+Math.floor(Dt()*40);s.fillStyle=`rgb(${e+60},${e+20},${e-20})`,s.fillRect(0,t*32,256,32),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(0,t*32,256,2),s.fillStyle="rgba(0,0,0,.06)";for(let n=0;n<6;n++)s.fillRect(0,t*32+5+n*4+Dt()*3,256,1)}}const Vi=new F;function Ve(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Vi.copy(t),Vi[n]=0,Vi.normalize();const h=.5*a/(a+o),c=1-Vi.angleTo(s)/l;return Math.sign(Vi[e])===1?c*h:o/(a+o)+h+h*(1-c)}class lg extends Ke{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new F,l=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=c.length/6,m=new F,p=.5/i;for(let g=0,M=0;g<c.length;g+=3,M+=2)switch(o.fromArray(c,g),l.copy(o),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),c[g+0]=h.x*Math.sign(o.x)+l.x*r,c[g+1]=h.y*Math.sign(o.y)+l.y*r,c[g+2]=h.z*Math.sign(o.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:m.set(1,0,0),u[M+0]=Ve(m,l,"z","y",r,n),u[M+1]=1-Ve(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),u[M+0]=1-Ve(m,l,"z","y",r,n),u[M+1]=1-Ve(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),u[M+0]=1-Ve(m,l,"x","z",r,t),u[M+1]=Ve(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[M+0]=1-Ve(m,l,"x","z",r,t),u[M+1]=1-Ve(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[M+0]=1-Ve(m,l,"x","y",r,t),u[M+1]=1-Ve(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),u[M+0]=Ve(m,l,"x","y",r,t),u[M+1]=1-Ve(m,l,"y","x",r,e);break}}}class cg{constructor(t,e){Rt(this,"root",new Ze);Rt(this,"doors",[]);Rt(this,"layers",new Map);Rt(this,"labelGroups",new Map);Rt(this,"pieces",new Map);Rt(this,"elev",new Map);this.model=t,this.M=e,t.levels.forEach(n=>this.elev.set(n.id,n.elevation)),t.layers.forEach(n=>this.layer(n.id))}build(){var e,n,i,r,a;const t=this.model;return t.slabs.forEach(o=>this.slab(o)),t.walls.forEach(o=>this.wall(o)),(e=t.profileWalls)==null||e.forEach(o=>this.profileWall(o)),(n=t.stairs)==null||n.forEach(o=>this.flight(o)),(i=t.rails)==null||i.forEach(o=>this.rail(o)),(r=t.primitives)==null||r.forEach(o=>this.primitive(o)),(a=t.lights)==null||a.forEach(o=>{const l=new Mc(o.color??16769728,o.intensity,o.distance??8,o.decay??1.8);l.position.set(o.at[0],this.y(o.level)+o.at[1],o.at[2]),(o.layer?this.layer(o.layer):this.root).add(l)}),this.makeLabels(),this}makeLabels(){this.labelGroups.forEach(t=>t.clear());for(const t of this.model.rooms){const e=this.model.levels.find(i=>i.id===t.level);if(!e)continue;let n=this.labelGroups.get(t.level);n||(n=new Ze,n.visible=!1,this.labelGroups.set(t.level,n),this.root.add(n)),t.name&&n.add(fg(t.name,t.sub??"",t.label[0],t.label[1],e.elevation+2.6,t.labelSize??1.2))}}layer(t){let e=this.layers.get(t);return e||(e=new Ze,e.name=t,this.layers.set(t,e),this.root.add(e)),e}y(t){return t?this.elev.get(t)??0:0}mesh(t,e,n,i=!0){const r=new Jt(e,n);return r.castShadow=i,r.receiveShadow=!0,t.add(r),r}boxR(t,e,n,i,r,a,o,l,h=!0){const c=this.mesh(t,new Ke(Math.abs(n-e),Math.abs(r-i),Math.abs(o-a)),l,h);return c.position.set((e+n)/2,(i+r)/2,(a+o)/2),c}plate(t,e,n,i,r,a){const o=new F(...e),l=new F(...n),h=l.clone().sub(o),c=h.length();h.normalize();const f=new F(h.x,0,h.z).normalize(),u=new F(-f.z,0,f.x),d=new F().crossVectors(u,h).normalize(),m=this.mesh(t,new Ke(c,i,r),a);return m.quaternion.setFromRotationMatrix(new Kt().makeBasis(h,d,u)),m.position.copy(o.add(l).multiplyScalar(.5).sub(d.multiplyScalar(i/2))),m}slab(t){const e=ug(t.polygon,t.holes),n=new ns(e,{depth:t.thickness,bevelEnabled:!1});n.rotateX(-Math.PI/2);const i=this.mesh(this.layer(t.layer),n,this.M.get(t.material));i.position.y=this.y(t.level)+t.y,t.tag&&(i.userData={tag:t.tag,tagLabel:t.tagLabel??t.tag})}wallFrame(t,e,n,i){const r=n[0]-e[0],a=n[1]-e[1],o=new Ze;return o.position.set(e[0],i,e[1]),o.rotation.y=-Math.atan2(a,r),this.layer(t).add(o),{g:o,L:Math.hypot(r,a)}}wall(t){const e=this.y(t.level)+(t.base??0),{g:n,L:i}=this.wallFrame(t.layer,t.a,t.b,e),r=t.thickness,a=t.height,o=t.inside??0,l=t.liningHeight??a,h=t.kind==="ext",c=this.M.sidingWorld(),f=w=>t.material?this.M.get(t.material):h?c:this.M.lib.lining,u=t.b[0]-t.a[0],d=t.b[1]-t.a[1],m=Math.hypot(u,d)||1,p=Math.abs(u)>=Math.abs(d),g=t.extendEnds??h?r/2:0,M=(w,E,S,v,_,C,N)=>{const P=new Ke(S,v,_);if(N===this.M.lib.lining&&hg(P,S,v,_),N===c){const A=P.attributes.position,z=P.attributes.uv;for(let T=0;T<A.count;T++){const H=w+A.getX(T),V=p?t.a[0]+u/m*H:t.a[1]+d/m*H;z.setXY(T,V,e+E+v/2+A.getY(T))}z.needsUpdate=!0}const D=this.mesh(n,P,N);return D.position.set(w,E+v/2,C),N===c&&(D.userData.face=Hi(t.a,t.b)),D},y=(w,E,S,v)=>{if(E-w<.002||v<.002)return;const _=(w+E)/2,C=E-w;if(M(_,S,C,v,r,0,f()),o){const N=Math.min(v,l-S);N>.002&&M(_,S,C,N,.012,o*(r/2+.006),this.M.lib.lining)}},x=(t.openings??[]).slice().sort((w,E)=>w.from-E.from);let b=-g;for(const w of x){y(b,w.from,0,a),w.sill>0&&y(w.from,w.to,0,w.sill),w.type==="arch"?this.archHead(n,w,a,r,t.material):y(w.from,w.to,w.head,a-w.head);const E=(w.from+w.to)/2,S=w.to-w.from,v=Math.max(0,w.sill),_=w.head-v;w.type==="window"?this.windowShape(M,w,E,v,S,_,r,o):w.type==="door"&&this.doorShape(M,w,v,S,_,r,n),b=w.to}y(b,i+g,0,a)}windowShape(t,e,n,i,r,a,o,l){const h=t(n,i,r,a,.02,0,this.M.lib.glass);h.castShadow=!1;const c=.05,f=o*.55,u=this.M.lib.frame,d=e.style??"";t(n,i,r,c,f,0,u),t(n,i+a-c,r,c,f,0,u),t(e.from+c/2,i,c,a,f,0,u),t(e.to-c/2,i,c,a,f,0,u),(e.bars??[]).forEach(g=>t(n,g,r,.05,f,0,u));const m=.035,p=(g,M,y)=>{const x=(g+M)/2,b=M-g;t(x,i+c,b-2*c,m,.03,.02,u),t(x,i+a-c-m,b-2*c,m,.03,.02,u),t(g+c+m/2,i+c,m,a-2*c,.03,.02,u),t(M-c-m/2,i+c,m,a-2*c,.03,.02,u);const w=y?e.hinge==="p2"?g+c+.06:M-c-.06:x,E=y?i+Math.min(a/2,1)-.06:i+c+.02;t(w,E,y?.02:.12,y?.12:.02,.03,l?l*.05:.05,this.M.lib.stainless)};d==="window_fix"||(d==="window_vertical"||d==="window_horizontal"?p(e.from,e.to,d==="window_vertical"):d==="window_vertical_fix"&&e.split!=null&&e.split>e.from+.15&&e.split<e.to-.15?(t(e.split,i,.045,a,f,0,u),e.hinge==="p2"?p(e.split,e.to,!0):p(e.from,e.split,!0)):d==="window_vertical_fix"||d==="window_horizontal_fix"?d==="window_vertical_fix"?t(e.from+r/3,i,.045,a,f,0,u):t(n,i+a/3,r,.045,f,0,u):r>.6&&(t(n-.02,i,m,a,.025,.012,u),t(n+.02,i,m,a,.025,-.012,u))),l&&t(n,i-.02,r+.06,.03,o+.08,-l*.04,u)}glassDoor(t,e,n,i,r){var d;const a=(e.from+e.to)/2,o=r-.01,l=.035,h=this.M.lib.alu,c=.035,f=t(a,n+l,i-2*l,o-2*l,.012,0,e.glassDoor?this.M.lib.glass:this.M.lib.frosted);f.castShadow=!1,t(a,n,i,l,c,0,h),t(a,n+o-l,i,l,c,0,h),t(e.from+l/2,n,l,o,c,0,h),t(e.to-l/2,n,l,o,c,0,h),(d=e.style)!=null&&d.startsWith("folding")&&t(a,n,l*.7,o,c,0,h);const u=e.hinge==="p2"?e.from+.09:e.to-.09;for(const m of[c/2+.015,-.0325])t(u,n+.85,.02,.3,.015,m,this.M.lib.stainless)}leaf(t,e,n,i){const r=t.children.length;i();const a=new Ze;a.position.set(e,0,0);for(const o of t.children.slice(r))o.position.x-=e,a.add(o);a.userData.door=n,t.add(a),this.doors.push(a)}doorShape(t,e,n,i,r,a,o){if(e.glass||e.glassDoor)return this.glassDoor(t,e,n,i,r);const l=e.hinge!=="p2",h=e.from+i/2,c=n+1,f=(S,v,_)=>this.leaf(o,S,{kind:"swing",dir:v,cx:h,cy:c,...e.swingTo?{swingTo:e.swingTo}:{}},_),u=l?e.from+.01:e.to-.01,d=l?1:-1;if(e.style==="shutter"){const S=e.from+i/2,v=this.M.lib.alu;t(S,n,i-.02,r-.01,.04,0,v);for(let _=.25;_<r-.1;_+=.25)for(const C of[.021,-.021])t(S,n+_,i-.02,.008,.002,C,this.M.lib.steel);t(S,n,i-.02,.05,.06,0,this.M.lib.steel);return}if(e.exterior){const S=e.from+i/2,v=this.M.lib.frame,_=e.hinge!=="p2"?e.to-.1:e.from+.1;f(u,d,()=>{if(t(S,n,i-.02,r-.01,.05,0,v),!e.storage){const C=t(S,n+.75,Math.max(.12,i*.3),Math.max(.3,r-1),.056,0,this.M.lib.glass);C.castShadow=!1}for(const C of[.05,-.05])t(_,n+.95,.03,.22,.02,C,this.M.lib.stainless)});return}const m=e.style??"swing",p=this.M.get(e.material,"door"),g=this.M.lib.stainless,M=this.M.lib.black,y=r-.01,x=.04,b=S=>{if(e.closet){for(const v of[x/2+.012,-.032])t(S,n+.95,.03,.03,.024,v,g);return}for(const v of[x/2+.02,-.04])t(S,n+.95,.12,.02,.02,v,g)},w=(S,v)=>t(S,n+.75,.025,.3,.012,v,M),E=(S,v,_)=>{const C=(i-.02+_*(S-1))/S;for(let N=0;N<S;N++){const P=e.from+.01+N*(C-_),D=(N%2===0?1:-1)*v,A=()=>{t(P+C/2,n,C,y,x,D,p),w(N%2===0?P+C-.08:P+.08,D+(D>=0?x/2+.006:-.026000000000000002))};N===1?this.leaf(o,0,{kind:"slide",dir:-1,dist:C-_,cx:h,cy:c},A):A()}};if(m==="double_swing"||m==="parent_child"||m==="entrance_parent_child"){const S=m==="double_swing"?.5:.65,v=e.from+.01+(i-.02)*(l?S:1-S);f(e.from+.01,1,()=>{t((e.from+.01+v)/2,n,v-e.from-.015,y,x,0,p),b(v-.08)}),f(e.to-.01,-1,()=>{t((v+e.to-.01)/2,n,e.to-.01-v-.005,y,x,0,p),b(v+.08)})}else if(m==="sliding_in_wall"||m==="sliding_outset"){const S=m==="sliding_outset"?a/2+x/2+.01:0;this.leaf(o,0,{kind:"slide",dir:-d,dist:i-.12,cx:h,cy:c},()=>{t(e.from+i/2,n,i-.02,y,x,S,p),w(l?e.to-.08:e.from+.08,S+x/2+.006),w(l?e.to-.08:e.from+.08,S-x/2-.006)})}else if(m==="sliding_2"||m==="sliding_double")E(2,.022,.03);else if(m==="sliding_3")E(3,.022,.03);else if(m.startsWith("folding")){const S=Number(m.split("_")[1])||2,v=(i-.02)/S;this.leaf(o,u,{kind:"fold",dir:d,cx:h,cy:c},()=>{for(let _=0;_<S;_++)t(e.from+.01+v*(_+.5),n,v-.006,y,x,_%2*.012,p);t(l?e.to-.06:e.from+.06,n+.9,.02,.15,.02,x/2+.02,g)})}else f(u,d,()=>{t(e.from+i/2,n,i-.02,y,m.startsWith("entrance")?.06:x,0,p),b(l?e.to-.08:e.from+.08)})}archHead(t,e,n,i,r){const a=Math.min(e.radius??.25,(e.to-e.from)/2,e.head),o=new Ys([new ut(e.from,e.head-a),new ut(e.from,n),new ut(e.to,n),new ut(e.to,e.head-a)]);o.absarc(e.to-a,e.head-a,a,0,Math.PI/2,!1),o.lineTo(e.from+a,e.head),o.absarc(e.from+a,e.head-a,a,Math.PI/2,Math.PI,!1);const l=new ns(o,{depth:i,bevelEnabled:!1,curveSegments:16}),h=this.mesh(t,l,r?this.M.get(r):this.M.lib.lining);h.position.z=-i/2}profileWall(t){const{g:e}=this.wallFrame(t.layer,t.a,t.b,this.y(t.level)+(t.base??0)),n=new Ys(t.profile.map(([a,o])=>new ut(a,o))),i=new ns(n,{depth:t.thickness,bevelEnabled:!1}),r=this.mesh(e,i,t.material?this.M.get(t.material):this.M.lib.lining);r.position.z=-t.thickness/2}flight(t){const e=this.layer(t.layer),n=this.y(t.level)+t.bottom,i=(t.end-t.start)/t.treads,r=Math.sign(i),a=t.dir.endsWith("x"),o=t.treadThickness??.035,l=t.nosing??.02,h=this.M.get(t.treadMaterial,"tread"),[c,f]=t.across,u=(M,y,x)=>a?[M,y,x]:[x,y,M],d=(M,y,x,b)=>{const[w,E]=[Math.min(M,y),Math.max(M,y)];a?this.boxR(e,w,E,x,b,c,f,h):this.boxR(e,c,f,x,b,w,E,h)};for(let M=1;M<=t.treads;M++){const y=n+t.rise*M;d(t.start+i*(M-1)-r*l,t.start+i*M,y-o,y)}const m=M=>n+t.rise*(M-t.start)/i,p=t.start-r*(t.stringerStartExtend??0),g=t.end+r*(t.stringerEndExtend??0);(t.stringers??[]).forEach(M=>this.plate(e,u(p,m(p)+.03,M),u(g,m(g)+.03,M),.24,.012,this.M.lib.flatSteel))}rail(t){const e=this.layer(t.layer),n=this.y(t.level),i=t.height??.85,r=t.pitch??.11,a=new F(t.from[0],n+t.from[1],t.from[2]),o=new F(t.to[0],n+t.to[1],t.to[2]),l=this.M.lib.flatSteel;if(t.wall){const u=this.M.lib.trunk,d=a.distanceTo(o),m=this.mesh(e,new Ti(.017,.017,d,16),u);m.position.set((a.x+o.x)/2,(a.y+o.y)/2+.8,(a.z+o.z)/2),m.quaternion.setFromUnitVectors(new F(0,1,0),o.clone().sub(a).normalize());const p=Math.max(2,Math.round(Math.hypot(o.x-a.x,o.z-a.z)/.9)+1);for(let g=0;g<p;g++){const M=a.clone().lerp(o,.08+.84*g/(p-1));this.boxR(e,M.x-.008,M.x+.008,M.y+.8-.06,M.y+.8-.015,M.z-.008,M.z+.008,l,!1)}return}this.plate(e,[a.x,a.y+i,a.z],[o.x,o.y+i,o.z],.012,.04,l);const h=Math.hypot(o.x-a.x,o.z-a.z),c=Math.max(1,Math.round(h/r));for(let f=0;f<=c;f++){const u=a.clone().lerp(o,f/c);this.boxR(e,u.x-.006,u.x+.006,u.y,u.y+i,u.z-.006,u.z+.006,l)}}piece(t,e){var i;let n=this.pieces.get(e);if(!n){const r=(i=this.model.pieces)==null?void 0:i.find(h=>h.id===e),[a,o]=(r==null?void 0:r.at)??[0,0];n=new Ze,n.name=e,n.userData.home=new F(a,0,o),n.position.set(a,0,o);const l=new Ze;l.position.set(-a,0,-o),n.add(l),this.layer(t).add(n),this.pieces.set(e,n)}return n.children[0]}primitive(t){const e=t.piece?this.piece(t.layer,t.piece):this.layer(t.layer),n="level"in t?this.y(t.level):0;switch(t.type){case"box":{const[i,r,a,o,l,h]=t.box,c=t.material==="siding"?this.M.siding(Math.max(Math.abs(r-i),Math.abs(h-l))):this.M.get(t.material);if(t.radius){const f=Math.abs(r-i),u=Math.abs(o-a),d=Math.abs(h-l),m=Math.min(t.radius,Math.min(f,u,d)/2-5e-4);this.mesh(e,m>5e-4?new lg(f,u,d,3,m):new Ke(f,u,d),c,t.shadow??!0).position.set((i+r)/2,n+(a+o)/2,(l+h)/2)}else this.boxR(e,i,r,n+a,n+o,l,h,c,t.shadow??!0);if(t.material==="siding"){const f=e.children[e.children.length-1],u=(i+r)/2,d=(l+h)/2;f.userData.face=Math.abs(r-i)>=Math.abs(h-l)?Hi([0,d],[1,d]):Hi([u,0],[u,1])}break}case"cylinder":{this.mesh(e,new Ti(t.radius,t.radius,t.height,40),this.M.get(t.material)).position.set(t.at[0],n+t.at[1],t.at[2]);break}case"cone":{this.mesh(e,new ko(t.radius,t.height,28,1,t.open??!1),this.M.get(t.material),!1).position.set(t.at[0],n+t.at[1],t.at[2]);break}case"sphere":{const i=this.mesh(e,new Fo(t.radius,16,12),this.M.get(t.material),!1);i.position.set(t.at[0],n+t.at[1],t.at[2]),t.tag&&(i.userData.tag=t.tag);break}case"downlight":{this.mesh(e,new Ti(.055,.055,.012,20),this.M.lib.lamp,!1).position.set(t.at[0],n+t.at[1]-.006,t.at[2]);break}case"tree":{const[i,r]=t.at,a=t.scale;this.boxR(e,i-.06*a,i+.06*a,0,2.2*a,r-.06*a,r+.06*a,this.M.lib.trunk),this.mesh(e,new Oo(.9*a,1),this.M.lib.leaf).position.set(i,2.7*a,r);break}case"plate":this.plate(e,[t.from[0],n+t.from[1],t.from[2]],[t.to[0],n+t.to[1],t.to[2]],t.thickness,t.width,this.M.get(t.material));break;case"mesh":{const i=new ye;i.setAttribute("position",new Qt(t.triangles.flatMap(([a,o,l])=>[a,n+o,l]),3)),t.uv&&i.setAttribute("uv",new Qt(t.triangles.flatMap(([a,o,l])=>[t.uv==="x"?a:l,n+o]),2)),i.computeVertexNormals();const r=this.mesh(e,i,t.material==="siding"?this.M.sidingWorld():this.M.get(t.material),!1);if(r.receiveShadow=!0,t.material==="siding"&&t.uv){const[a,,o]=t.triangles[0];r.userData.face=t.uv==="x"?Hi([0,o],[1,o]):Hi([a,0],[a,1])}break}}}}function Hi(s,t){let e=t[0]-s[0],n=t[1]-s[1];const i=Math.hypot(e,n)||1;e/=i,n/=i,(n<-1e-6||Math.abs(n)<=1e-6&&e<0)&&(e=-e,n=-n);const r=Math.round(Math.atan2(n,e)*180/Math.PI)%180,a=Math.round((e*s[1]-n*s[0])*20);return`${r}:${a}`}function hg(s,t,e,n){const i=s.attributes.uv,r=[[n,e],[n,e],[t,n],[t,n],[t,e],[t,e]];for(let a=0;a<6;a++)for(let o=0;o<4;o++){const l=a*4+o;i.setXY(l,i.getX(l)*r[a][0],i.getY(l)*r[a][1])}i.needsUpdate=!0}function ug(s,t=[]){const e=new Ys(s.map(n=>new ut(n[0],-n[1])));return t.forEach(n=>e.holes.push(new ao(n.map(i=>new ut(i[0],-i[1]))))),e}function fg(s,t,e,n,i,r){const a=document.createElement("canvas");a.width=512,a.height=256;const o=a.getContext("2d");o.textAlign="center",o.textBaseline="middle";const l='700 84px "Zen Kaku Gothic New", "Hiragino Sans", sans-serif',h='500 54px "IBM Plex Mono", monospace';o.font=l;const c=o.measureText(s).width;o.font=h;const f=t?o.measureText(t).width:0,u=Math.min(500,Math.max(c,f)+60),d=t?200:130;o.fillStyle="rgba(255,255,255,.88)",o.beginPath(),o.roundRect?o.roundRect((512-u)/2,(256-d)/2,u,d,20):o.rect((512-u)/2,(256-d)/2,u,d),o.fill(),o.fillStyle="#2a2824",o.font=l,o.fillText(s,256,t?100:128),t&&(o.font=h,o.fillStyle="#5b2a22",o.fillText(t,256,172));const m=new Ro(a);m.encoding=Zt,m.anisotropy=8;const p=new Jt(new nr(r,r/2),new ps({map:m,transparent:!0,depthWrite:!1}));return p.rotation.x=-Math.PI/2,p.position.set(e,i,n),p.renderOrder=5,p}function dg(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ye;let h=0;for(let c=0;c<s.length;++c){const f=s[c];let u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0;const f=[];for(let u=0;u<s.length;++u){const d=s[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+c);c+=s[u].attributes.position.count}l.setIndex(f)}for(const c in r){const f=Tl(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in a){const f=a[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){const d=[];for(let p=0;p<a[c].length;++p)d.push(a[c][p][u]);const m=Tl(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function Tl(s){let t,e,n,i=0;for(let o=0;o<s.length;++o){const l=s[o];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;i+=l.array.length}const r=new t(i);let a=0;for(let o=0;o<s.length;++o)r.set(s[o].array,a),a+=s[o].array.length;return new Ae(r,e,n)}function jx(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let a=0;const o=Object.keys(s.attributes),l={},h={},c=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let g=0,M=o.length;g<M;g++){const y=o[g],x=s.attributes[y];l[y]=new Ae(new x.array.constructor(x.count*x.itemSize),x.itemSize,x.normalized);const b=s.morphAttributes[y];b&&(h[y]=new Ae(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized))}const d=Math.log10(1/t),m=Math.pow(10,d);for(let g=0;g<r;g++){const M=n?n.getX(g):g;let y="";for(let x=0,b=o.length;x<b;x++){const w=o[x],E=s.getAttribute(w),S=E.itemSize;for(let v=0;v<S;v++)y+=`${~~(E[f[v]](M)*m)},`}if(y in e)c.push(e[y]);else{for(let x=0,b=o.length;x<b;x++){const w=o[x],E=s.getAttribute(w),S=s.morphAttributes[w],v=E.itemSize,_=l[w],C=h[w];for(let N=0;N<v;N++){const P=f[N],D=u[N];if(_[D](a,E[P](M)),S)for(let A=0,z=S.length;A<z;A++)C[A][D](a,S[A][P](M))}}e[y]=a,c.push(a),a++}}const p=s.clone();for(const g in s.attributes){const M=l[g];if(p.setAttribute(g,new Ae(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),g in h)for(let y=0;y<h[g].length;y++){const x=h[g][y];p.morphAttributes[g][y]=new Ae(x.array.slice(0,a*x.itemSize),x.itemSize,x.normalized)}}return p.setIndex(c),p}function pg(s,t=new Set){var i;s.updateMatrixWorld(!0);let e=0,n=0;for(const r of[...s.children]){if(t.has(r))continue;const a=r.matrixWorld.clone().invert(),o=new Map;r.traverse(l=>{const h=l;if(!h.isMesh||(e++,Object.keys(h.userData).length||Array.isArray(h.material)||!h.visible||t.has(h.parent)))return;const c=h.geometry,f=h.material;if(Object.keys(c.morphAttributes).length)return;const u=[f.uuid,h.castShadow,h.receiveShadow,h.renderOrder,Object.keys(c.attributes).sort().join(",")].join("|"),d=o.get(u)??[];d.push(h),o.set(u,d)});for(const l of o.values()){if(l.length<2)continue;const h=l.map(u=>{const d=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();return d.applyMatrix4(a.clone().multiply(u.matrixWorld)),d.clearGroups(),d}),c=dg(h,!1);if(h.forEach(u=>u.dispose()),!c)continue;const f=new Jt(c,l[0].material);f.castShadow=l[0].castShadow,f.receiveShadow=l[0].receiveShadow,f.renderOrder=l[0].renderOrder,f.name="merged";for(const u of l)(i=u.parent)==null||i.remove(u),u.geometry.dispose();r.add(f)}}return s.traverse(r=>r.isMesh?n++:0),{before:e,after:n}}const is={radius:.35,edge:.15,passSill:.35,low:.5,high:1.2};function mg(s){const t=[];for(const e of s){const n=e.base??0;if(n+e.height<is.low||n>is.high)continue;const i=e.b[0]-e.a[0],r=e.b[1]-e.a[1],a=Math.hypot(i,r);if(a<1e-6)continue;const o=c=>[e.a[0]+i/a*c,e.a[1]+r/a*c],l=(e.openings??[]).filter(c=>c.type!=="window"&&c.sill<=is.passSill).map(c=>[Math.max(0,c.from),Math.min(a,c.to)]).filter(([c,f])=>f>c).sort((c,f)=>c[0]-f[0]);let h=0;for(const[c,f]of l)c>h&&t.push({a:o(h),b:o(c),half:e.thickness/2}),h=Math.max(h,f);a>h&&t.push({a:o(h),b:o(a),half:e.thickness/2})}return t}function gg(s,{a:t,b:e,half:n}){const i=e[0]-t[0],r=e[1]-t[1],a=i*i+r*r,o=a?((s[0]-t[0])*i+(s[1]-t[1])*r)/a:0,l=Math.max(0,Math.min(1,o)),h=Math.hypot(s[0]-(t[0]+i*l),s[1]-(t[1]+r*l));return n+(o===l?is.radius:is.edge)-h}function El(s,t){let e=0;for(const n of t)e=Math.max(e,gg(s,n));return e}function xg(s,t,e){const n=El(t,s),i=r=>{const a=El(r,s);return a<=0||a<n-1e-9};for(const r of[e,[e[0],t[1]],[t[0],e[1]]])if(i(r))return r;return t}function vg(s,t){const e=[...s].sort((n,i)=>n.elevation-i.elevation);return e.filter(n=>n.elevation<=t-.8).pop()??e[0]}const Wi={normal:68,wide:100,wheelRate:.0012,pinchRate:.01},_g=1.5,Xi={near:1.5,height:1.2,time:.6,angle:1.5,fold:.85};var Ol;class $x{constructor(t){Rt(this,"renderer");Rt(this,"scene",new hc);Rt(this,"camera",new Oe(45,1,.08,120));Rt(this,"controls");Rt(this,"materials");Rt(this,"builder");Rt(this,"model");Rt(this,"onViewChange");Rt(this,"anim",null);Rt(this,"ready",!1);Rt(this,"hq");Rt(this,"last",performance.now());Rt(this,"reduce",((Ol=window.matchMedia)==null?void 0:Ol.call(window,"(prefers-reduced-motion: reduce)").matches)??!1);Rt(this,"sun");Rt(this,"walking",!1);Rt(this,"grab",!1);Rt(this,"walls",new Map);Rt(this,"walkFov",Wi.normal);Rt(this,"issueMarkers",!0);Rt(this,"keys",new Set);Rt(this,"stick",null);Rt(this,"ray",new V0);Rt(this,"override",null);Rt(this,"ssao",null);Rt(this,"aoTarget",null);Rt(this,"aoQuad",null);Rt(this,"dirty",2);Rt(this,"aoPending",!1);Rt(this,"lastDraw",0);Rt(this,"rising",null);Rt(this,"mergeInfo",{before:0,after:0});Rt(this,"inset",0);Rt(this,"cover",0);this.host=t;const e=Math.min(window.innerWidth,window.innerHeight)<600;this.hq=!e;const n=this.renderer=new Lo({antialias:!0});n.shadowMap.enabled=!0,n.shadowMap.type=vo,n.outputEncoding=Zt,n.toneMapping=Vl,n.toneMappingExposure=.86,t.prepend(n.domElement),this.scene.background=Mg();try{const r=new ro(n);this.scene.environment=r.fromScene(new j0,.04).texture}catch{}this.scene.fog=new Po(14673900,35,95),this.scene.add(new F0(15266040,9075816,.32));const i=this.sun=new G0(16773596,1.35);i.position.set(-6,22,18),i.target.position.set(3.5,0,5),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),n.shadowMap.autoUpdate=!1;for(const r of["pointerdown","wheel"])n.domElement.addEventListener(r,()=>this.rising&&this.finishAnimation(),{capture:!0,passive:!0});Object.assign(i.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:70}),i.shadow.bias=-8e-4,i.shadow.normalBias=.015,this.scene.add(i,i.target),this.controls=new q0(this.camera,n.domElement),this.controls.enableDamping=!1,this.controls.addEventListener("change",()=>this.invalidate()),this.materials=new Wn(n),this.setupAO(),this.setupWalk(n.domElement),new ResizeObserver(()=>this.resize()).observe(t),this.applyQuality(),requestAnimationFrame(r=>this.loop(r))}get grabLook(){return this.grab}set grabLook(t){this.grab=t,this.walking&&(this.controls.rotateSpeed=t?-.35:.35)}load(t){var e;this.walls.clear(),this.rising=null,this.builder&&(this.scene.remove(this.builder.root),this.builder.root.traverse(n=>{var i;return(i=n.geometry)==null?void 0:i.dispose()})),this.model=t,this.builder=new cg(t,this.materials).build(),this.mergeInfo=pg(this.builder.root,new Set([...this.builder.labelGroups.values(),...this.builder.doors,...[...this.builder.pieces.values()].map(n=>n.children[0])])),this.scene.add(this.builder.root),this.updateShadows(),(e=document.fonts)==null||e.ready.then(()=>{var n;return(n=this.builder)==null?void 0:n.makeLabels()}),this.showIssueMarkers(this.issueMarkers),this.fitSun(),this.ready=!1,t.views[0]&&this.setView(t.views[0].id),this.warmUp()}warmUp(){const t=this.renderer;this.scene.traverse(r=>{const a=r.material;if(a)for(const o of Array.isArray(a)?a:[a])this.materials.evenOut(o)}),t.compile(this.scene,this.camera);const e=this.ssao;if(!this.hq||!(e!=null&&e.normalMaterial))return;const n=t.getRenderTarget(),i=[];try{t.setRenderTarget(e.normalRenderTarget),t.compile(this.scene,this.camera),this.scene.traverse(r=>{const a=r;a.isMesh&&(i.push([a,a.material]),a.material=e.normalMaterial)}),t.compile(this.scene,this.camera)}finally{for(const[r,a]of i)r.material=a;t.setRenderTarget(n)}}rebuild(t,e){const n=this.camera.position.clone(),i=this.controls.target.clone();this.load(t),this.ready=!1,e&&this.setView(e),this.camera.position.copy(n),this.controls.target.copy(i),this.controls.update(),this.invalidate()}rise(t=1.4){if(!this.builder||this.walking||this.reduce)return;this.finishAnimation();const e=this.camera.position.clone(),n=this.controls.target,i=e.distanceTo(n)*1.15,r=new F(n.x,n.y+i,n.z+i*.04);this.rising={t:0,length:t,from:r,to:e},this.builder.root.scale.y=.001,this.camera.position.copy(r),this.controls.update(),this.invalidate()}stepRise(t){const e=this.rising;if(!e||!this.builder)return!1;e.t=Math.min(1,e.t+t/e.length);const n=e.t<.5?4*e.t**3:1-Math.pow(-2*e.t+2,3)/2;return this.builder.root.scale.y=Math.max(.001,n),this.camera.position.lerpVectors(e.from,e.to,n),this.renderer.shadowMap.needsUpdate=!0,e.t>=1&&(this.rising=null),!0}setView(t){var a,o;const e=(a=this.model)==null?void 0:a.views.find(l=>l.id===t);if(!e||!this.builder)return;this.rising&&this.finishAnimation(),this.builder.layers.forEach((l,h)=>l.visible=!(e.hide??[]).includes(h)),this.updateShadows(),this.builder.labelGroups.forEach((l,h)=>l.visible=e.labels===h);const n=new F(...e.pos);let i;const r=this.controls;if(this.walking=!!e.look,e.look){const l=new F(...e.look).sub(n).normalize();i=n.clone().add(l.multiplyScalar(.01)),Object.assign(r,{enableZoom:!1,enablePan:!1,rotateSpeed:this.grabLook?-.35:.35,minDistance:0,maxDistance:1/0,minPolarAngle:.15,maxPolarAngle:Math.PI-.15}),this.camera.fov=this.walkFov}else i=new F(...e.target??[0,0,0]),this.camera.aspect<1&&n.sub(i).multiplyScalar(1/this.camera.aspect).add(i),Object.assign(r,{enableZoom:!0,enablePan:!0,rotateSpeed:.9,minDistance:3,maxDistance:60,minPolarAngle:0,maxPolarAngle:Math.PI/2+.05}),this.camera.fov=45;this.camera.updateProjectionMatrix(),this.reduce||!this.ready?(this.camera.position.copy(n),r.target.copy(i),this.ready=!0,this.anim=null):this.anim={t:0,p0:this.camera.position.clone(),t0:r.target.clone(),p1:n,t1:i},(o=this.onViewChange)==null||o.call(this,e)}get highQuality(){return this.hq}set highQuality(t){this.hq=t,this.applyQuality()}invalidate(t=2){this.dirty=Math.max(this.dirty,t)}updateShadows(){this.renderer.shadowMap.needsUpdate=!0,this.invalidate()}applyQuality(){const t=window.devicePixelRatio||1;this.renderer.setPixelRatio(this.hq?Math.min(t,2):Math.min(t,1)),this.resize(),this.updateShadows()}resize(){const t=this.host.clientWidth,e=this.host.clientHeight;if(!(!t||!e)){if(this.renderer.setSize(t,e,!1),this.ssao){const n=this.renderer.getPixelRatio(),i=Math.round(t*n),r=Math.round(e*n);this.ssao.setSize(i,r),this.ssao.beautyRenderTarget.setSize(1,1),this.aoTarget.setSize(i,r)}this.camera.aspect=t/e,this.applyInset(t,e),this.camera.updateProjectionMatrix(),this.applyCover(),this.builder&&this.renderer.render(this.scene,this.camera),this.invalidate()}}setInset(t){Math.abs(t-this.inset)<.5||(this.inset=t,this.applyInset(this.host.clientWidth,this.host.clientHeight),this.camera.updateProjectionMatrix(),this.invalidate())}applyInset(t,e){const n=e-this.inset;this.inset>0&&t&&n>50?(this.camera.aspect=t/n,this.camera.setViewOffset(t,n,0,0,t,e)):(this.camera.aspect=t/e,this.camera.clearViewOffset())}setCover(t){Math.abs(t-this.cover)<.5||(this.cover=t,this.applyCover(),this.invalidate())}applyCover(){const t=this.renderer,e=this.host.clientWidth,n=this.host.clientHeight,i=this.override?0:Math.min(this.cover,n-1);i>0&&e&&n?(t.setScissor(0,i,e,n-i),t.setScissorTest(!0)):t.setScissorTest(!1)}snapshot(t=1200,e=800,n="image/jpeg"){const i=this.renderer,r=new ut;i.getSize(r);const a=i.getPixelRatio();i.setPixelRatio(1),i.setScissorTest(!1),i.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.clearViewOffset(),this.camera.updateProjectionMatrix(),this.controls.update(),i.render(this.scene,this.camera);const o=i.domElement.toDataURL(n,.9);return i.setPixelRatio(a),i.setSize(r.x,r.y,!1),this.camera.aspect=r.x/r.y,this.applyInset(r.x,r.y),this.camera.updateProjectionMatrix(),this.applyCover(),o}finishAnimation(){this.rising&&this.builder&&(this.builder.root.scale.y=1,this.camera.position.copy(this.rising.to),this.rising=null,this.controls.update(),this.updateShadows(),this.invalidate()),this.anim&&(this.camera.position.copy(this.anim.p1),this.controls.target.copy(this.anim.t1),this.anim=null)}setRenderOverride(t){this.override=t,this.applyCover(),this.invalidate()}loop(t){if(this.override){this.last=t,this.override(),requestAnimationFrame(h=>this.loop(h));return}const e=Math.min(.1,(t-this.last)/1e3);this.last=t;const n=this.anim;if(n){n.t=Math.min(1,n.t+e/.35);const h=n.t<.5?2*n.t*n.t:1-Math.pow(-2*n.t+2,2)/2;this.camera.position.lerpVectors(n.p0,n.p1,h),this.controls.target.lerpVectors(n.t0,n.t1,h),n.t>=1&&(this.anim=null)}const i=this.stepRise(e),r=this.walking&&!n?this.walkStep(e):!1,a=this.stepDoors(e),o=this.controls.update();!!n||i||r||a||o||this.dirty>0?(this.renderer.render(this.scene,this.camera),this.hq&&this.ssao&&this.renderAO(),this.dirty>0&&this.dirty--,this.lastDraw=t):(this.aoPending||t-this.lastDraw>1e3)&&(this.renderer.render(this.scene,this.camera),this.hq&&this.ssao&&this.renderAO(),this.aoPending=!1,this.lastDraw=t),requestAnimationFrame(h=>this.loop(h))}setupAO(){try{const t=this.renderer;if(!t.capabilities.isWebGL2)return;const e=t.getSize(new ut),n=Math.max(1,e.x),i=Math.max(1,e.y),r=new xn(this.scene,this.camera,n,i);Object.assign(r,{kernelRadius:.45,minDistance:4e-4,maxDistance:.012,output:2}),r.beautyRenderTarget.setSize(1,1),this.ssao=r,this.aoTarget=new Xe(n,i),this.aoQuad=new yc(new We({uniforms:{tAO:{value:this.aoTarget.texture},strength:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:["uniform sampler2D tAO;","uniform float strength;","varying vec2 vUv;","void main() {","  float ao = texture2D(tAO, vUv).r;","  gl_FragColor = vec4(vec3(mix(1.0, ao, strength)), 1.0);","}"].join(`
`),blending:_o,blendEquation:vn,blendSrc:Mo,blendDst:$s,depthTest:!1,depthWrite:!1,toneMapped:!1}))}catch(t){console.warn("部屋の隅の陰（SSAO）が使えないため、通常の描き方にします",t),this.ssao=null}}renderAO(){const t=this.renderer;this.ssao.render(t,this.aoTarget,this.aoTarget,0,!1),t.setRenderTarget(null);const n=t.autoClear;t.autoClear=!1,this.aoQuad.render(t),t.autoClear=n}applyAt(t,e,n,i,r){if(!this.builder)return{ok:!1,reason:"間取りが開かれていません"};const a=this.hitAt(t,e);if(!a)return{ok:!1,reason:"建物の上に落としてください"};const o=a.object,l=this.materials.lib;if(n==="floor"||n==="wetFloor"){const h=o.userData.tag;return h!=null&&h.startsWith("floor:")?(this.applyToTarget(h,i,r),{ok:!0,target:h,label:`${o.userData.tagLabel} の床`}):{ok:!1,reason:"床材は、部屋の床の上に落としてください"}}return n==="wallcloth"?o.material!==l.lining?{ok:!1,reason:"クロスは、室内の壁に落としてください"}:(this.applyToTarget("house:wallcloth",i,r),{ok:!0,target:"house:wallcloth",label:"家全体のクロス"}):n==="door"?o.material!==l.door?{ok:!1,reason:"建具は、室内のドアに落としてください"}:(this.applyToTarget("house:door",i,r),{ok:!0,target:"house:door",label:"家全体の室内建具"}):{ok:!1,reason:"この建材は、まだ 3D に当てられません（形の置き換えと一緒に、あとの段階で対応）"}}faceAt(t,e){var n;return((n=this.hitAt(t,e))==null?void 0:n.object.userData.face)??null}setAccent(t,e){var i;this.materials.setAccentColor(e);const n=this.materials.accent();(i=this.builder)==null||i.root.traverse(r=>{const a=r.userData.face;if(!a)return;const o=r;r.userData.extMat||(r.userData.extMat=o.material),o.material=t.has(a)?n:r.userData.extMat}),this.invalidate()}applyToTarget(t,e,n){var i;if(this.invalidate(),t.startsWith("floor:")){const r=this.materials.variantMaterial(e,n);(i=this.builder)==null||i.root.traverse(a=>{if(a.userData.tag!==t)return;const o=a;a.userData.origMat||(a.userData.origMat=o.material),o.material=r})}else t==="house:wallcloth"?this.materials.applyToLibrary("lining",n):t==="house:door"&&this.materials.applyToLibrary("door",n)}cameraState(t){const e=n=>Math.round(n*1e3)/1e3;return{pos:this.camera.position.toArray().map(e),target:this.controls.target.toArray().map(e),fov:this.camera.fov,viewId:t}}flyTo(t){t.viewId&&this.setView(t.viewId),this.finishAnimation(),this.camera.fov=t.fov,this.camera.updateProjectionMatrix(),this.anim={t:0,p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:new F(...t.pos),t1:new F(...t.target)},this.reduce&&this.finishAnimation()}setRay(t,e){const n=this.renderer.domElement.getBoundingClientRect();this.camera.updateMatrixWorld(),this.ray.setFromCamera(new ut((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.camera)}hitAt(t,e,n=!1){return this.builder?(this.setRay(t,e),this.ray.intersectObject(this.builder.root,!0).find(i=>{const r=i.object,a=r.material;return!r.isMesh||!Xs(r)?!1:a.transparent?n&&a.type!=="MeshBasicMaterial":!0})??null):null}pieceAt(t,e){var a;if(!((a=this.builder)!=null&&a.pieces.size))return null;this.setRay(t,e);const n=[...this.builder.pieces.values()].filter(o=>o.visible&&Xs(o)),i=this.ray.intersectObjects(n,!0)[0];let r=(i==null?void 0:i.object)??null;for(;r&&!this.builder.pieces.has(r.name);)r=r.parent;return(r==null?void 0:r.name)??null}floorPointAt(t,e,n){var a,o;const i=((o=(a=this.model)==null?void 0:a.levels.find(l=>l.id===n))==null?void 0:o.elevation)??0;this.setRay(t,e);const r=this.ray.ray.intersectPlane(new Ln(new F(0,1,0),-i),new F);return r?new ut(r.x,r.z):null}pieceState(t){var n;const e=(n=this.builder)==null?void 0:n.pieces.get(t);return e?{x:e.position.x,z:e.position.z,rot:Math.round(so.radToDeg(-e.rotation.y)*10)/10,hidden:!e.visible,home:e.userData.home.clone()}:null}setPiece(t,e){var i;const n=(i=this.builder)==null?void 0:i.pieces.get(t);n&&(e.x!=null&&(n.position.x=e.x),e.z!=null&&(n.position.z=e.z),e.rot!=null&&(n.rotation.y=-so.degToRad(e.rot)),e.hidden!=null&&(n.visible=!e.hidden),this.updateShadows())}pieceOnScreen(t){var h,c,f,u,d;const e=(h=this.builder)==null?void 0:h.pieces.get(t),n=(f=(c=this.model)==null?void 0:c.pieces)==null?void 0:f.find(m=>m.id===t);if(!e||!n)return null;const i=((d=(u=this.model)==null?void 0:u.levels.find(m=>m.id===n.level))==null?void 0:d.elevation)??0,r=this.renderer.domElement.getBoundingClientRect();this.camera.updateMatrixWorld();const a=(m,p)=>{const g=new F(m,i,p).applyMatrix4(e.matrixWorld).project(this.camera);return[r.left+(g.x+1)/2*r.width,r.top+(1-g.y)/2*r.height]};e.updateMatrixWorld();const[o,l]=n.size;return{corners:[a(-o/2,-l/2),a(o/2,-l/2),a(o/2,l/2),a(-o/2,l/2)],center:a(0,0)}}showIssueMarkers(t){var e;this.issueMarkers=t,this.updateShadows(),(e=this.builder)==null||e.root.traverse(n=>{n.userData.tag==="issue"&&(n.visible=t)})}findFloorTarget(t){var n;let e=null;return(n=this.builder)==null||n.root.traverse(i=>{!e&&i.userData.tagLabel===t&&String(i.userData.tag).startsWith("floor:")&&(e=i.userData.tag)}),e}floorLabel(t){var n;let e="";return(n=this.builder)==null||n.root.traverse(i=>{!e&&i.userData.tag===t&&(e=String(i.userData.tagLabel??""))}),e}hasTarget(t){var n;if(t.startsWith("house:"))return!0;let e=!1;return(n=this.builder)==null||n.root.traverse(i=>e||(e=i.userData.tag===t)),e}resetMaterials(){var t;this.invalidate(),(t=this.builder)==null||t.root.traverse(e=>{e.userData.origMat&&(e.material=e.userData.origMat,delete e.userData.origMat)}),this.materials.resetLibrary()}setupWalk(t){const e=()=>{var r;return/INPUT|TEXTAREA|SELECT/.test(((r=document.activeElement)==null?void 0:r.tagName)??"")};window.addEventListener("keydown",r=>{if(!this.walking||e())return;const a=r.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(a)&&(this.keys.add(a),r.preventDefault())}),window.addEventListener("keyup",r=>this.keys.delete(r.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear()),t.addEventListener("wheel",r=>{this.walking&&(r.preventDefault(),this.setWalkFov(this.walkFov*Math.exp(r.deltaY*(r.ctrlKey?Wi.pinchRate:Wi.wheelRate))))},{passive:!1}),t.addEventListener("dblclick",r=>this.walkTo(r.clientX,r.clientY));let n=null,i=null;t.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&(i={x:r.clientX,y:r.clientY,t:r.timeStamp})}),t.addEventListener("pointerup",r=>{if(r.pointerType!=="touch"||!i)return;const a=Math.hypot(r.clientX-i.x,r.clientY-i.y)<10&&r.timeStamp-i.t<300;i=null,a&&(n&&r.timeStamp-n.t<350&&Math.hypot(r.clientX-n.x,r.clientY-n.y)<40?(n=null,this.walkTo(r.clientX,r.clientY)):n={x:r.clientX,y:r.clientY,t:r.timeStamp})})}get walkFovNow(){return this.walkFov}setWalkFov(t){this.walkFov=Math.min(Wi.wide,Math.max(Wi.normal,t)),!(!this.walking||this.camera.fov===this.walkFov)&&(this.camera.fov=this.walkFov,this.camera.updateProjectionMatrix(),this.dirty=Math.max(this.dirty,2))}walkTo(t,e){if(!this.walking||!this.builder)return;const n=this.renderer.domElement,i=n.getBoundingClientRect();this.camera.updateMatrixWorld(),this.ray.setFromCamera(new ut((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),this.camera);const r=this.ray.intersectObject(this.builder.root,!0).find(l=>{var h;return l.object.visible&&(((h=l.face)==null?void 0:h.normal.y)??0)>.5&&Xs(l.object)});if(!r)return;const a=this.controls.target.clone().sub(this.camera.position),o=new F(r.point.x,r.point.y+1.5,r.point.z);this.anim={t:0,p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:o,t1:o.clone().add(a)}}press(t,e){e&&this.walking?this.keys.add(t):this.keys.delete(t)}setStick(t){this.stick=this.walking?t:null}get isWalking(){return this.walking}followFloor(t){if(!this.builder)return;const e=this.camera.position,n=this.materials.lib,i=new Set([n.floor,n.tile,n.concrete,n.tread]);this.ray.set(e,new F(0,-1,0)),this.ray.far=2.6;const r=this.ray.intersectObject(this.builder.root,!0).find(h=>{var f;const c=h.object;return(((f=h.face)==null?void 0:f.normal.y)??0)>.5&&Xs(c)&&(String(c.userData.tag??"").startsWith("floor:")||i.has(c.material))});if(this.ray.far=1/0,!r)return;const a=r.point.y+_g,o=a-e.y;if(Math.abs(o)<.003||Math.abs(o)>1.2)return;const l=Math.sign(o)*Math.min(Math.abs(o),t*2.5);e.y+=l,this.controls.target.y+=l}stepDoors(t){var a;const e=(a=this.builder)==null?void 0:a.doors;if(!(e!=null&&e.length))return!1;const n=this.camera.position;let i=!1;for(const o of e){const l=o.userData.door;l.at||(o.parent.updateWorldMatrix(!0,!1),l.at=o.parent.localToWorld(new F(l.cx,l.cy,0)),l.base=o.position.x)}let r=null;if(this.walking){const o=this.controls.target.clone().sub(n);let l=1/0;for(const h of e){const c=h.userData.door.at,f=c.x-n.x,u=c.z-n.z,d=Math.hypot(f,u);if(d>=Xi.near||Math.abs(n.y-c.y)>=Xi.height)continue;const m=(f*o.x+u*o.z)/(d*Math.hypot(o.x,o.z)||1),p=d*(m>.3?1:2.5);p<l&&(l=p,r=h)}}for(const o of e){const l=o.userData.door,h=r==null?void 0:r.userData.door,c=r&&h&&o.parent===r.parent&&Math.abs(l.cx-h.cx)<.01?1:0,f=l.open??0;if(f===c)continue;f===0&&(l.side=l.swingTo?-l.swingTo:o.parent.worldToLocal(n.clone()).z>=0?1:-1),l.open=Math.min(1,Math.max(0,f+Math.sign(c-f)*(t/Xi.time)));const u=l.open*l.open*(3-2*l.open);l.kind==="swing"?o.rotation.y=l.dir*(l.side??1)*u*Xi.angle:l.kind==="slide"?o.position.x=l.base+l.dir*(l.dist??0)*u:o.scale.x=1-Xi.fold*u,i=!0}return i}walkStep(t){var d,m;if(!this.keys.size&&!this.stick)return!1;const e=this.keys,n=(e.has("w")||e.has("arrowup")?1:0)-(e.has("s")||e.has("arrowdown")?1:0)+(((d=this.stick)==null?void 0:d.f)??0),i=(e.has("d")?1:0)-(e.has("a")?1:0)+(((m=this.stick)==null?void 0:m.s)??0),r=(e.has("arrowleft")?1:0)-(e.has("arrowright")?1:0),a=this.camera.position,o=this.controls.target,l=o.clone().sub(a);r&&(l.applyAxisAngle(new F(0,1,0),r*t*1.4),o.copy(a).add(l));const h=new F(l.x,0,l.z).normalize(),c=new F(-h.z,0,h.x),f=h.multiplyScalar(n).add(c.multiplyScalar(i));if(f.lengthSq()===0)return!!r;f.normalize().multiplyScalar(1.4*t*Math.min(1,Math.hypot(n,i)));const u=this.model?vg(this.model.levels,a.y):void 0;if(u){let p=this.walls.get(u.id);p||this.walls.set(u.id,p=mg(this.model.walls.filter(y=>y.level===u.id)));const[g,M]=xg(p,[a.x,a.z],[a.x+f.x,a.z+f.z]);if(f.set(g-a.x,0,M-a.z),f.lengthSq()===0)return!!r}return a.add(f),o.add(f),this.followFloor(t),!0}setNorth(t,e){this.model&&(this.model.north=t,this.model.views=this.model.views.map(n=>e.find(i=>i.id===n.id)??n),this.fitSun(),this.invalidate())}fitSun(){var a;if(!this.builder)return;const t=new Ri;if(this.builder.layers.forEach((o,l)=>l!=="site"&&t.expandByObject(o)),t.isEmpty())return;const e=t.getCenter(new F),n=t.getSize(new F).length()/2+2;this.sun.target.position.copy(e);const[i,r]=bc((a=this.model)==null?void 0:a.north);this.sun.position.copy(e).add(new F(-.45*-r-.75*i,1,-.45*i-.75*r).normalize().multiplyScalar(n*2.2)),Object.assign(this.sun.shadow.camera,{left:-n,right:n,top:n,bottom:-n,near:.5,far:n*4.5}),this.sun.shadow.camera.updateProjectionMatrix()}}function Xs(s){for(let t=s;t;t=t.parent)if(!t.visible)return!1;return!0}function Mg(){const s=document.createElement("canvas");s.width=4,s.height=256;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#9fbfd9"),e.addColorStop(.55,"#d6e3ec"),e.addColorStop(1,"#eef1ef"),t.fillStyle=e,t.fillRect(0,0,4,256);const n=new Ro(s);return n.encoding=Zt,n}const Vo={firstFloorHeight:.5,storyHeight:2.9,ceiling:2.4,doorHead:2,entranceDoorHead:2.33,openingHead:2,windowHead:2,windowHeight:1.1,sweepWindowMin:1.8,wainscotHeight:1.1,hangingDrop:.4,parapetHeight:1.1,extThickness:.15,intThickness:.11,lowConfidence:.6},yg={exterior:{thickness:160,render:!0},interior:{thickness:130,render:!0},koshikabe:{thickness:130,render:!0},sagari:{thickness:130,render:!0},opening:{thickness:0,render:!1},kamachi:{thickness:100,render:!0},guard:{thickness:80,render:!0},parapet:{thickness:120,render:!0}},Al={inner:65,outer:95},bg={jo:1.6562,tsubo:3.3124};function wg(s){const t=/^\d{3}(\d{2})/.exec(s??"");if(!t)return null;const e=Number(t[1]);return e<18?e*100+70:e*100+30}function Ec(s){const t=/^(\d{3})(\d{2})/.exec(s??"");return t?{width:Number(t[1])*10,height:Number(t[2])*100}:null}class Sg{constructor(){Rt(this,"counts",new Map)}add(t,e=1){this.counts.set(t,(this.counts.get(t)??0)+e)}list(){return[...this.counts].map(([t,e])=>`${t}（${e} 件）`)}}const Tg={kitchen:850,vanity:800,toilet:400,slop_sink:600,fridge:1800,cupboard:2e3,genkan_tall:2400,genkan_low:900,counter:850,shelf:2e3,washer:1e3,dining:700,desk:700,furniture:450,tvboard:450,sofa3:800,sofa2:800,bed_s:450,bed_sd:450,bed_d:450},Cl=900,Ll=550,Vn={pitch:4,eaveMm:600,thickness:.18,aboveCeiling:.55,wallOuter:.095},Dn={grid:910,railInset:95,railHeight:.8,slab:.12,tread:.03,nosing:.025,riser:.012,guard:1},Ac={scale:100,glyph:{maxSize:2.5,minSegs:5},pen:{wallMin:.15,face:[.17,.3],faceSame:.05,sash:[.136,.16],markMin:.12,treadMax:.07},penFit:{face:.191,sash:.148,faceRange:[.155,.215],sashRatio:[.7,.82],same:.004,merged:.3,thin:.04,shortest:.3},wall:{thickness:[90,130],grid:227.5,snap:35,joinGap:170,reach:140,overshoot:300,minLength:150,groupMin:1500,clusterGap:800,floorMin:1e4},opening:{min:200,markLength:[280,650],entranceMin:900,wideSliding:1200,entranceNear:2500,terraceGap:400,arcPiece:120,arcMin:4,arcFit:.7,arcCover:.3,dot:80,arcRatio:[.75,1.2],doubleRatio:[.3,.65],doorLeaf:[600,1100],fixMin:200,maskCover:40,maskThick:250,maskLong:3e3},tile:{depth:[150,1050],gap:[150,450],merge:15,even:.2,minLength:80,straight:5,joint:.25,domaIn:600,domaMax:6e6},windowNote:{widthTolerance:120,distance:3e3,between:1e3},doorNote:{distance:500},north:{arm:[8,80],middle:[.15,.85],square:6,piece:4,round:.4,radius:[1.5,60],pieces:12,gap:.6,share:.8,glyph:4,longer:.06},step:{depth:[200,600],tol:40,join:30,face:150,grid:[100,600]},deck:{lines:8,pitch:[60,160],cover:.6,span:.5,minLength:600,join:1e3,merge:600,snap:300,penMax:.2,closedCover:.5},balcony:{doorOut:600},room:{minArea:12e5,domaLevel:-200,joTolerance:.5,joRatio:.06,gap:[300,1e3]},stair:{tread:[750,1e3],pitch:[190,290]},stairWalk:{circle:[35,140],circlePieces:240,circleJoin:8,arrow:400,minLine:60,grid:910,pitch:227.5,minTreads:4,treadLength:[550,1150]},carport:{minWall:300,probe:250,join:60,minSide:2400,maxSide:12e3,minArea:12e6,cover:.6,buildingCover:.35},garage:{level:-500,aboveGround:20,shutterHeight:2400,shutterMin:1800,shutterWide:3600,inside:600},ceiling:{pen:[.27,.32],dash:320,gap:170,tilted:5,minLength:1500,step:120,noteNear:1500,reach:600,range:[2e3,4e3],slab:500},voidMark:{min:1500,corner:120,gap:700},guard:{height:1100,near:200},item:{dashMax:200,dashGap:140,corner:90,dashedSize:[400,2700],square:160,washer:[450,760],washerNear:1300,fridge:[560,860],fridgeNear:3500,furnitureLong:[700,2600],furnitureShort:[400,1300],sofa3:1500,labelNear:1e3,storageShort:[250,1e3],storageLong:[350,4e3]},slant:{minAngle:4,angle:1.5,length:[600,5e3],face:[35,75],cover:.4,end:150},maxPages:6,bed:{penMin:.05,gap:65,long:[1750,2350],short:[700,1850],edge:60,pillow:650},fixture:{penMax:.1,join:3,looseJoin:8,wallHalf:65,burner:[110,320],kitchenLong:[1500,3600],kitchenShort:[550,1250],sink:[280,1100],tubMin:450,toiletLong:[500,950],toiletShort:[300,650],basinLong:[350,950],basinShort:[250,650],basinGap:450,drain:[30,120],counterGap:15,counterWidth:[450,2300],counterDepth:[350,800]},porch:{depth:1365,side:455,step:300,minDepth:600,maxDepth:3e3,maxSide:2275,overlap:300,edgeNear:80,edgeCover:.7}},yn={slab:.3,capHeight:.05,capOver:.05,probe:.2,step:.1,ductWidth:.25,ductEnd:.45,ductMinArea:10},Pl=.01,qi={drop:.03,tile:.02},ee={kitchen:.85,tub:.55,tubRim:.08,toiletSeat:.42,toiletTank:.8,vanity:.8,mirror:[1,1.8],bed:.45,headboard:.8,futon:.12},Re={dpi:200,underlayQuality:.9,pickRadius:4,shadeMin:60,shadeMax:243,shadeRange:12,outline:1,blob:360,blobShare:.4,speck:80,line:110,evenRange:6,even:.55,chip:700,chipRatio:2,ring:[2,5],chipDark:.35,tint:12,box:300,boxRatio:2.5,boxFill:.65,counter:[450,1200,4e3],counterLight:.2,counterBand:3,counterEdge:.66,light:215,thin:100,beside:[3,7,.5,.8],heavy:150,strip:[64,300,3,3],minThickness:50,maxThickness:330,minLength:100,minNew:100,share:.3,stretch:140,face:25,merge:120,join:260,alone:600,stub:150,touch:130,pillar:400,slim:3,pillarThickness:220,outlined:.8,long:2500,row:60,exteriorThickness:175,scale:100,stair:{dark:120,gap:2,minWidth:570,maxWidth:1050,maxRun:3800,minTread:195,maxTread:250,fill:.15,core:.8,line:.85,newels:[30,110,200],step:1,slack:64,slackTurn:38,inner:150,away:12,exit:130,apart:12,closed:.8,ray:.75,bend:12,dotReach:60,dotRing:.3,sameWidth:150,sameTread:14,lowerPart:.75,minSteps:10,maxSteps:17},outer:{minThickness:100,gap:6e3,near:120,row:130,reach:200,dark:130,over:40,trim:60,along:.75,apart:38,white:248,blank:.85,onEdge:130,missed:100,post:2700,postFill:.8,piece:150,cell:20,open:300,minArea:12,jog:350,overlap:300,off:120},balcony:{edge:120,narrow:200,minArea:1.2},terrace:{cell:2,dark:110,tint:24,minArea:1.5,side:900,fill:.6,grout:[110,225],line:.7,joint:300,share:.5},lowered:{cell:2,dark:110,tint:24,floorTint:10,inward:450,min:1,doma:14,garage:45},voidStair:300,compass:{label:/概略方位|方位/,box:[70,140,8],dark:110,minInk:60,minSize:30,round:.15,inner:.85,reach:.6,gap:.35},elevation:{band:[110,215],tint:18,bandMin:4e3,bandHeight:250,maxHeight:12e3,paper:235,minWidth:3e3,minHeight:3e3,widthTolerance:400,beside:120,diff:30,minWindow:250,maxWindow:2500,floorSnap:150,nameBelow:6e3,pages:4},kitchen:{from:550,extend:2e3,gap:60,line:120},labels:{fonts:["MS UI Gothic","MS PGothic","MS Gothic","Meiryo","Yu Gothic","BIZ UDPGothic","Hiragino Sans","Noto Sans JP","sans-serif"],height:[200,330],gap:[300,1e3],turnBelow:3,heightStep:25,dark:120,tint:60,charMax:450,score:.72,pick:.8,stack:1.6,room:50,roomMax:.6,roomMin:8e5,toilet:[400,750],kitchen:1800,maxArea:{"トイレ|便所":3.5,浴室:5,"洗面|脱衣|ランドリー":9,"WIC|SIC|WCL|FCL|クローゼット|収納|物入|納戸|パントリー":9,玄関:9,書斎:9}},voids:{dark:130,tint:60,shrink:3,angle:[8,82],step:1,gap:2,cover:.85,apart:2,busy:.25,min:1500,corner:250,side:500,on:.9,beside:[80,450],parallel:.5,shrinkLoss:.004},restore:{ink:.002,paper:200,black:24,white:250,range:60,smoothReach:2,smoothRange:22,line:175,tint:60,ridge:26,solid:136,solidReach:2,solidAs:192,pages:4,soft:.37,skewDark:140,skewMin:400,skewMax:2.5,skewStep:.05,skewFrom:.1,skewGain:1.15},opening:{min:250,max:3700,maxInside:3200,touch:60,overlap:20,reach:150,plain:130,post:60,dark:130,black:50,tint:60,over:40,trim:60,long:.75,part:.4,sash:130,arrow:[570,650],barb:[57,115],barbLine:.8,beside:.5,arrowOff:170,gridBeyond:[80,600],gridLine:[600,.25],hingeOut:40,hingeIn:110,arc:.9,leaf:.6,inner:.3,swing:[.72,1.02],swingMax:1400,double:[.36,.52],doubleMin:500,clear:.75,plainOff:.2,doubleWide:650,alike:.06,pocket:.5,pocketThin:.5,insideWindow:180,offCentre:.12,halfDoor:300,doubleMax:1e3,entrance:850,fold:[140,420],foldHalf:[25,130],foldAt:700,foldFoot:40,foldMin:900,foldLine:.9,casement:170,casementAngle:[36,54],casementLine:.92,grain:.2,combined:1e3,single:.6,tick:65,slideMin:600,wide:1400,shutter:2200,sweep:2e3,toCentre:220,same:160,bareArrows:5,bareArc:.9,bareSlide:[600,1900],freeDouble:400,freePair:[15,60],freeArc:[.44,.53],freeLight:215,freeClear:.6,freeEnd:160,freeOff:90,stubSeed:64,stubShare:.7,stubEdge:.45,stubRange:24,stubMax:1500,stubJoin:400,stubFace:.65},stairSide:{inWall:60,toWall:150,share:.5,minBand:60,maxBand:190,line:.75,white:244,tint:8,clear:.8,beyond:400,minLength:300},stack:{long:900,step:50,fine:75,candidates:12,near:100,exterior:2,outside:.5,carried:.75,match:.3,matchStair:.15},auto:{shades:9,rough:.3,shadeMin:140,shadeMax:230,apart:4,dark:60,edge:3,minThickness:70,long:600,cell:400,cellMin:10,reach:9,typical:150,enough:2e4,dense:1.5,flatRange:3,flat:.82,side:3e3,margin:300,walls:6}},Ks="flatroof",me=s=>Math.round(s*1e4)/1e4;function Cc([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}function Lc(s,t){const e=Math.max(1,Math.ceil(s/yn.step)),n=[];for(let i=0;i<e;i++){const r=s*i/e,a=s*(i+1)/e;if(!t((r+a)/2))continue;const o=n[n.length-1];o&&r-o[1]<1e-6?o[1]=a:n.push([r,a])}return n}function Pc(s,t,e,n){return s.filter(i=>i.level===t&&i.kind==="ext").flatMap(i=>{const r=(i.base??0)+i.height,a=i.b[0]-i.a[0],o=i.b[1]-i.a[1],l=Math.hypot(a,o),h=Math.abs(o)<.001;if(r<e+yn.slab||!h&&Math.abs(a)>.001||l<.05)return[];const c=[a/l,o/l],f=[-c[1],c[0]],u=m=>[-.2,yn.probe].every(p=>!n.some(g=>Cc([i.a[0]+c[0]*m+f[0]*p,i.a[1]+c[1]*m+f[1]*p],g))),d=(i.thickness+yn.capOver)/2;return Lc(l,u).map(([m,p])=>{const g=m<1e-6?-d:m,M=p>l-1e-6?l+d:p,y=h?[i.a[0]+c[0]*g,i.a[0]+c[0]*M]:[i.a[0]-d,i.a[0]+d],x=h?[i.a[1]-d,i.a[1]+d]:[i.a[1]+c[1]*g,i.a[1]+c[1]*M];return{type:"box",layer:"roof",level:t,tag:Ks,material:"roof",box:[me(Math.min(...y)),me(Math.max(...y)),me(r-.01),me(r+yn.capHeight),me(Math.min(...x)),me(Math.max(...x))]}})})}function Eg(s,t){const e=s.filter(g=>g.level===t&&g.material==="roof"),n=e.flatMap(g=>g.polygon);if(!n.length)return[];const i=n.map(g=>g[0]),r=n.map(g=>g[1]),a=Math.min(...i),o=Math.max(...i),l=Math.min(...r),h=Math.max(...r);if((o-a)*(h-l)<yn.ductMinArea)return[];const c=o-a>=h-l,f=c?(l+h)/2:(a+o)/2,u=(c?a:l)+yn.ductEnd,d=(c?o-a:h-l)-yn.ductEnd*2,m=Math.max(...e.map(g=>g.y+g.thickness));return Lc(d,g=>e.some(M=>Cc(c?[u+g,f]:[f,u+g],M.polygon))).map(([g,M])=>{const y=yn.ductWidth/2;return{type:"box",layer:"roof",level:t,tag:Ks,material:"flatSteel",shadow:!1,box:c?[me(u+g),me(u+M),me(m),me(m+.006),me(f-y),me(f+y)]:[me(f-y),me(f+y),me(m),me(m+.006),me(u+g),me(u+M)]}})}function ms(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[r,a]=s[(e+1)%s.length];t+=n*a-r*i}return t/2}function uo(s){const t=ms(s);if(Math.abs(t)<1e-9){const i=s.length||1;return[s.reduce((r,a)=>r+a[0],0)/i,s.reduce((r,a)=>r+a[1],0)/i]}let e=0,n=0;for(let i=0;i<s.length;i++){const[r,a]=s[i],[o,l]=s[(i+1)%s.length],h=r*l-o*a;e+=(r+o)*h,n+=(a+l)*h}return[e/(6*t),n/(6*t)]}function Ue([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}const wt=s=>Math.round(s*1e4)/1e4;function Ag(s){const t=[...s.levels].sort((_,C)=>_.elevation-C.elevation),e=t[t.length-1],n=[],i=[],r=[],a=[],o=[],l=[],h=_=>s.rooms.filter(C=>C.level===_&&C.polygon.length>=3),c=_=>t[_+1];t.forEach((_,C)=>{var A;const N=c(C),P=h(_.id),D=s.walls.filter(z=>z.level===_.id);for(const z of P){const T=z.polygon.map(([L,X])=>[wt(L),wt(X)]);if(r.push({level:_.id,name:z.name,sub:Dg(z),label:uo(z.polygon).map(wt),labelSize:Ig(z),polygon:T,floorOffset:z.floorOffset,ceiling:z.ceiling}),z.void)continue;const H=z.floorOffset,V=(A=z.holes)!=null&&A.length?{holes:z.holes.map(L=>L.map(([X,$])=>[wt(X),wt($)]))}:{};if(C===0)n.push({layer:_.id,level:_.id,polygon:T,...V,y:-_.elevation,thickness:wt(_.elevation+H-.03),material:"found"});else{const L=t[C-1],X=Math.max(L.ceiling,...h(L.id).map(B=>B.floorOffset+(B.ceiling??L.ceiling))),$=Math.min(H-.4,L.elevation+X+.005-_.elevation);n.push({layer:_.id,level:_.id,polygon:T,...V,y:wt($),thickness:wt(H-.03-$),material:"ceil"})}n.push({layer:_.id,level:_.id,polygon:T,...V,y:wt(H-.03),thickness:.03,material:Ng(z.name)?"concrete":zg(z.name)||(z.floorOffset??0)<=kg?"tile":"floor",tag:`floor:${z.id}`,tagLabel:`${_.name} ${z.name}`});const[R,U]=uo(z.polygon),W=z.ceiling??_.ceiling;a.push({layer:_.id,level:_.id,at:[wt(R),wt(H+W-.25),wt(U)],intensity:.3,distance:7,decay:1.8}),o.push({type:"downlight",layer:_.id,level:_.id,at:[wt(R),wt(H+W),wt(U)]})}for(const z of P){const T=z.polygon.map(([W,L])=>[wt(W),wt(L)]),H=z.void?_.ceiling:z.ceiling??_.ceiling,V=z.ceiling==null&&z.floorOffset<0?Math.max(_.ceiling,z.floorOffset+H):z.floorOffset+H,{covered:R,open:U}=Lg(T,N?h(N.id).map(W=>W.polygon):[]);if(!z.void)for(const W of R)n.push({layer:"roof",level:_.id,polygon:W,y:wt(V),thickness:.02,material:"ceil"});for(const W of U)n.push({layer:"roof",level:_.id,polygon:W,y:wt(V),thickness:.3,material:"ceil"}),n.push({layer:"roof",level:_.id,polygon:W,y:wt(V+.3),thickness:.02,material:"roof"})}for(const z of s.walls.filter(T=>T.level===_.id)){const T=z.kind==="ext",H=z.base??Math.min(0,...Dl(z,P).map(U=>U.floorOffset)),V=Math.max(_.ceiling,...Dl(z,P).map(U=>U.ceiling??_.ceiling)),R=(z.height??(T?_===e?V+.55:_.height:V))-(z.base==null?H:0);i.push({level:_.id,layer:_.id,a:[wt(z.a[0]),wt(z.a[1])],b:[wt(z.b[0]),wt(z.b[1])],thickness:z.thickness,kind:z.kind,...H?{base:wt(H)}:{},height:wt(R),...T?{inside:qg(z,P),liningHeight:wt((_===e?V:_.height)-H)}:{},openings:z.openings.map(U=>{const W=T&&U.type==="door"&&!/^(entrance|shutter)/.test(U.style??""),L=W&&Fg(z,U),X=L&&C===0;return{type:X?"window":U.type,from:wt(U.from),to:wt(U.to),sill:wt(U.style==="shutter"||T&&/^entrance/.test(U.style??"")?0:U.sill-H),head:wt(U.style==="shutter"?U.head:U.head-H),...U.type==="door"&&Wg(z,U,P)?{glass:!0}:W&&!X?{exterior:!0,...L?{glassDoor:!0}:Bg(z,U,P,D)?{storage:!0}:{}}:{},...X?{style:"window_vertical"}:U.style?{style:U.style}:{},...U.type==="door"&&!T?Hg(z,U,P):{},...U.hinge?{hinge:U.hinge}:{},...U.split!=null?{split:wt(U.split)}:{}}})})}});const f=t[0];for(const _ of i){if(_.level!==f.id||_.kind!=="ext")continue;const C=_.base??0,N=wt(f.elevation+C-.001),P=_.b[0]-_.a[0],D=_.b[1]-_.a[1],A=Math.hypot(P,D);if(N<=0||A<.01)continue;const z=_.thickness/2-Pl,T=_.thickness/2-Pl,H=P/A,V=D/A,R=-V*z,U=H*z,W=[_.a[0]-H*T,_.a[1]-V*T],L=[_.b[0]+H*T,_.b[1]+V*T],X=[[W[0]+R,W[1]+U],[L[0]+R,L[1]+U],[L[0]-R,L[1]-U],[W[0]-R,W[1]-U]].map(([$,B])=>[wt($),wt(B)]);n.push({layer:f.id,level:f.id,polygon:X,y:wt(-f.elevation),thickness:N,material:"found"})}t.forEach((_,C)=>{const N=c(C)?h(c(C).id).map(P=>P.polygon):[];o.push(...Pc(i,_.id,_.ceiling,N))}),e&&o.push(...Eg(n,e.id));const u=jg(s);o.push({type:"box",layer:"site",box:[wt(u.minX-30),wt(u.maxX+30),-.1,0,wt(u.minZ-30),wt(u.maxZ+30)],material:"grass",shadow:!1}),o.push({type:"box",layer:"site",box:[wt(u.minX-2),wt(u.maxX+2),0,.01,wt(u.minZ-2),wt(u.maxZ+2)],material:"gravel",shadow:!1});const d=(u.minX+u.maxX)/2,m=(u.minZ+u.maxZ)/2,p=u.maxX-u.minX,g=u.maxZ-u.minZ,M=Math.max(Math.max(p,g)*.95+6,(e.elevation+e.ceiling)*1.8+2),y=(e.elevation+e.ceiling)/2,[x,b]=bc(s.north),[w,E]=[-b,x],S=(_,C,N)=>[wt(d+M*(_*w+C*x)),N,wt(m+M*(_*E+C*b))],v=s.north!=null;l.push({id:"extSW",label:v?"南西":"左下",group:"exterior",pos:S(-.7,-1,4.5),target:[wt(d),wt(y),wt(m)]}),l.push({id:"extSE",label:v?"南東":"右下",group:"exterior",pos:S(.8,-1,5.5),target:[wt(d),wt(y),wt(m)]}),l.push({id:"extNW",label:v?"北西":"左上",group:"exterior",pos:S(-.8,1,4.5),target:[wt(d),wt(y),wt(m)]}),t.forEach((_,C)=>{const N=["roof",...t.slice(C+1).map(P=>P.id)];l.push({id:`plan${_.id}`,label:_.name,group:"plan",pos:[wt(d),wt(_.elevation+Math.max(p,g)*1.7+4),wt(m+g*.35+1)],target:[wt(d),_.elevation,wt(m)],hide:N,labels:_.id})});for(const _ of t)for(const C of h(_.id)){if(C.void||Math.abs(ms(C.polygon))<3)continue;const N=_.elevation+C.floorOffset,{stand:P,look:D}=C.whole?Xg(C.polygon,s.walls.filter(A=>A.level===_.id)):Pg(C.polygon,(s.obstacles??[]).filter(A=>A.level===_.id).map(A=>A.box));l.push({id:`int${C.id}`,label:C.name||"部屋",group:"interior",pos:[wt(P[0]),wt(N+1.5),wt(P[1])],look:[wt(D[0]),wt(N+1.5),wt(D[1])]})}return{version:1,...s.north!=null?{north:s.north}:{},meta:{name:s.name,subtitle:"図面をなぞって作成",note:"高さ（床・天井・屋根）は、なぞりデータの階高・天井高・床の上がり下がりから自動で作っています。"},levels:t.map(_=>({id:_.id,name:_.name,elevation:_.elevation,height:_.height,ceiling:_.ceiling})),layers:[...t.map(_=>({id:_.id,name:_.name})),{id:"roof",name:"屋根"},{id:"site",name:"敷地"}],rooms:r,walls:i,slabs:n,primitives:o,lights:a,views:l}}const Rl=.3;function Cg(s,[t,e,n,i]){return[[0,t,1],[0,n,-1],[1,e,1],[1,i,-1]].reduce((a,[o,l,h])=>a.flatMap((c,f)=>{const u=a[(f+1)%a.length],d=(c[o]-l)*h,m=(u[o]-l)*h,p=d>=0?[c]:[];if(d*m<0){const g=d/(d-m);p.push([wt(c[0]+(u[0]-c[0])*g),wt(c[1]+(u[1]-c[1])*g)])}return p}),s)}function Lg(s,t){if(!t.length)return{covered:[],open:[s]};const e=s.every((f,u)=>{const d=s[(u+1)%s.length];return Math.abs(f[0]-d[0])<.001||Math.abs(f[1]-d[1])<.001}),n=s.map(f=>f[0]),i=s.map(f=>f[1]),r=(f,u)=>f>Math.min(...u)&&f<Math.max(...u),a=(f,u)=>[...new Set([...u,...t.flatMap(d=>d.map(m=>wt(m[f]))).filter(d=>r(d,u))])].sort((d,m)=>d-m),o=a(0,n),l=a(1,i),h={covered:[],open:[]},c={covered:0,open:0};for(let f=0;f+1<l.length;f++){let u=null;const d=()=>{u&&h[u.kind].push([[u.x0,l[f]],[u.x1,l[f]],[u.x1,l[f+1]],[u.x0,l[f+1]]]),u=null};for(let m=0;m+1<o.length;m++){const p=[(o[m]+o[m+1])/2,(l[f]+l[f+1])/2];if(!e){const M=Cg(s,[o[m],l[f],o[m+1],l[f+1]]),y=M.length>=3?Math.abs(ms(M)):0;if(y<1e-4)continue;const x=[M.reduce((w,E)=>w+E[0],0)/M.length,M.reduce((w,E)=>w+E[1],0)/M.length],b=t.some(w=>Ue(x,w))?"covered":"open";c[b]+=y,h[b].push(M);continue}if(!Ue(p,s)){d();continue}const g=t.some(M=>Ue(p,M))?"covered":"open";c[g]+=(o[m+1]-o[m])*(l[f+1]-l[f]),u&&u.kind===g?u.x1=o[m+1]:(d(),u={kind:g,x0:o[m],x1:o[m+1]})}d()}return c.open<Rl&&c.covered>=c.open?{covered:[s],open:[]}:c.covered<Rl?{covered:[],open:[s]}:h}function Pg(s,t=[]){const[e,n,i,r]=Rg(s),a=Math.min(.45,(i-e)/2),o=Math.min(.45,(r-n)/2),l=[{stand:[i-a,r-o],look:[e,n]},{stand:[e+a,r-o],look:[i,n]},{stand:[i-a,n+o],look:[e,r]},{stand:[e+a,n+o],look:[i,r]}],h=([f,u])=>Math.min(1/0,...t.map(([d,m,p,g])=>Math.hypot(Math.max(d-f,0,f-p),Math.max(m-u,0,u-g)))),c=l.find(f=>h(f.stand)>=.5)??l.reduce((f,u)=>h(u.stand)>h(f.stand)?u:f);return{stand:[wt(c.stand[0]),wt(c.stand[1])],look:[wt(c.look[0]),wt(c.look[1])]}}function Rg(s){const t=[...new Set(s.map(o=>wt(o[0])))].sort((o,l)=>o-l),e=[...new Set(s.map(o=>wt(o[1])))].sort((o,l)=>o-l),n=[t[0],e[0],t[t.length-1],e[e.length-1]],i=e.slice(1).map((o,l)=>t.slice(1).map((h,c)=>{const f=(t[c]+h)/2,u=(e[l]+o)/2;return[0,.96].every(d=>[-1,1].every(m=>[-1,1].every(p=>Ue([f+(h-t[c])/2*d*m,u+(o-e[l])/2*d*p],s))))}));let r=n,a=0;for(let o=0;o+1<t.length;o++)for(let l=0;l+1<e.length;l++){let h=t.length-1;for(let c=l;c+1<e.length;c++){let f=o;for(;f<h&&i[c][f];)f++;if(h=f,h===o)break;const u=t[h]-t[o],d=e[c+1]-e[l],m=u*d*Math.min(u,d);m>a+1e-9&&(a=m,r=[t[o],e[l],t[h],e[c+1]])}}return r}function Dg(s){if(!s.name||s.whole)return"";const t=[],e=Math.abs(ms(s.polygon));return!s.void&&e>0&&t.push(`${(e/bg.jo).toFixed(1)}帖`),s.floorOffset&&t.push(`${s.floorOffset>0?"+":""}${Math.round(s.floorOffset*1e3)}`),s.ceiling&&t.push(`CH${Math.round(s.ceiling*1e3)}`),t.join(" ")}function Ig(s){const t=Math.abs(ms(s.polygon));return Math.max(.8,Math.min(1.6,Math.sqrt(t)*.45))}const zg=s=>/浴|ポーチ|玄関|土間/.test(s),kg=-.1,Ng=s=>/ガレージ|車庫|カーポート/.test(s),Og=/浴室|ユニットバス|バスルーム|^(UB|BATH)$/;function Fg(s,t){return s.openings.some(e=>e.type==="window"&&Math.max(e.from-t.to,t.from-e.to)<=Ug&&!(e.style==="window_fix"&&e.sill<=.01&&Math.abs(Math.max(e.from-t.to,t.from-e.to))<.01))}const Ug=Ac.opening.terraceGap/1e3;function fo(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=(t.from+t.to)/2,a=s.thickness/2+.15,o=[s.a[0]+e/i*r,s.a[1]+n/i*r];return[1,-1].map(l=>[o[0]-n/i*a*l,o[1]+e/i*a*l])}function Bg(s,t,e,n){const i=r=>n.reduce((a,o)=>a+o.openings.filter(l=>l.type!=="window"&&fo(o,l).some(h=>Ue(h,r.polygon))).length,0);return e.filter(r=>fo(s,t).some(a=>Ue(a,r.polygon))).some(r=>Gg.test(r.name)||Vg.test(r.name)&&i(r)===1)}const Gg=/物置|倉庫|納戸|外部収納/,Vg=/^(部屋)?$/;function Hg(s,t,e){const[n,i]=fo(s,t).map(h=>{var c;return((c=e.find(f=>Ue(h,f.polygon)))==null?void 0:c.name)??""}),r=h=>/トイレ|WC|便所|洗面|脱衣|収納|物入|納戸|クローゼット|CL|WIC|パントリー|SIC|シューズ/.test(h),a=h=>/ホール|廊下|玄関|ポーチ/.test(h),o=h=>/収納|物入|納戸|クローゼット|CL|WIC|パントリー|SIC|シューズ|押入/.test(h),l=o(n)!==o(i)?{closet:!0}:{};return r(n)!==r(i)?{swingTo:r(n)?-1:1,...l}:a(n)!==a(i)?{swingTo:a(n)?-1:1,...l}:l}function Wg(s,t,e){const n=s.b[0]-s.a[0],i=s.b[1]-s.a[1],r=Math.hypot(n,i)||1,a=(t.from+t.to)/2,o=s.thickness/2+.15,l=[s.a[0]+n/r*a,s.a[1]+i/r*a];return[1,-1].some(h=>{const c=[l[0]-i/r*o*h,l[1]+n/r*o*h];return e.some(f=>Og.test(f.name)&&Ue(c,f.polygon))})}function Xg(s,t){const e=d=>Math.min(1/0,...t.map(m=>{const p=m.b[0]-m.a[0],g=m.b[1]-m.a[1],M=p*p+g*g||1,y=Math.min(1,Math.max(0,((d[0]-m.a[0])*p+(d[1]-m.a[1])*g)/M));return Math.hypot(d[0]-m.a[0]-p*y,d[1]-m.a[1]-g*y)-m.thickness/2})),n=s.map(d=>d[0]),i=s.map(d=>d[1]);let r=uo(s),a=-1;for(let d=Math.min(...n);d<Math.max(...n);d+=.3)for(let m=Math.min(...i);m<Math.max(...i);m+=.3){const p=Ue([d,m],s)?e([d,m]):-1;p>a&&([r,a]=[[d,m],p])}const o=24,l=d=>[Math.cos(d*2*Math.PI/o),Math.sin(d*2*Math.PI/o)],h=Array.from({length:o},(d,m)=>{const p=l(m);let g=0;for(;g<12;g+=.2){const M=[r[0]+p[0]*g,r[1]+p[1]*g];if(!Ue(M,s)||e(M)<.1)break}return g}),c=d=>[-2,-1,0,1,2].reduce((m,p)=>m+h[(d+p+o)%o],0),f=h.reduce((d,m,p)=>c(p)>c(d)?p:d,0),u=[r[0]+l(f)[0]*3,r[1]+l(f)[1]*3];return{stand:r,look:u}}function qg(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=[-n/i,e/i],a=[(s.a[0]+s.b[0])/2,(s.a[1]+s.b[1])/2],o=[a[0]+r[0]*.3,a[1]+r[1]*.3];if(t.some(h=>Ue(o,h.polygon)))return 1;const l=[a[0]-r[0]*.3,a[1]-r[1]*.3];return t.some(h=>Ue(l,h.polygon))?-1:1}function Dl(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=[-n/i,e/i],a=new Set;for(const o of[.25,.5,.75]){const l=[s.a[0]+e*o,s.a[1]+n*o];for(const h of[1,-1]){const c=[l[0]+r[0]*(s.thickness/2+.05)*h,l[1]+r[1]*(s.thickness/2+.05)*h];t.filter(f=>!f.void&&Ue(c,f.polygon)).forEach(f=>a.add(f))}}return[...a]}function jg(s){const t=[...s.walls.flatMap(i=>[i.a,i.b]),...s.rooms.flatMap(i=>i.polygon)];if(!t.length)return{minX:0,maxX:8,minZ:0,maxZ:8};const e=t.map(i=>i[0]),n=t.map(i=>i[1]);return{minX:Math.min(...e),maxX:Math.max(...e),minZ:Math.min(...n),maxZ:Math.max(...n)}}const po=.5,Ji=s=>`${Math.round(s[0]/po)}_${Math.round(s[1]/po)}`;function Zr(s,t,e){const n=e[0]-t[0],i=e[1]-t[1],r=n*n+i*i;if(r<1e-9)return null;const a=((s[0]-t[0])*n+(s[1]-t[1])*i)/r;if(a<=1e-6||a>=1-1e-6)return null;const o=t[0]+n*a,l=t[1]+i*a;return Math.hypot(s[0]-o,s[1]-l)<=po?a:null}function $g(s,t,e,n){const i=[t[0]-s[0],t[1]-s[1]],r=[n[0]-e[0],n[1]-e[1]],a=i[0]*r[1]-i[1]*r[0];if(Math.abs(a)<1e-9)return null;const o=((e[0]-s[0])*r[1]-(e[1]-s[1])*r[0])/a,l=((e[0]-s[0])*i[1]-(e[1]-s[1])*i[0])/a;return o<=1e-6||o>=1-1e-6||l<=1e-6||l>=1-1e-6?null:[s[0]+i[0]*o,s[1]+i[1]*o]}function Zg(s){const t=s.map(()=>[]);s.forEach((i,r)=>{s.forEach((a,o)=>{if(r!==o){for(const l of[a.a,a.b]){const h=Zr(l,i.a,i.b);h!==null&&t[r].push({t:h,p:l})}if(r<o){const l=$g(i.a,i.b,a.a,a.b);if(l){const h=Zr(l,i.a,i.b),c=Zr(l,a.a,a.b);h!==null&&t[r].push({t:h,p:l}),c!==null&&t[o].push({t:c,p:l})}}}})});const e=[],n=new Set;return s.forEach((i,r)=>{const a=[i.a,...t[r].sort((o,l)=>o.t-l.t).map(o=>o.p),i.b];for(let o=0;o+1<a.length;o++){const l=a[o],h=a[o+1];if(Ji(l)===Ji(h))continue;const c=[Ji(l),Ji(h)].sort().join("|");n.has(c)||(n.add(c),e.push({a:l,b:h}))}}),e}function Yg(s){const t=Zg(s),e=new Map,n=new Map,i=l=>{const h=Ji(l);return e.has(h)||(e.set(h,l),n.set(h,[])),h};for(const l of t){const h=i(l.a),c=i(l.b);n.get(h).push(c),n.get(c).push(h)}const r=(l,h)=>{const c=e.get(l),f=e.get(h);return Math.atan2(f[1]-c[1],f[0]-c[0])};for(const[l,h]of n)h.sort((c,f)=>r(l,c)-r(l,f));const a=new Set,o=[];for(const[l,h]of n)for(const c of h){if(a.has(`${l}>${c}`))continue;const f=[];let u=l,d=c,m=0;for(;!a.has(`${u}>${d}`)&&m++<1e4;){a.add(`${u}>${d}`),f.push(e.get(u));const p=n.get(d),g=p.indexOf(u),M=p[(g-1+p.length)%p.length];u=d,d=M}f.length>=3&&mo(f)>1&&o.push(f)}return o}function mo(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[r,a]=s[(e+1)%s.length];t+=n*a-r*i}return t/2}function Jg([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}function Kg(s,t){const e=[s,[s[0]+7,s[1]+11],[s[0]-11,s[1]-7],[s[0]+11,s[1]-7],[s[0]-7,s[1]+11]];for(const n of e){const i=t.filter(r=>Jg(n,r)).sort((r,a)=>mo(r)-mo(a));if(i.length)return i[0]}return null}function Qg(s){const t=[];for(let e=0;e<s.length;e++){const n=s[(e-1+s.length)%s.length],i=s[e],r=s[(e+1)%s.length],a=(i[0]-n[0])*(r[1]-i[1])-(i[1]-n[1])*(r[0]-i[0]);Math.abs(a)>1e-6&&t.push(i)}return t}const Pi=s=>{const t=s.p1[0]===s.p2[0],e=t?1:0;return{v:t,at:s.p1[1-e],from:Math.min(s.p1[e],s.p2[e]),to:Math.max(s.p1[e],s.p2[e]),t:s.thickness}};function tx(s,t,e,n){const i=Re.outer,r=n.t/2+i.over,a=Math.ceil((n.from+i.trim)/e),o=Math.floor((n.to-i.trim)/e);if(o-a<3)return 2;const l=(f,u)=>{const d=Math.round(t.x+(n.v?u:f)),m=Math.round(t.y+t.height-(n.v?f:u));return d>=0&&m>=0&&d<s.width&&m<s.height&&s.data[m*s.width+d]<=i.dark};let h=0,c=-1/0;for(let f=Math.round((n.at-r)/e);f<=(n.at+r)/e;f++){let u=0;for(let d=a;d<=o;d++)(l(d,f)||l(d,f+1))&&u++;u<(o-a+1)*i.along||(f-c)*e<i.apart||(h++,c=f)}return h}function ex(s,t,e,n){const i=Re.outer,r=(o,l)=>{let h=0,c=0;for(let f=Math.ceil((n.from+i.trim)/e);f<(n.to-i.trim)/e;f++)for(let u=Math.round((n.at+o)/e);u<(n.at+l)/e;u++){const d=Math.round(t.x+(n.v?u:f)),m=Math.round(t.y+t.height-(n.v?f:u));c++,d>=0&&m>=0&&d<s.width&&m<s.height&&s.data[m*s.width+d]>=i.white&&h++}return c?h/c:0},a=n.t/2;return r(-a*.6,a*.6)>=i.blank&&r(-a-300,-a-100)<.5&&r(a+100,a+300)<.5}function nx(s){const t=Re.outer,e=[];for(const n of s)if(!(n.t<t.minThickness))for(const i of[-1,1]){const r=i>0?n.to:n.from;let a=1/0;for(const o of s)if(o!==n){if(o.v===n.v){if(Math.abs(o.at-n.at)>t.row)continue;const l=i>0?o.from-r:r-o.to;l>0&&(a=Math.min(a,l))}else if(n.at>=o.from-t.reach&&n.at<=o.to+t.reach){const l=(o.at-r)*i;l>o.t/2+t.near&&(a=Math.min(a,l))}}a>0&&a<=t.gap&&e.push({...n,from:i>0?r:r-a,to:i>0?r+a:r})}return e}function Zx(s,t,e,n){const i=Re.outer,r=e.map(Pi);if(!r.length)return null;const a=nx(r).filter(S=>{const v=S.to-S.from<=i.near?2:tx(s,t,n,S);return v>=2||v===1&&S.t>=Re.exteriorThickness&&ex(s,t,n,S)}),o=[...r,...a],l=S=>o.flatMap(v=>v.v===S?[v.at-v.t,v.at+v.t]:[v.from-v.t,v.to+v.t]),h=l(!0),c=l(!1),f=i.cell,u=i.open*2+f*4,d=Math.min(...h)-u,m=Math.min(...c)-u,p=Math.ceil((Math.max(...h)+u-d)/f),g=Math.ceil((Math.max(...c)+u-m)/f),M=new Uint8Array(p*g);for(const S of o){const v=S.t/2,_=v,[C,N,P,D]=S.v?[S.at-v,S.at+v,S.from-_,S.to+_]:[S.from-_,S.to+_,S.at-v,S.at+v];for(let A=Math.round((P-m)/f);A<(D-m)/f;A++)M.fill(1,A*p+Math.round((C-d)/f),A*p+Math.ceil((N-d)/f))}const y=new Uint8Array(p*g),x=[0];for(y[0]=1;x.length;){const S=x.pop(),v=S%p,_=(S-v)/p;for(const C of[v>0?S-1:-1,v<p-1?S+1:-1,_>0?S-p:-1,_<g-1?S+p:-1])C>=0&&!y[C]&&!M[C]&&(y[C]=1,x.push(C))}const b=Rc(y.map(S=>1-S),p,g,Math.round(i.open/f)),w=ix(b,p,g);if(!w||w.n*f*f<i.minArea*1e6)return null;const E=Ho(w.mask,p,g).map(([S,v])=>[d+S*f,m+v*f]);return sx(E,r)}function Rc(s,t,e,n){const i=(r,a)=>{let o=r;for(const l of[1,t]){const h=o.slice();for(let c=0;c<o.length;c++)if(o[c]===a)for(let f=-n;f<=n;f++){const u=c+f*l;u>=0&&u<h.length&&(l!==1||Math.floor(u/t)===Math.floor(c/t))&&(h[u]=a)}o=h}return o};return i(i(s,0),1)}function ix(s,t,e){const n=new Uint8Array(t*e);let i=[];for(let a=0;a<s.length;a++){if(!s[a]||n[a])continue;const o=[a];n[a]=1;for(let l=0;l<o.length;l++){const h=o[l],c=h%t;for(const f of[c>0?h-1:-1,c<t-1?h+1:-1,h-t,h+t])f>=0&&f<s.length&&s[f]&&!n[f]&&(n[f]=1,o.push(f))}o.length>i.length&&(i=o)}if(!i.length)return null;const r=new Uint8Array(t*e);for(const a of i)r[a]=1;return{mask:r,n:i.length}}function Ho(s,t,e){const n=(u,d)=>u>=0&&d>=0&&u<t&&d<e&&s[d*t+u]===1,i=s.indexOf(1),r=i%t,a=(i-r)/t;let o=r,l=a,h=1,c=0;const f=[];do{const u=o+(h>0?0:h<0||c>0?-1:0),d=l+(c>0?0:c<0?-1:h>0?0:-1),m=o+(h>0?0:h<0?-1:c>0?0:-1),p=l+(c>0?0:c<0||h>0?-1:0);n(m,p)?(f.push([o,l]),[h,c]=[c,-h]):n(u,d)||(f.push([o,l]),[h,c]=[-c,h]),o+=h,l+=c}while(o!==r||l!==a||f.length>1e5);return f.push([r,a]),f}function sx(s,t){const e=Re.outer;let n=s;for(;;){let a=ds(n);if(a.length<4)return null;if(a=ss(a),n=rs(a),a.length<=4)break;const o=a.reduce((f,u,d)=>Xn(u)<Xn(a[f])?d:f,0);if(Xn(a[o])>=e.jog)break;const l=a[(o+a.length-1)%a.length],h=a[(o+1)%a.length],c=Xn(l)>=Xn(h)?l.at:h.at;l.at=h.at=c,a.splice(o,1),n=rs(ss(a))}const i=ds(n);for(const a of i){const o=Math.min(a.a,a.b),l=Math.max(a.a,a.b),h=new Map;for(const f of t){const u=Math.min(l,f.to)-Math.max(o,f.from);f.v!==a.v||u<e.overlap||Math.abs(f.at-a.at)>f.t/2+e.off||h.set(f.at,(h.get(f.at)??0)+u)}const c=[...h].sort((f,u)=>u[1]-f[1])[0];c&&(a.at=c[0])}const r=rs(ss(i)).map(([a,o])=>[Math.round(a),Math.round(o)]);return r.length>=4?r:null}const Xn=s=>Math.abs(s.b-s.a);function ds(s){return s.map((t,e)=>{const n=s[(e+1)%s.length],i=t[0]===n[0];return i?{v:i,at:t[0],a:t[1],b:n[1]}:{v:i,at:t[1],a:t[0],b:n[0]}}).filter(t=>t.a!==t.b)}function ss(s){const t=s.map(e=>({...e}));for(let e=0;t.length>1&&e<t.length;){const n=t[(e+1)%t.length];if(t[e].v!==n.v){e++;continue}const i=t[e],r=Xn(i)>=Xn(n)?i.at:n.at;t[e]={v:i.v,at:r,a:i.a,b:n.b},t.splice((e+1)%t.length,1),e=0}return t}function rs(s){const t=s.map((e,n)=>{const i=s[(n+s.length-1)%s.length];return e.v?[e.at,i.at]:[i.at,e.at]});return s.forEach((e,n)=>{const i=t[n],r=t[(n+1)%t.length],a=e.v?1:0;e.a=i[a],e.b=r[a]}),t}const Wo=s=>ds(s).map(t=>({v:t.v,at:t.at,from:Math.min(t.a,t.b),to:Math.max(t.a,t.b)}));function Yx(s,t,e,n,i,r){const a=Re.outer,o=n.map(Pi),l=[];for(const h of Wo(i)){const c=o.filter(m=>m.v===h.v&&Math.abs(m.at-h.at)<=a.onEdge&&m.to>h.from&&m.from<h.to);if(!c.length)continue;const f=c.reduce((m,p)=>p.to-p.from>m.to-m.from?p:m).t,u=m=>c.some(g=>m>=g.from-f/2&&m<=g.to+f/2)?!1:[-.3,-.15,0,.15,.3].filter(g=>{const M=h.at+f*g,y=Math.round(t.x+(h.v?M:m)/r),x=Math.round(t.y+t.height-(h.v?m:M)/r);return y>=0&&x>=0&&y<s.width&&x<s.height&&Math.abs(s.data[x*s.width+y]-e)<=Re.shadeRange}).length>=4;let d=null;for(let m=h.from;m<=h.to;m+=r){if(u(m)){d??(d=m);continue}if(d!==null&&m-d>=a.missed){const p=Math.round(d),g=Math.round(m);l.push(h.v?{p1:[h.at,p],p2:[h.at,g],thickness:f}:{p1:[p,h.at],p2:[g,h.at],thickness:f})}d=null}}return l}function rx(s,t,e,n,i,r){const a=Ho(s,t,e).map(([l,h])=>[n+l*r,i+h*r]),o=ss(ds(a));return o.length>=4?rs(o).map(([l,h])=>[Math.round(l),Math.round(h)]):null}function Jx(s,t){const e=Re.outer,n=Re.balcony,i=[...s.map(Pi),...Wo(t).map(E=>({...E,t:n.edge}))];if(!i.length)return[];const r=E=>i.flatMap(S=>S.v===E?[S.at-S.t,S.at+S.t]:[S.from-S.t,S.to+S.t]),a=r(!0),o=r(!1),l=e.cell,h=l*4,c=Math.min(...a)-h,f=Math.min(...o)-h,u=Math.ceil((Math.max(...a)+h-c)/l),d=Math.ceil((Math.max(...o)+h-f)/l),m=new Uint8Array(u*d);for(const E of i){const S=Math.max(E.t/2,l),[v,_,C,N]=E.v?[E.at-S,E.at+S,E.from-S,E.to+S]:[E.from-S,E.to+S,E.at-S,E.at+S];for(let P=Math.max(0,Math.round((C-f)/l));P<Math.min(d,(N-f)/l);P++)m.fill(1,P*u+Math.max(0,Math.round((v-c)/l)),P*u+Math.min(u,Math.ceil((_-c)/l)))}const p=new Uint8Array(u*d),g=[0];for(p[0]=1;g.length;){const E=g.pop(),S=E%u,v=(E-S)/u;for(const _ of[S>0?E-1:-1,S<u-1?E+1:-1,v>0?E-u:-1,v<d-1?E+u:-1])_>=0&&!p[_]&&!m[_]&&(p[_]=1,g.push(_))}const M=new Uint8Array(u*d);for(let E=0;E<M.length;E++){if(p[E]||m[E])continue;const S=E%u,v=(E-S)/u;Dc([c+(S+.5)*l,f+(v+.5)*l],t)||(M[E]=1)}const y=[],x=new Uint8Array(u*d),b=Math.round(n.narrow/l),w=Rc(M,u,d,b);for(let E=0;E<w.length;E++){if(!w[E]||x[E])continue;const S=[E];x[E]=1;for(let N=0;N<S.length;N++){const P=S[N],D=P%u;for(const A of[D>0?P-1:-1,D<u-1?P+1:-1,P-u,P+u])A>=0&&A<w.length&&w[A]&&!x[A]&&(x[A]=1,S.push(A))}if(S.length*l*l<n.minArea*1e6)continue;const v=new Uint8Array(u*d);for(const N of S)v[N]=1;const _=Ho(v,u,d).map(([N,P])=>[c+N*l,f+P*l]),C=ss(ds(_));C.length<4||y.push(rs(C).map(([N,P])=>[Math.round(N),Math.round(P)]))}return y}function Kx(s,t,e,n,i){const r=Re.outer,a=n.map(Pi).filter(c=>c.t>=Re.exteriorThickness),o=[],l=(c,f)=>{const u=Math.round(t.x+c/i),d=Math.round(t.y+t.height-f/i);return u>=0&&d>=0&&u<s.width&&d<s.height&&Math.abs(s.data[d*s.width+u]-e)<=Re.shadeRange},h=(c,f)=>n.some(u=>{const d=Pi(u),[m,p]=d.v?[f,c]:[c,f];return Math.abs(p-d.at)<=d.t/2&&m>=d.from-d.t/2&&m<=d.to+d.t/2});for(const c of a.filter(f=>!f.v))for(const f of a.filter(u=>u.v)){const u=f.at,d=c.at,m=Math.min(c.t,f.t);if(u>c.from-m&&u<c.to+m&&d>f.from-m&&d<f.to+m||Math.max(c.from-u,u-c.to)>r.post||Math.max(f.from-d,d-f.to)>r.post||h(u,d))continue;let p=0,g=0;for(let S=-.3;S<=.31;S+=.15)for(let v=-.3;v<=.31;v+=.15)g++,l(u+S*m,d+v*m)&&p++;if(p<g*r.postFill)continue;const M=(S,v)=>{let _=0;const C=S?f.t:c.t;for(;_<r.post&&[-.3,-.15,0,.15,.3].filter(N=>S?l(u+N*C,d+v*(_+i)):l(u+v*(_+i),d+N*C)).length>=4;)_+=i;return _},[y,x,b,w]=[M(!1,-1),M(!1,1),M(!0,-1),M(!0,1)],E=S=>Math.round(S);o.push({p1:[E(u-y),E(d)],p2:[E(u+x),E(d)],thickness:c.t},{p1:[E(u),E(d-b)],p2:[E(u),E(d+w)],thickness:f.t})}return o}function Qx(s,t){const e=Re.outer,n=Wo(t);return s.flatMap(i=>{const r=Pi(i),a=r.v?1:0,o=t.filter(c=>Math.abs(c[1-a]-r.at)<=e.onEdge).map(c=>c[a]).concat(n.filter(c=>c.v!==r.v&&r.at>c.from&&r.at<c.to).map(c=>c.at)).filter(c=>c>r.from+e.piece&&c<r.to-e.piece).sort((c,f)=>c-f),l=[r.from,...o.filter((c,f)=>f===0||c-o[f-1]>e.piece),r.to],h=[];for(let c=0;c+1<l.length;c++){const f=(l[c]+l[c+1])/2,d=n.some(p=>p.v===r.v&&Math.abs(p.at-r.at)<=e.onEdge&&f>=p.from-20&&f<=p.to+20)||!Dc(r.v?[r.at,f]:[f,r.at],t),m=h[h.length-1];m&&m.exterior===d?m.to=l[c+1]:h.push({from:l[c],to:l[c+1],exterior:d})}return h.map(c=>({...i,p1:r.v?[r.at,c.from]:[c.from,r.at],p2:r.v?[r.at,c.to]:[c.to,r.at],exterior:c.exterior}))})}function Dc([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++)e[i][1]>t!=e[r][1]>t&&s<(e[r][0]-e[i][0])*(t-e[i][1])/(e[r][1]-e[i][1])+e[i][0]&&(n=!n);return n}function ox(s){const t=s;return!t||t.format!=="plan-interchange"||!Array.isArray(t.floors)?!1:"y_up"in t||t.floors.some(e=>(e.walls??[]).some(n=>Array.isArray(n.p1)))}const Yr=yg,gn=(Al.outer-Al.inner)/2;function ax(s){var r,a,o,l,h;if(s.y_up===!1)throw new Error("y が下向きの座標には、まだ対応していません");const t=[],e=[],n=s.floors.map((c,f)=>{var _,C,N,P,D,A,z;const u=[],d=[],m=[],p=[],g=new Map((c.walls??[]).map(T=>[T.id,T])),M=new Map,y=Math.min(0,...(c.rooms??[]).map(T=>T.floor_level_mm??0));for(const T of c.walls??[]){if(T.kind==="kamachi"&&y===0)continue;const H=Yr[T.kind],V=H??Yr.interior;if(!V.render)continue;H||e.push({floor:c.id,message:`知らない壁の種類「${T.kind}」（${T.id}）を内壁として表示`,position:[(T.p1[0]+T.p2[0])/2,(T.p1[1]+T.p2[1])/2]});let R=[...T.p1],U=[...T.p2];if(T.kind==="exterior"&&T.outside){const L=U[0]-R[0],X=U[1]-R[1],$=Math.hypot(L,X)||1,B=T.outside==="right"?[X/$,-L/$]:[-X/$,L/$],q=[L/$,X/$];R=[R[0]+B[0]*gn-q[0]*gn,R[1]+B[1]*gn-q[1]*gn],U=[U[0]+B[0]*gn+q[0]*gn,U[1]+B[1]*gn+q[1]*gn],M.set(T.id,gn)}const W=T.kind==="exterior"?"exterior":T.kind==="koshikabe"||T.kind==="guard"?"wainscot":T.kind==="parapet"?"outdoor":"interior";u.push({id:T.id,kind:W,start:R,end:U,thickness:V.thickness,...(T.kind==="koshikabe"||T.kind==="guard")&&T.height_mm?{heightMm:T.height_mm}:{},...T.kind==="sagari"?{hanging:!0,hangMm:T.drop_mm??null}:{},...T.kind==="kamachi"?{baseMm:y,heightMm:-y}:{}})}for(const T of c.openings??[]){const H=g.get(T.wall),V=T.type,R=V.startsWith("window")?"window":V==="pass_through"?"opening":"door";if(H&&!((_=Yr[H.kind])!=null&&_.render))continue;const U=T.height_mm==null&&R==="window"?wg(T.code):null,W=T.height_mm??U;d.push({id:T.id,category:R,type:V,wallId:T.wall,offset:T.from_mm+T.width_mm/2+(M.get(T.wall)??0),width:T.width_mm,height:W,sillHeight:T.sill_mm??null,symbol:null,isEntrance:V.startsWith("entrance"),hinge:T.hinge??null,...T.split_mm!=null?{split:T.split_mm+(M.get(T.wall)??0)}:{},...U!=null?{heightSource:"code"}:{}})}const x=(c.walls??[]).filter(T=>T.kind!=="guard"&&T.kind!=="parapet").map(T=>({a:T.p1,b:T.p2})),b=Yg(x);for(const T of c.rooms??[]){const H=T.points&&T.points.length>=3?T.points:Kg(T.seed,b);H||e.push({floor:c.id,message:`部屋「${T.name}」が壁で閉じていない（床を作れない）`,position:T.seed}),m.push({id:`${c.id}-${T.id}`,name:T.name,polygon:H?Qg(H).map(V=>[Math.round(V[0]),Math.round(V[1])]):null,labelPosition:T.seed,floorLevelMm:T.floor_level_mm??0,ceilingMm:T.ceiling_mm??null})}if(c.outline&&c.outline.length>=3&&(c.rooms??[]).every(T=>T.points)){const T=(c.lowered??[]).filter(R=>R.points.length>=4),H=[...T.map(R=>R.points),...(c.rooms??[]).map(R=>R.points)];(H.length?cx(c.outline,H):[{ring:c.outline,holes:[]}]).forEach(({ring:R,holes:U},W)=>m.push({id:`${c.id}-outline${W?W+1:""}`,name:`${f+1}階`,polygon:R,whole:!0,...U.length?{holes:U}:{}}));for(const R of T)m.push({id:`${c.id}-${R.id}`,name:R.name,polygon:R.points,labelPosition:null,floorLevelMm:R.floor_level_mm,ceilingMm:Math.round(Vo.ceiling*1e3-R.floor_level_mm)})}for(const T of[...c.fixtures??[],...c.storage??[],...c.furniture??[]]){if(!T.size_mm){e.push({floor:c.id,message:`設備 ${T.id}（${T.kind??T.part??"?"}）は大きさ（size_mm）がないので置けない`,position:T.pos});continue}const[H,V]=T.size_mm;p.push({id:T.id,type:lx(T.kind),position:[T.pos[0],T.pos[1]],size:[H,V],rotation:T.rot_deg??0,height:T.height_mm??null,...T.back?{back:T.back,parts:(T.parts??[]).map(R=>({kind:R.kind,position:R.pos,size:R.size_mm}))}:{}})}const w=[];for(const T of c.stairs??[]){if(!((C=T.cells)!=null&&C.length)&&!((N=T.steps)!=null&&N.length)){e.push({floor:c.id,message:`階段 ${T.id} にマスがない（作らない）`});continue}w.push({id:T.id,cells:T.cells??[],rail:T.rail??null,...(P=T.steps)!=null&&P.length?{steps:T.steps,open:!!T.open,...(D=T.guards)!=null&&D.length?{guards:T.guards}:{},...(A=T.holes)!=null&&A.length?{holes:T.holes}:{}}:{}})}const E=(c.roofs??[]).map(T=>({id:T.id,kind:T.kind,points:T.points,pitch:T.pitch??null,eaveMm:T.eave_mm??null,ridge:T.ridge??null,slope:T.slope??null})),S=(c.ceilings??[]).map(T=>({id:T.id,kind:T.kind,points:T.points,heightMm:T.height_mm??null})),v=(c.outdoor??[]).filter(T=>{var H;return(T.kind==="porch"||T.kind==="step"||T.kind==="balcony")&&(((H=T.points)==null?void 0:H.length)??0)>=3}).map(T=>({kind:T.kind,points:T.points}));return{id:c.id,level:f+1,levelMm:c.level_mm??null,floorHeightMm:c.floor_height_mm??null,walls:u,openings:d,rooms:m,fixtures:p,stairs:w,roofs:E,ceilings:S,outdoor:v,voids:(c.voids??[]).map(T=>T.points),...(z=c.steps)!=null&&z.length?{steps:c.steps.map(T=>T.points)}:{}}});return{pi:{format:"plan-interchange",version:s.version,units:"mm",source:{tool:((r=s.meta)==null?void 0:r.created_by)??"jw-auto-plan",cad:"walkinhome",stage:s.stage??"detected",title:((a=s.meta)==null?void 0:a.title)??null,projectId:((o=s.meta)==null?void 0:o.project_id)??null},glToFlMm:((l=s.meta)==null?void 0:l.gl_to_fl_mm)??null,northDeg:((h=s.meta)==null?void 0:h.north_deg)??null,floors:n,warnings:[...s.warnings??[],...e,...t.map(c=>{const f=/^([^：]+)：(.*)$/.exec(c);return f?{floor:f[1],message:f[2]}:{message:c}})]},notes:t}}function lx(s){return s?/kitchen/i.test(s)?"kitchen":/^ub$|unit_?bath|^bath/i.test(s)?"unit_bath":/toilet|^wc$/i.test(s)?"toilet":/slop/i.test(s)?"slop_sink":/^washer$/i.test(s)?"washer":/vanity|wash|sink/i.test(s)?"vanity":s:"other"}function cx(s,t){const n=s.map(d=>d[0]),i=s.map(d=>d[1]),r=Math.min(...n)-25,a=Math.min(...i)-25,o=Math.ceil((Math.max(...n)+25-r)/25),l=Math.ceil((Math.max(...i)+25-a)/25),h=(d,m,p)=>{let g=!1;for(let M=0,y=d.length-1;M<d.length;y=M++)d[M][1]>p!=d[y][1]>p&&m<(d[y][0]-d[M][0])*(p-d[M][1])/(d[y][1]-d[M][1])+d[M][0]&&(g=!g);return g},c=new Uint8Array(o*l);for(let d=0;d<l;d++)for(let m=0;m<o;m++){const p=r+(m+.5)*25,g=a+(d+.5)*25;h(s,p,g)&&!t.some(M=>h(M,p,g))&&(c[d*o+m]=1)}const f=[],u=new Uint8Array(o*l);for(let d=0;d<c.length;d++){if(!c[d]||u[d])continue;const m=new Uint8Array(o*l),p=[d];u[d]=1;for(let y=0;y<p.length;y++){const x=p[y],b=x%o;m[x]=1;for(const w of[b>0?x-1:-1,b<o-1?x+1:-1,x-o,x+o])w>=0&&w<c.length&&c[w]&&!u[w]&&(u[w]=1,p.push(w))}if(p.length<16)continue;const g=rx(m,o,l,r,a,25);if(!g)continue;const M=t.filter(y=>y.every(x=>h(g,x[0],x[1])));f.push({ring:g,holes:M})}return f}const ae=s=>Math.round(s*1e4)/1e4,Vt={front:{color:"#ece9e3",roughness:.28},counter:{color:"#f3f2ef",roughness:.22},plinth:{color:"#3b3c3e",roughness:.6},carcass:{color:"#4a4b4d",roughness:.7},seam:{color:"#2b2c2e",roughness:.8},china:{color:"#f7f7f5",roughness:.12},seat:{color:"#efefec",roughness:.3},hob:{color:"#161718",roughness:.08,metalness:.2},ring:{color:"#55585c",roughness:.3},mirror:{color:"#9eadb4",roughness:.05,metalness:.7},mirrorFrame:{color:"#b4b8bb",roughness:.3,metalness:.6},ubFloor:{color:"#c9cbca",roughness:.7},apron:{color:"#eeeeeb",roughness:.25},fridge:{color:"#e4e5e4",roughness:.25,metalness:.15},washer:{color:"#f1f1ef",roughness:.3},shoe:{color:"#d9cbb6",roughness:.55},leg:{color:"#4a3a2c",roughness:.6}};function hx(s,t,e){const n=(P,D)=>{const[A,z]=e(P),T=D[0]/2e3,H=D[1]/2e3;return[A-T,A+T,z-H,z+H]},i=n(s.position,s.size),r=P=>{var A;const D=(A=s.parts)==null?void 0:A.find(z=>z.kind===P);return D?n(D.position,D.size):null},a=[],o=([P,D,A,z],T,H,V,R=0)=>{D-P>.002&&z-A>.002&&H-T>.001&&a.push({type:"box",layer:t,level:t,material:V,box:[ae(P),ae(D),ae(T),ae(H),ae(A),ae(z)],...R?{radius:R}:{}})},l=(P,D,A,z,T,H)=>a.push({type:"cylinder",layer:t,level:t,material:H,at:[ae(P),ae((z+T)/2),ae(D)],radius:ae(A),height:ae(T-z)}),h=([P,D,A,z],T)=>[P+T,D-T,A+T,z-T],c=s.back??"n",f=c==="n"||c==="s",u=f?i[1]-i[0]:i[3]-i[2],d=f?i[3]-i[2]:i[1]-i[0],m=f?(i[0]+i[1])/2:(i[2]+i[3])/2,p=c==="n"?i[2]:c==="s"?i[3]:c==="w"?i[0]:i[1],g=c==="n"||c==="w"?1:-1,M=(P,D)=>f?[m+P,p+g*D]:[p+g*D,m+P],y=(P,D,A,z)=>{const[T,H]=M(P,A),[V,R]=M(D,z);return[Math.min(T,V),Math.max(T,V),Math.min(H,R),Math.max(H,R)]},x=(P,D,A,z,T,H,V)=>{const U=[],W=(q,Z)=>{const Y=q/32*Math.PI*2,[K,tt]=M(P+Math.cos(Y)*A,D+Math.sin(Y)*z);return[ae(K),ae(Z),ae(tt)]},[L,X]=M(P,D),$=(f?1:-1)*g<0,B=(q,Z,Y)=>U.push(...$?[q,Y,Z]:[q,Z,Y]);for(let q=0;q<32;q++)B([ae(L),ae(H),ae(X)],W(q+1,H),W(q,H)),B([ae(L),ae(T),ae(X)],W(q,T),W(q+1,T)),B(W(q,T),W(q+1,H),W(q+1,T)),B(W(q,T),W(q,H),W(q+1,H));a.push({type:"mesh",layer:t,level:t,triangles:U,material:V})},b=(P,D,A,z)=>P.forEach(T=>o(y(T-.002,T+.002,D,D+.003),A,z,Vt.seam)),w=(P,D,A,z)=>P.forEach(T=>o(y(A,z,D,D+.003),T-.002,T+.002,Vt.seam)),E=(P,D,A,z)=>o(y(P,D,A,A+.022),z-.008,z+.008,"stainless",.006),S=(P,D,A,z)=>o(y(P-.008,P+.008,D,D+.022),A,z,"stainless",.006),v=(P,D,A,z,T,H=0)=>{const[V,R,U,W]=P,L=[V,R,...D.flatMap($=>[$[0],$[1]])].map($=>Math.min(R,Math.max(V,$))).sort(($,B)=>$-B),X=[U,W,...D.flatMap($=>[$[2],$[3]])].map($=>Math.min(W,Math.max(U,$))).sort(($,B)=>$-B);for(let $=0;$+1<L.length;$++)for(let B=0;B+1<X.length;B++){const q=(L[$]+L[$+1])/2,Z=(X[B]+X[B+1])/2;D.some(Y=>q>Y[0]&&q<Y[1]&&Z>Y[2]&&Z<Y[3])||o([L[$],L[$+1],X[B],X[B+1]],A,z,T,H)}},_=(P,D,A,z)=>{const[T,H,V,R]=P,U=.006,W=D-A;o(P,W-U,W,z),o([T,H,V,V+U],W,D,z),o([T,H,R-U,R],W,D,z),o([T,T+U,V,R],W,D,z),o([H-U,H,V,R],W,D,z),l((T+H)/2,(V+R)/2,.035,W,W+.002,"steel")},C=(P,D,A,z,T)=>{const[H,V]=M(P,D);l(H,V,.024,A,A+.04,"stainless"),l(H,V,.013,A+.04,A+z,"stainless"),o(y(P-.011,P+.011,D,D+T),A+z-.022,A+z,"stainless"),o(y(P+.012,P+.11,D-.008,D+.008),A+z*.55,A+z*.55+.014,"stainless")},N=(P,D,A,z,T,H,V={})=>{var q,Z;const R=V.plinth??0,U=.018,W=.0025;R&&o(y(P+.01,D-.01,0,A-.06),z,z+R,Vt.plinth);const L=z+R;o(y(P,D,0,A-U),L,T,Vt.carcass);const X=Math.max(1,Math.round((D-P)/.6)),$=(D-P)/X,B=(q=V.drawers)!=null&&q.length?[L,...V.drawers.map(Y=>L+(T-L)*Y),T]:[L,T];for(let Y=0;Y<X;Y++)for(let K=0;K+1<B.length;K++){const tt=P+$*Y+W,ht=P+$*(Y+1)-W;o(y(tt,ht,A-U,A),B[K]+W,B[K+1]-W,H,.003)}if((Z=V.drawers)!=null&&Z.length)for(const Y of B.slice(1))for(let K=0;K<X;K++)E(P+$*K+.06,P+$*(K+1)-.06,A,Y-.04);else for(let Y=0;Y<X;Y++){const K=P+$*(Y+.5),tt=Y%2===0?1:-1,ht=V.tall?[L+(T-L)*.42,L+(T-L)*.58]:[T-.2,T-.05];S(K+tt*($/2-.05),A,ht[0],ht[1])}};if(s.type==="kitchen"||s.type==="counter"){const P=ee.kitchen,D=d,A=r("sink"),z=r("cooktop");if(N(-u/2+.005,u/2-.005,D-.025,0,P-.04,Vt.front,{plinth:.08,drawers:[.38,.72]}),v(i,A?[A]:[],P-.04,P,Vt.counter,A?0:.006),A){_(h(A,.01),P,.2,"stainless"),o(A,P-.002,P+.001,"alu");const[T,H]=[(A[0]+A[1])/2,(A[2]+A[3])/2],V=f?T-m:H-m,R=f?Math.min(Math.abs(A[2]-p),Math.abs(A[3]-p)):Math.min(Math.abs(A[0]-p),Math.abs(A[1]-p));C(V,Math.max(.03,R-.05),P,.32,.2)}if(z){o(z,P,P+.006,Vt.hob);const[T,H,V,R]=z,U=H-T>=R-V,W=U?H-T:R-V,L=U?R-V:H-T;for(const[X,$,B]of[[.27,.42,1],[.73,.42,1],[.5,.78,.7]]){const q=U?T+W*X:T+L*$,Z=U?V+L*$:V+W*X,Y=Math.min(W,L)*.19*B;l(q,Z,Y,P+.006,P+.0068,Vt.ring),l(q,Z,Y-.006,P+.0068,P+.0072,Vt.hob)}}}else if(s.type==="unit_bath"){o(i,0,.05,Vt.ubFloor);const P=i[1]-i[0]>=i[3]-i[2],D=r("tub")??(P?[i[0]+.05,i[1]-.05,i[2]+.05,i[2]+(i[3]-i[2])*.5]:[i[0]+.05,i[0]+(i[1]-i[0])*.5,i[2]+.05,i[3]-.05]),[A,z,T,H]=D,V=ee.tubRim;o(D,.05,.12,"white"),o(h(D,V),.12,.13,Vt.china),o([A,z,T,T+V],.12,ee.tub,"white"),o([A,z,H-V,H],.12,ee.tub,"white"),o([A,A+V,T+V,H-V],.12,ee.tub,"white"),o([z-V,z,T+V,H-V],.12,ee.tub,"white");const R=P?T-i[2]>i[3]-H?"z0":"z1":A-i[0]>i[1]-z?"x0":"x1",U=R==="z0"?[A,z,T-.015,T]:R==="z1"?[A,z,H,H+.015]:R==="x0"?[A-.015,A,T,H]:[z,z+.015,T,H];o(U,.05,ee.tub-.01,Vt.apron);const W=R==="z0"?[i[0],i[1],i[2],T]:R==="z1"?[i[0],i[1],H,i[3]]:R==="x0"?[i[0],A,i[2],i[3]]:[z,i[1],i[2],i[3]];W[1]-W[0]>.2&&W[3]-W[2]>.2&&l((W[0]+W[1])/2,(W[2]+W[3])/2,.06,.05,.052,"steel")}else if(s.type==="toilet"){const P=Math.min(u-.02,.44),D=Math.min(d*.3,.2),A=Math.min(.24,(d-D)/2-.01),z=Math.min(u/2-.02,.19),T=D+A;o(y(-P/2,P/2,.01,D),.36,ee.toiletTank-.02,Vt.china,.03),o(y(-P/2-.005,P/2+.005,.005,D+.008),ee.toiletTank-.02,ee.toiletTank,Vt.seat,.01),o(y(-z*.55,z*.55,D-.02,D+.06),.3,.42,Vt.china,.03),x(0,T+.02,z*.6,A*.72,0,.3,Vt.china),x(0,T,z,A,.26,ee.toiletSeat-.03,Vt.china),x(0,T,z,A,ee.toiletSeat-.03,ee.toiletSeat-.01,Vt.seat),x(0,T-.01,z*.97,A*.97,ee.toiletSeat-.01,ee.toiletSeat+.02,Vt.seat)}else if(s.type==="bed"||s.type==="futon"){const P=s.type==="futon",D=P?ee.futon:ee.bed;if(!P){o(h(i,.01),.05,D*.45,"wood",.01),o(y(-u/2,u/2,0,.05),0,ee.headboard,"wood",.012);for(const[T,H]of[[-1,1],[1,1]])o(y(T*(u/2-.06)-.03,T*(u/2-.06)+.03,d-.08*H,d-.02),0,.05,Vt.leg)}o(y(-u/2+.025,u/2-.025,P?0:.05,d-.025),P?0:D*.45,D,"bed",.05),o(y(-u/2+.01,u/2-.01,d*.3,d-.01),D-.08,D+.05,"fabric",.04);const A=u>=1.2,z=A?u/2-.12:Math.min(.6,u-.2);for(const T of A?[-u/4,u/4]:[0]){const H=r("pillow")&&!A?r("pillow"):y(T-z/2,T+z/2,.1,.42);o(H,D,D+.12,"bed",.05)}}else if(s.type==="fridge"){const P=(s.height??1800)/1e3,D=d-.01;o(y(-u/2+.01,u/2-.01,.02,D),.02,P,Vt.fridge,.02),w([P*.36,P*.6-.01],D,-u/2+.01,u/2-.01),b([0],D,P*.6,P),S(-.04,D,P*.68,P*.86),S(.04,D,P*.68,P*.86),E(-u/2+.1,u/2-.1,D,P*.36-.05),E(-u/2+.1,u/2-.1,D,P*.6-.06)}else if(s.type==="washer"){const P=Math.min((s.height??1e3)/1e3,1.05),D=Math.min(u,d)/2-.02;o(y(-D,D,.04,d-.02),.06,P-.12,Vt.washer,.03),o(y(-D,D,.04,d-.02),P-.12,P-.1,Vt.seam),o(y(-D+.02,D-.02,.2,d-.04),P-.1,P-.07,Vt.washer,.012),o(y(-D,D,.04,.18),P-.1,P,Vt.washer,.02),o(y(-D+.04,D-.04,.17,.18),P-.08,P-.02,{color:"#5a6066",roughness:.2}),o(y(-D+.03,D-.03,.05,d-.05),0,.06,Vt.plinth)}else if(s.type==="shelf"){const P=(s.height??2e3)/1e3;for(const T of[P*.9,P*.9-.3])o(y(-u/2,u/2,0,Math.min(d,.45)),T-.024,T,"wood",.004);const[D,A]=M(0,Math.min(d,.6)/2),z=f?[i[0]+.03,i[1]-.03,A-.013,A+.013]:[D-.013,D+.013,i[2]+.03,i[3]-.03];o(z,P*.9-.36,P*.9-.334,"stainless")}else if(s.type==="genkan_tall"||s.type==="genkan_low"||s.type==="cupboard"){const P=(s.height??(s.type==="genkan_low"?900:2e3))/1e3,D=P>1.2,A=s.type==="genkan_tall"?.25:.04;N(-u/2+.005,u/2-.005,d-.01,A,Math.min(P,2.4),Vt.shoe,{tall:D})}else if(s.type==="dining"||s.type==="desk"){const P=(s.height??700)/1e3,D=.03,A=.05;o(i,P-D,P,"wood",.008);for(const[z,T]of[[0,0],[0,1],[1,0],[1,1]]){const H=z?i[1]-.05-A:i[0]+.05,V=T?i[3]-.05-A:i[2]+.05;o([H,H+A,V,V+A],0,P-D,Vt.leg,.006)}s.type==="desk"&&o(y(-u/2+.1,u/2-.1,.03,.05),P-.2,P-D,Vt.leg)}else if(s.type==="sofa3"||s.type==="sofa2"){const P=Math.min((s.height??800)/1e3,.85),D=Math.min(.12,u*.08),A=Math.min(.2,d*.24),z=.42,T=s.type==="sofa3"?3:2,H=(u-2*D)/T;o(y(-u/2+.01,u/2-.01,.01,d-.01),.1,.28,"upholsteryDark",.03);for(let V=0;V<T;V++){const R=-u/2+D+H*V+.006,U=-u/2+D+H*(V+1)-.006;o(y(R,U,A+.01,d-.015),.27,z,"upholstery",.045),o(y(R,U,.03,A+.06),z-.04,P-.06,"upholstery",.06),o(y(R+.01,U-.01,.02,A+.02),P-.12,P,"upholstery",.05)}o(y(-u/2+D,u/2-D,.005,.04),.27,P-.04,"upholsteryDark",.015);for(const V of[-1,1])o(y(V<0?-u/2:u/2-D,V<0?-u/2+D:u/2,.01,d-.01),.1,.6,"upholsteryDark",.05);for(const[V,R]of[[0,0],[0,1],[1,0],[1,1]]){const[U,W]=M(V?u/2-.08:-u/2+.08,R?d-.08:.08);l(U,W,.018,0,.1,Vt.leg)}}else if(s.type==="vanity"){const P=ee.vanity;N(-u/2+.01,u/2-.01,d-.03,0,P-.05,Vt.front,{plinth:.1});const D=r("basin")??y(-Math.min(.24,u/2-.08),Math.min(.24,u/2-.08),Math.max(.12,d-.42),d-.06);v(y(-u/2,u/2,0,d),[D],P-.05,P,Vt.counter),_(D,P,.13,Vt.china);const A=f?(D[0]+D[1])/2-m:(D[2]+D[3])/2-m;C(A,.06,P,.2,.13),o(y(-u/2+.03,u/2-.03,.002,.03),ee.mirror[0],ee.mirror[1],Vt.mirrorFrame),o(y(-u/2+.05,u/2-.05,.03,.034),ee.mirror[0]+.02,ee.mirror[1]-.02,Vt.mirror)}else{const P=(s.height??450)/1e3;N(-u/2,u/2,d-.005,0,P,"wood",{plinth:.04,drawers:[.55]})}return a}const Fe=s=>Math.round(s*1e4)/1e4,yi=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],Ic=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],ux=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2];function Le(s,t,e){const n=s.filter((i,r)=>r===0||Math.hypot(...yi(i,s[r-1]))>1e-6);n.length>2&&Math.hypot(...yi(n[0],n[n.length-1]))<1e-6&&n.pop();for(let i=1;i+1<n.length;i++){const r=n[0],a=n[i],o=n[i+1],l=Ic(yi(a,r),yi(o,r));if(Math.hypot(...l)<1e-9)continue;const h=ux(l,t)>=0?[r,a,o]:[r,o,a];e.push(...h.map(c=>c.map(Fe)))}}function wn(s,t,e,n){const i=s.reduce((a,o)=>a+o[0],0)/s.length,r=s.reduce((a,o)=>a+o[1],0)/s.length;Le(s.map(([a,o])=>[a,e,o]),[0,1,0],n),Le(s.map(([a,o])=>[a,t,o]),[0,-1,0],n);for(let a=0;a<s.length;a++){const o=s[a],l=s[(a+1)%s.length],h=[(o[0]+l[0])/2-i,0,(o[1]+l[1])/2-r];Le([[o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]]],h,n)}}function fx(s,t,e,n,i,r={}){const a=[],o=s.pitch??Vn.pitch,l=(s.eaveMm??Vn.eaveMm)/1e3;s.pitch==null&&a.push(`屋根の勾配：既定値 ${Vn.pitch} 寸`),s.eaveMm==null&&a.push(`軒の出：既定値 ${Vn.eaveMm}mm`);const h=s.points.map(n),c=h.map(q=>q[0]),f=h.map(q=>q[1]),u=Math.min(...c),d=Math.max(...c),m=Math.min(...f),p=Math.max(...f);h.length===4&&h.every(([q,Z])=>(Math.abs(q-u)<.002||Math.abs(q-d)<.002)&&(Math.abs(Z-m)<.002||Math.abs(Z-p)<.002))||i.push(`屋根 ${s.id} が軸にそった四角でないので、外側を囲む四角で作った`);const M=o/10,y=Vn.thickness,x=Vn.wallOuter,b=e+M*x+.01,w=d-u,E=p-m,S=r.x0?u:u-l,v=r.x1?d:d+l,_=r.z0?m:m-l,C=r.z1?p:p+l,N=b-M*l,P=[],D=[],A=s.kind;if(A==="flat")P.push([[S,b,_],[v,b,_],[v,b,C],[S,b,C]]);else if(A==="shed"){const q=s.slope??"s";s.slope==null&&a.push("片流れの向き：既定値 南へ下がる");const Y=q==="s"||q==="n"?E:w,K=(ht,J)=>b+M*(q==="s"?p-J:q==="n"?J-m:q==="e"?d-ht:ht-u);P.push([[S,_],[v,_],[v,C],[S,C]].map(([ht,J])=>[ht,K(ht,J),J]));const tt=b+M*Y;q==="s"&&D.push([[u,b,m],[u,tt,m],[u,b,p]],[[d,b,m],[d,tt,m],[d,b,p]],[[u,b,m],[d,b,m],[d,tt,m],[u,tt,m]]),q==="n"&&D.push([[u,b,p],[u,tt,p],[u,b,m]],[[d,b,p],[d,tt,p],[d,b,m]],[[u,b,p],[d,b,p],[d,tt,p],[u,tt,p]]),q==="e"&&D.push([[u,b,m],[u,tt,m],[d,b,m]],[[u,b,p],[u,tt,p],[d,b,p]],[[u,b,m],[u,b,p],[u,tt,p],[u,tt,m]]),q==="w"&&D.push([[d,b,m],[d,tt,m],[u,b,m]],[[d,b,p],[d,tt,p],[u,b,p]],[[d,b,m],[d,b,p],[d,tt,p],[d,tt,m]])}else{const q=s.ridge&&s.ridge!=="auto"?s.ridge:w>=E?"x":"y";!s.ridge&&A!=="hip"&&a.push("切妻の棟の向き：既定値 長い辺の向き");const Z=A==="hip"?w>=E:q==="x",Y=(Z?E:w)/2,K=b+M*Y;if(Z){const tt=(m+p)/2;if(A==="hip"){const ht=u+Y,J=d-Y;P.push([[S,N,_],[v,N,_],[J,K,tt],[ht,K,tt]]),P.push([[S,N,C],[v,N,C],[J,K,tt],[ht,K,tt]]),P.push([[S,N,_],[ht,K,tt],[S,N,C]]),P.push([[v,N,_],[J,K,tt],[v,N,C]])}else P.push([[S,b-M*(m-_),_],[v,b-M*(m-_),_],[v,K,tt],[S,K,tt]]),P.push([[S,b-M*(C-p),C],[v,b-M*(C-p),C],[v,K,tt],[S,K,tt]]),D.push([[u,b,m],[u,K,tt],[u,b,p]],[[d,b,m],[d,K,tt],[d,b,p]])}else{const tt=(u+d)/2;if(A==="hip"){const ht=m+Y,J=p-Y;P.push([[S,N,_],[S,N,C],[tt,K,J],[tt,K,ht]]),P.push([[v,N,_],[v,N,C],[tt,K,J],[tt,K,ht]]),P.push([[S,N,_],[tt,K,ht],[v,N,_]]),P.push([[S,N,C],[tt,K,J],[v,N,C]])}else P.push([[S,b-M*(u-S),_],[S,b-M*(u-S),C],[tt,K,C],[tt,K,_]]),P.push([[v,b-M*(v-d),_],[v,b-M*(v-d),C],[tt,K,C],[tt,K,_]]),D.push([[u,b,m],[tt,K,m],[d,b,m]],[[u,b,p],[tt,K,p],[d,b,p]])}A!=="gable"&&A!=="hip"&&i.push(`屋根 ${s.id} の種類「${A}」は知らないので、切妻として作った`)}const z=[],T=[],H=[],V=(S+v)/2,R=(_+C)/2,U=(q,Z)=>[q,Z].map(Y=>`${Y[0].toFixed(3)},${Y[1].toFixed(3)},${Y[2].toFixed(3)}`).sort().join("|"),W=new Map;P.forEach(q=>q.forEach((Z,Y)=>W.set(U(Z,q[(Y+1)%q.length]),(W.get(U(Z,q[(Y+1)%q.length]))??0)+1)));for(const q of P){const Z=Ic(yi(q[1],q[0]),yi(q[2],q[0])),Y=Z[1]>=0?Z:[-Z[0],-Z[1],-Z[2]];Le(q,Y,z);const K=q.map(tt=>[tt[0],tt[1]-y,tt[2]]);Le(K,[-Y[0],-Y[1],-Y[2]],T),q.forEach((tt,ht)=>{const J=q[(ht+1)%q.length];(W.get(U(tt,J))??0)>1||Le([tt,J,[J[0],J[1]-y,J[2]],[tt[0],tt[1]-y,tt[2]]],[(tt[0]+J[0])/2-V,0,(tt[2]+J[2])/2-R],H)})}const L=[],X=[],$=1e-6;for(const q of D){const Z=q.every(J=>Math.abs(J[0]-q[0][0])<$),Y=q.every(J=>Math.abs(J[2]-q[0][2])<$);if(Y&&(r.z0&&Math.abs(q[0][2]-m)<$||r.z1&&Math.abs(q[0][2]-p)<$)||Z&&(r.x0&&Math.abs(q[0][0]-u)<$||r.x1&&Math.abs(q[0][0]-d)<$))continue;const K=q.map(([J,st,ot])=>[Z?J+(J<(u+d)/2?-x:x):J,Math.abs(st-b)<$?e:st,Y?ot+(ot<(m+p)/2?-x:x):ot]),tt=K.reduce((J,st)=>J+st[0],0)/K.length,ht=K.reduce((J,st)=>J+st[2],0)/K.length;Le(K,[tt-(u+d)/2,0,ht-(m+p)/2],Z?X:L)}const B=[{type:"mesh",layer:"roof",level:t,triangles:z,material:"roof"},{type:"mesh",layer:"roof",level:t,triangles:[...T,...H],material:"ceil"}];return L.length&&B.push({type:"mesh",layer:"roof",level:t,triangles:L,material:"siding",uv:"x"}),X.length&&B.push({type:"mesh",layer:"roof",level:t,triangles:X,material:"siding",uv:"z"}),{prims:B,defaulted:a}}const sn=Dn.grid,zc=s=>s.kind==="straight"&&s.len?s.len:sn,Il=s=>s>0?1:s<0?-1:0;function kc(s){const t=(n,i)=>[Il(i.at[0]-n.at[0]),Il(i.at[1]-n.at[1])],e=s.length;return s.map((n,i)=>{const r=i>0?t(s[i-1],s[i]):s[0].dir??(e>1?t(s[0],s[1]):[0,1]),a=i<e-1?t(s[i],s[i+1]):s[i].out??r;return{din:r,dout:a}})}function Nc(s,t){const e=zc(s);return[s.at[0],s.at[1],t[0]?e:sn,t[0]?sn:e]}const go=s=>s.reduce((t,e)=>t+(e.kind==="straight"?e.steps??0:e.kind==="winder3"?3:e.kind==="winder2"?2:1),0);function dx(s,t,e,n,i){var d;if((d=s.steps)!=null&&d.length)return mx(s.steps,!!s.open,t,e,n);const r=s.cells??[],a=go(r);if(!r.length||!a)return{prims:[],rails:[],rise:0,steps:0};const o=e/(a+1),l=kc(r),h=[],c=[];let f=0;const u=m=>m.map(n);return r.forEach((m,p)=>{const{din:g,dout:M}=l[p],[y,x,b,w]=Nc(m,g),E=g[0]!==M[0]||g[1]!==M[1];if(m.kind==="straight"){const S=m.steps??0,v=zc(m);if(!S)return;const _=z=>g[0]>0?y+z:g[0]<0?y+b-z:g[1]>0?x+z:x+w-z;for(let z=1;z<=S;z++){const T=_(v*(z-1)/S),H=_(v*z/S),V=g[0]?[[T,x],[H,x],[H,x+w],[T,x+w]]:[[y,T],[y+b,T],[y+b,H],[y,H]];wn(Zn(u(V)),0,Fe((f+z)*o),h)}const C=m.rail??s.rail??null,N=[-g[1],g[0]],P=y+b/2,D=x+w/2,A=sn/2-Dn.railInset;for(const z of C==="both"?[1,-1]:C==="left"?[1]:C==="right"?[-1]:[]){const T=[P+N[0]*A*z,D+N[1]*A*z],H=[T[0]-g[0]*v/2,T[1]-g[1]*v/2],V=[T[0]+g[0]*v/2,T[1]+g[1]*v/2],[R,U]=[n(H),n(V)];c.push({layer:t,level:t,from:[R[0],Fe((f+1)*o),R[1]],to:[U[0],Fe((f+S)*o),U[1]],height:Dn.railHeight})}f+=S}else if(m.kind==="landing"||!E)wn(Zn(u([[y,x],[y+b,x],[y+b,x+w],[y,x+w]])),0,Fe((f+1)*o),h),m.kind!=="landing"&&i.push(`階段 ${s.id}：曲がらないマスに「${m.kind}」があるので、踊り場として作った`),f+=1;else{const S=m.kind==="winder2"?2:3,v=[y+b/2,x+w/2],_=[v[0]-g[0]*sn/2+M[0]*sn/2,v[1]-g[1]*sn/2+M[1]*sn/2],C=[-M[0],-M[1]],N=g,P=(A,z)=>[_[0]+sn*(A*C[0]+z*N[0]),_[1]+sn*(A*C[1]+z*N[1])],D=A=>{const z=Math.cos(A),T=Math.sin(A),H=Math.max(z,T);return P(z/H,T/H)};for(let A=0;A<S;A++){const z=Math.PI/2*(A/S),T=Math.PI/2*((A+1)/S),H=[_,D(z)];z<Math.PI/4&&T>Math.PI/4&&H.push(P(1,1)),H.push(D(T)),wn(Zn(u(H)),0,Fe((f+A+1)*o),h)}f+=S}}),{prims:[{type:"mesh",layer:t,level:t,triangles:h,material:"tread"}],rails:c,rise:o,steps:a}}function px(s,t){let e=null,n=.05;return s.forEach((i,r)=>{const a=s[(r+1)%s.length],o=Math.hypot(a[0]-i[0],a[1]-i[1]);if(o<.05)return;const l=[(a[0]-i[0])/o,(a[1]-i[1])/o],h=f=>Math.abs((f[0]-i[0])*l[1]-(f[1]-i[1])*l[0]),c=f=>(f[0]-i[0])*l[0]+(f[1]-i[1])*l[1];t.forEach((f,u)=>{const d=t[(u+1)%t.length];if(h(f)>.006||h(d)>.006)return;const m=Math.max(0,Math.min(c(f),c(d))),p=Math.min(o,Math.max(c(f),c(d)));p-m>n&&(n=p-m,e=[[i[0]+l[0]*m,i[1]+l[1]*m],[i[0]+l[0]*p,i[1]+l[1]*p]])})}),e}function mx(s,t,e,n,i){const r=n/(s.length+1),a=[],o=[],l=s.map(u=>Zn(u.points.map(i))),h=s[0].points.slice(0,2).map(i),c=l.map((u,d)=>d?px(u,l[d-1]):h);return l.forEach((u,d)=>{const m=Fe(r*(d+1)),p=Fe(m-Dn.tread),g=Fe(r*d),M=c[d],y=d+1<l.length?c[d+1]:null;wn(u,p,m,a);const x=u.reduce((v,_)=>v+_[0],0)/u.length,b=u.reduce((v,_)=>v+_[1],0)/u.length;if(M){const[v,_]=M,C=Math.hypot(_[0]-v[0],_[1]-v[1]);let N=[(_[1]-v[1])/C,-(_[0]-v[0])/C];(x-v[0])*N[0]+(b-v[1])*N[1]>0&&(N=[-N[0],-N[1]]);const P=D=>[v,_,[_[0]+N[0]*D,_[1]+N[1]*D],[v[0]+N[0]*D,v[1]+N[1]*D]];wn(P(Dn.nosing),p,m,a),wn(P(Dn.riser),g,p,a)}const w=(v,_)=>{if(!v)return!1;const C=Math.hypot(v[1][0]-v[0][0],v[1][1]-v[0][1]);return Math.abs((_[0]-v[0][0])*(v[1][1]-v[0][1])-(_[1]-v[0][1])*(v[1][0]-v[0][0]))/C<.006},E=v=>{const _=w(M,v),C=y?w(y,v):!_,N=_&&C?m-r/2:_?m-r:C?m:m-r/2;return t?Fe(Math.max(0,N-Dn.slab)):0},S=u.map(E);for(let v=1;v+1<u.length;v++)Le([0,v,v+1].map(_=>[u[_][0],S[_],u[_][1]]),[0,-1,0],o);u.forEach((v,_)=>{const C=(_+1)%u.length,N=u[C],P=[(v[0]+N[0])/2-x,0,(v[1]+N[1])/2-b];Le([[v[0],S[_],v[1]],[N[0],S[C],N[1]],[N[0],p,N[1]],[v[0],p,v[1]]],P,o)})}),{prims:[{type:"mesh",layer:e,level:e,triangles:a,material:"tread"},{type:"mesh",layer:e,level:e,triangles:o,material:"whiteBoard"}],rails:[],rise:r,steps:s.length}}function gx(s,t,e,n,i){const r=[],a=[];for(const o of s.guards??[]){const l=Zn(o.points.map(i));wn(l,o.between?0:-.5,Dn.guard,r),o.between&&wn(l,0,Fe(n),a)}return[...r.length?[{type:"mesh",layer:e,level:e,triangles:r,material:"ceil"}]:[],...a.length?[{type:"mesh",layer:t,level:t,triangles:a,material:"ceil"}]:[]]}function Zn(s){const t=s.reduce((n,i)=>n+i[0],0)/s.length,e=s.reduce((n,i)=>n+i[1],0)/s.length;return[...s].sort((n,i)=>Math.atan2(n[1]-e,n[0]-t)-Math.atan2(i[1]-e,i[0]-t))}function xx(s){const t=(r,a,o)=>(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]),e=Math.sign(s.reduce((r,a,o)=>{const l=s[(o+1)%s.length];return r+a[0]*l[1]-l[0]*a[1]},0))||1,n=s.map((r,a)=>a),i=[];for(;n.length>3;){let r=-1;for(let a=0;a<n.length&&r<0;a++){const[o,l,h]=[n[(a+n.length-1)%n.length],n[a],n[(a+1)%n.length]];if(t(s[o],s[l],s[h])*e<=1e-12)continue;n.some(f=>f!==o&&f!==l&&f!==h&&t(s[o],s[l],s[f])*e>=0&&t(s[l],s[h],s[f])*e>=0&&t(s[h],s[o],s[f])*e>=0)||(i.push([o,l,h]),r=a)}n.splice(r<0?0:r,1)}return n.length===3&&i.push([n[0],n[1],n[2]]),i}function vx(s,t,e,n){const i=Math.sign(s.reduce((r,a,o)=>{const l=s[(o+1)%s.length];return r+a[0]*l[1]-l[0]*a[1]},0))||1;for(const r of xx(s))Le(r.map(a=>[s[a][0],t,s[a][1]]),[0,-1,0],n),Le(r.map(a=>[s[a][0],e,s[a][1]]),[0,1,0],n);for(let r=0;r<s.length;r++){const a=s[r],o=s[(r+1)%s.length],l=[(o[1]-a[1])*i,0,-(o[0]-a[0])*i];Le([[a[0],t,a[1]],[o[0],t,o[1]],[o[0],e,o[1]],[a[0],e,a[1]]],l,n)}}function _x(s,t,e,n,i){const r=(s.heightMm??0)/1e3;if(!(r>0)||r>=e)return null;const a=[],o=s.points.map(i),l=Fe(n+r),h=Fe(n+e);return o.length<=4?wn(Zn(o),l,h,a):vx(o,l,h,a),{type:"mesh",layer:"roof",level:t,triangles:a,material:"ceil"}}function zl(s,t,e=!1){var i;if((i=s.steps)!=null&&i.length)return(e&&s.holes?s.holes:s.steps.map(r=>r.points)).map(r=>{const a=r.map(t),o=a.map(h=>h[0]),l=a.map(h=>h[1]);return[Math.min(...o),Math.min(...l),Math.max(...o),Math.max(...l)]});const n=kc(s.cells??[]);return(s.cells??[]).map((r,a)=>{const[o,l,h,c]=Nc(r,n[a].din),f=t([o,l]),u=t([o+h,l+c]);return[Math.min(f[0],u[0]),Math.min(f[1],u[1]),Math.max(f[0],u[0]),Math.max(f[1],u[1])]})}function Jr(s,t){const n=t.filter(([c,f,u,d])=>s.some(()=>!0)&&Mx(s,c,f,u,d));if(!n.length||!s.every((c,f)=>{const u=s[(f+1)%s.length];return Math.abs(c[0]-u[0])<1e-4||Math.abs(c[1]-u[1])<1e-4}))return null;const r=[...new Set([...s.map(c=>c[0]),...n.flatMap(c=>[c[0],c[2]])].map(c=>Math.round(c*1e4)/1e4))].sort((c,f)=>c-f),a=[...new Set([...s.map(c=>c[1]),...n.flatMap(c=>[c[1],c[3]])].map(c=>Math.round(c*1e4)/1e4))].sort((c,f)=>c-f),o=(c,f)=>{const u=(r[c]+r[c+1])/2,d=(a[f]+a[f+1])/2;return Oc(s,u,d)&&!n.some(([m,p,g,M])=>u>m&&u<g&&d>p&&d<M)},l=[];let h=[];for(let c=0;c+1<a.length;c++){const f=[];for(let d=0;d+1<r.length;d++){if(!o(d,c))continue;const m=f[f.length-1];m&&Math.abs(m.x1-r[d])<1e-4?m.x1=r[d+1]:f.push({x0:r[d],x1:r[d+1],z0:a[c],z1:a[c+1]})}const u=[];for(const d of f){const m=h.find(p=>Math.abs(p.x0-d.x0)<1e-4&&Math.abs(p.x1-d.x1)<1e-4&&Math.abs(p.z1-d.z0)<1e-4);m?(m.z1=d.z1,u.push(m)):(l.push(d),u.push(d))}h=u}return l.map(c=>[[c.x0,c.z0],[c.x1,c.z0],[c.x1,c.z1],[c.x0,c.z1]])}function Oc(s,t,e){let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){const[a,o]=s[i],[l,h]=s[r];o>e!=h>e&&t<(l-a)*(e-o)/(h-o)+a&&(n=!n)}return n}function Mx(s,t,e,n,i){for(let a=0;a<=4;a++)for(let o=0;o<=4;o++)if(Oc(s,t+(n-t)*(a+.5)/5,e+(i-e)*(o+.5)/5))return!0;return s.some(([a,o])=>a>t&&a<n&&o>e&&o<i)}function yx(s,t,e,n,i){const r=Zn(s.points.map(i)),a=r.reduce((h,c)=>h+c[0],0)/r.length,o=r.reduce((h,c)=>h+c[1],0)/r.length,l=[];Le(r.map(([h,c])=>[h,n,c]),[0,-1,0],l);for(let h=0;h<r.length;h++){const c=r[h],f=r[(h+1)%r.length];Le([[c[0],e,c[1]],[f[0],e,f[1]],[f[0],n,f[1]],[c[0],n,c[1]]],[a-(c[0]+f[0])/2,0,o-(c[1]+f[1])/2],l)}return{type:"mesh",layer:"roof",level:t,triangles:l,material:"ceil"}}function bx(s,t){const e=s.points.map(t),n=e.map(r=>r[0]),i=e.map(r=>r[1]);return[Math.min(...n),Math.min(...i),Math.max(...n),Math.max(...i)]}const St=s=>Math.round(s*1e4)/1e4;function kl(s){const t=s;if(!t||t.format!=="plan-interchange")throw new Error("plan-interchange の形式ではありません");const e=/^(\d+)\.(\d+)\./.exec(String(t.version??""));if(!e)throw new Error(`バージョンが読めません：${t.version}`);if(e[1]!=="0"||e[2]!=="1")throw new Error(`このバージョン（${t.version}）にはまだ対応していません。対応しているのは 0.1.x です`);if(t.units&&t.units!=="mm")throw new Error(`単位が mm ではありません：${t.units}`);if(!Array.isArray(t.floors)||!t.floors.length)throw new Error("階のデータがありません")}function t1(s,t=Vo){var _,C,N,P,D,A,z,T,H,V;ox(s)&&(kl(s),s=ax(s).pi),kl(s);const e=s,n=[],i=new Sg,r=e.glToFlMm!=null?e.glToFlMm/1e3:t.firstFloorHeight;e.glToFlMm==null&&i.add(`地面から 1 階の床まで：既定値 ${t.firstFloorHeight}m`);const a=[...e.floors].sort((R,U)=>R.level-U.level),o=a.flatMap(R=>[...(R.walls??[]).flatMap(U=>[U.start,U.end]),...(R.rooms??[]).flatMap(U=>U.polygon??[])]);if(!o.length)throw new Error("壁も部屋もありません");const l=Math.min(...o.map(R=>R[0])),h=Math.max(...o.map(R=>R[1])),c=R=>[St((R[0]-l)/1e3),St((h-R[1])/1e3)],f=a.map(R=>(R.levelMm==null&&i.add(`階の床の高さ：既定値（階高 ${t.storyHeight}m × 下の階の数）`),R.floorHeightMm||i.add(`階高：既定値 ${t.storyHeight}m`),{id:R.id,name:`${R.level}階`,elevation:St(r+(R.levelMm!=null?R.levelMm/1e3:(R.level-1)*t.storyHeight)),height:R.floorHeightMm?St(R.floorHeightMm/1e3):t.storyHeight,ceiling:t.ceiling})),u=[],d=[],m=[],p=[],g=[],M=R=>R!=null&&R<t.lowConfidence;for(const R of a){const U=new Map;for(const L of R.walls??[]){const X=L.kind==="exterior"||L.kind==="outdoor";L.thickness||i.add(`壁の厚み：既定値 ${X?t.extThickness:t.intThickness}m`),L.kind==="wainscot"&&!L.heightMm&&i.add(`腰壁の高さ：既定値 ${t.wainscotHeight}m`),L.hanging&&!L.hangMm&&i.add(`下がり壁の下がり量：既定値 ${t.hangingDrop}m`);const $=L.hanging?L.hangMm?L.hangMm/1e3:t.hangingDrop:L.hangMm?L.hangMm/1e3:0,B={id:L.id,level:R.id,a:c(L.start),b:c(L.end),kind:X?"ext":"int",thickness:L.thickness?St(L.thickness/1e3):X?t.extThickness:t.intThickness,openings:[],...L.kind==="wainscot"?{height:L.heightMm?St(L.heightMm/1e3):t.wainscotHeight}:L.kind==="outdoor"?{height:t.parapetHeight}:{},...$?{base:St(t.ceiling-$),height:St($)}:{},...L.baseMm!=null&&L.heightMm?{base:St(L.baseMm/1e3),height:St(L.heightMm/1e3)}:{}};u.push(B),U.set(L.id,B),M(L.confidence)&&n.push({level:R.id,at:Ux(B.a,B.b),message:`壁 ${L.id} の読み取りに自信がない（${L.confidence}）`})}for(const L of R.openings??[]){const X=U.get(L.wallId);if(!X){n.push({level:R.id,message:`開口 ${L.id} の壁 ${L.wallId} が見つからない（表示しない）`});continue}const $=Math.hypot(X.b[0]-X.a[0],X.b[1]-X.a[1]);let B=(L.offset-L.width/2)/1e3,q=(L.offset+L.width/2)/1e3;if((B<-.01||q>$+.01)&&n.push({level:R.id,at:Nl(X,Math.min(Math.max(L.offset/1e3,0),$)),message:`開口 ${L.id} が壁からはみ出している（はみ出した分は切った）`}),B=Math.max(0,B),q=Math.min($,q),q-B<.05)continue;const{sill:Z,head:Y}=Px(L,t);Lx(L,i,t);const K={id:L.id,type:L.category==="window"?"window":L.category==="door"?"door":"opening",from:St(B),to:St(q),sill:St(Z),head:St(Y),...L.type?{style:L.type}:{},...L.hinge?{hinge:L.hinge}:{},...L.split!=null?{split:St(L.split/1e3)}:{}};X.openings.push(K),M(L.confidence)&&n.push({level:R.id,at:Nl(X,(B+q)/2),message:`${L.category==="window"?"窓":"建具"} ${L.id} の読み取りに自信がない（${L.confidence}）`})}for(const L of R.rooms??[]){if(!L.polygon||L.polygon.length<3){n.push({level:R.id,at:L.labelPosition?c(L.labelPosition):void 0,message:`部屋「${L.name}」の範囲がない（床を作らない）`});continue}const X=/吹抜|吹き抜け/.test(L.name)||R.level>1&&/階段/.test(L.name);!L.ceilingMm&&!X&&i.add(`天井高：既定値 ${t.ceiling}m`),d.push({id:L.id,level:R.id,name:L.name,polygon:L.polygon.map(c),floorOffset:R.level===a[0].level&&/ガレージ|車庫|カーポート/.test(L.name)?St(-r+Ac.garage.aboveGround/1e3):St((L.floorLevelMm??0)/1e3),...L.ceilingMm?{ceiling:St(L.ceilingMm/1e3)}:{},...X?{void:!0}:{},...L.whole?{whole:!0}:{},...(_=L.holes)!=null&&_.length?{holes:L.holes.map($=>$.map(c))}:{}})}const W=(R.walls??[]).filter(L=>L.kind!=="outdoor").map(L=>Object.assign([c(L.start),c(L.end)],{half:(L.thickness?L.thickness/1e3:L.kind==="exterior"?t.extThickness:t.intThickness)/2}));for(const L of R.fixtures??[]){const[X,$]=c(L.position),B=Math.round(((L.rotation??0)%360+360)%360/90)%2===1,q=(B?L.size[1]:L.size[0])/2e3,Z=(B?L.size[0]:L.size[1])/2e3;g.push({level:R.id,box:[St(X-q),St($-Z),St(X+q),St($+Z)]});const Y=Ox(Nx(L,W,c),R.id,c,i),K=kx(L.type);if(K&&Y.length){const tt=`fx:${R.id}:${L.id}`,ht=Math.round(((L.rotation??0)%360+360)%360/90)%2===1;Y.forEach(J=>J.piece=tt),p.push({id:tt,type:L.type,name:K,level:R.id,at:c(L.position),size:[St((ht?L.size[1]:L.size[0])/1e3),St((ht?L.size[0]:L.size[1])/1e3)]})}m.push(...Y),M(L.confidence)&&n.push({level:R.id,at:c(L.position),message:`設備 ${L.id}（${L.type}）の読み取りに自信がない（${L.confidence}）`})}}for(const R of e.warnings??[])n.push({level:R.floor,at:R.position?c(R.position):void 0,message:R.message??R.code??"警告"});e.northDeg==null&&i.add("方位：方位マークが読めないので、決まっていません（メニューの「修正」で決める）");const y={version:1,name:"間取り",levels:f,walls:u,rooms:d,...g.length?{obstacles:g}:{},...e.northDeg!=null?{north:e.northDeg}:{}},x=Ag(y),b=x.walls.flatMap(R=>(R.openings??[]).filter(U=>U.storage).map(U=>{const W=R.b[0]-R.a[0],L=R.b[1]-R.a[1],X=Math.hypot(W,L)||1,$=(U.from+U.to)/2;return{level:R.level,at:[R.a[0]+W/X*$,R.a[1]+L/X*$]}}));for(let R=n.length-1;R>=0;R--){const U=n[R];U.at&&U.message.startsWith("外壁のドアです")&&b.some(W=>W.level===U.level&&Math.hypot(W.at[0]-U.at[0],W.at[1]-U.at[1])<.5)&&n.splice(R,1)}const w=(C=f[f.length-1])==null?void 0:C.id,E=[];for(const R of a){const U=f.find(L=>L.id===R.id),W=[];if(!((N=R.roofs)!=null&&N.length)&&((P=x.primitives)!=null&&P.some(L=>L.type==="box"&&L.tag===Ks&&L.level===R.id))&&i.add("屋根の形：指定がないので無落雪屋根（平らな屋根・笠木・スノーダクト）"),(D=R.roofs)!=null&&D.length){const L=R.id===w?U.ceiling+Vn.aboveCeiling:U.height;for(const X of R.roofs){const $=a.find(ft=>ft.level===R.level+1),B=X.points.map(c),q=B.map(ft=>ft[0]),Z=B.map(ft=>ft[1]),Y=Math.min(...q),K=Math.max(...q),tt=Math.min(...Z),ht=Math.max(...Z),J=(($==null?void 0:$.walls)??[]).filter(ft=>ft.kind==="exterior").map(ft=>[c(ft.start),c(ft.end)]),st=(ft,xt)=>{const _t=ft===0?1:0,It=_t===0?Y:tt,kt=_t===0?K:ht;return J.some(([k,I])=>Math.abs(k[ft]-xt)>.05||Math.abs(I[ft]-xt)>.05?!1:Math.min(kt,Math.max(k[_t],I[_t]))-Math.max(It,Math.min(k[_t],I[_t]))>.1)},ot=$?{x0:st(0,Y),x1:st(0,K),z0:st(1,tt),z1:st(1,ht)}:{},{prims:gt,defaulted:nt}=fx(X,R.id,L,c,W,ot);m.push(...gt),nt.forEach(ft=>i.add(ft))}x.slabs=x.slabs.filter(X=>!(X.layer==="roof"&&X.material==="roof"&&X.level===R.id)),x.primitives=(x.primitives??[]).filter(X=>!(X.type==="box"&&X.tag===Ks&&X.level===R.id))}for(const L of R.stairs??[]){R.floorHeightMm||i.add(`階段の蹴上：階高の既定値 ${t.storyHeight}m から計算`);const X=dx(L,R.id,U.height,c,W);m.push(...X.prims);const $=(A=a.find(Y=>Y.level===R.level+1))==null?void 0:A.id,B=u.filter(Y=>Y.level===R.id),q=u.filter(Y=>Y.level===$);E.push(...X.rails.flatMap(Y=>Ax(Y,B)?{...Y,wall:!0}:Y).flatMap(Y=>wx(Y,[...B.map(K=>({w:K,up:0})),...q.map(K=>({w:K,up:U.height}))])));const Z=a.find(Y=>Y.level===R.level+1);if(Z){m.push(...gx(L,R.id,Z.id,U.height,c));const Y=zl(L,c,!0);x.slabs=x.slabs.flatMap(K=>{const tt=K.level===Z.id&&K.layer===Z.id,ht=K.level===R.id&&K.layer==="roof"&&K.material==="ceil";if(!tt&&!ht)return[K];const J=Jr(K.polygon,Y);return J?J.map(st=>({...K,polygon:st})):[K]});for(const K of x.walls)K.level!==R.id||K.kind!=="int"||(K.height??U.ceiling)>=U.height||Y.some(tt=>Sx(K,tt))&&Tx(K,Y)&&(K.height=St(U.height))}}for(const L of R.ceilings??[]){const X=c(L.points.reduce((q,Z)=>[q[0]+Z[0]/L.points.length,q[1]+Z[1]/L.points.length],[0,0])),$=d.find(q=>q.level===R.id&&!q.void&&qs(X,q.polygon)),B=($==null?void 0:$.ceiling)??U.ceiling;if(L.kind==="drop"){const q=_x(L,R.id,B,($==null?void 0:$.floorOffset)??0,c);q?m.push(q):n.push({level:R.id,at:X,message:`下がり天井 ${L.id} の高さ（${L.heightMm??"なし"}）が部屋の天井より低くないので作らない`})}else if(L.kind==="raise"){const q=($==null?void 0:$.floorOffset)??0,Z=q+B,Y=f[f.findIndex(J=>J.id===R.id)+1],K=!!Y&&d.some(J=>J.level===Y.id&&!J.void&&qs(X,J.polygon)),tt=K?Y.elevation-U.elevation-.4:Z+.3,ht=q+(L.heightMm??0)/1e3;if(!(ht>Z))n.push({level:R.id,at:X,message:`折り上げ天井 ${L.id} の高さ（${L.heightMm??"なし"}）が部屋の天井より高くないので作らない`});else{const J=Math.min(ht,tt);ht>tt+1e-6&&n.push({level:R.id,at:X,message:`折り上げ天井 ${L.id}：${K?"上の階の床":"屋根"}に当たるので、天井高 ${Math.round((J-q)*1e3)} までにした（指定 ${L.heightMm}）`});const st=bx(L,c);x.slabs=x.slabs.flatMap(nt=>{if(!(nt.level===R.id&&nt.layer==="roof"&&nt.material==="ceil"&&Math.abs(nt.y-Z)<.005))return[nt];const ft=Jr(nt.polygon,[st]);return ft?ft.map(xt=>({...nt,polygon:xt})):[nt]}),m.push(yx(L,R.id,St(Z),St(J),c));const ot=(nt,ft)=>nt>st[0]&&nt<st[2]&&ft>st[1]&&ft<st[3],gt=St(J-Z);x.primitives=(x.primitives??[]).map(nt=>nt.type==="downlight"&&nt.level===R.id&&ot(nt.at[0],nt.at[2])?{...nt,at:[nt.at[0],St(nt.at[1]+gt),nt.at[2]]}:nt),x.lights=(x.lights??[]).map(nt=>nt.level===R.id&&ot(nt.at[0],nt.at[2])?{...nt,at:[nt.at[0],St(nt.at[1]+gt),nt.at[2]]}:nt)}}else n.push({level:R.id,at:X,message:`天井区画 ${L.id} の種類「${L.kind}」は知らないので作らない`})}for(const L of W)n.push({level:R.id,message:L})}for(const R of a){const U=f.find(W=>W.id===R.id);for(const W of R.stairs??[]){const L=zl(W,c),X=((z=W.steps)==null?void 0:z.length)??go(W.cells??[]),$=U.height/(X+1),B=(T=W.steps)!=null&&T.length?W.steps.map((Z,Y)=>Y):(W.cells??[]).map((Z,Y)=>go(W.cells.slice(0,Y))),q=(Z,Y)=>L.findIndex(([K,tt,ht,J])=>Z>K&&Z<ht&&Y>tt&&Y<J);if((H=W.steps)!=null&&H.length){x.walls=x.walls.flatMap(Z=>{var gt;const Y=Math.hypot(Z.b[0]-Z.a[0],Z.b[1]-Z.a[1]);if(Z.level!==R.id||Z.kind!=="int"||(gt=Z.openings)!=null&&gt.length||Y<.1)return[Z];const K=[(Z.b[0]-Z.a[0])/Y,(Z.b[1]-Z.a[1])/Y],tt=.12,ht=Math.ceil(Y/.05),J=(nt,ft)=>q(Z.a[0]+K[0]*nt-K[1]*ft,Z.a[1]+K[1]*nt+K[0]*ft),st=Array.from({length:ht},(nt,ft)=>{const xt=(ft+.5)*Y/ht,_t=[J(xt,0),J(xt,tt),J(xt,-tt)];return _t.some(It=>It<0)?-1:Math.min(..._t.map(It=>B[It]))}),ot=[];return st.forEach((nt,ft)=>{const xt=ot[ot.length-1];xt&&xt.low<0==nt<0?(xt.to=ft+1,nt>=0&&(xt.low=Math.min(xt.low,nt))):ot.push({from:ft,to:ft+1,low:nt})}),ot.some(nt=>nt.low>=0&&(nt.to-nt.from)*.05>=.09)?(ot.forEach((nt,ft)=>{const xt=[ot[ft-1],ot[ft+1]].filter(_t=>_t&&_t.low>=0);nt.low<0&&(nt.to-nt.from)*.05<.25&&xt.length&&(nt.low=Math.min(...xt.map(_t=>_t.low)))}),ot.flatMap(nt=>{const ft=It=>[St(Z.a[0]+K[0]*Y*It/ht),St(Z.a[1]+K[1]*Y*It/ht)],xt=Z.height??U.ceiling,_t=nt.low<0?xt:Math.min(xt,St($*nt.low-.02));return _t<.1?[]:[{...Z,a:nt.from?ft(nt.from):Z.a,b:nt.to<ht?ft(nt.to):Z.b,height:_t}]})):[Z]});continue}for(const Z of x.walls){if(Z.level!==R.id||Z.kind!=="int")continue;const Y=Z.b[0]-Z.a[0],K=Z.b[1]-Z.a[1],tt=Math.hypot(Y,K)||1,ht=[-K/tt*.12,Y/tt*.12],st=[.25,.5,.75].map(gt=>[1,-1].map(nt=>q(Z.a[0]+Y*gt+ht[0]*nt,Z.a[1]+K*gt+ht[1]*nt))).filter(([gt,nt])=>gt>=0&&nt>=0);if(st.length<2)continue;const ot=St(Math.max(.1,$*Math.min(...st.flat().map(gt=>B[gt]))-.02));ot>=(Z.height??U.ceiling)||(Z.height=ot,Z.openings=(Z.openings??[]).flatMap(gt=>{if(gt.head<=ot)return[gt];const nt=St(ot-.1);return nt-gt.sill>=.5?[{...gt,head:nt}]:[]}))}}}for(const R of a){const U=(R.voids??[]).map(L=>{const X=L.map(c),$=X.map(q=>q[0]),B=X.map(q=>q[1]);return[Math.min(...$),Math.min(...B),Math.max(...$),Math.max(...B)]});if(!U.length)continue;const W=a.find(L=>L.level===R.level-1);x.slabs=x.slabs.flatMap(L=>{const X=L.level===R.id&&L.layer===R.id,$=W&&L.level===W.id&&L.layer==="roof"&&L.material==="ceil";if(!X&&!$)return[L];const B=Jr(L.polygon,U);return B?B.map(q=>({...L,polygon:q})):[L]})}for(const R of a)for(const U of R.steps??[]){const W=U.map(c),L=[(Math.min(...W.map(B=>B[0]))+Math.max(...W.map(B=>B[0])))/2,(Math.min(...W.map(B=>B[1]))+Math.max(...W.map(B=>B[1])))/2],X=x.rooms.find(B=>B.level===R.id&&(B.floorOffset??0)<0&&B.polygon&&qs(L,B.polygon));if(!X)continue;const $=X.floorOffset;x.slabs.push({layer:R.id,level:R.id,polygon:W,y:St($-.03),thickness:St(-$/2+.03),material:/ガレージ|車庫|カーポート/.test(X.name)?"concrete":"tile"})}for(const R of a){const U=f.find(W=>W.id===R.id);for(const W of R.outdoor??[]){if(W.kind==="balcony"){x.slabs.push({layer:R.id,level:R.id,polygon:W.points.map(c),y:-.03,thickness:.05,material:"tile"});continue}const L=a.find(st=>st.level===R.level+1),X=L?x.rooms.filter(st=>st.level===L.id).flatMap(st=>st.polygon??[]):[];let $=null;if(W.kind==="porch"&&X.length){const st=W.points.map(c),ot=(I,it)=>[Math.min(...I.map(dt=>dt[it])),Math.max(...I.map(dt=>dt[it]))],[gt,nt]=[ot(st,0),ot(X,0)],[ft,xt]=[ot(st,1),ot(X,1)],_t=Math.max(gt[0],nt[0]),It=Math.min(gt[1],nt[1]),kt=Math.max(ft[0],xt[0]),k=Math.min(ft[1],xt[1]);if(It-_t>.2&&k-kt>.2){$=[_t,It,kt,k],x.slabs.push({layer:"roof",level:R.id,polygon:[[_t,kt],[It,kt],[It,k],[_t,k]],y:t.ceiling,thickness:St(Math.max(.05,U.height-t.ceiling-.04)),material:"ceil"});for(const I of x.walls.filter(it=>it.level===L.id&&it.kind==="ext"&&it.base==null)){const it=Math.abs(I.a[1]-I.b[1])<.001?0:1,dt=it?0:1;if(Math.abs(I.a[dt]-I.b[dt])>.001)continue;const[mt,Mt]=it?[kt,k]:[_t,It],[Et,G]=it?[_t,It]:[kt,k],Q=Math.max(mt,Math.min(I.a[it],I.b[it])),yt=Math.min(Mt,Math.max(I.a[it],I.b[it]));if(I.a[dt]<Et-.3||I.a[dt]>G+.3||yt-Q<.2)continue;const vt=[I.a[0],I.a[1]],At=[I.b[0],I.b[1]],Ct=I.a[it]<=I.b[it];vt[it]=Ct?Q:yt,At[it]=Ct?yt:Q,x.walls.push({level:R.id,layer:R.id,kind:"ext",thickness:I.thickness,inside:I.inside,a:vt,b:At,base:t.ceiling,height:St(U.height-t.ceiling),openings:[]})}}}if(W.kind==="porch"){const st=Ex(W.points.map(c),x.walls.filter(ot=>ot.level===R.id&&ot.kind==="ext"),R.id,U.ceiling,$);for(const ot of st)"polygon"in ot?x.slabs.push(ot):(x.walls.push(ot),(V=R.roofs)!=null&&V.length||m.push(...Pc([ot],R.id,U.ceiling,[])))}const B=W.points.map(c),q=x.rooms.filter(st=>st.level===R.id&&(st.floorOffset??0)<0&&st.polygon&&!/ガレージ|車庫|カーポート/.test(st.name)),Z=st=>B.some((ot,gt)=>{const nt=B[(gt+1)%B.length],ft=Math.max(1,Math.round(Math.hypot(nt[0]-ot[0],nt[1]-ot[1])/.1));for(let xt=0;xt<=ft;xt++){const _t=ot[0]+(nt[0]-ot[0])*xt/ft,It=ot[1]+(nt[1]-ot[1])*xt/ft;if([[.25,0],[-.25,0],[0,.25],[0,-.25]].some(([kt,k])=>qs([_t+kt,It+k],st)))return!0}return!1}),Y=Math.min(0,...q.filter(st=>Z(st.polygon)).map(st=>st.floorOffset)),K=U.elevation+Y-qi.drop,tt=W.kind==="porch"?K:K/2;if(tt<=qi.tile)continue;const ht=W.points.map(c),J=St(tt-U.elevation);x.slabs.push({layer:R.id,level:R.id,polygon:ht,y:St(-U.elevation),thickness:St(tt-qi.tile),material:"found"},{layer:R.id,level:R.id,polygon:ht,y:St(J-qi.tile),thickness:qi.tile,material:"tile"})}}E.length&&(x.rails=[...x.rails??[],...E]),x.pieces=p,x.primitives=[...x.primitives??[],...m,...n.filter(R=>R.at).map(R=>Fx(R,f))];const S=e.source??{};x.meta={name:S.title??"間取り",subtitle:`${Cx(S.stage)}／${S.tool??"不明なツール"}${S.toolVersion?" "+S.toolVersion:""}`,specs:f.map(R=>({label:R.name,value:`壁 ${u.filter(U=>U.level===R.id).length}・部屋 ${d.filter(U=>U.level===R.id).length}`})),note:"高さ（床・天井・建具・窓）は、JSON に値がないものを既定値で補っています（「修正」タブの「既定値で補ったところ」）。設備は仮の形です。"};const v=`階 ${f.length}・壁 ${u.length}・開口 ${u.reduce((R,U)=>R+U.openings.length,0)}・部屋 ${d.length}・設備 ${a.reduce((R,U)=>{var W;return R+(((W=U.fixtures)==null?void 0:W.length)??0)},0)}・警告 ${n.length}`;return{model:x,sketch:y,issues:n,summary:v,defaulted:i.list()}}function wx(s,t){const e=s.from[0],n=s.from[2],i=s.to[0],r=s.to[2],a=Math.hypot(i-e,r-n);if(a<.1)return[s];const o=(i-e)/a,l=(r-n)/a,h=s.height??.8,c=p=>s.from[1]+(s.to[1]-s.from[1])*p/a+h,f=[];for(const{w:p,up:g}of t){const M=p.b[0]-p.a[0],y=p.b[1]-p.a[1],x=Math.hypot(M,y);if(!(x<.1||Math.abs(M*l-y*o)/x>.05)&&!(Math.abs((p.a[0]-e)*l-(p.a[1]-n)*o)>.25+p.thickness/2))for(const b of p.openings){if(b.type!=="window")continue;const w=z=>(p.a[0]+M/x*z-e)*o+(p.a[1]+y/x*z-n)*l,E=Math.min(w(b.from),w(b.to))-.05,S=Math.max(w(b.from),w(b.to))+.05,v=g+(p.base??0)+b.sill-.05,_=g+(p.base??0)+b.head+.05,C=c(0),N=c(a),P=(N-C)/a;let D=Math.max(0,E),A=Math.min(a,S);if(Math.abs(P)<1e-6){if(C<v||C-.05>_)continue}else{const z=(v-C)/P,T=(_+.05-C)/P;D=Math.max(D,Math.min(z,T)),A=Math.min(A,Math.max(z,T))}A>D&&f.push([D,A])}}if(!f.length)return[s];const u=p=>[St(e+o*p),St(c(p)-h),St(n+l*p)],d=[];let m=0;for(const[p,g]of f.sort((M,y)=>M[0]-y[0]))p-m>=.2&&d.push({...s,from:u(m),to:u(p)}),m=Math.max(m,g);return a-m>=.2&&d.push({...s,from:u(m),to:u(a)}),d}function Sx(s,[t,e,n,i]){const r=s.thickness/2+.05,a=(o,l,h,c)=>Math.min(c,Math.max(o,l))-Math.max(h,Math.min(o,l))>=.1;return Math.abs(s.a[1]-s.b[1])<.01?[e,i].some(o=>Math.abs(s.a[1]-o)<=r)&&a(s.a[0],s.b[0],t,n):Math.abs(s.a[0]-s.b[0])<.01?[t,n].some(o=>Math.abs(s.a[0]-o)<=r)&&a(s.a[1],s.b[1],e,i):!1}function Tx(s,t){const e=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1])||1,n=-(s.b[1]-s.a[1])/e,i=(s.b[0]-s.a[0])/e,r=s.thickness/2+.1,a=(o,l)=>t.some(([h,c,f,u])=>o>h&&o<f&&l>c&&l<u);return[.1,.3,.5,.7,.9].some(o=>{const l=s.a[0]+(s.b[0]-s.a[0])*o,h=s.a[1]+(s.b[1]-s.a[1])*o;return a(l+n*r,h+i*r)!==a(l-n*r,h-i*r)})}function Ex(s,t,e,n,i=null){if(s.length!==4)return[];const r=s.map(E=>E[0]),a=s.map(E=>E[1]),o=Math.min(...r),l=Math.max(...r),h=Math.min(...a),c=Math.max(...a);let[f,u,d,m]=[o,l,h,c];if(i){const[E,S,v,_]=i,C=.05;E<=o+C&&S>=l-C?v<=h+C?d=Math.max(d,_):_>=c-C&&(m=Math.min(m,v)):v<=h+C&&_>=c-C&&(E<=o+C?f=Math.max(f,S):S>=l-C&&(u=Math.min(u,E)))}if(u-f<.2||m-d<.2)return[];const p=[[[o,h],[l,h]],[[l,h],[l,c]],[[l,c],[o,c]],[[o,c],[o,h]]],g=([E,S])=>{const v=Math.abs(E[1]-S[1])<1e-6?0:1,_=v?E[0]:E[1],C=Math.min(E[v],S[v]),N=Math.max(E[v],S[v]),P=t.filter(A=>Math.abs(A.a[1-v]-A.b[1-v])<.001&&Math.abs(A.a[1-v]-_)<=.2);return P.reduce((A,z)=>A+Math.max(0,Math.min(N,Math.max(z.a[v],z.b[v]))-Math.max(C,Math.min(z.a[v],z.b[v]))),0)>=(N-C)*.8?P:null},M=p.map(g);if(M.filter(Boolean).length<3)return[];const y=Math.max(...M.flatMap(E=>E??[]).map(E=>(E.base??0)+E.height));if(!(y>n+.1))return[];const x=[[f,d],[u,d],[u,m],[f,m]],b=[{layer:"roof",level:e,polygon:x,y:St(n),thickness:.3,material:"ceil"},{layer:"roof",level:e,polygon:x,y:St(n+.3),thickness:.02,material:"roof"}],w=Math.max(...M.flatMap(E=>E??[]).map(E=>E.thickness));return p.forEach(([E,S],v)=>{if(M[v])return;const _=D=>[Math.min(u,Math.max(f,D[0])),Math.min(m,Math.max(d,D[1]))],[C,N]=[_(E),_(S)],P=Math.abs(E[1]-S[1])<1e-6?1:0;Math.abs(C[P]-E[P])>1e-6||Math.hypot(C[0]-N[0],C[1]-N[1])<.2||b.push({level:e,layer:e,kind:"ext",thickness:w,a:C,b:N,base:St(n),height:St(y-n),openings:[]})}),b}function Ax(s,t){const e=s.from[0],n=s.from[2],i=s.to[0],r=s.to[2],a=Math.hypot(i-e,r-n);if(a<.1)return!1;const o=(i-e)/a,l=(r-n)/a;let h=0;for(const c of t){const f=c.b[0]-c.a[0],u=c.b[1]-c.a[1],d=Math.hypot(f,u);if(d<.1||Math.abs(f*l-u*o)/d>.05||Math.abs((c.a[0]-e)*l-(c.a[1]-n)*o)>.25+c.thickness/2)continue;const m=(c.a[0]-e)*o+(c.a[1]-n)*l,p=(c.b[0]-e)*o+(c.b[1]-n)*l;h+=Math.max(0,Math.min(a,Math.max(m,p))-Math.max(0,Math.min(m,p)))}return h>=a*.8}function Cx(s){return s==="confirmed"?"確認済み":"読み取り直後（未確認）"}function Lx(s,t,e){if(s.category==="door"){s.height==null&&t.add(s.isEntrance?`玄関ドアの高さ：既定値 ${e.entranceDoorHead}m`:`建具の高さ：既定値 ${e.doorHead}m`);return}if(s.category!=="window"){s.height==null&&t.add(`建具のない開口の高さ：既定値 ${e.openingHead}m`);return}s.heightSource==="code"?t.add("窓の高さ：呼称（code）から計算"):s.height==null&&!Ec(s.symbol)&&t.add(`窓の高さ：既定値 ${e.windowHeight}m`),s.sillHeight==null&&t.add(`窓の下端：上端を ${e.windowHead}m にそろえて計算（掃き出し窓は 0）`)}function Px(s,t=Vo){const e=Rx(s,t);return{sill:St(e.sill),head:St(e.head)}}function Rx(s,t){var a;const e=s.height!=null?s.height/1e3:null;if(s.category==="door")return{sill:0,head:e??(s.isEntrance?t.entranceDoorHead:t.doorHead)};if(s.category!=="window")return{sill:0,head:e??t.openingHead};const n=(a=Ec(s.symbol))==null?void 0:a.height,i=e??(n?n/1e3:null);if(s.sillHeight!=null){const o=s.sillHeight/1e3;return{sill:o,head:o+(i??t.windowHeight)}}const r=i??t.windowHeight;return r>=t.sweepWindowMin?{sill:0,head:Math.max(t.windowHead,r)}:{sill:Math.max(0,t.windowHead-r),head:t.windowHead}}function qs([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,h]=e[r];o>t!=h>t&&s<(l-a)*(t-o)/(h-o)+a&&(n=!n)}return n}const Dx=["bed","futon","toilet"],Ix=["fridge","washer","dining","unit_bath"],Fc=["kitchen","counter","unit_bath","toilet","vanity","bed","futon","fridge","washer","shelf","genkan_tall","genkan_low","cupboard","dining","desk","sofa3","sofa2","furniture","tvboard"],zx=[[/^sofa/,"ソファ"],[/^bed/,"ベッド"],[/^futon/,"布団"],[/^dining|^table/,"テーブル"],[/^desk/,"机"],[/^chair/,"いす"],[/^tvboard/,"テレビ台"],[/^furniture/,"家具"]],kx=s=>{var t;return((t=zx.find(([e])=>e.test(s)))==null?void 0:t[1])??null};function Nx(s,t,e){if(s.back||!Fc.includes(s.type))return s;const n=((s.rotation??0)%360+360)%360,r=Math.round(n/90)%2===1?[s.size[1],s.size[0]]:s.size,[a,o]=e(s.position),l=r[0]/2e3,h=r[1]/2e3,c=[["n",[a,o-h]],["s",[a,o+h]],["w",[a-l,o]],["e",[a+l,o]]],f=(b,[w,E])=>{const S=E[0]-w[0],v=E[1]-w[1],_=S*S+v*v||1,C=Math.max(0,Math.min(1,((b[0]-w[0])*S+(b[1]-w[1])*v)/_));return Math.hypot(b[0]-w[0]-S*C,b[1]-w[1]-v*C)},u=b=>(b==="n"||b==="s")==l>=h,d=Dx.includes(s.type)?"short":Ix.includes(s.type)?"any":"long",m=c.filter(([b])=>d==="any"||u(b)===(d==="long")),p=([,b])=>Math.min(1/0,...t.map(w=>f(b,w))),g=t.length?m.reduce((b,w)=>p(w)<p(b)?w:b)[0]:m[0][0],M=c.find(([b])=>b===g)[1],y=t.reduce((b,w)=>{const E=f(M,w);return!b||E<b.d?{d:E,half:w.half??0}:b},null);let x=s.position;if(y&&y.d<y.half-.005){const b=(y.half-y.d)*1e3,[w,E]=s.position,S=e([w,E+1])[1]-e([w,E])[1]<0?1:-1;x=g==="n"?[w,E-b*S]:g==="s"?[w,E+b*S]:g==="w"?[w+b,E]:[w-b,E]}return{...s,size:r,rotation:0,back:g,position:x}}function Ox(s,t,e,n){if(s.back&&Fc.includes(s.type))return n==null||n.add("設備と寝具：位置と大きさは図面から。高さと形は決まった値（rules.ts）"),hx(s,t,e);const[i,r]=e(s.position),a=((s.rotation??0)%360+360)%360,o=Math.round(a/90)%2===1,l=(o?s.size[1]:s.size[0])/1e3,h=(o?s.size[0]:s.size[1])/1e3,c=(d,m,p=0,g=0)=>({type:"box",layer:t,level:t,material:m,box:[St(i-l/2+g),St(i+l/2-g),St(p),St(p+d),St(r-h/2+g),St(r+h/2-g)]});if(s.type==="unit_bath"){s.height&&(n==null||n.add("ユニットバス：中が見えるよう、床の段と浴槽だけを描く（height_mm は使わない）"));const d=Math.min(h,l)*.45,m=l>=h,p={type:"box",layer:t,level:t,material:"white",box:m?[St(i-l/2+.05),St(i+l/2-.05),0,St(Ll/1e3),St(r-h/2+.05),St(r-h/2+.05+d)]:[St(i-l/2+.05),St(i-l/2+.05+d),0,St(Ll/1e3),St(r-h/2+.05),St(r+h/2-.05)]};return[c(.05,"white"),p]}const f=Tg[s.type];s.height==null&&(n==null||n.add(f?"設備・家具の高さ：既定値（種類ごと、rules.ts）":"設備・家具の高さ：種類がわからないので既定値 "+Cl+"mm"));const u=(s.height??f??Cl)/1e3;switch(s.type){case"kitchen":case"vanity":case"counter":return[c(u-.03,"wood"),c(.03,"white",u-.03)];case"toilet":case"slop_sink":case"fridge":case"washer":return[c(u,"white",0,.02)];case"sofa3":case"sofa2":return[c(u*.5,"fabric"),c(u*.5,"fabric",u*.5,0)];case"bed_s":case"bed_sd":case"bed_d":return[c(u,"bed")];default:return[c(u,"wood")]}}function Fx(s,t){const e=t.find(n=>n.id===s.level)??t[0];return{type:"sphere",layer:e.id,level:e.id,at:[s.at[0],1.2,s.at[1]],radius:.12,material:{color:"#d8432f",roughness:.4},tag:"issue"}}const Ux=(s,t)=>[St((s[0]+t[0])/2),St((s[1]+t[1])/2)];function Nl(s,t){const e=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1])||1;return[St(s.a[0]+(s.b[0]-s.a[0])*t/e),St(s.a[1]+(s.b[1]-s.a[1])*t/e)]}export{wh as $,bg as A,Ri as B,Ht as C,Vo as D,Pe as E,yc as F,Mn as G,Sn as H,Re as I,uc as J,vh as K,Xx as L,so as M,_e as N,Yn as O,Ac as P,Wl as Q,Je as R,tr as S,on as T,qn as U,$x as V,Xe as W,gh as X,xh as Y,Eh as Z,Th as _,mo as a,Sh as a0,ql as a1,ye as a2,Ee as a3,dg as a4,jx as a5,Jt as a6,Oe as a7,Qr as a8,In as a9,Ye as aa,He as ab,xl as ac,Gx as ad,ps as ae,bn as af,Jl as ag,as as ah,qx as ai,Kn as aj,Uo as ak,Wx as al,wo as am,hc as an,Jm as ao,Ze as ap,Hx as aq,Vx as ar,Ke as as,Lo as at,t1 as b,ex as c,Kx as d,Wo as e,Yg as f,Zx as g,Yx as h,Jg as i,Jx as j,Mc as k,vg as l,rx as m,ut as n,F as o,We as p,ce as q,Kg as r,Qx as s,Pn as t,te as u,bi as v,Dc as w,Ae as x,Ln as y,Kt as z};
