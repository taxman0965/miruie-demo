const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pdfplan-CffFUuy4.js","./pending-C_xOjWmQ.js","./render-iaS8mgIM.js"])))=>i.map(i=>d[i]);
var au=Object.defineProperty;var lu=(s,t,e)=>t in s?au(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Nt=(s,t,e)=>lu(s,typeof t!="symbol"?t+"":t,e);import{t as cu}from"./pending-C_xOjWmQ.js";const hu="modulepreload",uu=function(s,t){return new URL(s,t).href},$a={},Uc=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));i=Promise.allSettled(e.map(c=>{if(c=uu(c,n),c in $a)return;$a[c]=!0;const h=c.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!n)for(let x=a.length-1;x>=0;x--){const p=a[x];if(p.href===c&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":hu,h||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),h)return new Promise((x,p)=>{f.addEventListener("load",x),f.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})};/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const la="150",_i={ROTATE:0,DOLLY:1,PAN:2},yi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},du=0,Xa=1,fu=2,ca=1,pu=2,fs=3,Nn=0,Ue=1,Cn=2,Ee=0,Vi=1,ja=2,qa=3,Ya=4,ha=5,Tn=100,mu=101,gu=102,Za=103,Ja=104,yr=200,xu=201,vu=202,_u=203,Bc=204,Gc=205,Vc=206,yu=207,ua=208,Mu=209,bu=210,wu=0,Su=1,Eu=2,Oo=3,Tu=4,Au=5,Cu=6,Lu=7,Hc=0,Pu=1,Ru=2,In=0,Du=1,Iu=2,zu=3,Wc=4,ku=5,$c=300,ji=301,qi=302,Fo=303,Uo=304,Lr=306,jn=1e3,sn=1001,Bo=1002,pe=1003,Ka=1004,$r=1005,qe=1006,Nu=1007,Es=1008,ui=1009,Ou=1010,Fu=1011,Xc=1012,Uu=1013,ai=1014,Hn=1015,Ts=1016,Bu=1017,Gu=1018,li=1020,Vu=1021,rn=1023,jc=1024,Hu=1025,ci=1026,di=1027,qc=1028,Wu=1029,$u=1030,Xu=1031,ju=1033,Xr=33776,jr=33777,qr=33778,Yr=33779,Qa=35840,tl=35841,el=35842,nl=35843,qu=36196,il=37492,sl=37496,rl=37808,ol=37809,al=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,xl=37820,vl=37821,Zr=36492,Yu=36283,_l=36284,yl=36285,Ml=36286,pn=3e3,Jt=3001,Zu=3200,Ju=3201,da=0,Ku=1,hn="srgb",As="srgb-linear",Yc="display-p3",Jr=7680,Qu=519,Go=35044,bl="300 es",Vo=1035;class gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wl=1234567;const xs=Math.PI/180,Mr=180/Math.PI;function mn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[s&255]+we[s>>8&255]+we[s>>16&255]+we[s>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function de(s,t,e){return Math.max(t,Math.min(e,s))}function fa(s,t){return(s%t+t)%t}function td(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ed(s,t,e){return s!==t?(e-s)/(t-s):0}function vs(s,t,e){return(1-e)*s+e*t}function nd(s,t,e,n){return vs(s,t,1-Math.exp(-e*n))}function id(s,t=1){return t-Math.abs(fa(s,t*2)-t)}function sd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function rd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function od(s,t){return s+Math.floor(Math.random()*(t-s+1))}function ad(s,t){return s+Math.random()*(t-s)}function ld(s){return s*(.5-Math.random())}function cd(s){s!==void 0&&(wl=s);let t=wl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hd(s){return s*xs}function ud(s){return s*Mr}function Ho(s){return(s&s-1)===0&&s!==0}function dd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Zc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function fd(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),x=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*x,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*x,o*c);break;case"ZYZ":s.set(l*x,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ln(s,t){switch(t.constructor){case Float32Array:return s;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Kt(s,t){switch(t.constructor){case Float32Array:return s;case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const pd={DEG2RAD:xs,RAD2DEG:Mr,generateUUID:mn,clamp:de,euclideanModulo:fa,mapLinear:td,inverseLerp:ed,lerp:vs,damp:nd,pingpong:id,smoothstep:sd,smootherstep:rd,randInt:od,randFloat:ad,randFloatSpread:ld,seededRandom:cd,degToRad:hd,radToDeg:ud,isPowerOfTwo:Ho,ceilPowerOfTwo:dd,floorPowerOfTwo:Zc,setQuaternionFromProperEuler:fd,normalize:Kt,denormalize:Ln};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ke{constructor(){ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],x=n[8],p=i[0],m=i[3],y=i[6],b=i[1],g=i[4],v=i[7],w=i[2],E=i[5],T=i[8];return r[0]=a*p+o*b+l*w,r[3]=a*m+o*g+l*E,r[6]=a*y+o*v+l*T,r[1]=c*p+h*b+d*w,r[4]=c*m+h*g+d*E,r[7]=c*y+h*v+d*T,r[2]=u*p+f*b+x*w,r[5]=u*m+f*g+x*E,r[8]=u*y+f*v+x*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,x=e*d+n*u+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/x;return t[0]=d*p,t[1]=(i*c-h*n)*p,t[2]=(o*n-i*a)*p,t[3]=u*p,t[4]=(h*e-i*l)*p,t[5]=(i*r-o*e)*p,t[6]=f*p,t[7]=(n*l-c*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Kr.makeScale(t,e)),this}rotate(t){return this.premultiply(Kr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kr.makeTranslation(t,e)),this}makeTranslation(t,e){return this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new ke;function Jc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}class fi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=r[a+0],f=r[a+1],x=r[a+2],p=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=x,t[e+3]=p;return}if(d!==p||l!==u||c!==f||h!==x){let m=1-o;const y=l*u+c*f+h*x+d*p,b=y>=0?1:-1,g=1-y*y;if(g>Number.EPSILON){const w=Math.sqrt(g),E=Math.atan2(w,y*b);m=Math.sin(m*E)/w,o=Math.sin(o*E)/w}const v=o*b;if(l=l*m+u*v,c=c*m+f*v,h=h*m+x*v,d=d*m+p*v,m===1-o){const w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*d+l*f-c*u,t[e+1]=l*x+h*u+c*d-o*f,t[e+2]=c*x+h*f+o*u-l*d,t[e+3]=h*x-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this._onChangeCallback(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=l*e+a*i-o*n,h=l*n+o*e-r*i,d=l*i+r*n-a*e,u=-r*e-a*n-o*i;return this.x=c*l+u*-r+h*-o-d*-a,this.y=h*l+u*-a+d*-r-c*-o,this.z=d*l+u*-o+c*-a-h*-r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qr.copy(this).projectOnVector(t),this.sub(Qr)}reflect(t){return this.sub(Qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qr=new O,Sl=new fi;function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function to(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const md=new ke().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),gd=new ke().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),Wn=new O;function xd(s){return s.convertSRGBToLinear(),Wn.set(s.r,s.g,s.b).applyMatrix3(gd),s.setRGB(Wn.x,Wn.y,Wn.z)}function vd(s){return Wn.set(s.r,s.g,s.b).applyMatrix3(md),s.setRGB(Wn.x,Wn.y,Wn.z).convertLinearToSRGB()}const _d={[As]:s=>s,[hn]:s=>s.convertSRGBToLinear(),[Yc]:xd},yd={[As]:s=>s,[hn]:s=>s.convertLinearToSRGB(),[Yc]:vd},Pe={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(s){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!s},get workingColorSpace(){return As},set workingColorSpace(s){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=_d[t],i=yd[e];if(n===void 0||i===void 0)throw new Error(`Unsupported color space conversion, "${t}" to "${e}".`);return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)}};let Mi;class Kc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=Cs("canvas")),Mi.width=t.width,Mi.height=t.height;const n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Cs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}class Qc{constructor(t=null){this.isSource=!0,this.uuid=mn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(eo(i[a].image)):r.push(eo(i[a]))}else r=eo(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function eo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Kc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Md=0;class Ae extends gi{constructor(t=Ae.DEFAULT_IMAGE,e=Ae.DEFAULT_MAPPING,n=sn,i=sn,r=qe,a=Es,o=rn,l=ui,c=Ae.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=mn(),this.name="",this.source=new Qc(t),this.mipmaps=[],this.mapping=e,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.encoding=t.encoding,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case sn:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case sn:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=$c;Ae.DEFAULT_ANISOTROPY=1;class ie{constructor(t=0,e=0,n=0,i=1){ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],p=l[2],m=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-p)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+p)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const g=(c+1)/2,v=(f+1)/2,w=(y+1)/2,E=(h+u)/4,T=(d+p)/4,M=(x+m)/4;return g>v&&g>w?g<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(g),i=E/n,r=T/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=M/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=T/r,i=M/r),this.set(n,i,r,e),this}let b=Math.sqrt((m-x)*(m-x)+(d-p)*(d-p)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(d-p)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+y-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Je extends gi{constructor(t=1,e=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);const i={width:t,height:e,depth:1};this.texture=new Ae(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:qe,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Qc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pa extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pe,this.minFilter=pe,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class f_ extends Je{constructor(t=1,e=1,n=1){super(t,e),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new pa(null,t,e,n),this.texture.isRenderTargetTexture=!0}}class bd extends Ae{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pe,this.minFilter=pe,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ji{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let l=0,c=t.length;l<c;l+=3){const h=t[l],d=t[l+1],u=t[l+2];h<e&&(e=h),d<n&&(n=d),u<i&&(i=u),h>r&&(r=h),d>a&&(a=d),u>o&&(o=u)}return this.min.set(e,n,i),this.max.set(r,a,o),this}setFromBufferAttribute(t){let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let l=0,c=t.count;l<c;l++){const h=t.getX(l),d=t.getY(l),u=t.getZ(l);h<e&&(e=h),d<n&&(n=d),u<i&&(i=u),h>r&&(r=h),d>a&&(a=d),u>o&&(o=u)}return this.min.set(e,n,i),this.max.set(r,a,o),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0)if(e&&n.attributes!=null&&n.attributes.position!==void 0){const r=n.attributes.position;for(let a=0,o=r.count;a<o;a++)Qn.fromBufferAttribute(r,a).applyMatrix4(t.matrixWorld),this.expandByPoint(Qn)}else n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox),no.applyMatrix4(t.matrixWorld),this.union(no);const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(es),Us.subVectors(this.max,es),bi.subVectors(t.a,es),wi.subVectors(t.b,es),Si.subVectors(t.c,es),Fn.subVectors(wi,bi),Un.subVectors(Si,wi),ti.subVectors(bi,Si);let e=[0,-Fn.z,Fn.y,0,-Un.z,Un.y,0,-ti.z,ti.y,Fn.z,0,-Fn.x,Un.z,0,-Un.x,ti.z,0,-ti.x,-Fn.y,Fn.x,0,-Un.y,Un.x,0,-ti.y,ti.x,0];return!io(e,bi,wi,Si,Us)||(e=[1,0,0,0,1,0,0,0,1],!io(e,bi,wi,Si,Us))?!1:(Bs.crossVectors(Fn,Un),e=[Bs.x,Bs.y,Bs.z],io(e,bi,wi,Si,Us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const vn=[new O,new O,new O,new O,new O,new O,new O,new O],Qn=new O,no=new Ji,bi=new O,wi=new O,Si=new O,Fn=new O,Un=new O,ti=new O,es=new O,Us=new O,Bs=new O,ei=new O;function io(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ei.fromArray(s,r);const o=i.x*Math.abs(ei.x)+i.y*Math.abs(ei.y)+i.z*Math.abs(ei.z),l=t.dot(ei),c=e.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const wd=new Ji,ns=new O,so=new O;class ma{constructor(t=new O,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):wd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ns.subVectors(t,this.center);const e=ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ns,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(so.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ns.copy(t.center).add(so)),this.expandByPoint(ns.copy(t.center).sub(so))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _n=new O,ro=new O,Gs=new O,Bn=new O,oo=new O,Vs=new O,ao=new O;class th{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_n.copy(this.origin).addScaledVector(this.direction,e),_n.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ro.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),Bn.copy(this.origin).sub(ro);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Gs),o=Bn.dot(this.direction),l=-Bn.dot(Gs),c=Bn.lengthSq(),h=Math.abs(1-a*a);let d,u,f,x;if(h>0)if(d=a*l-o,u=a*o-l,x=r*h,d>=0)if(u>=-x)if(u<=x){const p=1/h;d*=p,u*=p,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ro).addScaledVector(Gs,u),f}intersectSphere(t,e){_n.subVectors(t.center,this.origin);const n=_n.dot(this.direction),i=_n.dot(_n)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_n)!==null}intersectTriangle(t,e,n,i,r){oo.subVectors(e,t),Vs.subVectors(n,t),ao.crossVectors(oo,Vs);let a=this.direction.dot(ao),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bn.subVectors(this.origin,t);const l=o*this.direction.dot(Vs.crossVectors(Bn,Vs));if(l<0)return null;const c=o*this.direction.dot(oo.cross(Bn));if(c<0||l+c>a)return null;const h=-o*Bn.dot(ao);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(t,e,n,i,r,a,o,l,c,h,d,u,f,x,p,m){const y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=i,y[1]=r,y[5]=a,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=d,y[14]=u,y[3]=f,y[7]=x,y[11]=p,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ei.setFromMatrixColumn(t,0).length(),r=1/Ei.setFromMatrixColumn(t,1).length(),a=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,x=o*h,p=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+x*c,e[5]=u-p*c,e[9]=-o*l,e[2]=p-u*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,x=c*h,p=c*d;e[0]=u+p*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=p+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,x=c*h,p=c*d;e[0]=u-p*o,e[4]=-a*d,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=p-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,f=a*d,x=o*h,p=o*d;e[0]=l*h,e[4]=x*c-f,e[8]=u*c+p,e[1]=l*d,e[5]=p*c+u,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,f=a*c,x=o*l,p=o*c;e[0]=l*h,e[4]=p-u*d,e[8]=x*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+x,e[10]=u-p*d}else if(t.order==="XZY"){const u=a*l,f=a*c,x=o*l,p=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+p,e[5]=a*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=o*h,e[10]=p*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sd,t,Ed)}lookAt(t,e,n){const i=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Gn.crossVectors(n,Ve),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Gn.crossVectors(n,Ve)),Gn.normalize(),Hs.crossVectors(Ve,Gn),i[0]=Gn.x,i[4]=Hs.x,i[8]=Ve.x,i[1]=Gn.y,i[5]=Hs.y,i[9]=Ve.y,i[2]=Gn.z,i[6]=Hs.z,i[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],x=n[2],p=n[6],m=n[10],y=n[14],b=n[3],g=n[7],v=n[11],w=n[15],E=i[0],T=i[4],M=i[8],S=i[12],_=i[1],D=i[5],L=i[9],P=i[13],R=i[2],U=i[6],B=i[10],j=i[14],W=i[3],$=i[7],nt=i[11],mt=i[15];return r[0]=a*E+o*_+l*R+c*W,r[4]=a*T+o*D+l*U+c*$,r[8]=a*M+o*L+l*B+c*nt,r[12]=a*S+o*P+l*j+c*mt,r[1]=h*E+d*_+u*R+f*W,r[5]=h*T+d*D+u*U+f*$,r[9]=h*M+d*L+u*B+f*nt,r[13]=h*S+d*P+u*j+f*mt,r[2]=x*E+p*_+m*R+y*W,r[6]=x*T+p*D+m*U+y*$,r[10]=x*M+p*L+m*B+y*nt,r[14]=x*S+p*P+m*j+y*mt,r[3]=b*E+g*_+v*R+w*W,r[7]=b*T+g*D+v*U+w*$,r[11]=b*M+g*L+v*B+w*nt,r[15]=b*S+g*P+v*j+w*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],x=t[3],p=t[7],m=t[11],y=t[15];return x*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*f-n*l*f)+p*(+e*l*f-e*c*u+r*a*u-i*a*f+i*c*h-r*l*h)+m*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+y*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],x=t[12],p=t[13],m=t[14],y=t[15],b=d*m*c-p*u*c+p*l*f-o*m*f-d*l*y+o*u*y,g=x*u*c-h*m*c-x*l*f+a*m*f+h*l*y-a*u*y,v=h*p*c-x*d*c+x*o*f-a*p*f-h*o*y+a*d*y,w=x*d*l-h*p*l-x*o*u+a*p*u+h*o*m-a*d*m,E=e*b+n*g+i*v+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=b*T,t[1]=(p*u*r-d*m*r-p*i*f+n*m*f+d*i*y-n*u*y)*T,t[2]=(o*m*r-p*l*r+p*i*c-n*m*c-o*i*y+n*l*y)*T,t[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*f-n*l*f)*T,t[4]=g*T,t[5]=(h*m*r-x*u*r+x*i*f-e*m*f-h*i*y+e*u*y)*T,t[6]=(x*l*r-a*m*r-x*i*c+e*m*c+a*i*y-e*l*y)*T,t[7]=(a*u*r-h*l*r+h*i*c-e*u*c-a*i*f+e*l*f)*T,t[8]=v*T,t[9]=(x*d*r-h*p*r-x*n*f+e*p*f+h*n*y-e*d*y)*T,t[10]=(a*p*r-x*o*r+x*n*c-e*p*c-a*n*y+e*o*y)*T,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*f-e*o*f)*T,t[12]=w*T,t[13]=(h*p*i-x*d*i+x*n*u-e*p*u-h*n*m+e*d*m)*T,t[14]=(x*o*i-a*p*i-x*n*l+e*p*l+a*n*m-e*o*m)*T,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,x=r*d,p=a*h,m=a*d,y=o*d,b=l*c,g=l*h,v=l*d,w=n.x,E=n.y,T=n.z;return i[0]=(1-(p+y))*w,i[1]=(f+v)*w,i[2]=(x-g)*w,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(u+y))*E,i[6]=(m+b)*E,i[7]=0,i[8]=(x+g)*T,i[9]=(m-b)*T,i[10]=(1-(u+p))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ei.set(i[0],i[1],i[2]).length();const a=Ei.set(i[4],i[5],i[6]).length(),o=Ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Ke.copy(this);const c=1/r,h=1/a,d=1/o;return Ke.elements[0]*=c,Ke.elements[1]*=c,Ke.elements[2]*=c,Ke.elements[4]*=h,Ke.elements[5]*=h,Ke.elements[6]*=h,Ke.elements[8]*=d,Ke.elements[9]*=d,Ke.elements[10]*=d,e.setFromRotationMatrix(Ke),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a){const o=this.elements,l=2*r/(e-t),c=2*r/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),u=-(a+r)/(a-r),f=-2*a*r/(a-r);return o[0]=l,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=c,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=f,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,r,a){const o=this.elements,l=1/(e-t),c=1/(n-i),h=1/(a-r),d=(e+t)*l,u=(n+i)*c,f=(a+r)*h;return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=-2*h,o[14]=-f,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ei=new O,Ke=new ne,Sd=new O(0,0,0),Ed=new O(1,1,1),Gn=new O,Hs=new O,Ve=new O,El=new ne,Tl=new fi;class Pr{constructor(t=0,e=0,n=0,i=Pr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return El.makeRotationFromQuaternion(t),this.setFromRotationMatrix(El,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pr.DEFAULT_ORDER="XYZ";class ga{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Td=0;const Al=new O,Ti=new fi,yn=new ne,Ws=new O,is=new O,Ad=new O,Cd=new fi,Cl=new O(1,0,0),Ll=new O(0,1,0),Pl=new O(0,0,1),Ld={type:"added"},Rl={type:"removed"};class Me extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new O,e=new Pr,n=new fi,i=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new ke}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(Cl,t)}rotateY(t){return this.rotateOnAxis(Ll,t)}rotateZ(t){return this.rotateOnAxis(Pl,t)}translateOnAxis(t,e){return Al.copy(t).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cl,t)}translateY(t){return this.translateOnAxis(Ll,t)}translateZ(t){return this.translateOnAxis(Pl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ws.copy(t):Ws.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(is,Ws,this.up):yn.lookAt(Ws,is,this.up),this.quaternion.setFromRotationMatrix(yn),i&&(yn.extractRotation(i.matrixWorld),Ti.setFromRotationMatrix(yn),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Ld)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rl)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){for(let t=0;t<this.children.length;t++){const e=this.children[t];e.parent=null,e.dispatchEvent(Rl)}return this.children.length=0,this}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e){let n=[];this[t]===e&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectsByProperty(t,e);a.length>0&&(n=n.concat(a))}return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,Cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++){const o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Me.DEFAULT_UP=new O(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new O,Mn=new O,lo=new O,bn=new O,Ai=new O,Ci=new O,Dl=new O,co=new O,ho=new O,uo=new O;class fn{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qe.subVectors(t,e),i.cross(Qe);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Qe.subVectors(i,e),Mn.subVectors(n,e),lo.subVectors(t,e);const a=Qe.dot(Qe),o=Qe.dot(Mn),l=Qe.dot(lo),c=Mn.dot(Mn),h=Mn.dot(lo),d=a*c-o*o;if(d===0)return r.set(-2,-1,-1);const u=1/d,f=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,bn),bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getUV(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,bn),l.set(0,0),l.addScaledVector(r,bn.x),l.addScaledVector(a,bn.y),l.addScaledVector(o,bn.z),l}static isFrontFacing(t,e,n,i){return Qe.subVectors(n,e),Mn.subVectors(t,e),Qe.cross(Mn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),Qe.cross(Mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return fn.getUV(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Ai.subVectors(i,n),Ci.subVectors(r,n),co.subVectors(t,n);const l=Ai.dot(co),c=Ci.dot(co);if(l<=0&&c<=0)return e.copy(n);ho.subVectors(t,i);const h=Ai.dot(ho),d=Ci.dot(ho);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ai,a);uo.subVectors(t,r);const f=Ai.dot(uo),x=Ci.dot(uo);if(x>=0&&f<=x)return e.copy(r);const p=f*c-l*x;if(p<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Ci,o);const m=h*x-f*d;if(m<=0&&d-h>=0&&f-x>=0)return Dl.subVectors(r,i),o=(d-h)/(d-h+(f-x)),e.copy(i).addScaledVector(Dl,o);const y=1/(m+p+u);return a=p*y,o=u*y,e.copy(n).addScaledVector(Ai,a).addScaledVector(Ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let Pd=0;class xi extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=Vi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Bc,this.blendDst=Gc,this.blendEquation=Tn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}const i=this[e];if(i===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function fo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,e===void 0&&n===void 0?this.set(t):this.setRGB(t,e,n)}set(t){return t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t),this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Pe.workingColorSpace){if(t=fa(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fo(a,r,t+1/3),this.g=fo(a,r,t),this.b=fo(a,r,t-1/3)}return Pe.toWorkingColorSpace(this,i),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,Pe.toWorkingColorSpace(this,e),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,Pe.toWorkingColorSpace(this,e),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){const l=parseFloat(r[1])/360,c=parseFloat(r[2])/100,h=parseFloat(r[3])/100;return n(r[4]),this.setHSL(l,c,h,e)}break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,Pe.toWorkingColorSpace(this,e),this;if(a===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,Pe.toWorkingColorSpace(this,e),this;console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const n=eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=to(t.r),this.g=to(t.g),this.b=to(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return Pe.fromWorkingColorSpace(Se.copy(this),t),de(Se.r*255,0,255)<<16^de(Se.g*255,0,255)<<8^de(Se.b*255,0,255)<<0}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.fromWorkingColorSpace(Se.copy(this),e);const n=Se.r,i=Se.g,r=Se.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.fromWorkingColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=hn){Pe.fromWorkingColorSpace(Se.copy(this),t);const e=Se.r,n=Se.g,i=Se.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${e*255|0},${n*255|0},${i*255|0})`}offsetHSL(t,e,n){return this.getHSL(tn),tn.h+=t,tn.s+=e,tn.l+=n,this.setHSL(tn.h,tn.s,tn.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(tn),t.getHSL($s);const n=vs(tn.h,$s.h,e),i=vs(tn.s,$s.s,e),r=vs(tn.l,$s.l,e);return this.setHSL(n,i,r),this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Se=new $t;$t.NAMES=eh;class zs extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ue=new O,Xs=new dt;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Go,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xs.fromBufferAttribute(this,e),Xs.applyMatrix3(t),this.setXY(e,Xs.x,Xs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=Kt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Go&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class nh extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ih extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rd=0;const Xe=new ne,po=new Me,Li=new O,He=new Ji,ss=new Ji,_e=new O;class Ne extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jc(t)?ih:nh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ke().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return po.lookAt(t),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new oe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ma);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ss.setFromBufferAttribute(o),this.morphTargetsRelative?(_e.addVectors(He.min,ss.min),He.expandByPoint(_e),_e.addVectors(He.max,ss.max),He.expandByPoint(_e)):(He.expandByPoint(ss.min),He.expandByPoint(ss.max))}He.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)_e.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(_e));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)_e.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(t,c),_e.add(Li)),i=Math.max(i,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let _=0;_<o;_++)c[_]=new O,h[_]=new O;const d=new O,u=new O,f=new O,x=new dt,p=new dt,m=new dt,y=new O,b=new O;function g(_,D,L){d.fromArray(i,_*3),u.fromArray(i,D*3),f.fromArray(i,L*3),x.fromArray(a,_*2),p.fromArray(a,D*2),m.fromArray(a,L*2),u.sub(d),f.sub(d),p.sub(x),m.sub(x);const P=1/(p.x*m.y-m.x*p.y);isFinite(P)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(P),b.copy(f).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(P),c[_].add(y),c[D].add(y),c[L].add(y),h[_].add(b),h[D].add(b),h[L].add(b))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let _=0,D=v.length;_<D;++_){const L=v[_],P=L.start,R=L.count;for(let U=P,B=P+R;U<B;U+=3)g(n[U+0],n[U+1],n[U+2])}const w=new O,E=new O,T=new O,M=new O;function S(_){T.fromArray(r,_*3),M.copy(T);const D=c[_];w.copy(D),w.sub(T.multiplyScalar(T.dot(D))).normalize(),E.crossVectors(M,D);const P=E.dot(h[_])<0?-1:1;l[_*4]=w.x,l[_*4+1]=w.y,l[_*4+2]=w.z,l[_*4+3]=P}for(let _=0,D=v.length;_<D;++_){const L=v[_],P=L.start,R=L.count;for(let U=P,B=P+R;U<B;U+=3)S(n[U+0]),S(n[U+1]),S(n[U+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){const x=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,x=0;for(let p=0,m=l.length;p<m;p++){o.isInterleavedBufferAttribute?f=l[p]*o.data.stride+o.offset:f=l[p]*h;for(let y=0;y<h;y++)u[x++]=c[f++]}return new Te(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Il=new ne,ln=new th,js=new ma,zl=new O,rs=new O,os=new O,as=new O,mo=new O,qs=new O,Ys=new dt,Zs=new dt,Js=new dt,go=new O,Ks=new O;class te extends Me{constructor(t=new Ne,e=new zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(mo.fromBufferAttribute(d,t),a?qs.addScaledVector(mo,h):qs.addScaledVector(mo.sub(e),h))}e.add(qs)}return this.isSkinnedMesh&&this.boneTransform(t,e),e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),ln.copy(t.ray).recast(t.near),js.containsPoint(ln.origin)===!1&&(ln.intersectSphere(js,zl)===null||ln.origin.distanceToSquared(zl)>(t.far-t.near)**2))||(Il.copy(r).invert(),ln.copy(t.ray).applyMatrix4(Il),n.boundingBox!==null&&ln.intersectsBox(n.boundingBox)===!1))return;let a;const o=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv2,d=n.groups,u=n.drawRange;if(o!==null)if(Array.isArray(i))for(let f=0,x=d.length;f<x;f++){const p=d[f],m=i[p.materialIndex],y=Math.max(p.start,u.start),b=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let g=y,v=b;g<v;g+=3){const w=o.getX(g),E=o.getX(g+1),T=o.getX(g+2);a=Qs(this,m,t,ln,c,h,w,E,T),a&&(a.faceIndex=Math.floor(g/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const f=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let p=f,m=x;p<m;p+=3){const y=o.getX(p),b=o.getX(p+1),g=o.getX(p+2);a=Qs(this,i,t,ln,c,h,y,b,g),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(i))for(let f=0,x=d.length;f<x;f++){const p=d[f],m=i[p.materialIndex],y=Math.max(p.start,u.start),b=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let g=y,v=b;g<v;g+=3){const w=g,E=g+1,T=g+2;a=Qs(this,m,t,ln,c,h,w,E,T),a&&(a.faceIndex=Math.floor(g/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const f=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=f,m=x;p<m;p+=3){const y=p,b=p+1,g=p+2;a=Qs(this,i,t,ln,c,h,y,b,g),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}}}function Dd(s,t,e,n,i,r,a,o){let l;if(t.side===Ue?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Nn,o),l===null)return null;Ks.copy(o),Ks.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:s}}function Qs(s,t,e,n,i,r,a,o,l){s.getVertexPosition(a,rs),s.getVertexPosition(o,os),s.getVertexPosition(l,as);const c=Dd(s,t,e,n,rs,os,as,go);if(c){i&&(Ys.fromBufferAttribute(i,a),Zs.fromBufferAttribute(i,o),Js.fromBufferAttribute(i,l),c.uv=fn.getUV(go,rs,os,as,Ys,Zs,Js,new dt)),r&&(Ys.fromBufferAttribute(r,a),Zs.fromBufferAttribute(r,o),Js.fromBufferAttribute(r,l),c.uv2=fn.getUV(go,rs,os,as,Ys,Zs,Js,new dt));const h={a,b:o,c:l,normal:new O,materialIndex:0};fn.getNormal(rs,os,as,h.normal),c.face=h}return c}class zn extends Ne{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function x(p,m,y,b,g,v,w,E,T,M,S){const _=v/T,D=w/M,L=v/2,P=w/2,R=E/2,U=T+1,B=M+1;let j=0,W=0;const $=new O;for(let nt=0;nt<B;nt++){const mt=nt*D-P;for(let X=0;X<U;X++){const rt=X*_-L;$[p]=rt*b,$[m]=mt*g,$[y]=R,c.push($.x,$.y,$.z),$[p]=0,$[m]=0,$[y]=E>0?1:-1,h.push($.x,$.y,$.z),d.push(X/T),d.push(1-nt/M),j+=1}}for(let nt=0;nt<M;nt++)for(let mt=0;mt<T;mt++){const X=u+mt+U*nt,rt=u+mt+U*(nt+1),ht=u+(mt+1)+U*(nt+1),H=u+(mt+1)+U*nt;l.push(X,rt,H),l.push(rt,ht,H),W+=6}o.addGroup(f,W,S),f+=W,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Yi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ie(s){const t={};for(let e=0;e<s.length;e++){const n=Yi(s[e]);for(const i in n)t[i]=n[i]}return t}function Id(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function sh(s){return s.getRenderTarget()===null&&s.outputEncoding===Jt?hn:As}const ps={clone:Yi,merge:Ie};var zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ze extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=Id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class rh extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class We extends rh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Pi=-90,Ri=1;class Nd extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n;const i=new We(Pi,Ri,t,e);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);const r=new We(Pi,Ri,t,e);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const a=new We(Pi,Ri,t,e);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(0,1,0),this.add(a);const o=new We(Pi,Ri,t,e);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(0,-1,0),this.add(o);const l=new We(Pi,Ri,t,e);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const c=new We(Pi,Ri,t,e);c.layers=this.layers,c.up.set(0,1,0),c.lookAt(0,0,-1),this.add(c)}update(t,e){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[i,r,a,o,l,c]=this.children,h=t.getRenderTarget(),d=t.toneMapping,u=t.xr.enabled;t.toneMapping=In,t.xr.enabled=!1;const f=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,i),t.setRenderTarget(n,1),t.render(e,r),t.setRenderTarget(n,2),t.render(e,a),t.setRenderTarget(n,3),t.render(e,o),t.setRenderTarget(n,4),t.render(e,l),n.texture.generateMipmaps=f,t.setRenderTarget(n,5),t.render(e,c),t.setRenderTarget(h),t.toneMapping=d,t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}}class oh extends Ae{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ji,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Od extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new oh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.encoding=e.encoding,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zn(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Ee});r.uniforms.tEquirect.value=e;const a=new te(i,r),o=e.minFilter;return e.minFilter===Es&&(e.minFilter=qe),new Nd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const xo=new O,Fd=new O,Ud=new ke;class ni{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=xo.subVectors(n,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(xo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ud.getNormalMatrix(t),i=this.coplanarPoint(xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new ma,tr=new O;class xa{constructor(t=new ni,e=new ni,n=new ni,i=new ni,r=new ni,a=new ni){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t){const e=this.planes,n=t.elements,i=n[0],r=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],d=n[7],u=n[8],f=n[9],x=n[10],p=n[11],m=n[12],y=n[13],b=n[14],g=n[15];return e[0].setComponents(o-i,d-l,p-u,g-m).normalize(),e[1].setComponents(o+i,d+l,p+u,g+m).normalize(),e[2].setComponents(o+r,d+c,p+f,g+y).normalize(),e[3].setComponents(o-r,d-c,p-f,g-y).normalize(),e[4].setComponents(o-a,d-h,p-x,g-b).normalize(),e[5].setComponents(o+a,d+h,p+x,g+b).normalize(),this}intersectsObject(t){const e=t.geometry;return e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(tr.x=i.normal.x>0?t.max.x:t.min.x,tr.y=i.normal.y>0?t.max.y:t.min.y,tr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(tr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ah(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Bd(s,t){const e=t.isWebGL2,n=new WeakMap;function i(c,h){const d=c.array,u=c.usage,f=s.createBuffer();s.bindBuffer(h,f),s.bufferData(h,d,u),c.onUploadCallback();let x;if(d instanceof Float32Array)x=5126;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=5123;else if(d instanceof Int16Array)x=5122;else if(d instanceof Uint32Array)x=5125;else if(d instanceof Int32Array)x=5124;else if(d instanceof Int8Array)x=5120;else if(d instanceof Uint8Array)x=5121;else if(d instanceof Uint8ClampedArray)x=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version}}function r(c,h,d){const u=h.array,f=h.updateRange;s.bindBuffer(d,c),f.count===-1?s.bufferSubData(d,0,u):(e?s.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):s.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);d===void 0?n.set(c,i(c,h)):d.version<c.version&&(r(d.buffer,c,h),d.version=c.version)}return{get:a,remove:o,update:l}}class Rr extends Ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],x=[],p=[],m=[];for(let y=0;y<h;y++){const b=y*u-a;for(let g=0;g<c;g++){const v=g*d-r;x.push(v,-b,0),p.push(0,0,1),m.push(g/o),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let b=0;b<o;b++){const g=b+c*y,v=b+c*(y+1),w=b+1+c*(y+1),E=b+1+c*y;f.push(g,v,E),f.push(v,w,E)}this.setIndex(f),this.setAttribute("position",new oe(x,3)),this.setAttribute("normal",new oe(p,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rr(t.width,t.height,t.widthSegments,t.heightSegments)}}var Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd="vec3 transformed = vec3( position );",qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yd=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,Zd=`#ifdef USE_IRIDESCENCE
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
#endif`,Jd=`#ifdef USE_BUMPMAP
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,af=`#define PI 3.141592653589793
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
}`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pf=`uniform bool receiveShadow;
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
#endif`,Rf=`#if defined( USE_ENVMAP )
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
#endif`,Df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nf=`PhysicalMaterial material;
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
#endif`,Of=`struct PhysicalMaterial {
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
}`,Ff=`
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Gf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Wf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,$f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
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
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,np=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,zp=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,kp=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Np=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Op=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Fp=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Xp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Kp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#define LAMBERT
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
}`,im=`#define LAMBERT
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
}`,sm=`#define MATCAP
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
}`,rm=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,lm=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,hm=`#define STANDARD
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
}`,um=`#define STANDARD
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
}`,dm=`#define TOON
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
}`,fm=`#define TOON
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
}`,pm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,xm=`uniform vec3 color;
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
}`,vm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,Bt={alphamap_fragment:Gd,alphamap_pars_fragment:Vd,alphatest_fragment:Hd,alphatest_pars_fragment:Wd,aomap_fragment:$d,aomap_pars_fragment:Xd,begin_vertex:jd,beginnormal_vertex:qd,bsdfs:Yd,iridescence_fragment:Zd,bumpmap_pars_fragment:Jd,clipping_planes_fragment:Kd,clipping_planes_pars_fragment:Qd,clipping_planes_pars_vertex:tf,clipping_planes_vertex:ef,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:rf,color_vertex:of,common:af,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:ff,encodings_fragment:pf,encodings_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:xf,envmap_pars_fragment:vf,envmap_pars_vertex:_f,envmap_physical_pars_fragment:Rf,envmap_vertex:yf,fog_vertex:Mf,fog_pars_vertex:bf,fog_fragment:wf,fog_pars_fragment:Sf,gradientmap_pars_fragment:Ef,lightmap_fragment:Tf,lightmap_pars_fragment:Af,lights_lambert_fragment:Cf,lights_lambert_pars_fragment:Lf,lights_pars_begin:Pf,lights_toon_fragment:Df,lights_toon_pars_fragment:If,lights_phong_fragment:zf,lights_phong_pars_fragment:kf,lights_physical_fragment:Nf,lights_physical_pars_fragment:Of,lights_fragment_begin:Ff,lights_fragment_maps:Uf,lights_fragment_end:Bf,logdepthbuf_fragment:Gf,logdepthbuf_pars_fragment:Vf,logdepthbuf_pars_vertex:Hf,logdepthbuf_vertex:Wf,map_fragment:$f,map_pars_fragment:Xf,map_particle_fragment:jf,map_particle_pars_fragment:qf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:Zf,morphcolor_vertex:Jf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Qf,morphtarget_vertex:tp,normal_fragment_begin:ep,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:sp,normal_vertex:rp,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,output_fragment:up,packing:dp,premultiplied_alpha_fragment:fp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:xp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:yp,shadowmap_vertex:Mp,shadowmask_pars_fragment:bp,skinbase_vertex:wp,skinning_pars_vertex:Sp,skinning_vertex:Ep,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:Cp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Pp,transmission_fragment:Rp,transmission_pars_fragment:Dp,uv_pars_fragment:Ip,uv_pars_vertex:zp,uv_vertex:kp,uv2_pars_fragment:Np,uv2_pars_vertex:Op,uv2_vertex:Fp,worldpos_vertex:Up,background_vert:Bp,background_frag:Gp,backgroundCube_vert:Vp,backgroundCube_frag:Hp,cube_vert:Wp,cube_frag:$p,depth_vert:Xp,depth_frag:jp,distanceRGBA_vert:qp,distanceRGBA_frag:Yp,equirect_vert:Zp,equirect_frag:Jp,linedashed_vert:Kp,linedashed_frag:Qp,meshbasic_vert:tm,meshbasic_frag:em,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:sm,meshmatcap_frag:rm,meshnormal_vert:om,meshnormal_frag:am,meshphong_vert:lm,meshphong_frag:cm,meshphysical_vert:hm,meshphysical_frag:um,meshtoon_vert:dm,meshtoon_frag:fm,points_vert:pm,points_frag:mm,shadow_vert:gm,shadow_frag:xm,sprite_vert:vm,sprite_frag:_m},_t={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new ke},uv2Transform:{value:new ke},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new ke}}},dn={basic:{uniforms:Ie([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Ie([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new $t(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Ie([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Ie([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Ie([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new $t(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Ie([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Ie([_t.points,_t.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Ie([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Ie([_t.common,_t.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Ie([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Ie([_t.sprite,_t.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Ie([_t.common,_t.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Ie([_t.lights,_t.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};dn.physical={uniforms:Ie([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new dt(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const er={r:0,b:0,g:0};function ym(s,t,e,n,i,r,a){const o=new $t(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function x(m,y){let b=!1,g=y.isScene===!0?y.background:null;g&&g.isTexture&&(g=(y.backgroundBlurriness>0?e:t).get(g));const v=s.xr,w=v.getSession&&v.getSession();w&&w.environmentBlendMode==="additive"&&(g=null),g===null?p(o,l):g&&g.isColor&&(p(g,1),b=!0),(s.autoClear||b)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Lr)?(h===void 0&&(h=new te(new zn(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Yi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=g.encoding!==Jt,(d!==g||u!==g.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=g,u=g.version,f=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new te(new Rr(2,2),new Ze({name:"BackgroundMaterial",uniforms:Yi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=g.encoding!==Jt,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||u!==g.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=g,u=g.version,f=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function p(m,y){m.getRGB(er,sh(s)),n.buffers.color.setClear(er.r,er.g,er.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,p(o,l)},render:x}}function Mm(s,t,e,n){const i=s.getParameter(34921),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null);let c=l,h=!1;function d(R,U,B,j,W){let $=!1;if(a){const nt=p(j,B,U);c!==nt&&(c=nt,f(c.object)),$=y(R,j,B,W),$&&b(R,j,B,W)}else{const nt=U.wireframe===!0;(c.geometry!==j.id||c.program!==B.id||c.wireframe!==nt)&&(c.geometry=j.id,c.program=B.id,c.wireframe=nt,$=!0)}W!==null&&e.update(W,34963),($||h)&&(h=!1,M(R,U,B,j),W!==null&&s.bindBuffer(34963,e.get(W).buffer))}function u(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(R){return n.isWebGL2?s.bindVertexArray(R):r.bindVertexArrayOES(R)}function x(R){return n.isWebGL2?s.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function p(R,U,B){const j=B.wireframe===!0;let W=o[R.id];W===void 0&&(W={},o[R.id]=W);let $=W[U.id];$===void 0&&($={},W[U.id]=$);let nt=$[j];return nt===void 0&&(nt=m(u()),$[j]=nt),nt}function m(R){const U=[],B=[],j=[];for(let W=0;W<i;W++)U[W]=0,B[W]=0,j[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:j,object:R,attributes:{},index:null}}function y(R,U,B,j){const W=c.attributes,$=U.attributes;let nt=0;const mt=B.getAttributes();for(const X in mt)if(mt[X].location>=0){const ht=W[X];let H=$[X];if(H===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),ht===void 0||ht.attribute!==H||H&&ht.data!==H.data)return!0;nt++}return c.attributesNum!==nt||c.index!==j}function b(R,U,B,j){const W={},$=U.attributes;let nt=0;const mt=B.getAttributes();for(const X in mt)if(mt[X].location>=0){let ht=$[X];ht===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(ht=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(ht=R.instanceColor));const H={};H.attribute=ht,ht&&ht.data&&(H.data=ht.data),W[X]=H,nt++}c.attributes=W,c.attributesNum=nt,c.index=j}function g(){const R=c.newAttributes;for(let U=0,B=R.length;U<B;U++)R[U]=0}function v(R){w(R,0)}function w(R,U){const B=c.newAttributes,j=c.enabledAttributes,W=c.attributeDivisors;B[R]=1,j[R]===0&&(s.enableVertexAttribArray(R),j[R]=1),W[R]!==U&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,U),W[R]=U)}function E(){const R=c.newAttributes,U=c.enabledAttributes;for(let B=0,j=U.length;B<j;B++)U[B]!==R[B]&&(s.disableVertexAttribArray(B),U[B]=0)}function T(R,U,B,j,W,$){n.isWebGL2===!0&&(B===5124||B===5125)?s.vertexAttribIPointer(R,U,B,W,$):s.vertexAttribPointer(R,U,B,j,W,$)}function M(R,U,B,j){if(n.isWebGL2===!1&&(R.isInstancedMesh||j.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;g();const W=j.attributes,$=B.getAttributes(),nt=U.defaultAttributeValues;for(const mt in $){const X=$[mt];if(X.location>=0){let rt=W[mt];if(rt===void 0&&(mt==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),mt==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor)),rt!==void 0){const ht=rt.normalized,H=rt.itemSize,et=e.get(rt);if(et===void 0)continue;const Q=et.buffer,st=et.type,at=et.bytesPerElement;if(rt.isInterleavedBufferAttribute){const tt=rt.data,Mt=tt.stride,Y=rt.offset;if(tt.isInstancedInterleavedBuffer){for(let ct=0;ct<X.locationSize;ct++)w(X.location+ct,tt.meshPerAttribute);R.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ct=0;ct<X.locationSize;ct++)v(X.location+ct);s.bindBuffer(34962,Q);for(let ct=0;ct<X.locationSize;ct++)T(X.location+ct,H/X.locationSize,st,ht,Mt*at,(Y+H/X.locationSize*ct)*at)}else{if(rt.isInstancedBufferAttribute){for(let tt=0;tt<X.locationSize;tt++)w(X.location+tt,rt.meshPerAttribute);R.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let tt=0;tt<X.locationSize;tt++)v(X.location+tt);s.bindBuffer(34962,Q);for(let tt=0;tt<X.locationSize;tt++)T(X.location+tt,H/X.locationSize,st,ht,H*at,H/X.locationSize*tt*at)}}else if(nt!==void 0){const ht=nt[mt];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(X.location,ht);break;case 3:s.vertexAttrib3fv(X.location,ht);break;case 4:s.vertexAttrib4fv(X.location,ht);break;default:s.vertexAttrib1fv(X.location,ht)}}}}E()}function S(){L();for(const R in o){const U=o[R];for(const B in U){const j=U[B];for(const W in j)x(j[W].object),delete j[W];delete U[B]}delete o[R]}}function _(R){if(o[R.id]===void 0)return;const U=o[R.id];for(const B in U){const j=U[B];for(const W in j)x(j[W].object),delete j[W];delete U[B]}delete o[R.id]}function D(R){for(const U in o){const B=o[U];if(B[R.id]===void 0)continue;const j=B[R.id];for(const W in j)x(j[W].object),delete j[W];delete B[R.id]}}function L(){P(),h=!0,c!==l&&(c=l,f(c.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:L,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfProgram:D,initAttributes:g,enableAttribute:v,disableUnusedAttributes:E}}function bm(s,t,e,n){const i=n.isWebGL2;let r;function a(c){r=c}function o(c,h){s.drawArrays(r,c,h),e.update(h,r,1)}function l(c,h,d){if(d===0)return;let u,f;if(i)u=s,f="drawArraysInstanced";else if(u=t.get("ANGLE_instanced_arrays"),f="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[f](r,c,h,d),e.update(h,r,d)}this.setMode=a,this.render=o,this.renderInstances=l}function wm(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&s instanceof WebGL2RenderingContext;let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=s.getParameter(34930),u=s.getParameter(35660),f=s.getParameter(3379),x=s.getParameter(34076),p=s.getParameter(34921),m=s.getParameter(36347),y=s.getParameter(36348),b=s.getParameter(36349),g=u>0,v=a||t.has("OES_texture_float"),w=g&&v,E=a?s.getParameter(36183):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:g,floatFragmentTextures:v,floatVertexTextures:w,maxSamples:E}}function Sm(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new ni,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const x=d.clippingPlanes,p=d.clipIntersection,m=d.clipShadows,y=s.get(d);if(!i||x===null||x.length===0||r&&!m)r?h(null):c();else{const b=r?0:n,g=b*4;let v=y.clippingState||null;l.value=v,v=h(x,u,g,f);for(let w=0;w!==g;++w)v[w]=e[w];y.clippingState=v,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,x){const p=d!==null?d.length:0;let m=null;if(p!==0){if(m=l.value,x!==!0||m===null){const y=f+p*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<y)&&(m=new Float32Array(y));for(let g=0,v=f;g!==p;++g,v+=4)a.copy(d[g]).applyMatrix4(b,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}function Em(s){let t=new WeakMap;function e(a,o){return o===Fo?a.mapping=ji:o===Uo&&(a.mapping=qi),a}function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){const o=a.mapping;if(o===Fo||o===Uo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Od(l.height/2);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class va extends rh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ui=4,kl=[.125,.215,.35,.446,.526,.582],ri=20,vo=new va,Nl=new $t;let _o=null;const ii=(1+Math.sqrt(5))/2,Ii=1/ii,Ol=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,ii,Ii),new O(0,ii,-Ii),new O(Ii,0,ii),new O(-Ii,0,ii),new O(ii,Ii,0),new O(-ii,Ii,0)];class Wo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){_o=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_o),t.scissorTest=!1,nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_o=this._renderer.getRenderTarget();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:Ts,format:rn,encoding:pn,depthBuffer:!1},i=Fl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tm(r)),this._blurMaterial=Am(r,t,e)}return i}_compileMaterial(t){const e=new te(this._lodPlanes[0],t);this._renderer.compile(e,vo)}_sceneToCubeUV(t,e,n,i){const o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Nl),h.toneMapping=In,h.autoClear=!1;const f=new zs({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),x=new te(new zn,f);let p=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,p=!0):(f.color.copy(Nl),p=!0);for(let y=0;y<6;y++){const b=y%3;b===0?(o.up.set(0,l[y],0),o.lookAt(c[y],0,0)):b===1?(o.up.set(0,0,l[y]),o.lookAt(0,c[y],0)):(o.up.set(0,l[y],0),o.lookAt(0,0,c[y]));const g=this._cubeSize;nr(i,b*g,y>2?g:0,g,g),h.setRenderTarget(i),p&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ji||t.mapping===qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ul());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;nr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,vo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Ol[(i-1)%Ol.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new te(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ri-1),p=r/x,m=isFinite(r)?1+Math.floor(h*p):ri;m>ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ri}`);const y=[];let b=0;for(let T=0;T<ri;++T){const M=T/p,S=Math.exp(-M*M/2);y.push(S),T===0?b+=S:T<m&&(b+=2*S)}for(let T=0;T<y.length;T++)y[T]=y[T]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=y,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:g}=this;u.dTheta.value=x,u.mipInt.value=g-n;const v=this._sizeLods[i],w=3*v*(i>g-Ui?i-g+Ui:0),E=4*(this._cubeSize-v);nr(e,w,E,3*v,2*v),l.setRenderTarget(e),l.render(d,vo)}}function Tm(s){const t=[],e=[],n=[];let i=s;const r=s-Ui+1+kl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Ui?l=kl[a-s+Ui-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,x=6,p=3,m=2,y=1,b=new Float32Array(p*x*f),g=new Float32Array(m*x*f),v=new Float32Array(y*x*f);for(let E=0;E<f;E++){const T=E%3*2/3-1,M=E>2?0:-1,S=[T,M,0,T+2/3,M,0,T+2/3,M+1,0,T,M,0,T+2/3,M+1,0,T,M+1,0];b.set(S,p*x*E),g.set(u,m*x*E);const _=[E,E,E,E,E,E];v.set(_,y*x*E)}const w=new Ne;w.setAttribute("position",new Te(b,p)),w.setAttribute("uv",new Te(g,m)),w.setAttribute("faceIndex",new Te(v,y)),t.push(w),i>Ui&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fl(s,t,e){const n=new Je(s,t,e);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Am(s,t,e){const n=new Float32Array(ri),i=new O(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_a(),fragmentShader:`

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
		`,blending:Ee,depthTest:!1,depthWrite:!1})}function Ul(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_a(),fragmentShader:`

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
		`,blending:Ee,depthTest:!1,depthWrite:!1})}function Bl(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ee,depthTest:!1,depthWrite:!1})}function _a(){return`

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
	`}function Cm(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Fo||l===Uo,h=l===ji||l===qi;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new Wo(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{const d=o.image;if(c&&d&&d.height>0||h&&d&&i(d)){e===null&&(e=new Wo(s));const u=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Lm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Pm(s,t,e,n){const i={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete i[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const x in u)t.update(u[x],34962);const f=d.morphAttributes;for(const x in f){const p=f[x];for(let m=0,y=p.length;m<y;m++)t.update(p[m],34962)}}function c(d){const u=[],f=d.index,x=d.attributes.position;let p=0;if(f!==null){const b=f.array;p=f.version;for(let g=0,v=b.length;g<v;g+=3){const w=b[g+0],E=b[g+1],T=b[g+2];u.push(w,E,E,T,T,w)}}else{const b=x.array;p=x.version;for(let g=0,v=b.length/3-1;g<v;g+=3){const w=g+0,E=g+1,T=g+2;u.push(w,E,E,T,T,w)}}const m=new(Jc(u)?ih:nh)(u,1);m.version=p;const y=r.get(d);y&&t.remove(y),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Rm(s,t,e,n){const i=n.isWebGL2;let r;function a(u){r=u}let o,l;function c(u){o=u.type,l=u.bytesPerElement}function h(u,f){s.drawElements(r,f,o,u*l),e.update(f,r,1)}function d(u,f,x){if(x===0)return;let p,m;if(i)p=s,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,f,o,u*l,x),e.update(f,r,x)}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d}function Dm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case 4:e.triangles+=o*(r/3);break;case 1:e.lines+=o*(r/2);break;case 3:e.lines+=o*(r-1);break;case 2:e.lines+=o*r;break;case 0:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Im(s,t){return s[0]-t[0]}function zm(s,t){return Math.abs(t[1])-Math.abs(s[1])}function km(s,t,e){const n={},i=new Float32Array(8),r=new WeakMap,a=new ie,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){const u=c.morphTargetInfluences;if(t.isWebGL2===!0){const f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=f!==void 0?f.length:0;let p=r.get(h);if(p===void 0||p.count!==x){let R=function(){L.dispose(),r.delete(h),h.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();const b=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,w=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],T=h.morphAttributes.color||[];let M=0;b===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let S=h.attributes.position.count*M,_=1;S>t.maxTextureSize&&(_=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const D=new Float32Array(S*_*4*x),L=new pa(D,S,_,x);L.type=Hn,L.needsUpdate=!0;const P=M*4;for(let U=0;U<x;U++){const B=w[U],j=E[U],W=T[U],$=S*_*4*U;for(let nt=0;nt<B.count;nt++){const mt=nt*P;b===!0&&(a.fromBufferAttribute(B,nt),D[$+mt+0]=a.x,D[$+mt+1]=a.y,D[$+mt+2]=a.z,D[$+mt+3]=0),g===!0&&(a.fromBufferAttribute(j,nt),D[$+mt+4]=a.x,D[$+mt+5]=a.y,D[$+mt+6]=a.z,D[$+mt+7]=0),v===!0&&(a.fromBufferAttribute(W,nt),D[$+mt+8]=a.x,D[$+mt+9]=a.y,D[$+mt+10]=a.z,D[$+mt+11]=W.itemSize===4?a.w:1)}}p={count:x,texture:L,size:new dt(S,_)},r.set(h,p),h.addEventListener("dispose",R)}let m=0;for(let b=0;b<u.length;b++)m+=u[b];const y=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(s,"morphTargetBaseInfluence",y),d.getUniforms().setValue(s,"morphTargetInfluences",u),d.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),d.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}else{const f=u===void 0?0:u.length;let x=n[h.id];if(x===void 0||x.length!==f){x=[];for(let g=0;g<f;g++)x[g]=[g,0];n[h.id]=x}for(let g=0;g<f;g++){const v=x[g];v[0]=g,v[1]=u[g]}x.sort(zm);for(let g=0;g<8;g++)g<f&&x[g][1]?(o[g][0]=x[g][0],o[g][1]=x[g][1]):(o[g][0]=Number.MAX_SAFE_INTEGER,o[g][1]=0);o.sort(Im);const p=h.morphAttributes.position,m=h.morphAttributes.normal;let y=0;for(let g=0;g<8;g++){const v=o[g],w=v[0],E=v[1];w!==Number.MAX_SAFE_INTEGER&&E?(p&&h.getAttribute("morphTarget"+g)!==p[w]&&h.setAttribute("morphTarget"+g,p[w]),m&&h.getAttribute("morphNormal"+g)!==m[w]&&h.setAttribute("morphNormal"+g,m[w]),i[g]=E,y+=E):(p&&h.hasAttribute("morphTarget"+g)===!0&&h.deleteAttribute("morphTarget"+g),m&&h.hasAttribute("morphNormal"+g)===!0&&h.deleteAttribute("morphNormal"+g),i[g]=0)}const b=h.morphTargetsRelative?1:1-y;d.getUniforms().setValue(s,"morphTargetBaseInfluence",b),d.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Nm(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);return i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),e.update(l.instanceMatrix,34962),l.instanceColor!==null&&e.update(l.instanceColor,34962)),d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const lh=new Ae,ch=new pa,hh=new bd,uh=new oh,Gl=[],Vl=[],Hl=new Float32Array(16),Wl=new Float32Array(9),$l=new Float32Array(4);function Ki(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Gl[i];if(r===void 0&&(r=new Float32Array(i),Gl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function me(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ge(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Dr(s,t){let e=Vl[t];e===void 0&&(e=new Int32Array(t),Vl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Om(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;s.uniform2fv(this.addr,t),ge(e,t)}}function Um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(me(e,t))return;s.uniform3fv(this.addr,t),ge(e,t)}}function Bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;s.uniform4fv(this.addr,t),ge(e,t)}}function Gm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;$l.set(n),s.uniformMatrix2fv(this.addr,!1,$l),ge(e,n)}}function Vm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Wl.set(n),s.uniformMatrix3fv(this.addr,!1,Wl),ge(e,n)}}function Hm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(me(e,n))return;Hl.set(n),s.uniformMatrix4fv(this.addr,!1,Hl),ge(e,n)}}function Wm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;s.uniform2iv(this.addr,t),ge(e,t)}}function Xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;s.uniform3iv(this.addr,t),ge(e,t)}}function jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;s.uniform4iv(this.addr,t),ge(e,t)}}function qm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(me(e,t))return;s.uniform2uiv(this.addr,t),ge(e,t)}}function Zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(me(e,t))return;s.uniform3uiv(this.addr,t),ge(e,t)}}function Jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(me(e,t))return;s.uniform4uiv(this.addr,t),ge(e,t)}}function Km(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2D(t||lh,i)}function Qm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hh,i)}function tg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||uh,i)}function eg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ch,i)}function ng(s){switch(s){case 5126:return Om;case 35664:return Fm;case 35665:return Um;case 35666:return Bm;case 35674:return Gm;case 35675:return Vm;case 35676:return Hm;case 5124:case 35670:return Wm;case 35667:case 35671:return $m;case 35668:case 35672:return Xm;case 35669:case 35673:return jm;case 5125:return qm;case 36294:return Ym;case 36295:return Zm;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(s,t){s.uniform1fv(this.addr,t)}function sg(s,t){const e=Ki(t,this.size,2);s.uniform2fv(this.addr,e)}function rg(s,t){const e=Ki(t,this.size,3);s.uniform3fv(this.addr,e)}function og(s,t){const e=Ki(t,this.size,4);s.uniform4fv(this.addr,e)}function ag(s,t){const e=Ki(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function lg(s,t){const e=Ki(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function cg(s,t){const e=Ki(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function hg(s,t){s.uniform1iv(this.addr,t)}function ug(s,t){s.uniform2iv(this.addr,t)}function dg(s,t){s.uniform3iv(this.addr,t)}function fg(s,t){s.uniform4iv(this.addr,t)}function pg(s,t){s.uniform1uiv(this.addr,t)}function mg(s,t){s.uniform2uiv(this.addr,t)}function gg(s,t){s.uniform3uiv(this.addr,t)}function xg(s,t){s.uniform4uiv(this.addr,t)}function vg(s,t,e){const n=this.cache,i=t.length,r=Dr(e,i);me(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||lh,r[a])}function _g(s,t,e){const n=this.cache,i=t.length,r=Dr(e,i);me(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||hh,r[a])}function yg(s,t,e){const n=this.cache,i=t.length,r=Dr(e,i);me(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||uh,r[a])}function Mg(s,t,e){const n=this.cache,i=t.length,r=Dr(e,i);me(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ch,r[a])}function bg(s){switch(s){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return og;case 35674:return ag;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}class wg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=ng(e.type)}}class Sg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=bg(e.type)}}class Eg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const yo=/(\w+)(\])?(\[|\.)?/g;function Xl(s,t){s.seq.push(t),s.map[t.id]=t}function Tg(s,t,e){const n=s.name,i=n.length;for(yo.lastIndex=0;;){const r=yo.exec(n),a=yo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Xl(e,c===void 0?new wg(o,s,t):new Sg(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Eg(o),Xl(e,d)),e=d}}}class gr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,35718);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Tg(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function jl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}let Ag=0;function Cg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Lg(s){switch(s){case pn:return["Linear","( value )"];case Jt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function ql(s,t,e){const n=s.getShaderParameter(t,35713),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Cg(s.getShaderSource(t),a)}else return i}function Pg(s,t){const e=Lg(t);return"vec4 "+s+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function Rg(s,t){let e;switch(t){case Du:e="Linear";break;case Iu:e="Reinhard";break;case zu:e="OptimizedCineon";break;case Wc:e="ACESFilmic";break;case ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Dg(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ms).join(`
`)}function Ig(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zg(s,t){const e={},n=s.getProgramParameter(t,35721);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===35674&&(o=2),r.type===35675&&(o=3),r.type===35676&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ms(s){return s!==""}function Yl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(s){return s.replace(kg,Ng)}function Ng(s,t){const e=Bt[t];if(e===void 0)throw new Error("Can not resolve #include <"+t+">");return $o(e)}const Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(s){return s.replace(Og,Fg)}function Fg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Kl(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ug(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ca?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===pu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fs&&(t="SHADOWMAP_TYPE_VSM"),t}function Bg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ji:case qi:t="ENVMAP_TYPE_CUBE";break;case Lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Vg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Hc:t="ENVMAP_BLENDING_MULTIPLY";break;case Pu:t="ENVMAP_BLENDING_MIX";break;case Ru:t="ENVMAP_BLENDING_ADD";break}return t}function Hg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Wg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Ug(e),c=Bg(e),h=Gg(e),d=Vg(e),u=Hg(e),f=e.isWebGL2?"":Dg(e),x=Ig(r),p=i.createProgram();let m,y,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=[x].filter(ms).join(`
`),m.length>0&&(m+=`
`),y=[f,x].filter(ms).join(`
`),y.length>0&&(y+=`
`)):(m=[Kl(e),"#define SHADER_NAME "+e.shaderName,x,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.supportsVertexTextures?"#define VERTEX_TEXTURES":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.displacementMap&&e.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),y=[f,Kl(e),"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?Bt.tonemapping_pars_fragment:"",e.toneMapping!==In?Rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.encodings_pars_fragment,Pg("linearToOutputTexel",e.outputEncoding),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ms).join(`
`)),a=$o(a),a=Yl(a,e),a=Zl(a,e),o=$o(o),o=Yl(o,e),o=Zl(o,e),a=Jl(a),o=Jl(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",e.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const g=b+m+a,v=b+y+o,w=jl(i,35633,g),E=jl(i,35632,v);if(i.attachShader(p,w),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p),s.debug.checkShaderErrors){const S=i.getProgramInfoLog(p).trim(),_=i.getShaderInfoLog(w).trim(),D=i.getShaderInfoLog(E).trim();let L=!0,P=!0;if(i.getProgramParameter(p,35714)===!1){L=!1;const R=ql(i,w,"vertex"),U=ql(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,35715)+`

Program Info Log: `+S+`
`+R+`
`+U)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(_===""||D==="")&&(P=!1);P&&(this.diagnostics={runnable:L,programLog:S,vertexShader:{log:_,prefix:m},fragmentShader:{log:D,prefix:y}})}i.deleteShader(w),i.deleteShader(E);let T;this.getUniforms=function(){return T===void 0&&(T=new gr(i,p)),T};let M;return this.getAttributes=function(){return M===void 0&&(M=zg(i,p)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.name=e.shaderName,this.id=Ag++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=E,this}let $g=0;class Xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jg(t),e.set(t,n)),n}}class jg{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}}function qg(s,t,e,n,i,r,a){const o=new ga,l=new Xg,c=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M,S,_,D,L){const P=D.fog,R=L.geometry,U=M.isMeshStandardMaterial?D.environment:null,B=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),j=B&&B.mapping===Lr?B.image.height:null,W=x[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const $=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,nt=$!==void 0?$.length:0;let mt=0;R.morphAttributes.position!==void 0&&(mt=1),R.morphAttributes.normal!==void 0&&(mt=2),R.morphAttributes.color!==void 0&&(mt=3);let X,rt,ht,H;if(W){const Mt=dn[W];X=Mt.vertexShader,rt=Mt.fragmentShader}else X=M.vertexShader,rt=M.fragmentShader,l.update(M),ht=l.getVertexShaderID(M),H=l.getFragmentShaderID(M);const et=s.getRenderTarget(),Q=M.alphaTest>0,st=M.clearcoat>0,at=M.iridescence>0;return{isWebGL2:h,shaderID:W,shaderName:M.type,vertexShader:X,fragmentShader:rt,defines:M.defines,customVertexShaderID:ht,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,instancing:L.isInstancedMesh===!0,instancingColor:L.isInstancedMesh===!0&&L.instanceColor!==null,supportsVertexTextures:u,outputEncoding:et===null?s.outputEncoding:et.isXRRenderTarget===!0?et.texture.encoding:pn,map:!!M.map,matcap:!!M.matcap,envMap:!!B,envMapMode:B&&B.mapping,envMapCubeUVHeight:j,lightMap:!!M.lightMap,aoMap:!!M.aoMap,emissiveMap:!!M.emissiveMap,bumpMap:!!M.bumpMap,normalMap:!!M.normalMap,objectSpaceNormalMap:M.normalMapType===Ku,tangentSpaceNormalMap:M.normalMapType===da,decodeVideoTexture:!!M.map&&M.map.isVideoTexture===!0&&M.map.encoding===Jt,clearcoat:st,clearcoatMap:st&&!!M.clearcoatMap,clearcoatRoughnessMap:st&&!!M.clearcoatRoughnessMap,clearcoatNormalMap:st&&!!M.clearcoatNormalMap,iridescence:at,iridescenceMap:at&&!!M.iridescenceMap,iridescenceThicknessMap:at&&!!M.iridescenceThicknessMap,displacementMap:!!M.displacementMap,roughnessMap:!!M.roughnessMap,metalnessMap:!!M.metalnessMap,specularMap:!!M.specularMap,specularIntensityMap:!!M.specularIntensityMap,specularColorMap:!!M.specularColorMap,opaque:M.transparent===!1&&M.blending===Vi,alphaMap:!!M.alphaMap,alphaTest:Q,gradientMap:!!M.gradientMap,sheen:M.sheen>0,sheenColorMap:!!M.sheenColorMap,sheenRoughnessMap:!!M.sheenRoughnessMap,transmission:M.transmission>0,transmissionMap:!!M.transmissionMap,thicknessMap:!!M.thicknessMap,combine:M.combine,vertexTangents:!!M.normalMap&&!!R.attributes.tangent,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,vertexUvs:!!M.map||!!M.bumpMap||!!M.normalMap||!!M.specularMap||!!M.alphaMap||!!M.emissiveMap||!!M.roughnessMap||!!M.metalnessMap||!!M.clearcoatMap||!!M.clearcoatRoughnessMap||!!M.clearcoatNormalMap||!!M.iridescenceMap||!!M.iridescenceThicknessMap||!!M.displacementMap||!!M.transmissionMap||!!M.thicknessMap||!!M.specularIntensityMap||!!M.specularColorMap||!!M.sheenColorMap||!!M.sheenRoughnessMap,uvsVertexOnly:!(M.map||M.bumpMap||M.normalMap||M.specularMap||M.alphaMap||M.emissiveMap||M.roughnessMap||M.metalnessMap||M.clearcoatNormalMap||M.iridescenceMap||M.iridescenceThicknessMap||M.transmission>0||M.transmissionMap||M.thicknessMap||M.specularIntensityMap||M.specularColorMap||M.sheen>0||M.sheenColorMap||M.sheenRoughnessMap)&&!!M.displacementMap,fog:!!P,useFog:M.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:!!M.flatShading,sizeAttenuation:M.sizeAttenuation,logarithmicDepthBuffer:d,skinning:L.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:mt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&_.length>0,shadowMapType:s.shadowMap.type,toneMapping:M.toneMapped?s.toneMapping:In,useLegacyLights:s.useLegacyLights,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Cn,flipSided:M.side===Ue,useDepthPacking:!!M.depthPacking,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:M.extensions&&M.extensions.derivatives,extensionFragDepth:M.extensions&&M.extensions.fragDepth,extensionDrawBuffers:M.extensions&&M.extensions.drawBuffers,extensionShaderTextureLOD:M.extensions&&M.extensions.shaderTextureLOD,rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const _ in M.defines)S.push(_),S.push(M.defines[_]);return M.isRawShaderMaterial===!1&&(y(S,M),b(S,M),S.push(s.outputEncoding)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputEncoding),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.combine),M.push(S.vertexUvs),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function b(M,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.map&&o.enable(4),S.matcap&&o.enable(5),S.envMap&&o.enable(6),S.lightMap&&o.enable(7),S.aoMap&&o.enable(8),S.emissiveMap&&o.enable(9),S.bumpMap&&o.enable(10),S.normalMap&&o.enable(11),S.objectSpaceNormalMap&&o.enable(12),S.tangentSpaceNormalMap&&o.enable(13),S.clearcoat&&o.enable(14),S.clearcoatMap&&o.enable(15),S.clearcoatRoughnessMap&&o.enable(16),S.clearcoatNormalMap&&o.enable(17),S.iridescence&&o.enable(18),S.iridescenceMap&&o.enable(19),S.iridescenceThicknessMap&&o.enable(20),S.displacementMap&&o.enable(21),S.specularMap&&o.enable(22),S.roughnessMap&&o.enable(23),S.metalnessMap&&o.enable(24),S.gradientMap&&o.enable(25),S.alphaMap&&o.enable(26),S.alphaTest&&o.enable(27),S.vertexColors&&o.enable(28),S.vertexAlphas&&o.enable(29),S.vertexUvs&&o.enable(30),S.vertexTangents&&o.enable(31),S.uvsVertexOnly&&o.enable(32),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.specularIntensityMap&&o.enable(15),S.specularColorMap&&o.enable(16),S.transmission&&o.enable(17),S.transmissionMap&&o.enable(18),S.thicknessMap&&o.enable(19),S.sheen&&o.enable(20),S.sheenColorMap&&o.enable(21),S.sheenRoughnessMap&&o.enable(22),S.decodeVideoTexture&&o.enable(23),S.opaque&&o.enable(24),M.push(o.mask)}function g(M){const S=x[M.type];let _;if(S){const D=dn[S];_=ps.clone(D.uniforms)}else _=M.uniforms;return _}function v(M,S){let _;for(let D=0,L=c.length;D<L;D++){const P=c[D];if(P.cacheKey===S){_=P,++_.usedTimes;break}}return _===void 0&&(_=new Wg(s,S,M,r),c.push(_)),_}function w(M){if(--M.usedTimes===0){const S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function E(M){l.remove(M)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:g,acquireProgram:v,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:T}}function Yg(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Zg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ql(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function tc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,f,x,p,m){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:u,material:f,groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},s[t]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=f,y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=m),t++,y}function o(d,u,f,x,p,m){const y=a(d,u,f,x,p,m);f.transmission>0?n.push(y):f.transparent===!0?i.push(y):e.push(y)}function l(d,u,f,x,p,m){const y=a(d,u,f,x,p,m);f.transmission>0?n.unshift(y):f.transparent===!0?i.unshift(y):e.unshift(y)}function c(d,u){e.length>1&&e.sort(d||Zg),n.length>1&&n.sort(u||Ql),i.length>1&&i.sort(u||Ql)}function h(){for(let d=t,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Jg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new tc,s.set(n,[a])):i>=r.length?(a=new tc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Kg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new $t};break;case"SpotLight":e={position:new O,direction:new O,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function Qg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let t0=0;function e0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function n0(s,t){const e=new Kg,n=Qg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let h=0;h<9;h++)i.probe.push(new O);const r=new O,a=new ne,o=new ne;function l(h,d){let u=0,f=0,x=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let p=0,m=0,y=0,b=0,g=0,v=0,w=0,E=0,T=0,M=0;h.sort(e0);const S=d===!0?Math.PI:1;for(let D=0,L=h.length;D<L;D++){const P=h[D],R=P.color,U=P.intensity,B=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=R.r*U*S,f+=R.g*U*S,x+=R.b*U*S;else if(P.isLightProbe)for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],U);else if(P.isDirectionalLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*S),P.castShadow){const $=P.shadow,nt=n.get(P);nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,i.directionalShadow[p]=nt,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=P.shadow.matrix,v++}i.directional[p]=W,p++}else if(P.isSpotLight){const W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(R).multiplyScalar(U*S),W.distance=B,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[y]=W;const $=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,$.updateMatrices(P),P.castShadow&&M++),i.spotLightMatrix[y]=$.matrix,P.castShadow){const nt=n.get(P);nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,i.spotShadow[y]=nt,i.spotShadowMap[y]=j,E++}y++}else if(P.isRectAreaLight){const W=e.get(P);W.color.copy(R).multiplyScalar(U),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=W,b++}else if(P.isPointLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*S),W.distance=P.distance,W.decay=P.decay,P.castShadow){const $=P.shadow,nt=n.get(P);nt.shadowBias=$.bias,nt.shadowNormalBias=$.normalBias,nt.shadowRadius=$.radius,nt.shadowMapSize=$.mapSize,nt.shadowCameraNear=$.camera.near,nt.shadowCameraFar=$.camera.far,i.pointShadow[m]=nt,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=P.shadow.matrix,w++}i.point[m]=W,m++}else if(P.isHemisphereLight){const W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(U*S),W.groundColor.copy(P.groundColor).multiplyScalar(U*S),i.hemi[g]=W,g++}}b>0&&(t.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=x;const _=i.hash;(_.directionalLength!==p||_.pointLength!==m||_.spotLength!==y||_.rectAreaLength!==b||_.hemiLength!==g||_.numDirectionalShadows!==v||_.numPointShadows!==w||_.numSpotShadows!==E||_.numSpotMaps!==T)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=b,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=E+T-M,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=M,_.directionalLength=p,_.pointLength=m,_.spotLength=y,_.rectAreaLength=b,_.hemiLength=g,_.numDirectionalShadows=v,_.numPointShadows=w,_.numSpotShadows=E,_.numSpotMaps=T,i.version=t0++)}function c(h,d){let u=0,f=0,x=0,p=0,m=0;const y=d.matrixWorldInverse;for(let b=0,g=h.length;b<g;b++){const v=h[b];if(v.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(y),u++}else if(v.isSpotLight){const w=i.spot[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(y),x++}else if(v.isRectAreaLight){const w=i.rectArea[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(y),o.identity(),a.copy(v.matrixWorld),a.premultiply(y),o.extractRotation(a),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(y),f++}else if(v.isHemisphereLight){const w=i.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(y),m++}}}return{setup:l,setupView:c,state:i}}function ec(s,t){const e=new n0(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(d){n.push(d)}function o(d){i.push(d)}function l(d){e.setup(n,d)}function c(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function i0(s,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new ec(s,t),e.set(r,[l])):a>=o.length?(l=new ec(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class s0 extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class r0 extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new O,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.referencePosition.copy(t.referencePosition),this.nearDistance=t.nearDistance,this.farDistance=t.farDistance,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const o0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a0=`uniform sampler2D shadow_pass;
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
}`;function l0(s,t,e){let n=new xa;const i=new dt,r=new dt,a=new ie,o=new s0({depthPacking:Ju}),l=new r0,c={},h=e.maxTextureSize,d={[Nn]:Ue,[Ue]:Nn,[Cn]:Cn},u=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:o0,fragmentShader:a0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new Ne;x.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new te(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca,this.render=function(v,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;const T=s.getRenderTarget(),M=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),_=s.state;_.setBlending(Ee),_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);for(let D=0,L=v.length;D<L;D++){const P=v[D],R=P.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;i.copy(R.mapSize);const U=R.getFrameExtents();if(i.multiply(U),r.copy(R.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/U.x),i.x=r.x*U.x,R.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/U.y),i.y=r.y*U.y,R.mapSize.y=r.y)),R.map===null){const j=this.type!==fs?{minFilter:pe,magFilter:pe}:{};R.map=new Je(i.x,i.y,j),R.map.texture.name=P.name+".shadowMap",R.camera.updateProjectionMatrix()}s.setRenderTarget(R.map),s.clear();const B=R.getViewportCount();for(let j=0;j<B;j++){const W=R.getViewport(j);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),_.viewport(a),R.updateMatrices(P,j),n=R.getFrustum(),g(w,E,R.camera,P,this.type)}R.isPointLightShadow!==!0&&this.type===fs&&y(R,E),R.needsUpdate=!1}m.needsUpdate=!1,s.setRenderTarget(T,M,S)};function y(v,w){const E=t.update(p);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Je(i.x,i.y)),u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(w,null,E,u,p,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(w,null,E,f,p,null)}function b(v,w,E,T,M,S){let _=null;const D=E.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)_=D;else if(_=E.isPointLight===!0?l:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const L=_.uuid,P=w.uuid;let R=c[L];R===void 0&&(R={},c[L]=R);let U=R[P];U===void 0&&(U=_.clone(),R[P]=U),_=U}return _.visible=w.visible,_.wireframe=w.wireframe,S===fs?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:d[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0&&(_.referencePosition.setFromMatrixPosition(E.matrixWorld),_.nearDistance=T,_.farDistance=M),_}function g(v,w,E,T,M){if(v.visible===!1)return;if(v.layers.test(w.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&M===fs)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld);const D=t.update(v),L=v.material;if(Array.isArray(L)){const P=D.groups;for(let R=0,U=P.length;R<U;R++){const B=P[R],j=L[B.materialIndex];if(j&&j.visible){const W=b(v,j,T,E.near,E.far,M);s.renderBufferDirect(E,null,D,W,v,B)}}}else if(L.visible){const P=b(v,L,T,E.near,E.far,M);s.renderBufferDirect(E,null,D,P,v,null)}}const _=v.children;for(let D=0,L=_.length;D<L;D++)g(_[D],w,E,T,M)}}function c0(s,t,e){const n=e.isWebGL2;function i(){let G=!1;const it=new ie;let pt=null;const Tt=new ie(0,0,0,0);return{setMask:function(Lt){pt!==Lt&&!G&&(s.colorMask(Lt,Lt,Lt,Lt),pt=Lt)},setLocked:function(Lt){G=Lt},setClear:function(Lt,Qt,xe,Ce,on){on===!0&&(Lt*=Ce,Qt*=Ce,xe*=Ce),it.set(Lt,Qt,xe,Ce),Tt.equals(it)===!1&&(s.clearColor(Lt,Qt,xe,Ce),Tt.copy(it))},reset:function(){G=!1,pt=null,Tt.set(-1,0,0,0)}}}function r(){let G=!1,it=null,pt=null,Tt=null;return{setTest:function(Lt){Lt?Q(2929):st(2929)},setMask:function(Lt){it!==Lt&&!G&&(s.depthMask(Lt),it=Lt)},setFunc:function(Lt){if(pt!==Lt){switch(Lt){case wu:s.depthFunc(512);break;case Su:s.depthFunc(519);break;case Eu:s.depthFunc(513);break;case Oo:s.depthFunc(515);break;case Tu:s.depthFunc(514);break;case Au:s.depthFunc(518);break;case Cu:s.depthFunc(516);break;case Lu:s.depthFunc(517);break;default:s.depthFunc(515)}pt=Lt}},setLocked:function(Lt){G=Lt},setClear:function(Lt){Tt!==Lt&&(s.clearDepth(Lt),Tt=Lt)},reset:function(){G=!1,it=null,pt=null,Tt=null}}}function a(){let G=!1,it=null,pt=null,Tt=null,Lt=null,Qt=null,xe=null,Ce=null,on=null;return{setTest:function(le){G||(le?Q(2960):st(2960))},setMask:function(le){it!==le&&!G&&(s.stencilMask(le),it=le)},setFunc:function(le,$e,an){(pt!==le||Tt!==$e||Lt!==an)&&(s.stencilFunc(le,$e,an),pt=le,Tt=$e,Lt=an)},setOp:function(le,$e,an){(Qt!==le||xe!==$e||Ce!==an)&&(s.stencilOp(le,$e,an),Qt=le,xe=$e,Ce=an)},setLocked:function(le){G=le},setClear:function(le){on!==le&&(s.clearStencil(le),on=le)},reset:function(){G=!1,it=null,pt=null,Tt=null,Lt=null,Qt=null,xe=null,Ce=null,on=null}}}const o=new i,l=new r,c=new a,h=new WeakMap,d=new WeakMap;let u={},f={},x=new WeakMap,p=[],m=null,y=!1,b=null,g=null,v=null,w=null,E=null,T=null,M=null,S=!1,_=null,D=null,L=null,P=null,R=null;const U=s.getParameter(35661);let B=!1,j=0;const W=s.getParameter(7938);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=j>=2);let $=null,nt={};const mt=s.getParameter(3088),X=s.getParameter(2978),rt=new ie().fromArray(mt),ht=new ie().fromArray(X);function H(G,it,pt){const Tt=new Uint8Array(4),Lt=s.createTexture();s.bindTexture(G,Lt),s.texParameteri(G,10241,9728),s.texParameteri(G,10240,9728);for(let Qt=0;Qt<pt;Qt++)s.texImage2D(it+Qt,0,6408,1,1,0,6408,5121,Tt);return Lt}const et={};et[3553]=H(3553,3553,1),et[34067]=H(34067,34069,6),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Q(2929),l.setFunc(Oo),ft(!1),Rt(Xa),Q(2884),gt(Ee);function Q(G){u[G]!==!0&&(s.enable(G),u[G]=!0)}function st(G){u[G]!==!1&&(s.disable(G),u[G]=!1)}function at(G,it){return f[G]!==it?(s.bindFramebuffer(G,it),f[G]=it,n&&(G===36009&&(f[36160]=it),G===36160&&(f[36009]=it)),!0):!1}function tt(G,it){let pt=p,Tt=!1;if(G)if(pt=x.get(it),pt===void 0&&(pt=[],x.set(it,pt)),G.isWebGLMultipleRenderTargets){const Lt=G.texture;if(pt.length!==Lt.length||pt[0]!==36064){for(let Qt=0,xe=Lt.length;Qt<xe;Qt++)pt[Qt]=36064+Qt;pt.length=Lt.length,Tt=!0}}else pt[0]!==36064&&(pt[0]=36064,Tt=!0);else pt[0]!==1029&&(pt[0]=1029,Tt=!0);Tt&&(e.isWebGL2?s.drawBuffers(pt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(pt))}function Mt(G){return m!==G?(s.useProgram(G),m=G,!0):!1}const Y={[Tn]:32774,[mu]:32778,[gu]:32779};if(n)Y[Za]=32775,Y[Ja]=32776;else{const G=t.get("EXT_blend_minmax");G!==null&&(Y[Za]=G.MIN_EXT,Y[Ja]=G.MAX_EXT)}const ct={[yr]:0,[xu]:1,[vu]:768,[Bc]:770,[bu]:776,[ua]:774,[Vc]:772,[_u]:769,[Gc]:771,[Mu]:775,[yu]:773};function gt(G,it,pt,Tt,Lt,Qt,xe,Ce){if(G===Ee){y===!0&&(st(3042),y=!1);return}if(y===!1&&(Q(3042),y=!0),G!==ha){if(G!==b||Ce!==S){if((g!==Tn||E!==Tn)&&(s.blendEquation(32774),g=Tn,E=Tn),Ce)switch(G){case Vi:s.blendFuncSeparate(1,771,1,771);break;case ja:s.blendFunc(1,1);break;case qa:s.blendFuncSeparate(0,769,0,1);break;case Ya:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Vi:s.blendFuncSeparate(770,771,1,771);break;case ja:s.blendFunc(770,1);break;case qa:s.blendFuncSeparate(0,769,0,1);break;case Ya:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,w=null,T=null,M=null,b=G,S=Ce}return}Lt=Lt||it,Qt=Qt||pt,xe=xe||Tt,(it!==g||Lt!==E)&&(s.blendEquationSeparate(Y[it],Y[Lt]),g=it,E=Lt),(pt!==v||Tt!==w||Qt!==T||xe!==M)&&(s.blendFuncSeparate(ct[pt],ct[Tt],ct[Qt],ct[xe]),v=pt,w=Tt,T=Qt,M=xe),b=G,S=!1}function bt(G,it){G.side===Cn?st(2884):Q(2884);let pt=G.side===Ue;it&&(pt=!pt),ft(pt),G.blending===Vi&&G.transparent===!1?gt(Ee):gt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),o.setMask(G.colorWrite);const Tt=G.stencilWrite;c.setTest(Tt),Tt&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Dt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Q(32926):st(32926)}function ft(G){_!==G&&(G?s.frontFace(2304):s.frontFace(2305),_=G)}function Rt(G){G!==du?(Q(2884),G!==D&&(G===Xa?s.cullFace(1029):G===fu?s.cullFace(1028):s.cullFace(1032))):st(2884),D=G}function Ct(G){G!==L&&(B&&s.lineWidth(G),L=G)}function Dt(G,it,pt){G?(Q(32823),(P!==it||R!==pt)&&(s.polygonOffset(it,pt),P=it,R=pt)):st(32823)}function Wt(G){G?Q(3089):st(3089)}function zt(G){G===void 0&&(G=33984+U-1),$!==G&&(s.activeTexture(G),$=G)}function z(G,it,pt){pt===void 0&&($===null?pt=33984+U-1:pt=$);let Tt=nt[pt];Tt===void 0&&(Tt={type:void 0,texture:void 0},nt[pt]=Tt),(Tt.type!==G||Tt.texture!==it)&&($!==pt&&(s.activeTexture(pt),$=pt),s.bindTexture(G,it||et[G]),Tt.type=G,Tt.texture=it)}function C(){const G=nt[$];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function k(){try{s.compressedTexImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function F(){try{s.compressedTexImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function V(){try{s.texSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{s.texSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function A(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function N(){try{s.texStorage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ut(){try{s.texStorage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(){try{s.texImage2D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{s.texImage3D.apply(s,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(G){rt.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),rt.copy(G))}function At(G){ht.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),ht.copy(G))}function kt(G,it){let pt=d.get(it);pt===void 0&&(pt=new WeakMap,d.set(it,pt));let Tt=pt.get(G);Tt===void 0&&(Tt=s.getUniformBlockIndex(it,G.name),pt.set(G,Tt))}function Ut(G,it){const Tt=d.get(it).get(G);h.get(it)!==Tt&&(s.uniformBlockBinding(it,Tt,G.__bindingPointIndex),h.set(it,Tt))}function Xt(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},$=null,nt={},f={},x=new WeakMap,p=[],m=null,y=!1,b=null,g=null,v=null,w=null,E=null,T=null,M=null,S=!1,_=null,D=null,L=null,P=null,R=null,rt.set(0,0,s.canvas.width,s.canvas.height),ht.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Q,disable:st,bindFramebuffer:at,drawBuffers:tt,useProgram:Mt,setBlending:gt,setMaterial:bt,setFlipSided:ft,setCullFace:Rt,setLineWidth:Ct,setPolygonOffset:Dt,setScissorTest:Wt,activeTexture:zt,bindTexture:z,unbindTexture:C,compressedTexImage2D:k,compressedTexImage3D:F,texImage2D:xt,texImage3D:wt,updateUBOMapping:kt,uniformBlockBinding:Ut,texStorage2D:N,texStorage3D:ut,texSubImage2D:V,texSubImage3D:K,compressedTexSubImage2D:J,compressedTexSubImage3D:A,scissor:Et,viewport:At,reset:Xt}}function h0(s,t,e,n,i,r,a){const o=i.isWebGL2,l=i.maxTextures,c=i.maxCubemapSize,h=i.maxTextureSize,d=i.maxSamples,u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap;let p;const m=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(z,C){return y?new OffscreenCanvas(z,C):Cs("canvas")}function g(z,C,k,F){let V=1;if((z.width>F||z.height>F)&&(V=F/Math.max(z.width,z.height)),V<1||C===!0)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap){const K=C?Zc:Math.floor,J=K(V*z.width),A=K(V*z.height);p===void 0&&(p=b(J,A));const N=k?b(J,A):p;return N.width=J,N.height=A,N.getContext("2d").drawImage(z,0,0,J,A),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+J+"x"+A+")."),N}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),z;return z}function v(z){return Ho(z.width)&&Ho(z.height)}function w(z){return o?!1:z.wrapS!==sn||z.wrapT!==sn||z.minFilter!==pe&&z.minFilter!==qe}function E(z,C){return z.generateMipmaps&&C&&z.minFilter!==pe&&z.minFilter!==qe}function T(z){s.generateMipmap(z)}function M(z,C,k,F,V=!1){if(o===!1)return C;if(z!==null){if(s[z]!==void 0)return s[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let K=C;return C===6403&&(k===5126&&(K=33326),k===5131&&(K=33325),k===5121&&(K=33321)),C===33319&&(k===5126&&(K=33328),k===5131&&(K=33327),k===5121&&(K=33323)),C===6408&&(k===5126&&(K=34836),k===5131&&(K=34842),k===5121&&(K=F===Jt&&V===!1?35907:32856),k===32819&&(K=32854),k===32820&&(K=32855)),(K===33325||K===33326||K===33327||K===33328||K===34842||K===34836)&&t.get("EXT_color_buffer_float"),K}function S(z,C,k){return E(z,k)===!0||z.isFramebufferTexture&&z.minFilter!==pe&&z.minFilter!==qe?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function _(z){return z===pe||z===Ka||z===$r?9728:9729}function D(z){const C=z.target;C.removeEventListener("dispose",D),P(C),C.isVideoTexture&&x.delete(C)}function L(z){const C=z.target;C.removeEventListener("dispose",L),U(C)}function P(z){const C=n.get(z);if(C.__webglInit===void 0)return;const k=z.source,F=m.get(k);if(F){const V=F[C.__cacheKey];V.usedTimes--,V.usedTimes===0&&R(z),Object.keys(F).length===0&&m.delete(k)}n.remove(z)}function R(z){const C=n.get(z);s.deleteTexture(C.__webglTexture);const k=z.source,F=m.get(k);delete F[C.__cacheKey],a.memory.textures--}function U(z){const C=z.texture,k=n.get(z),F=n.get(C);if(F.__webglTexture!==void 0&&(s.deleteTexture(F.__webglTexture),a.memory.textures--),z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let V=0;V<6;V++)s.deleteFramebuffer(k.__webglFramebuffer[V]),k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer[V]);else{if(s.deleteFramebuffer(k.__webglFramebuffer),k.__webglDepthbuffer&&s.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&s.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let V=0;V<k.__webglColorRenderbuffer.length;V++)k.__webglColorRenderbuffer[V]&&s.deleteRenderbuffer(k.__webglColorRenderbuffer[V]);k.__webglDepthRenderbuffer&&s.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(z.isWebGLMultipleRenderTargets)for(let V=0,K=C.length;V<K;V++){const J=n.get(C[V]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(C[V])}n.remove(C),n.remove(z)}let B=0;function j(){B=0}function W(){const z=B;return z>=l&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l),B+=1,z}function $(z){const C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.encoding),C.join()}function nt(z,C){const k=n.get(z);if(z.isVideoTexture&&Wt(z),z.isRenderTargetTexture===!1&&z.version>0&&k.__version!==z.version){const F=z.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(k,z,C);return}}e.bindTexture(3553,k.__webglTexture,33984+C)}function mt(z,C){const k=n.get(z);if(z.version>0&&k.__version!==z.version){st(k,z,C);return}e.bindTexture(35866,k.__webglTexture,33984+C)}function X(z,C){const k=n.get(z);if(z.version>0&&k.__version!==z.version){st(k,z,C);return}e.bindTexture(32879,k.__webglTexture,33984+C)}function rt(z,C){const k=n.get(z);if(z.version>0&&k.__version!==z.version){at(k,z,C);return}e.bindTexture(34067,k.__webglTexture,33984+C)}const ht={[jn]:10497,[sn]:33071,[Bo]:33648},H={[pe]:9728,[Ka]:9984,[$r]:9986,[qe]:9729,[Nu]:9985,[Es]:9987};function et(z,C,k){if(k?(s.texParameteri(z,10242,ht[C.wrapS]),s.texParameteri(z,10243,ht[C.wrapT]),(z===32879||z===35866)&&s.texParameteri(z,32882,ht[C.wrapR]),s.texParameteri(z,10240,H[C.magFilter]),s.texParameteri(z,10241,H[C.minFilter])):(s.texParameteri(z,10242,33071),s.texParameteri(z,10243,33071),(z===32879||z===35866)&&s.texParameteri(z,32882,33071),(C.wrapS!==sn||C.wrapT!==sn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(z,10240,_(C.magFilter)),s.texParameteri(z,10241,_(C.minFilter)),C.minFilter!==pe&&C.minFilter!==qe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),t.has("EXT_texture_filter_anisotropic")===!0){const F=t.get("EXT_texture_filter_anisotropic");if(C.magFilter===pe||C.minFilter!==$r&&C.minFilter!==Es||C.type===Hn&&t.has("OES_texture_float_linear")===!1||o===!1&&C.type===Ts&&t.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||n.get(C).__currentAnisotropy)&&(s.texParameterf(z,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy)}}function Q(z,C){let k=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",D));const F=C.source;let V=m.get(F);V===void 0&&(V={},m.set(F,V));const K=$(C);if(K!==z.__cacheKey){V[K]===void 0&&(V[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),V[K].usedTimes++;const J=V[z.__cacheKey];J!==void 0&&(V[z.__cacheKey].usedTimes--,J.usedTimes===0&&R(C)),z.__cacheKey=K,z.__webglTexture=V[K].texture}return k}function st(z,C,k){let F=3553;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(F=35866),C.isData3DTexture&&(F=32879);const V=Q(z,C),K=C.source;e.bindTexture(F,z.__webglTexture,33984+k);const J=n.get(K);if(K.version!==J.__version||V===!0){e.activeTexture(33984+k),s.pixelStorei(37440,C.flipY),s.pixelStorei(37441,C.premultiplyAlpha),s.pixelStorei(3317,C.unpackAlignment),s.pixelStorei(37443,0);const A=w(C)&&v(C.image)===!1;let N=g(C.image,A,!1,h);N=zt(C,N);const ut=v(N)||o,xt=r.convert(C.format,C.encoding);let wt=r.convert(C.type),Et=M(C.internalFormat,xt,wt,C.encoding,C.isVideoTexture);et(F,C,ut);let At;const kt=C.mipmaps,Ut=o&&C.isVideoTexture!==!0,Xt=J.__version===void 0||V===!0,G=S(C,N,ut);if(C.isDepthTexture)Et=6402,o?C.type===Hn?Et=36012:C.type===ai?Et=33190:C.type===li?Et=35056:Et=33189:C.type===Hn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===ci&&Et===6402&&C.type!==Xc&&C.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=ai,wt=r.convert(C.type)),C.format===di&&Et===6402&&(Et=34041,C.type!==li&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=li,wt=r.convert(C.type))),Xt&&(Ut?e.texStorage2D(3553,1,Et,N.width,N.height):e.texImage2D(3553,0,Et,N.width,N.height,0,xt,wt,null));else if(C.isDataTexture)if(kt.length>0&&ut){Ut&&Xt&&e.texStorage2D(3553,G,Et,kt[0].width,kt[0].height);for(let it=0,pt=kt.length;it<pt;it++)At=kt[it],Ut?e.texSubImage2D(3553,it,0,0,At.width,At.height,xt,wt,At.data):e.texImage2D(3553,it,Et,At.width,At.height,0,xt,wt,At.data);C.generateMipmaps=!1}else Ut?(Xt&&e.texStorage2D(3553,G,Et,N.width,N.height),e.texSubImage2D(3553,0,0,0,N.width,N.height,xt,wt,N.data)):e.texImage2D(3553,0,Et,N.width,N.height,0,xt,wt,N.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ut&&Xt&&e.texStorage3D(35866,G,Et,kt[0].width,kt[0].height,N.depth);for(let it=0,pt=kt.length;it<pt;it++)At=kt[it],C.format!==rn?xt!==null?Ut?e.compressedTexSubImage3D(35866,it,0,0,0,At.width,At.height,N.depth,xt,At.data,0,0):e.compressedTexImage3D(35866,it,Et,At.width,At.height,N.depth,0,At.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?e.texSubImage3D(35866,it,0,0,0,At.width,At.height,N.depth,xt,wt,At.data):e.texImage3D(35866,it,Et,At.width,At.height,N.depth,0,xt,wt,At.data)}else{Ut&&Xt&&e.texStorage2D(3553,G,Et,kt[0].width,kt[0].height);for(let it=0,pt=kt.length;it<pt;it++)At=kt[it],C.format!==rn?xt!==null?Ut?e.compressedTexSubImage2D(3553,it,0,0,At.width,At.height,xt,At.data):e.compressedTexImage2D(3553,it,Et,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?e.texSubImage2D(3553,it,0,0,At.width,At.height,xt,wt,At.data):e.texImage2D(3553,it,Et,At.width,At.height,0,xt,wt,At.data)}else if(C.isDataArrayTexture)Ut?(Xt&&e.texStorage3D(35866,G,Et,N.width,N.height,N.depth),e.texSubImage3D(35866,0,0,0,0,N.width,N.height,N.depth,xt,wt,N.data)):e.texImage3D(35866,0,Et,N.width,N.height,N.depth,0,xt,wt,N.data);else if(C.isData3DTexture)Ut?(Xt&&e.texStorage3D(32879,G,Et,N.width,N.height,N.depth),e.texSubImage3D(32879,0,0,0,0,N.width,N.height,N.depth,xt,wt,N.data)):e.texImage3D(32879,0,Et,N.width,N.height,N.depth,0,xt,wt,N.data);else if(C.isFramebufferTexture){if(Xt)if(Ut)e.texStorage2D(3553,G,Et,N.width,N.height);else{let it=N.width,pt=N.height;for(let Tt=0;Tt<G;Tt++)e.texImage2D(3553,Tt,Et,it,pt,0,xt,wt,null),it>>=1,pt>>=1}}else if(kt.length>0&&ut){Ut&&Xt&&e.texStorage2D(3553,G,Et,kt[0].width,kt[0].height);for(let it=0,pt=kt.length;it<pt;it++)At=kt[it],Ut?e.texSubImage2D(3553,it,0,0,xt,wt,At):e.texImage2D(3553,it,Et,xt,wt,At);C.generateMipmaps=!1}else Ut?(Xt&&e.texStorage2D(3553,G,Et,N.width,N.height),e.texSubImage2D(3553,0,0,0,xt,wt,N)):e.texImage2D(3553,0,Et,xt,wt,N);E(C,ut)&&T(F),J.__version=K.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function at(z,C,k){if(C.image.length!==6)return;const F=Q(z,C),V=C.source;e.bindTexture(34067,z.__webglTexture,33984+k);const K=n.get(V);if(V.version!==K.__version||F===!0){e.activeTexture(33984+k),s.pixelStorei(37440,C.flipY),s.pixelStorei(37441,C.premultiplyAlpha),s.pixelStorei(3317,C.unpackAlignment),s.pixelStorei(37443,0);const J=C.isCompressedTexture||C.image[0].isCompressedTexture,A=C.image[0]&&C.image[0].isDataTexture,N=[];for(let it=0;it<6;it++)!J&&!A?N[it]=g(C.image[it],!1,!0,c):N[it]=A?C.image[it].image:C.image[it],N[it]=zt(C,N[it]);const ut=N[0],xt=v(ut)||o,wt=r.convert(C.format,C.encoding),Et=r.convert(C.type),At=M(C.internalFormat,wt,Et,C.encoding),kt=o&&C.isVideoTexture!==!0,Ut=K.__version===void 0||F===!0;let Xt=S(C,ut,xt);et(34067,C,xt);let G;if(J){kt&&Ut&&e.texStorage2D(34067,Xt,At,ut.width,ut.height);for(let it=0;it<6;it++){G=N[it].mipmaps;for(let pt=0;pt<G.length;pt++){const Tt=G[pt];C.format!==rn?wt!==null?kt?e.compressedTexSubImage2D(34069+it,pt,0,0,Tt.width,Tt.height,wt,Tt.data):e.compressedTexImage2D(34069+it,pt,At,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?e.texSubImage2D(34069+it,pt,0,0,Tt.width,Tt.height,wt,Et,Tt.data):e.texImage2D(34069+it,pt,At,Tt.width,Tt.height,0,wt,Et,Tt.data)}}}else{G=C.mipmaps,kt&&Ut&&(G.length>0&&Xt++,e.texStorage2D(34067,Xt,At,N[0].width,N[0].height));for(let it=0;it<6;it++)if(A){kt?e.texSubImage2D(34069+it,0,0,0,N[it].width,N[it].height,wt,Et,N[it].data):e.texImage2D(34069+it,0,At,N[it].width,N[it].height,0,wt,Et,N[it].data);for(let pt=0;pt<G.length;pt++){const Lt=G[pt].image[it].image;kt?e.texSubImage2D(34069+it,pt+1,0,0,Lt.width,Lt.height,wt,Et,Lt.data):e.texImage2D(34069+it,pt+1,At,Lt.width,Lt.height,0,wt,Et,Lt.data)}}else{kt?e.texSubImage2D(34069+it,0,0,0,wt,Et,N[it]):e.texImage2D(34069+it,0,At,wt,Et,N[it]);for(let pt=0;pt<G.length;pt++){const Tt=G[pt];kt?e.texSubImage2D(34069+it,pt+1,0,0,wt,Et,Tt.image[it]):e.texImage2D(34069+it,pt+1,At,wt,Et,Tt.image[it])}}}E(C,xt)&&T(34067),K.__version=V.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function tt(z,C,k,F,V){const K=r.convert(k.format,k.encoding),J=r.convert(k.type),A=M(k.internalFormat,K,J,k.encoding);n.get(C).__hasExternalTextures||(V===32879||V===35866?e.texImage3D(V,0,A,C.width,C.height,C.depth,0,K,J,null):e.texImage2D(V,0,A,C.width,C.height,0,K,J,null)),e.bindFramebuffer(36160,z),Dt(C)?u.framebufferTexture2DMultisampleEXT(36160,F,V,n.get(k).__webglTexture,0,Ct(C)):(V===3553||V>=34069&&V<=34074)&&s.framebufferTexture2D(36160,F,V,n.get(k).__webglTexture,0),e.bindFramebuffer(36160,null)}function Mt(z,C,k){if(s.bindRenderbuffer(36161,z),C.depthBuffer&&!C.stencilBuffer){let F=33189;if(k||Dt(C)){const V=C.depthTexture;V&&V.isDepthTexture&&(V.type===Hn?F=36012:V.type===ai&&(F=33190));const K=Ct(C);Dt(C)?u.renderbufferStorageMultisampleEXT(36161,K,F,C.width,C.height):s.renderbufferStorageMultisample(36161,K,F,C.width,C.height)}else s.renderbufferStorage(36161,F,C.width,C.height);s.framebufferRenderbuffer(36160,36096,36161,z)}else if(C.depthBuffer&&C.stencilBuffer){const F=Ct(C);k&&Dt(C)===!1?s.renderbufferStorageMultisample(36161,F,35056,C.width,C.height):Dt(C)?u.renderbufferStorageMultisampleEXT(36161,F,35056,C.width,C.height):s.renderbufferStorage(36161,34041,C.width,C.height),s.framebufferRenderbuffer(36160,33306,36161,z)}else{const F=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let V=0;V<F.length;V++){const K=F[V],J=r.convert(K.format,K.encoding),A=r.convert(K.type),N=M(K.internalFormat,J,A,K.encoding),ut=Ct(C);k&&Dt(C)===!1?s.renderbufferStorageMultisample(36161,ut,N,C.width,C.height):Dt(C)?u.renderbufferStorageMultisampleEXT(36161,ut,N,C.width,C.height):s.renderbufferStorage(36161,N,C.width,C.height)}}s.bindRenderbuffer(36161,null)}function Y(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(36160,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),nt(C.depthTexture,0);const F=n.get(C.depthTexture).__webglTexture,V=Ct(C);if(C.depthTexture.format===ci)Dt(C)?u.framebufferTexture2DMultisampleEXT(36160,36096,3553,F,0,V):s.framebufferTexture2D(36160,36096,3553,F,0);else if(C.depthTexture.format===di)Dt(C)?u.framebufferTexture2DMultisampleEXT(36160,33306,3553,F,0,V):s.framebufferTexture2D(36160,33306,3553,F,0);else throw new Error("Unknown depthTexture format")}function ct(z){const C=n.get(z),k=z.isWebGLCubeRenderTarget===!0;if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Y(C.__webglFramebuffer,z)}else if(k){C.__webglDepthbuffer=[];for(let F=0;F<6;F++)e.bindFramebuffer(36160,C.__webglFramebuffer[F]),C.__webglDepthbuffer[F]=s.createRenderbuffer(),Mt(C.__webglDepthbuffer[F],z,!1)}else e.bindFramebuffer(36160,C.__webglFramebuffer),C.__webglDepthbuffer=s.createRenderbuffer(),Mt(C.__webglDepthbuffer,z,!1);e.bindFramebuffer(36160,null)}function gt(z,C,k){const F=n.get(z);C!==void 0&&tt(F.__webglFramebuffer,z,z.texture,36064,3553),k!==void 0&&ct(z)}function bt(z){const C=z.texture,k=n.get(z),F=n.get(C);z.addEventListener("dispose",L),z.isWebGLMultipleRenderTargets!==!0&&(F.__webglTexture===void 0&&(F.__webglTexture=s.createTexture()),F.__version=C.version,a.memory.textures++);const V=z.isWebGLCubeRenderTarget===!0,K=z.isWebGLMultipleRenderTargets===!0,J=v(z)||o;if(V){k.__webglFramebuffer=[];for(let A=0;A<6;A++)k.__webglFramebuffer[A]=s.createFramebuffer()}else{if(k.__webglFramebuffer=s.createFramebuffer(),K)if(i.drawBuffers){const A=z.texture;for(let N=0,ut=A.length;N<ut;N++){const xt=n.get(A[N]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&z.samples>0&&Dt(z)===!1){const A=K?C:[C];k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(36160,k.__webglMultisampledFramebuffer);for(let N=0;N<A.length;N++){const ut=A[N];k.__webglColorRenderbuffer[N]=s.createRenderbuffer(),s.bindRenderbuffer(36161,k.__webglColorRenderbuffer[N]);const xt=r.convert(ut.format,ut.encoding),wt=r.convert(ut.type),Et=M(ut.internalFormat,xt,wt,ut.encoding,z.isXRRenderTarget===!0),At=Ct(z);s.renderbufferStorageMultisample(36161,At,Et,z.width,z.height),s.framebufferRenderbuffer(36160,36064+N,36161,k.__webglColorRenderbuffer[N])}s.bindRenderbuffer(36161,null),z.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Mt(k.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(36160,null)}}if(V){e.bindTexture(34067,F.__webglTexture),et(34067,C,J);for(let A=0;A<6;A++)tt(k.__webglFramebuffer[A],z,C,36064,34069+A);E(C,J)&&T(34067),e.unbindTexture()}else if(K){const A=z.texture;for(let N=0,ut=A.length;N<ut;N++){const xt=A[N],wt=n.get(xt);e.bindTexture(3553,wt.__webglTexture),et(3553,xt,J),tt(k.__webglFramebuffer,z,xt,36064+N,3553),E(xt,J)&&T(3553)}e.unbindTexture()}else{let A=3553;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(o?A=z.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(A,F.__webglTexture),et(A,C,J),tt(k.__webglFramebuffer,z,C,36064,A),E(C,J)&&T(A),e.unbindTexture()}z.depthBuffer&&ct(z)}function ft(z){const C=v(z)||o,k=z.isWebGLMultipleRenderTargets===!0?z.texture:[z.texture];for(let F=0,V=k.length;F<V;F++){const K=k[F];if(E(K,C)){const J=z.isWebGLCubeRenderTarget?34067:3553,A=n.get(K).__webglTexture;e.bindTexture(J,A),T(J),e.unbindTexture()}}}function Rt(z){if(o&&z.samples>0&&Dt(z)===!1){const C=z.isWebGLMultipleRenderTargets?z.texture:[z.texture],k=z.width,F=z.height;let V=16384;const K=[],J=z.stencilBuffer?33306:36096,A=n.get(z),N=z.isWebGLMultipleRenderTargets===!0;if(N)for(let ut=0;ut<C.length;ut++)e.bindFramebuffer(36160,A.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+ut,36161,null),e.bindFramebuffer(36160,A.__webglFramebuffer),s.framebufferTexture2D(36009,36064+ut,3553,null,0);e.bindFramebuffer(36008,A.__webglMultisampledFramebuffer),e.bindFramebuffer(36009,A.__webglFramebuffer);for(let ut=0;ut<C.length;ut++){K.push(36064+ut),z.depthBuffer&&K.push(J);const xt=A.__ignoreDepthValues!==void 0?A.__ignoreDepthValues:!1;if(xt===!1&&(z.depthBuffer&&(V|=256),z.stencilBuffer&&(V|=1024)),N&&s.framebufferRenderbuffer(36008,36064,36161,A.__webglColorRenderbuffer[ut]),xt===!0&&(s.invalidateFramebuffer(36008,[J]),s.invalidateFramebuffer(36009,[J])),N){const wt=n.get(C[ut]).__webglTexture;s.framebufferTexture2D(36009,36064,3553,wt,0)}s.blitFramebuffer(0,0,k,F,0,0,k,F,V,9728),f&&s.invalidateFramebuffer(36008,K)}if(e.bindFramebuffer(36008,null),e.bindFramebuffer(36009,null),N)for(let ut=0;ut<C.length;ut++){e.bindFramebuffer(36160,A.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+ut,36161,A.__webglColorRenderbuffer[ut]);const xt=n.get(C[ut]).__webglTexture;e.bindFramebuffer(36160,A.__webglFramebuffer),s.framebufferTexture2D(36009,36064+ut,3553,xt,0)}e.bindFramebuffer(36009,A.__webglMultisampledFramebuffer)}}function Ct(z){return Math.min(d,z.samples)}function Dt(z){const C=n.get(z);return o&&z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Wt(z){const C=a.render.frame;x.get(z)!==C&&(x.set(z,C),z.update())}function zt(z,C){const k=z.encoding,F=z.format,V=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||z.format===Vo||k!==pn&&(k===Jt?o===!1?t.has("EXT_sRGB")===!0&&F===rn?(z.format=Vo,z.minFilter=qe,z.generateMipmaps=!1):C=Kc.sRGBToLinear(C):(F!==rn||V!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",k)),C}this.allocateTextureUnit=W,this.resetTextureUnits=j,this.setTexture2D=nt,this.setTexture2DArray=mt,this.setTexture3D=X,this.setTextureCube=rt,this.rebindTextures=gt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Dt}function u0(s,t,e){const n=e.isWebGL2;function i(r,a=null){let o;if(r===ui)return 5121;if(r===Bu)return 32819;if(r===Gu)return 32820;if(r===Ou)return 5120;if(r===Fu)return 5122;if(r===Xc)return 5123;if(r===Uu)return 5124;if(r===ai)return 5125;if(r===Hn)return 5126;if(r===Ts)return n?5131:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Vu)return 6406;if(r===rn)return 6408;if(r===jc)return 6409;if(r===Hu)return 6410;if(r===ci)return 6402;if(r===di)return 34041;if(r===Vo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===qc)return 6403;if(r===Wu)return 36244;if(r===$u)return 33319;if(r===Xu)return 33320;if(r===ju)return 36249;if(r===Xr||r===jr||r===qr||r===Yr)if(a===Jt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Xr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===qr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Xr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===jr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===qr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Yr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Qa||r===tl||r===el||r===nl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Qa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===tl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===el)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===nl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===qu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===il||r===sl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===il)return a===Jt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===sl)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===rl||r===ol||r===al||r===ll||r===cl||r===hl||r===ul||r===dl||r===fl||r===pl||r===ml||r===gl||r===xl||r===vl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===rl)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ol)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===al)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ll)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===cl)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===hl)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ul)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===dl)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===fl)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===pl)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ml)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===gl)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===xl)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===vl)return a===Jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Zr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Zr)return a===Jt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(r===Yu||r===_l||r===yl||r===Ml)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Zr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===_l)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===yl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ml)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===li?n?34042:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class d0 extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pn extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const f0={type:"move"};class Mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const p of t.hand.values()){const m=e.getJointPose(p,n),y=this._getHandJoint(c,p);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.jointRadius=m.radius),y.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class dh extends Ae{constructor(t,e,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:ci,h!==ci&&h!==di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ci&&(n=ai),n===void 0&&h===di&&(n=li),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:pe,this.minFilter=l!==void 0?l:pe,this.flipY=!1,this.generateMipmaps=!1}}class p0 extends gi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null;const p=e.getContextAttributes();let m=null,y=null;const b=[],g=[],v=new Set,w=new Map,E=new We;E.layers.enable(1),E.viewport=new ie;const T=new We;T.layers.enable(2),T.viewport=new ie;const M=[E,T],S=new d0;S.layers.enable(1),S.layers.enable(2);let _=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let rt=b[X];return rt===void 0&&(rt=new Mo,b[X]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(X){let rt=b[X];return rt===void 0&&(rt=new Mo,b[X]=rt),rt.getGripSpace()},this.getHand=function(X){let rt=b[X];return rt===void 0&&(rt=new Mo,b[X]=rt),rt.getHandSpace()};function L(X){const rt=g.indexOf(X.inputSource);if(rt===-1)return;const ht=b[rt];ht!==void 0&&ht.dispatchEvent({type:X.type,data:X.inputSource})}function P(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",R);for(let X=0;X<b.length;X++){const rt=g[X];rt!==null&&(g[X]=null,b[X].disconnect(rt))}_=null,D=null,t.setRenderTarget(m),f=null,u=null,d=null,i=null,y=null,mt.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",P),i.addEventListener("inputsourceschange",R),p.xrCompatible!==!0&&await e.makeXRCompatible(),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const rt={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:p.alpha,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:f}),y=new Je(f.framebufferWidth,f.framebufferHeight,{format:rn,type:ui,encoding:t.outputEncoding,stencilBuffer:p.stencil})}else{let rt=null,ht=null,H=null;p.depth&&(H=p.stencil?35056:33190,rt=p.stencil?di:ci,ht=p.stencil?li:ai);const et={colorFormat:32856,depthFormat:H,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(et),i.updateRenderState({layers:[u]}),y=new Je(u.textureWidth,u.textureHeight,{format:rn,type:ui,depthTexture:new dh(u.textureWidth,u.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:p.stencil,encoding:t.outputEncoding,samples:p.antialias?4:0});const Q=t.properties.get(y);Q.__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),mt.setContext(i),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function R(X){for(let rt=0;rt<X.removed.length;rt++){const ht=X.removed[rt],H=g.indexOf(ht);H>=0&&(g[H]=null,b[H].disconnect(ht))}for(let rt=0;rt<X.added.length;rt++){const ht=X.added[rt];let H=g.indexOf(ht);if(H===-1){for(let Q=0;Q<b.length;Q++)if(Q>=g.length){g.push(ht),H=Q;break}else if(g[Q]===null){g[Q]=ht,H=Q;break}if(H===-1)break}const et=b[H];et&&et.connect(ht)}}const U=new O,B=new O;function j(X,rt,ht){U.setFromMatrixPosition(rt.matrixWorld),B.setFromMatrixPosition(ht.matrixWorld);const H=U.distanceTo(B),et=rt.projectionMatrix.elements,Q=ht.projectionMatrix.elements,st=et[14]/(et[10]-1),at=et[14]/(et[10]+1),tt=(et[9]+1)/et[5],Mt=(et[9]-1)/et[5],Y=(et[8]-1)/et[0],ct=(Q[8]+1)/Q[0],gt=st*Y,bt=st*ct,ft=H/(-Y+ct),Rt=ft*-Y;rt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Rt),X.translateZ(ft),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();const Ct=st+ft,Dt=at+ft,Wt=gt-Rt,zt=bt+(H-Rt),z=tt*at/Dt*Ct,C=Mt*at/Dt*Ct;X.projectionMatrix.makePerspective(Wt,zt,z,C,Ct,Dt)}function W(X,rt){rt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(rt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;S.near=T.near=E.near=X.near,S.far=T.far=E.far=X.far,(_!==S.near||D!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),_=S.near,D=S.far);const rt=X.parent,ht=S.cameras;W(S,rt);for(let et=0;et<ht.length;et++)W(ht[et],rt);S.matrixWorld.decompose(S.position,S.quaternion,S.scale),X.matrix.copy(S.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale);const H=X.children;for(let et=0,Q=H.length;et<Q;et++)H[et].updateMatrixWorld(!0);ht.length===2?j(S,E,T):S.projectionMatrix.copy(E.projectionMatrix)},this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.getPlanes=function(){return v};let $=null;function nt(X,rt){if(h=rt.getViewerPose(c||a),x=rt,h!==null){const ht=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let H=!1;ht.length!==S.cameras.length&&(S.cameras.length=0,H=!0);for(let et=0;et<ht.length;et++){const Q=ht[et];let st=null;if(f!==null)st=f.getViewport(Q);else{const tt=d.getViewSubImage(u,Q);st=tt.viewport,et===0&&(t.setRenderTargetTextures(y,tt.colorTexture,u.ignoreDepthValues?void 0:tt.depthStencilTexture),t.setRenderTarget(y))}let at=M[et];at===void 0&&(at=new We,at.layers.enable(et),at.viewport=new ie,M[et]=at),at.matrix.fromArray(Q.transform.matrix),at.projectionMatrix.fromArray(Q.projectionMatrix),at.viewport.set(st.x,st.y,st.width,st.height),et===0&&S.matrix.copy(at.matrix),H===!0&&S.cameras.push(at)}}for(let ht=0;ht<b.length;ht++){const H=g[ht],et=b[ht];H!==null&&et!==void 0&&et.update(H,rt,c||a)}if($&&$(X,rt),rt.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:rt.detectedPlanes});let ht=null;for(const H of v)rt.detectedPlanes.has(H)||(ht===null&&(ht=[]),ht.push(H));if(ht!==null)for(const H of ht)v.delete(H),w.delete(H),n.dispatchEvent({type:"planeremoved",data:H});for(const H of rt.detectedPlanes)if(!v.has(H))v.add(H),w.set(H,rt.lastChangedTime),n.dispatchEvent({type:"planeadded",data:H});else{const et=w.get(H);H.lastChangedTime>et&&(w.set(H,H.lastChangedTime),n.dispatchEvent({type:"planechanged",data:H}))}}x=null}const mt=new ah;mt.setAnimationLoop(nt),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}}function m0(s,t){function e(p,m){m.color.getRGB(p.fogColor.value,sh(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,y,b,g){m.isMeshBasicMaterial||m.isMeshLambertMaterial?i(p,m):m.isMeshToonMaterial?(i(p,m),h(p,m)):m.isMeshPhongMaterial?(i(p,m),c(p,m)):m.isMeshStandardMaterial?(i(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,g)):m.isMeshMatcapMaterial?(i(p,m),f(p,m)):m.isMeshDepthMaterial?i(p,m):m.isMeshDistanceMaterial?(i(p,m),x(p,m)):m.isMeshNormalMaterial?i(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?o(p,m,y,b):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function i(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.bumpMap&&(p.bumpMap.value=m.bumpMap,p.bumpScale.value=m.bumpScale,m.side===Ue&&(p.bumpScale.value*=-1)),m.displacementMap&&(p.displacementMap.value=m.displacementMap,p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap),m.normalMap&&(p.normalMap.value=m.normalMap,p.normalScale.value.copy(m.normalScale),m.side===Ue&&p.normalScale.value.negate()),m.specularMap&&(p.specularMap.value=m.specularMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;const v=s.useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*v}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity);let b;m.map?b=m.map:m.specularMap?b=m.specularMap:m.displacementMap?b=m.displacementMap:m.normalMap?b=m.normalMap:m.bumpMap?b=m.bumpMap:m.roughnessMap?b=m.roughnessMap:m.metalnessMap?b=m.metalnessMap:m.alphaMap?b=m.alphaMap:m.emissiveMap?b=m.emissiveMap:m.clearcoatMap?b=m.clearcoatMap:m.clearcoatNormalMap?b=m.clearcoatNormalMap:m.clearcoatRoughnessMap?b=m.clearcoatRoughnessMap:m.iridescenceMap?b=m.iridescenceMap:m.iridescenceThicknessMap?b=m.iridescenceThicknessMap:m.specularIntensityMap?b=m.specularIntensityMap:m.specularColorMap?b=m.specularColorMap:m.transmissionMap?b=m.transmissionMap:m.thicknessMap?b=m.thicknessMap:m.sheenColorMap?b=m.sheenColorMap:m.sheenRoughnessMap&&(b=m.sheenRoughnessMap),b!==void 0&&(b.isWebGLRenderTarget&&(b=b.texture),b.matrixAutoUpdate===!0&&b.updateMatrix(),p.uvTransform.value.copy(b.matrix));let g;m.aoMap?g=m.aoMap:m.lightMap&&(g=m.lightMap),g!==void 0&&(g.isWebGLRenderTarget&&(g=g.texture),g.matrixAutoUpdate===!0&&g.updateMatrix(),p.uv2Transform.value.copy(g.matrix))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function o(p,m,y,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=b*.5,m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let g;m.map?g=m.map:m.alphaMap&&(g=m.alphaMap),g!==void 0&&(g.matrixAutoUpdate===!0&&g.updateMatrix(),p.uvTransform.value.copy(g.matrix))}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map),m.alphaMap&&(p.alphaMap.value=m.alphaMap),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y;m.map?y=m.map:m.alphaMap&&(y=m.alphaMap),y!==void 0&&(y.matrixAutoUpdate===!0&&y.updateMatrix(),p.uvTransform.value.copy(y.matrix))}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.roughness.value=m.roughness,p.metalness.value=m.metalness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap),m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap)),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap),m.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),p.clearcoatNormalMap.value=m.clearcoatNormalMap,m.side===Ue&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap)),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap)}function f(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){p.referencePosition.value.copy(m.referencePosition),p.nearDistance.value=m.nearDistance,p.farDistance.value=m.farDistance}return{refreshFogUniforms:e,refreshMaterialUniforms:n}}function g0(s,t,e,n){let i={},r={},a=[];const o=e.isWebGL2?s.getParameter(35375):0;function l(b,g){const v=g.program;n.uniformBlockBinding(b,v)}function c(b,g){let v=i[b.id];v===void 0&&(x(b),v=h(b),i[b.id]=v,b.addEventListener("dispose",m));const w=g.program;n.updateUBOMapping(b,w);const E=t.render.frame;r[b.id]!==E&&(u(b),r[b.id]=E)}function h(b){const g=d();b.__bindingPointIndex=g;const v=s.createBuffer(),w=b.__size,E=b.usage;return s.bindBuffer(35345,v),s.bufferData(35345,w,E),s.bindBuffer(35345,null),s.bindBufferBase(35345,g,v),v}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const g=i[b.id],v=b.uniforms,w=b.__cache;s.bindBuffer(35345,g);for(let E=0,T=v.length;E<T;E++){const M=v[E];if(f(M,E,w)===!0){const S=M.__offset,_=Array.isArray(M.value)?M.value:[M.value];let D=0;for(let L=0;L<_.length;L++){const P=_[L],R=p(P);typeof P=="number"?(M.__data[0]=P,s.bufferSubData(35345,S+D,M.__data)):P.isMatrix3?(M.__data[0]=P.elements[0],M.__data[1]=P.elements[1],M.__data[2]=P.elements[2],M.__data[3]=P.elements[0],M.__data[4]=P.elements[3],M.__data[5]=P.elements[4],M.__data[6]=P.elements[5],M.__data[7]=P.elements[0],M.__data[8]=P.elements[6],M.__data[9]=P.elements[7],M.__data[10]=P.elements[8],M.__data[11]=P.elements[0]):(P.toArray(M.__data,D),D+=R.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(35345,S,M.__data)}}s.bindBuffer(35345,null)}function f(b,g,v){const w=b.value;if(v[g]===void 0){if(typeof w=="number")v[g]=w;else{const E=Array.isArray(w)?w:[w],T=[];for(let M=0;M<E.length;M++)T.push(E[M].clone());v[g]=T}return!0}else if(typeof w=="number"){if(v[g]!==w)return v[g]=w,!0}else{const E=Array.isArray(v[g])?v[g]:[v[g]],T=Array.isArray(w)?w:[w];for(let M=0;M<E.length;M++){const S=E[M];if(S.equals(T[M])===!1)return S.copy(T[M]),!0}}return!1}function x(b){const g=b.uniforms;let v=0;const w=16;let E=0;for(let T=0,M=g.length;T<M;T++){const S=g[T],_={boundary:0,storage:0},D=Array.isArray(S.value)?S.value:[S.value];for(let L=0,P=D.length;L<P;L++){const R=D[L],U=p(R);_.boundary+=U.boundary,_.storage+=U.storage}if(S.__data=new Float32Array(_.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=v,T>0){E=v%w;const L=w-E;E!==0&&L-_.boundary<0&&(v+=w-E,S.__offset=v)}v+=_.storage}return E=v%w,E>0&&(v+=w-E),b.__size=v,b.__cache={},this}function p(b){const g={boundary:0,storage:0};return typeof b=="number"?(g.boundary=4,g.storage=4):b.isVector2?(g.boundary=8,g.storage=8):b.isVector3||b.isColor?(g.boundary=16,g.storage=12):b.isVector4?(g.boundary=16,g.storage=16):b.isMatrix3?(g.boundary=48,g.storage=48):b.isMatrix4?(g.boundary=64,g.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),g}function m(b){const g=b.target;g.removeEventListener("dispose",m);const v=a.indexOf(g.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[g.id]),delete i[g.id],delete r[g.id]}function y(){for(const b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:l,update:c,dispose:y}}function x0(){const s=Cs("canvas");return s.style.display="block",s}function ya(s={}){this.isWebGLRenderer=!0;const t=s.canvas!==void 0?s.canvas:x0(),e=s.context!==void 0?s.context:null,n=s.depth!==void 0?s.depth:!0,i=s.stencil!==void 0?s.stencil:!0,r=s.antialias!==void 0?s.antialias:!1,a=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,o=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,l=s.powerPreference!==void 0?s.powerPreference:"default",c=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1;let h;e!==null?h=e.getContextAttributes().alpha:h=s.alpha!==void 0?s.alpha:!1;let d=null,u=null;const f=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=pn,this.useLegacyLights=!0,this.toneMapping=In,this.toneMappingExposure=1;const p=this;let m=!1,y=0,b=0,g=null,v=-1,w=null;const E=new ie,T=new ie;let M=null,S=t.width,_=t.height,D=1,L=null,P=null;const R=new ie(0,0,S,_),U=new ie(0,0,S,_);let B=!1;const j=new xa;let W=!1,$=!1,nt=null;const mt=new ne,X=new O,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ht(){return g===null?D:1}let H=e;function et(I,Z){for(let ot=0;ot<I.length;ot++){const q=I[ot],lt=t.getContext(q,Z);if(lt!==null)return lt}return null}try{const I={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:a,preserveDrawingBuffer:o,powerPreference:l,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${la}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",Et,!1),t.addEventListener("webglcontextcreationerror",At,!1),H===null){const Z=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&Z.shift(),H=et(Z,I),H===null)throw et(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Q,st,at,tt,Mt,Y,ct,gt,bt,ft,Rt,Ct,Dt,Wt,zt,z,C,k,F,V,K,J,A,N;function ut(){Q=new Lm(H),st=new wm(H,Q,s),Q.init(st),J=new u0(H,Q,st),at=new c0(H,Q,st),tt=new Dm,Mt=new Yg,Y=new h0(H,Q,at,Mt,st,J,tt),ct=new Em(p),gt=new Cm(p),bt=new Bd(H,st),A=new Mm(H,Q,bt,st),ft=new Pm(H,bt,tt,A),Rt=new Nm(H,ft,bt,tt),F=new km(H,st,Y),z=new Sm(Mt),Ct=new qg(p,ct,gt,Q,st,A,z),Dt=new m0(p,Mt),Wt=new Jg,zt=new i0(Q,st),k=new ym(p,ct,gt,at,Rt,h,a),C=new l0(p,Rt,st),N=new g0(H,tt,st,at),V=new bm(H,Q,tt,st),K=new Rm(H,Q,tt,st),tt.programs=Ct.programs,p.capabilities=st,p.extensions=Q,p.properties=Mt,p.renderLists=Wt,p.shadowMap=C,p.state=at,p.info=tt}ut();const xt=new p0(p,H);this.xr=xt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const I=Q.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Q.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(I){I!==void 0&&(D=I,this.setSize(S,_,!1))},this.getSize=function(I){return I.set(S,_)},this.setSize=function(I,Z,ot=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}S=I,_=Z,t.width=Math.floor(I*D),t.height=Math.floor(Z*D),ot===!0&&(t.style.width=I+"px",t.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(S*D,_*D).floor()},this.setDrawingBufferSize=function(I,Z,ot){S=I,_=Z,D=ot,t.width=Math.floor(I*ot),t.height=Math.floor(Z*ot),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(R)},this.setViewport=function(I,Z,ot,q){I.isVector4?R.set(I.x,I.y,I.z,I.w):R.set(I,Z,ot,q),at.viewport(E.copy(R).multiplyScalar(D).floor())},this.getScissor=function(I){return I.copy(U)},this.setScissor=function(I,Z,ot,q){I.isVector4?U.set(I.x,I.y,I.z,I.w):U.set(I,Z,ot,q),at.scissor(T.copy(U).multiplyScalar(D).floor())},this.getScissorTest=function(){return B},this.setScissorTest=function(I){at.setScissorTest(B=I)},this.setOpaqueSort=function(I){L=I},this.setTransparentSort=function(I){P=I},this.getClearColor=function(I){return I.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor.apply(k,arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha.apply(k,arguments)},this.clear=function(I=!0,Z=!0,ot=!0){let q=0;I&&(q|=16384),Z&&(q|=256),ot&&(q|=1024),H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",At,!1),Wt.dispose(),zt.dispose(),Mt.dispose(),ct.dispose(),gt.dispose(),Rt.dispose(),A.dispose(),N.dispose(),Ct.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",pt),xt.removeEventListener("sessionend",Tt),nt&&(nt.dispose(),nt=null),Lt.stop()};function wt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),m=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),m=!1;const I=tt.autoReset,Z=C.enabled,ot=C.autoUpdate,q=C.needsUpdate,lt=C.type;ut(),tt.autoReset=I,C.enabled=Z,C.autoUpdate=ot,C.needsUpdate=q,C.type=lt}function At(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function kt(I){const Z=I.target;Z.removeEventListener("dispose",kt),Ut(Z)}function Ut(I){Xt(I),Mt.remove(I)}function Xt(I){const Z=Mt.get(I).programs;Z!==void 0&&(Z.forEach(function(ot){Ct.releaseProgram(ot)}),I.isShaderMaterial&&Ct.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,ot,q,lt,It){Z===null&&(Z=rt);const Ft=lt.isMesh&&lt.matrixWorld.determinant()<0,Gt=iu(I,Z,ot,q,lt);at.setMaterial(q,Ft);let Ht=ot.index,Zt=1;q.wireframe===!0&&(Ht=ft.getWireframeAttribute(ot),Zt=2);const jt=ot.drawRange,qt=ot.attributes.position;let ce=jt.start*Zt,Be=(jt.start+jt.count)*Zt;It!==null&&(ce=Math.max(ce,It.start*Zt),Be=Math.min(Be,(It.start+It.count)*Zt)),Ht!==null?(ce=Math.max(ce,0),Be=Math.min(Be,Ht.count)):qt!=null&&(ce=Math.max(ce,0),Be=Math.min(Be,qt.count));const xn=Be-ce;if(xn<0||xn===1/0)return;A.setup(lt,q,Gt,ot,Ht);let Zn,he=V;if(Ht!==null&&(Zn=bt.get(Ht),he=K,he.setIndex(Zn)),lt.isMesh)q.wireframe===!0?(at.setLineWidth(q.wireframeLinewidth*ht()),he.setMode(1)):he.setMode(4);else if(lt.isLine){let Yt=q.linewidth;Yt===void 0&&(Yt=1),at.setLineWidth(Yt*ht()),lt.isLineSegments?he.setMode(1):lt.isLineLoop?he.setMode(2):he.setMode(3)}else lt.isPoints?he.setMode(0):lt.isSprite&&he.setMode(4);if(lt.isInstancedMesh)he.renderInstances(ce,xn,lt.count);else if(ot.isInstancedBufferGeometry){const Yt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Gr=Math.min(ot.instanceCount,Yt);he.renderInstances(ce,xn,Gr)}else he.render(ce,xn)},this.compile=function(I,Z){function ot(q,lt,It){q.transparent===!0&&q.side===Cn&&q.forceSinglePass===!1?(q.side=Ue,q.needsUpdate=!0,$e(q,lt,It),q.side=Nn,q.needsUpdate=!0,$e(q,lt,It),q.side=Cn):$e(q,lt,It)}u=zt.get(I),u.init(),x.push(u),I.traverseVisible(function(q){q.isLight&&q.layers.test(Z.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights(p.useLegacyLights),I.traverse(function(q){const lt=q.material;if(lt)if(Array.isArray(lt))for(let It=0;It<lt.length;It++){const Ft=lt[It];ot(Ft,I,q)}else ot(lt,I,q)}),x.pop(),u=null};let G=null;function it(I){G&&G(I)}function pt(){Lt.stop()}function Tt(){Lt.start()}const Lt=new ah;Lt.setAnimationLoop(it),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(I){G=I,xt.setAnimationLoop(I),I===null?Lt.stop():Lt.start()},xt.addEventListener("sessionstart",pt),xt.addEventListener("sessionend",Tt),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(m===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(Z),Z=xt.getCamera()),I.isScene===!0&&I.onBeforeRender(p,I,Z,g),u=zt.get(I,x.length),u.init(),x.push(u),mt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),j.setFromProjectionMatrix(mt),$=this.localClippingEnabled,W=z.init(this.clippingPlanes,$),d=Wt.get(I,f.length),d.init(),f.push(d),Qt(I,Z,0,p.sortObjects),d.finish(),p.sortObjects===!0&&d.sort(L,P),W===!0&&z.beginShadows();const ot=u.state.shadowsArray;if(C.render(ot,I,Z),W===!0&&z.endShadows(),this.info.autoReset===!0&&this.info.reset(),k.render(d,I),u.setupLights(p.useLegacyLights),Z.isArrayCamera){const q=Z.cameras;for(let lt=0,It=q.length;lt<It;lt++){const Ft=q[lt];xe(d,I,Ft,Ft.viewport)}}else xe(d,I,Z);g!==null&&(Y.updateMultisampleRenderTarget(g),Y.updateRenderTargetMipmap(g)),I.isScene===!0&&I.onAfterRender(p,I,Z),A.resetDefaultState(),v=-1,w=null,x.pop(),x.length>0?u=x[x.length-1]:u=null,f.pop(),f.length>0?d=f[f.length-1]:d=null};function Qt(I,Z,ot,q){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)ot=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)u.pushLight(I),I.castShadow&&u.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||j.intersectsSprite(I)){q&&X.setFromMatrixPosition(I.matrixWorld).applyMatrix4(mt);const Ft=Rt.update(I),Gt=I.material;Gt.visible&&d.push(I,Ft,Gt,ot,X.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(I.isSkinnedMesh&&I.skeleton.frame!==tt.render.frame&&(I.skeleton.update(),I.skeleton.frame=tt.render.frame),!I.frustumCulled||j.intersectsObject(I))){q&&X.setFromMatrixPosition(I.matrixWorld).applyMatrix4(mt);const Ft=Rt.update(I),Gt=I.material;if(Array.isArray(Gt)){const Ht=Ft.groups;for(let Zt=0,jt=Ht.length;Zt<jt;Zt++){const qt=Ht[Zt],ce=Gt[qt.materialIndex];ce&&ce.visible&&d.push(I,Ft,ce,ot,X.z,qt)}}else Gt.visible&&d.push(I,Ft,Gt,ot,X.z,null)}}const It=I.children;for(let Ft=0,Gt=It.length;Ft<Gt;Ft++)Qt(It[Ft],Z,ot,q)}function xe(I,Z,ot,q){const lt=I.opaque,It=I.transmissive,Ft=I.transparent;u.setupLightsView(ot),W===!0&&z.setGlobalState(p.clippingPlanes,ot),It.length>0&&Ce(lt,Z,ot),q&&at.viewport(E.copy(q)),lt.length>0&&on(lt,Z,ot),It.length>0&&on(It,Z,ot),Ft.length>0&&on(Ft,Z,ot),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Ce(I,Z,ot){const q=st.isWebGL2;nt===null&&(nt=new Je(1024,1024,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?Ts:ui,minFilter:Es,samples:q&&r===!0?4:0}));const lt=p.getRenderTarget();p.setRenderTarget(nt),p.clear();const It=p.toneMapping;p.toneMapping=In,on(I,Z,ot),p.toneMapping=It,Y.updateMultisampleRenderTarget(nt),Y.updateRenderTargetMipmap(nt),p.setRenderTarget(lt)}function on(I,Z,ot){const q=Z.isScene===!0?Z.overrideMaterial:null;for(let lt=0,It=I.length;lt<It;lt++){const Ft=I[lt],Gt=Ft.object,Ht=Ft.geometry,Zt=q===null?Ft.material:q,jt=Ft.group;Gt.layers.test(ot.layers)&&le(Gt,Z,ot,Ht,Zt,jt)}}function le(I,Z,ot,q,lt,It){I.onBeforeRender(p,Z,ot,q,lt,It),I.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),lt.onBeforeRender(p,Z,ot,q,I,It),lt.transparent===!0&&lt.side===Cn&&lt.forceSinglePass===!1?(lt.side=Ue,lt.needsUpdate=!0,p.renderBufferDirect(ot,Z,q,lt,I,It),lt.side=Nn,lt.needsUpdate=!0,p.renderBufferDirect(ot,Z,q,lt,I,It),lt.side=Cn):p.renderBufferDirect(ot,Z,q,lt,I,It),I.onAfterRender(p,Z,ot,q,lt,It)}function $e(I,Z,ot){Z.isScene!==!0&&(Z=rt);const q=Mt.get(I),lt=u.state.lights,It=u.state.shadowsArray,Ft=lt.state.version,Gt=Ct.getParameters(I,lt.state,It,Z,ot),Ht=Ct.getProgramCacheKey(Gt);let Zt=q.programs;q.environment=I.isMeshStandardMaterial?Z.environment:null,q.fog=Z.fog,q.envMap=(I.isMeshStandardMaterial?gt:ct).get(I.envMap||q.environment),Zt===void 0&&(I.addEventListener("dispose",kt),Zt=new Map,q.programs=Zt);let jt=Zt.get(Ht);if(jt!==void 0){if(q.currentProgram===jt&&q.lightsStateVersion===Ft)return an(I,Gt),jt}else Gt.uniforms=Ct.getUniforms(I),I.onBuild(ot,Gt,p),I.onBeforeCompile(Gt,p),jt=Ct.acquireProgram(Gt,Ht),Zt.set(Ht,jt),q.uniforms=Gt.uniforms;const qt=q.uniforms;(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(qt.clippingPlanes=z.uniform),an(I,Gt),q.needsLights=ru(I),q.lightsStateVersion=Ft,q.needsLights&&(qt.ambientLightColor.value=lt.state.ambient,qt.lightProbe.value=lt.state.probe,qt.directionalLights.value=lt.state.directional,qt.directionalLightShadows.value=lt.state.directionalShadow,qt.spotLights.value=lt.state.spot,qt.spotLightShadows.value=lt.state.spotShadow,qt.rectAreaLights.value=lt.state.rectArea,qt.ltc_1.value=lt.state.rectAreaLTC1,qt.ltc_2.value=lt.state.rectAreaLTC2,qt.pointLights.value=lt.state.point,qt.pointLightShadows.value=lt.state.pointShadow,qt.hemisphereLights.value=lt.state.hemi,qt.directionalShadowMap.value=lt.state.directionalShadowMap,qt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,qt.spotShadowMap.value=lt.state.spotShadowMap,qt.spotLightMatrix.value=lt.state.spotLightMatrix,qt.spotLightMap.value=lt.state.spotLightMap,qt.pointShadowMap.value=lt.state.pointShadowMap,qt.pointShadowMatrix.value=lt.state.pointShadowMatrix);const ce=jt.getUniforms(),Be=gr.seqWithValue(ce.seq,qt);return q.currentProgram=jt,q.uniformsList=Be,jt}function an(I,Z){const ot=Mt.get(I);ot.outputEncoding=Z.outputEncoding,ot.instancing=Z.instancing,ot.skinning=Z.skinning,ot.morphTargets=Z.morphTargets,ot.morphNormals=Z.morphNormals,ot.morphColors=Z.morphColors,ot.morphTargetsCount=Z.morphTargetsCount,ot.numClippingPlanes=Z.numClippingPlanes,ot.numIntersection=Z.numClipIntersection,ot.vertexAlphas=Z.vertexAlphas,ot.vertexTangents=Z.vertexTangents,ot.toneMapping=Z.toneMapping}function iu(I,Z,ot,q,lt){Z.isScene!==!0&&(Z=rt),Y.resetTextureUnits();const It=Z.fog,Ft=q.isMeshStandardMaterial?Z.environment:null,Gt=g===null?p.outputEncoding:g.isXRRenderTarget===!0?g.texture.encoding:pn,Ht=(q.isMeshStandardMaterial?gt:ct).get(q.envMap||Ft),Zt=q.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,jt=!!q.normalMap&&!!ot.attributes.tangent,qt=!!ot.morphAttributes.position,ce=!!ot.morphAttributes.normal,Be=!!ot.morphAttributes.color,xn=q.toneMapped?p.toneMapping:In,Zn=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,he=Zn!==void 0?Zn.length:0,Yt=Mt.get(q),Gr=u.state.lights;if(W===!0&&($===!0||I!==w)){const Ge=I===w&&q.id===v;z.setState(q,I,Ge)}let ve=!1;q.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Gr.state.version||Yt.outputEncoding!==Gt||lt.isInstancedMesh&&Yt.instancing===!1||!lt.isInstancedMesh&&Yt.instancing===!0||lt.isSkinnedMesh&&Yt.skinning===!1||!lt.isSkinnedMesh&&Yt.skinning===!0||Yt.envMap!==Ht||q.fog===!0&&Yt.fog!==It||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==z.numPlanes||Yt.numIntersection!==z.numIntersection)||Yt.vertexAlphas!==Zt||Yt.vertexTangents!==jt||Yt.morphTargets!==qt||Yt.morphNormals!==ce||Yt.morphColors!==Be||Yt.toneMapping!==xn||st.isWebGL2===!0&&Yt.morphTargetsCount!==he)&&(ve=!0):(ve=!0,Yt.__version=q.version);let Jn=Yt.currentProgram;ve===!0&&(Jn=$e(q,Z,lt));let Ha=!1,ts=!1,Vr=!1;const Le=Jn.getUniforms(),Kn=Yt.uniforms;if(at.useProgram(Jn.program)&&(Ha=!0,ts=!0,Vr=!0),q.id!==v&&(v=q.id,ts=!0),Ha||w!==I){if(Le.setValue(H,"projectionMatrix",I.projectionMatrix),st.logarithmicDepthBuffer&&Le.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),w!==I&&(w=I,ts=!0,Vr=!0),q.isShaderMaterial||q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshStandardMaterial||q.envMap){const Ge=Le.map.cameraPosition;Ge!==void 0&&Ge.setValue(H,X.setFromMatrixPosition(I.matrixWorld))}(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Le.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial||q.isShadowMaterial||lt.isSkinnedMesh)&&Le.setValue(H,"viewMatrix",I.matrixWorldInverse)}if(lt.isSkinnedMesh){Le.setOptional(H,lt,"bindMatrix"),Le.setOptional(H,lt,"bindMatrixInverse");const Ge=lt.skeleton;Ge&&(st.floatVertexTextures?(Ge.boneTexture===null&&Ge.computeBoneTexture(),Le.setValue(H,"boneTexture",Ge.boneTexture,Y),Le.setValue(H,"boneTextureSize",Ge.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const Hr=ot.morphAttributes;if((Hr.position!==void 0||Hr.normal!==void 0||Hr.color!==void 0&&st.isWebGL2===!0)&&F.update(lt,ot,Jn),(ts||Yt.receiveShadow!==lt.receiveShadow)&&(Yt.receiveShadow=lt.receiveShadow,Le.setValue(H,"receiveShadow",lt.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Kn.envMap.value=Ht,Kn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),ts&&(Le.setValue(H,"toneMappingExposure",p.toneMappingExposure),Yt.needsLights&&su(Kn,Vr),It&&q.fog===!0&&Dt.refreshFogUniforms(Kn,It),Dt.refreshMaterialUniforms(Kn,q,D,_,nt),gr.upload(H,Yt.uniformsList,Kn,Y)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(gr.upload(H,Yt.uniformsList,Kn,Y),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Le.setValue(H,"center",lt.center),Le.setValue(H,"modelViewMatrix",lt.modelViewMatrix),Le.setValue(H,"normalMatrix",lt.normalMatrix),Le.setValue(H,"modelMatrix",lt.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ge=q.uniformsGroups;for(let Wr=0,ou=Ge.length;Wr<ou;Wr++)if(st.isWebGL2){const Wa=Ge[Wr];N.update(Wa,Jn),N.bind(Wa,Jn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Jn}function su(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function ru(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return g},this.setRenderTargetTextures=function(I,Z,ot){Mt.get(I.texture).__webglTexture=Z,Mt.get(I.depthTexture).__webglTexture=ot;const q=Mt.get(I);q.__hasExternalTextures=!0,q.__hasExternalTextures&&(q.__autoAllocateDepthBuffer=ot===void 0,q.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,Z){const ot=Mt.get(I);ot.__webglFramebuffer=Z,ot.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,ot=0){g=I,y=Z,b=ot;let q=!0,lt=null,It=!1,Ft=!1;if(I){const Ht=Mt.get(I);Ht.__useDefaultFramebuffer!==void 0?(at.bindFramebuffer(36160,null),q=!1):Ht.__webglFramebuffer===void 0?Y.setupRenderTarget(I):Ht.__hasExternalTextures&&Y.rebindTextures(I,Mt.get(I.texture).__webglTexture,Mt.get(I.depthTexture).__webglTexture);const Zt=I.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ft=!0);const jt=Mt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(lt=jt[Z],It=!0):st.isWebGL2&&I.samples>0&&Y.useMultisampledRTT(I)===!1?lt=Mt.get(I).__webglMultisampledFramebuffer:lt=jt,E.copy(I.viewport),T.copy(I.scissor),M=I.scissorTest}else E.copy(R).multiplyScalar(D).floor(),T.copy(U).multiplyScalar(D).floor(),M=B;if(at.bindFramebuffer(36160,lt)&&st.drawBuffers&&q&&at.drawBuffers(I,lt),at.viewport(E),at.scissor(T),at.setScissorTest(M),It){const Ht=Mt.get(I.texture);H.framebufferTexture2D(36160,36064,34069+Z,Ht.__webglTexture,ot)}else if(Ft){const Ht=Mt.get(I.texture),Zt=Z||0;H.framebufferTextureLayer(36160,36064,Ht.__webglTexture,ot||0,Zt)}v=-1},this.readRenderTargetPixels=function(I,Z,ot,q,lt,It,Ft){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Gt=Gt[Ft]),Gt){at.bindFramebuffer(36160,Gt);try{const Ht=I.texture,Zt=Ht.format,jt=Ht.type;if(Zt!==rn&&J.convert(Zt)!==H.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const qt=jt===Ts&&(Q.has("EXT_color_buffer_half_float")||st.isWebGL2&&Q.has("EXT_color_buffer_float"));if(jt!==ui&&J.convert(jt)!==H.getParameter(35738)&&!(jt===Hn&&(st.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-q&&ot>=0&&ot<=I.height-lt&&H.readPixels(Z,ot,q,lt,J.convert(Zt),J.convert(jt),It)}finally{const Ht=g!==null?Mt.get(g).__webglFramebuffer:null;at.bindFramebuffer(36160,Ht)}}},this.copyFramebufferToTexture=function(I,Z,ot=0){const q=Math.pow(2,-ot),lt=Math.floor(Z.image.width*q),It=Math.floor(Z.image.height*q);Y.setTexture2D(Z,0),H.copyTexSubImage2D(3553,ot,0,0,I.x,I.y,lt,It),at.unbindTexture()},this.copyTextureToTexture=function(I,Z,ot,q=0){const lt=Z.image.width,It=Z.image.height,Ft=J.convert(ot.format),Gt=J.convert(ot.type);Y.setTexture2D(ot,0),H.pixelStorei(37440,ot.flipY),H.pixelStorei(37441,ot.premultiplyAlpha),H.pixelStorei(3317,ot.unpackAlignment),Z.isDataTexture?H.texSubImage2D(3553,q,I.x,I.y,lt,It,Ft,Gt,Z.image.data):Z.isCompressedTexture?H.compressedTexSubImage2D(3553,q,I.x,I.y,Z.mipmaps[0].width,Z.mipmaps[0].height,Ft,Z.mipmaps[0].data):H.texSubImage2D(3553,q,I.x,I.y,Ft,Gt,Z.image),q===0&&ot.generateMipmaps&&H.generateMipmap(3553),at.unbindTexture()},this.copyTextureToTexture3D=function(I,Z,ot,q,lt=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const It=I.max.x-I.min.x+1,Ft=I.max.y-I.min.y+1,Gt=I.max.z-I.min.z+1,Ht=J.convert(q.format),Zt=J.convert(q.type);let jt;if(q.isData3DTexture)Y.setTexture3D(q,0),jt=32879;else if(q.isDataArrayTexture)Y.setTexture2DArray(q,0),jt=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(37440,q.flipY),H.pixelStorei(37441,q.premultiplyAlpha),H.pixelStorei(3317,q.unpackAlignment);const qt=H.getParameter(3314),ce=H.getParameter(32878),Be=H.getParameter(3316),xn=H.getParameter(3315),Zn=H.getParameter(32877),he=ot.isCompressedTexture?ot.mipmaps[0]:ot.image;H.pixelStorei(3314,he.width),H.pixelStorei(32878,he.height),H.pixelStorei(3316,I.min.x),H.pixelStorei(3315,I.min.y),H.pixelStorei(32877,I.min.z),ot.isDataTexture||ot.isData3DTexture?H.texSubImage3D(jt,lt,Z.x,Z.y,Z.z,It,Ft,Gt,Ht,Zt,he.data):ot.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(jt,lt,Z.x,Z.y,Z.z,It,Ft,Gt,Ht,he.data)):H.texSubImage3D(jt,lt,Z.x,Z.y,Z.z,It,Ft,Gt,Ht,Zt,he),H.pixelStorei(3314,qt),H.pixelStorei(32878,ce),H.pixelStorei(3316,Be),H.pixelStorei(3315,xn),H.pixelStorei(32877,Zn),lt===0&&q.generateMipmaps&&H.generateMipmap(jt),at.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?Y.setTextureCube(I,0):I.isData3DTexture?Y.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Y.setTexture2DArray(I,0):Y.setTexture2D(I,0),at.unbindTexture()},this.resetState=function(){y=0,b=0,g=null,at.reset(),A.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}Object.defineProperties(ya.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(s){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!s}}});class v0 extends ya{}v0.prototype.isWebGL1Renderer=!0;class Ma{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new Ma(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}}class fh extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(t){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=t}}class _0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Go,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Re=new O;class br{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}setX(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Kt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Kt(e,this.array),n=Kt(n,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new br(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ph extends xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zi;const ls=new O,ki=new O,Ni=new O,Oi=new dt,cs=new dt,mh=new ne,ir=new O,hs=new O,sr=new O,nc=new dt,bo=new dt,ic=new dt;class y0 extends Me{constructor(t){if(super(),this.isSprite=!0,this.type="Sprite",zi===void 0){zi=new Ne;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _0(e,5);zi.setIndex([0,1,2,0,2,3]),zi.setAttribute("position",new br(n,3,0,!1)),zi.setAttribute("uv",new br(n,2,3,!1))}this.geometry=zi,this.material=t!==void 0?t:new ph,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ki.setFromMatrixScale(this.matrixWorld),mh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ki.multiplyScalar(-Ni.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;rr(ir.set(-.5,-.5,0),Ni,a,ki,i,r),rr(hs.set(.5,-.5,0),Ni,a,ki,i,r),rr(sr.set(.5,.5,0),Ni,a,ki,i,r),nc.set(0,0),bo.set(1,0),ic.set(1,1);let o=t.ray.intersectTriangle(ir,hs,sr,!1,ls);if(o===null&&(rr(hs.set(-.5,.5,0),Ni,a,ki,i,r),bo.set(0,1),o=t.ray.intersectTriangle(ir,sr,hs,!1,ls),o===null))return;const l=t.ray.origin.distanceTo(ls);l<t.near||l>t.far||e.push({distance:l,point:ls.clone(),uv:fn.getUV(ls,ir,hs,sr,nc,bo,ic,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function rr(s,t,e,n,i,r){Oi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(cs.x=r*Oi.x-i*Oi.y,cs.y=i*Oi.x+r*Oi.y):cs.copy(Oi),s.copy(t),s.x+=cs.x,s.y+=cs.y,s.applyMatrix4(mh)}class M0 extends Ae{constructor(t=null,e=1,n=1,i,r,a,o,l,c=pe,h=pe,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ir extends Ae{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new dt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new O,i=[],r=[],a=[],o=new O,l=new ne;for(let f=0;f<=t;f++){const x=f/t;i[f]=this.getTangentAt(x,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(de(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(de(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(i[x],f*x)),a[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ba extends gn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new dt,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class b0 extends ba{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function wa(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const or=new O,wo=new wa,So=new wa,Eo=new wa;class w0 extends gn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(or.subVectors(i[0],i[1]).add(i[0]),c=or);const d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(or.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=or),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);p<1e-4&&(p=1),x<1e-4&&(x=p),m<1e-4&&(m=p),wo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,p,m),So.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,p,m),Eo.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,p,m)}else this.curveType==="catmullrom"&&(wo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),So.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Eo.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(wo.calc(l),So.calc(l),Eo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function S0(s,t){const e=1-s;return e*e*t}function E0(s,t){return 2*(1-s)*s*t}function T0(s,t){return s*s*t}function _s(s,t,e,n){return S0(s,t)+E0(s,e)+T0(s,n)}function A0(s,t){const e=1-s;return e*e*e*t}function C0(s,t){const e=1-s;return 3*e*e*s*t}function L0(s,t){return 3*(1-s)*s*s*t}function P0(s,t){return s*s*s*t}function ys(s,t,e,n,i){return A0(s,t)+C0(s,e)+L0(s,n)+P0(s,i)}class gh extends gn{constructor(t=new dt,e=new dt,n=new dt,i=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new dt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(t,i.x,r.x,a.x,o.x),ys(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class R0 extends gn{constructor(t=new O,e=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ys(t,i.x,r.x,a.x,o.x),ys(t,i.y,r.y,a.y,o.y),ys(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sa extends gn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class D0 extends gn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xh extends gn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(_s(t,i.x,r.x,a.x),_s(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class I0 extends gn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(_s(t,i.x,r.x,a.x),_s(t,i.y,r.y,a.y),_s(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(sc(o,l.x,c.x,h.x,d.x),sc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new dt().fromArray(i))}return this}}var _h=Object.freeze({__proto__:null,ArcCurve:b0,CatmullRomCurve3:w0,CubicBezierCurve:gh,CubicBezierCurve3:R0,EllipseCurve:ba,LineCurve:Sa,LineCurve3:D0,QuadraticBezierCurve:xh,QuadraticBezierCurve3:I0,SplineCurve:vh});class z0 extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);t.equals(e)||this.curves.push(new Sa(e,t))}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new _h[i.type]().fromJSON(i))}return this}}class Xo extends z0{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Sa(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new xh(this.currentPoint.clone(),new dt(t,e),new dt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new gh(this.currentPoint.clone(),new dt(t,e),new dt(n,i),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new vh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new ba(t,e,n,i,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ls extends Ne{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let x=0;const p=[],m=n/2;let y=0;b(),a===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function b(){const v=new O,w=new O;let E=0;const T=(e-t)/n;for(let M=0;M<=r;M++){const S=[],_=M/r,D=_*(e-t)+t;for(let L=0;L<=i;L++){const P=L/i,R=P*l+o,U=Math.sin(R),B=Math.cos(R);w.x=D*U,w.y=-_*n+m,w.z=D*B,d.push(w.x,w.y,w.z),v.set(U,T,B).normalize(),u.push(v.x,v.y,v.z),f.push(P,1-_),S.push(x++)}p.push(S)}for(let M=0;M<i;M++)for(let S=0;S<r;S++){const _=p[S][M],D=p[S+1][M],L=p[S+1][M+1],P=p[S][M+1];h.push(_,D,P),h.push(D,L,P),E+=6}c.addGroup(y,E,0),y+=E}function g(v){const w=x,E=new dt,T=new O;let M=0;const S=v===!0?t:e,_=v===!0?1:-1;for(let L=1;L<=i;L++)d.push(0,m*_,0),u.push(0,_,0),f.push(.5,.5),x++;const D=x;for(let L=0;L<=i;L++){const R=L/i*l+o,U=Math.cos(R),B=Math.sin(R);T.x=S*B,T.y=m*_,T.z=S*U,d.push(T.x,T.y,T.z),u.push(0,_,0),E.x=U*.5+.5,E.y=B*.5*_+.5,f.push(E.x,E.y),x++}for(let L=0;L<i;L++){const P=w+L,R=D+L;v===!0?h.push(R,R+1,P):h.push(R+1,R,P),M+=3}c.addGroup(y,M,v===!0?1:2),y+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ea extends Ls{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ea(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ta extends Ne{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const g=new O,v=new O,w=new O;for(let E=0;E<e.length;E+=3)f(e[E+0],g),f(e[E+1],v),f(e[E+2],w),l(g,v,w,b)}function l(b,g,v,w){const E=w+1,T=[];for(let M=0;M<=E;M++){T[M]=[];const S=b.clone().lerp(v,M/E),_=g.clone().lerp(v,M/E),D=E-M;for(let L=0;L<=D;L++)L===0&&M===E?T[M][L]=S:T[M][L]=S.clone().lerp(_,L/D)}for(let M=0;M<E;M++)for(let S=0;S<2*(E-M)-1;S++){const _=Math.floor(S/2);S%2===0?(u(T[M][_+1]),u(T[M+1][_]),u(T[M][_])):(u(T[M][_+1]),u(T[M+1][_+1]),u(T[M+1][_]))}}function c(b){const g=new O;for(let v=0;v<r.length;v+=3)g.x=r[v+0],g.y=r[v+1],g.z=r[v+2],g.normalize().multiplyScalar(b),r[v+0]=g.x,r[v+1]=g.y,r[v+2]=g.z}function h(){const b=new O;for(let g=0;g<r.length;g+=3){b.x=r[g+0],b.y=r[g+1],b.z=r[g+2];const v=m(b)/2/Math.PI+.5,w=y(b)/Math.PI+.5;a.push(v,1-w)}x(),d()}function d(){for(let b=0;b<a.length;b+=6){const g=a[b+0],v=a[b+2],w=a[b+4],E=Math.max(g,v,w),T=Math.min(g,v,w);E>.9&&T<.1&&(g<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,g){const v=b*3;g.x=t[v+0],g.y=t[v+1],g.z=t[v+2]}function x(){const b=new O,g=new O,v=new O,w=new O,E=new dt,T=new dt,M=new dt;for(let S=0,_=0;S<r.length;S+=9,_+=6){b.set(r[S+0],r[S+1],r[S+2]),g.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),E.set(a[_+0],a[_+1]),T.set(a[_+2],a[_+3]),M.set(a[_+4],a[_+5]),w.copy(b).add(g).add(v).divideScalar(3);const D=m(w);p(E,_+0,b,D),p(T,_+2,g,D),p(M,_+4,v,D)}}function p(b,g,v,w){w<0&&b.x===1&&(a[g]=b.x-1),v.x===0&&v.z===0&&(a[g]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function y(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.vertices,t.indices,t.radius,t.details)}}class wr extends Xo{constructor(t){super(t),this.uuid=mn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Xo().fromJSON(i))}return this}}const k0={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=yh(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,f;if(n&&(r=B0(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let x=e;x<i;x+=e)d=s[x],u=s[x+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Ps(r,a,e,o,l,f,0),a}};function yh(s,t,e,n,i){let r,a;if(i===J0(s,t,e,n)>0)for(r=t;r<e;r+=n)a=rc(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=rc(r,s[r],s[r+1],a);return a&&zr(a,a.next)&&(Ds(a),a=a.next),a}function pi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(zr(e,e.next)||re(e.prev,e,e.next)===0)){if(Ds(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ps(s,t,e,n,i,r,a){if(!s)return;!a&&r&&$0(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?O0(s,n,i,r):N0(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Ds(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=F0(pi(s),t,e),Ps(s,t,e,n,i,r,2)):a===2&&U0(s,t,e,n,i,r):Ps(pi(s),t,e,n,i,r,1);break}}}function N0(s){const t=s.prev,e=s,n=s.next;if(re(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=f&&Bi(i,o,r,l,a,c,x.x,x.y)&&re(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function O0(s,t,e,n){const i=s.prev,r=s,a=s.next;if(re(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,x=h<d?h<u?h:u:d<u?d:u,p=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,y=jo(f,x,t,e,n),b=jo(p,m,t,e,n);let g=s.prevZ,v=s.nextZ;for(;g&&g.z>=y&&v&&v.z<=b;){if(g.x>=f&&g.x<=p&&g.y>=x&&g.y<=m&&g!==i&&g!==a&&Bi(o,h,l,d,c,u,g.x,g.y)&&re(g.prev,g,g.next)>=0||(g=g.prevZ,v.x>=f&&v.x<=p&&v.y>=x&&v.y<=m&&v!==i&&v!==a&&Bi(o,h,l,d,c,u,v.x,v.y)&&re(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;g&&g.z>=y;){if(g.x>=f&&g.x<=p&&g.y>=x&&g.y<=m&&g!==i&&g!==a&&Bi(o,h,l,d,c,u,g.x,g.y)&&re(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=p&&v.y>=x&&v.y<=m&&v!==i&&v!==a&&Bi(o,h,l,d,c,u,v.x,v.y)&&re(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function F0(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!zr(i,r)&&Mh(i,n,n.next,r)&&Rs(i,r)&&Rs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ds(n),Ds(n.next),n=s=r),n=n.next}while(n!==s);return pi(n)}function U0(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&q0(a,o)){let l=bh(a,o);a=pi(a,a.next),l=pi(l,l.next),Ps(a,t,e,n,i,r,0),Ps(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function B0(s,t,e,n){const i=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=yh(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(j0(c));for(i.sort(G0),r=0;r<i.length;r++)e=V0(i[r],e);return e}function G0(s,t){return s.x-t.x}function V0(s,t){const e=H0(s,t);if(!e)return t;const n=bh(e,s);return pi(n,n.next),pi(e,e.next)}function H0(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Bi(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Rs(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&W0(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function W0(s,t){return re(s.prev,s,t.prev)<0&&re(t.next,s,s.next)<0}function $0(s,t,e,n){let i=s;do i.z===0&&(i.z=jo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,X0(i)}function X0(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function jo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function j0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Bi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function q0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Y0(s,t)&&(Rs(s,t)&&Rs(t,s)&&Z0(s,t)&&(re(s.prev,s,t.prev)||re(s,t.prev,t))||zr(s,t)&&re(s.prev,s,s.next)>0&&re(t.prev,t,t.next)>0)}function re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function zr(s,t){return s.x===t.x&&s.y===t.y}function Mh(s,t,e,n){const i=lr(re(s,t,e)),r=lr(re(s,t,n)),a=lr(re(e,n,s)),o=lr(re(e,n,t));return!!(i!==r&&a!==o||i===0&&ar(s,e,t)||r===0&&ar(s,n,t)||a===0&&ar(e,s,n)||o===0&&ar(e,t,n))}function ar(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function lr(s){return s>0?1:s<0?-1:0}function Y0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Mh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Rs(s,t){return re(s.prev,s,s.next)<0?re(s,t,s.next)>=0&&re(s,s.prev,t)>=0:re(s,t,s.prev)<0||re(s,s.next,t)<0}function Z0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function bh(s,t){const e=new qo(s.i,s.x,s.y),n=new qo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rc(s,t,e,n){const i=new qo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ds(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function qo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function J0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Ms{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ms.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];oc(t),ac(n,t);let a=t.length;e.forEach(oc);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,ac(n,e[l]);const o=k0.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function oc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ac(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class bs extends Ne{constructor(t=new wr([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const y=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:K0;let g,v=!1,w,E,T,M;y&&(g=y.getSpacedPoints(h),v=!0,u=!1,w=y.computeFrenetFrames(h,!1),E=new O,T=new O,M=new O),u||(m=0,f=0,x=0,p=0);const S=o.extractPoints(c);let _=S.shape;const D=S.holes;if(!Ms.isClockWise(_)){_=_.reverse();for(let Y=0,ct=D.length;Y<ct;Y++){const gt=D[Y];Ms.isClockWise(gt)&&(D[Y]=gt.reverse())}}const P=Ms.triangulateShape(_,D),R=_;for(let Y=0,ct=D.length;Y<ct;Y++){const gt=D[Y];_=_.concat(gt)}function U(Y,ct,gt){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ct,gt)}const B=_.length,j=P.length;function W(Y,ct,gt){let bt,ft,Rt;const Ct=Y.x-ct.x,Dt=Y.y-ct.y,Wt=gt.x-Y.x,zt=gt.y-Y.y,z=Ct*Ct+Dt*Dt,C=Ct*zt-Dt*Wt;if(Math.abs(C)>Number.EPSILON){const k=Math.sqrt(z),F=Math.sqrt(Wt*Wt+zt*zt),V=ct.x-Dt/k,K=ct.y+Ct/k,J=gt.x-zt/F,A=gt.y+Wt/F,N=((J-V)*zt-(A-K)*Wt)/(Ct*zt-Dt*Wt);bt=V+Ct*N-Y.x,ft=K+Dt*N-Y.y;const ut=bt*bt+ft*ft;if(ut<=2)return new dt(bt,ft);Rt=Math.sqrt(ut/2)}else{let k=!1;Ct>Number.EPSILON?Wt>Number.EPSILON&&(k=!0):Ct<-Number.EPSILON?Wt<-Number.EPSILON&&(k=!0):Math.sign(Dt)===Math.sign(zt)&&(k=!0),k?(bt=-Dt,ft=Ct,Rt=Math.sqrt(z)):(bt=Ct,ft=Dt,Rt=Math.sqrt(z/2))}return new dt(bt/Rt,ft/Rt)}const $=[];for(let Y=0,ct=R.length,gt=ct-1,bt=Y+1;Y<ct;Y++,gt++,bt++)gt===ct&&(gt=0),bt===ct&&(bt=0),$[Y]=W(R[Y],R[gt],R[bt]);const nt=[];let mt,X=$.concat();for(let Y=0,ct=D.length;Y<ct;Y++){const gt=D[Y];mt=[];for(let bt=0,ft=gt.length,Rt=ft-1,Ct=bt+1;bt<ft;bt++,Rt++,Ct++)Rt===ft&&(Rt=0),Ct===ft&&(Ct=0),mt[bt]=W(gt[bt],gt[Rt],gt[Ct]);nt.push(mt),X=X.concat(mt)}for(let Y=0;Y<m;Y++){const ct=Y/m,gt=f*Math.cos(ct*Math.PI/2),bt=x*Math.sin(ct*Math.PI/2)+p;for(let ft=0,Rt=R.length;ft<Rt;ft++){const Ct=U(R[ft],$[ft],bt);Q(Ct.x,Ct.y,-gt)}for(let ft=0,Rt=D.length;ft<Rt;ft++){const Ct=D[ft];mt=nt[ft];for(let Dt=0,Wt=Ct.length;Dt<Wt;Dt++){const zt=U(Ct[Dt],mt[Dt],bt);Q(zt.x,zt.y,-gt)}}}const rt=x+p;for(let Y=0;Y<B;Y++){const ct=u?U(_[Y],X[Y],rt):_[Y];v?(T.copy(w.normals[0]).multiplyScalar(ct.x),E.copy(w.binormals[0]).multiplyScalar(ct.y),M.copy(g[0]).add(T).add(E),Q(M.x,M.y,M.z)):Q(ct.x,ct.y,0)}for(let Y=1;Y<=h;Y++)for(let ct=0;ct<B;ct++){const gt=u?U(_[ct],X[ct],rt):_[ct];v?(T.copy(w.normals[Y]).multiplyScalar(gt.x),E.copy(w.binormals[Y]).multiplyScalar(gt.y),M.copy(g[Y]).add(T).add(E),Q(M.x,M.y,M.z)):Q(gt.x,gt.y,d/h*Y)}for(let Y=m-1;Y>=0;Y--){const ct=Y/m,gt=f*Math.cos(ct*Math.PI/2),bt=x*Math.sin(ct*Math.PI/2)+p;for(let ft=0,Rt=R.length;ft<Rt;ft++){const Ct=U(R[ft],$[ft],bt);Q(Ct.x,Ct.y,d+gt)}for(let ft=0,Rt=D.length;ft<Rt;ft++){const Ct=D[ft];mt=nt[ft];for(let Dt=0,Wt=Ct.length;Dt<Wt;Dt++){const zt=U(Ct[Dt],mt[Dt],bt);v?Q(zt.x,zt.y+g[h-1].y,g[h-1].x+gt):Q(zt.x,zt.y,d+gt)}}}ht(),H();function ht(){const Y=i.length/3;if(u){let ct=0,gt=B*ct;for(let bt=0;bt<j;bt++){const ft=P[bt];st(ft[2]+gt,ft[1]+gt,ft[0]+gt)}ct=h+m*2,gt=B*ct;for(let bt=0;bt<j;bt++){const ft=P[bt];st(ft[0]+gt,ft[1]+gt,ft[2]+gt)}}else{for(let ct=0;ct<j;ct++){const gt=P[ct];st(gt[2],gt[1],gt[0])}for(let ct=0;ct<j;ct++){const gt=P[ct];st(gt[0]+B*h,gt[1]+B*h,gt[2]+B*h)}}n.addGroup(Y,i.length/3-Y,0)}function H(){const Y=i.length/3;let ct=0;et(R,ct),ct+=R.length;for(let gt=0,bt=D.length;gt<bt;gt++){const ft=D[gt];et(ft,ct),ct+=ft.length}n.addGroup(Y,i.length/3-Y,1)}function et(Y,ct){let gt=Y.length;for(;--gt>=0;){const bt=gt;let ft=gt-1;ft<0&&(ft=Y.length-1);for(let Rt=0,Ct=h+m*2;Rt<Ct;Rt++){const Dt=B*Rt,Wt=B*(Rt+1),zt=ct+bt+Dt,z=ct+ft+Dt,C=ct+ft+Wt,k=ct+bt+Wt;at(zt,z,C,k)}}}function Q(Y,ct,gt){l.push(Y),l.push(ct),l.push(gt)}function st(Y,ct,gt){tt(Y),tt(ct),tt(gt);const bt=i.length/3,ft=b.generateTopUV(n,i,bt-3,bt-2,bt-1);Mt(ft[0]),Mt(ft[1]),Mt(ft[2])}function at(Y,ct,gt,bt){tt(Y),tt(ct),tt(bt),tt(ct),tt(gt),tt(bt);const ft=i.length/3,Rt=b.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);Mt(Rt[0]),Mt(Rt[1]),Mt(Rt[3]),Mt(Rt[1]),Mt(Rt[2]),Mt(Rt[3])}function tt(Y){i.push(l[Y*3+0]),i.push(l[Y*3+1]),i.push(l[Y*3+2])}function Mt(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Q0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new _h[i.type]().fromJSON(i)),new bs(n,t.options)}}const K0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new dt(r,a),new dt(o,l),new dt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],x=t[i*3+2],p=t[r*3],m=t[r*3+1],y=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new dt(a,1-l),new dt(c,1-d),new dt(u,1-x),new dt(p,1-y)]:[new dt(o,1-l),new dt(h,1-d),new dt(f,1-x),new dt(m,1-y)]}};function Q0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Aa extends Ta{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Aa(t.radius,t.detail)}}class Ca extends Ne{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new O,u=new O,f=[],x=[],p=[],m=[];for(let y=0;y<=n;y++){const b=[],g=y/n;let v=0;y==0&&a==0?v=.5/e:y==n&&l==Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const E=w/e;d.x=-t*Math.cos(i+E*r)*Math.sin(a+g*o),d.y=t*Math.cos(a+g*o),d.z=t*Math.sin(i+E*r)*Math.sin(a+g*o),x.push(d.x,d.y,d.z),u.copy(d).normalize(),p.push(u.x,u.y,u.z),m.push(E+v,1-g),b.push(c++)}h.push(b)}for(let y=0;y<n;y++)for(let b=0;b<e;b++){const g=h[y][b+1],v=h[y][b],w=h[y+1][b],E=h[y+1][b+1];(y!==0||a>0)&&f.push(g,v,E),(y!==n-1||l<Math.PI)&&f.push(v,w,E)}this.setIndex(f),this.setAttribute("position",new oe(x,3)),this.setAttribute("normal",new oe(p,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wi extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tx extends Wi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._sheen=0,this._clearcoat=0,this._iridescence=0,this._transmission=0,this.setValues(t)}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ex extends xi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}const Sr={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class nx{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}}const ix=new nx;class La{constructor(t){this.manager=t!==void 0?t:ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}const wn={};class sx extends Error{constructor(t,e){super(t),this.response=e}}class p_ extends La{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Sr.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(wn[t]!==void 0){wn[t].push({onLoad:e,onProgress:n,onError:i});return}wn[t]=[],wn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=wn[t],d=c.body.getReader(),u=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=u?parseInt(u):0,x=f!==0;let p=0;const m=new ReadableStream({start(y){b();function b(){d.read().then(({done:g,value:v})=>{if(g)y.close();else{p+=v.byteLength;const w=new ProgressEvent("progress",{lengthComputable:x,loaded:p,total:f});for(let E=0,T=h.length;E<T;E++){const M=h[E];M.onProgress&&M.onProgress(w)}y.enqueue(v),b()}})}}});return new Response(m)}else throw new sx(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(x=>f.decode(x))}}}).then(c=>{Sr.add(t,c);const h=wn[t];delete wn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=wn[t];if(h===void 0)throw this.manager.itemError(t),c;delete wn[t];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class rx extends La{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Sr.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Cs("img");function l(){h(),Sr.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),i&&i(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class ox extends La{constructor(t){super(t)}load(t,e,n,i){const r=new Ae,a=new rx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Pa extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class ax extends Pa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const To=new ne,lc=new O,cc=new O;class wh{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;lc.setFromMatrixPosition(t.matrixWorld),e.position.copy(lc),cc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cc),e.updateMatrixWorld(),To.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(To),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(To)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const hc=new ne,us=new O,Ao=new O;class lx extends wh{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new ie(2,1,1,1),new ie(0,1,1,1),new ie(3,1,1,1),new ie(1,1,1,1),new ie(3,0,1,1),new ie(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),us.setFromMatrixPosition(t.matrixWorld),n.position.copy(us),Ao.copy(n.position),Ao.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ao),n.updateMatrixWorld(),i.makeTranslation(-us.x,-us.y,-us.z),hc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc)}}class Sh extends Pa{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new lx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class cx extends wh{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hx extends Pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new cx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class uc{constructor(t,e,n=0,i=1/0){this.ray=new th(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Yo(t,this,n,e),n.sort(dc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Yo(t[i],this,n,e);return n.sort(dc),n}}function dc(s,t){return s.distance-t.distance}function Yo(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){const i=s.children;for(let r=0,a=i.length;r<a;r++)Yo(i[r],t,e,!0)}}class fc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(de(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const pc=new O,cr=new O;class m_{constructor(t=new O,e=new O){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){pc.subVectors(t,this.start),cr.subVectors(this.end,this.start);const n=cr.dot(cr);let r=cr.dot(pc)/n;return e&&(r=de(r,0,1)),r}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const An=ux();function ux(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function dx(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=de(s,-65504,65504),An.floatView[0]=s;const t=An.uint32View[0],e=t>>23&511;return An.baseTable[e]+((t&8388607)>>An.shiftTable[e])}function fx(s){const t=s>>10;return An.uint32View[0]=An.mantissaTable[An.offsetTable[t]+(s&1023)]+An.exponentTable[t],An.floatView[0]}const g_={toHalfFloat:dx,fromHalfFloat:fx};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:la}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=la);const mc={type:"change"},Co={type:"start"},gc={type:"end"};class px extends gi{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_i.ROTATE,MIDDLE:_i.DOLLY,RIGHT:_i.PAN},this.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(A){A.addEventListener("keydown",zt),this._domElementKeyEvents=A},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",zt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(mc),n.update(),r=i.NONE},this.update=function(){const A=new O,N=new fi().setFromUnitVectors(t.up,new O(0,1,0)),ut=N.clone().invert(),xt=new O,wt=new fi,Et=2*Math.PI;return function(){const kt=n.object.position;A.copy(kt).sub(n.target),A.applyQuaternion(N),o.setFromVector3(A),n.autoRotate&&r===i.NONE&&S(T()),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Ut=n.minAzimuthAngle,Xt=n.maxAzimuthAngle;return isFinite(Ut)&&isFinite(Xt)&&(Ut<-Math.PI?Ut+=Et:Ut>Math.PI&&(Ut-=Et),Xt<-Math.PI?Xt+=Et:Xt>Math.PI&&(Xt-=Et),Ut<=Xt?o.theta=Math.max(Ut,Math.min(Xt,o.theta)):o.theta=o.theta>(Ut+Xt)/2?Math.max(Ut,o.theta):Math.min(Xt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),o.radius*=c,o.radius=Math.max(n.minDistance,Math.min(n.maxDistance,o.radius)),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),A.setFromSpherical(o),A.applyQuaternion(ut),kt.copy(n.target).add(A),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0)),c=1,d||xt.distanceToSquared(n.object.position)>a||8*(1-wt.dot(n.object.quaternion))>a?(n.dispatchEvent(mc),xt.copy(n.object.position),wt.copy(n.object.quaternion),d=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",k),n.domElement.removeEventListener("pointerdown",gt),n.domElement.removeEventListener("pointercancel",Rt),n.domElement.removeEventListener("wheel",Wt),n.domElement.removeEventListener("pointermove",bt),n.domElement.removeEventListener("pointerup",ft),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",zt),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const a=1e-6,o=new fc,l=new fc;let c=1;const h=new O;let d=!1;const u=new dt,f=new dt,x=new dt,p=new dt,m=new dt,y=new dt,b=new dt,g=new dt,v=new dt,w=[],E={};function T(){return 2*Math.PI/60/60*n.autoRotateSpeed}function M(){return Math.pow(.95,n.zoomSpeed)}function S(A){l.theta-=A}function _(A){l.phi-=A}const D=function(){const A=new O;return function(ut,xt){A.setFromMatrixColumn(xt,0),A.multiplyScalar(-ut),h.add(A)}}(),L=function(){const A=new O;return function(ut,xt){n.screenSpacePanning===!0?A.setFromMatrixColumn(xt,1):(A.setFromMatrixColumn(xt,0),A.crossVectors(n.object.up,A)),A.multiplyScalar(ut),h.add(A)}}(),P=function(){const A=new O;return function(ut,xt){const wt=n.domElement;if(n.object.isPerspectiveCamera){const Et=n.object.position;A.copy(Et).sub(n.target);let At=A.length();At*=Math.tan(n.object.fov/2*Math.PI/180),D(2*ut*At/wt.clientHeight,n.object.matrix),L(2*xt*At/wt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(D(ut*(n.object.right-n.object.left)/n.object.zoom/wt.clientWidth,n.object.matrix),L(xt*(n.object.top-n.object.bottom)/n.object.zoom/wt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function R(A){n.object.isPerspectiveCamera?c/=A:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*A)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function U(A){n.object.isPerspectiveCamera?c*=A:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/A)),n.object.updateProjectionMatrix(),d=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function B(A){u.set(A.clientX,A.clientY)}function j(A){b.set(A.clientX,A.clientY)}function W(A){p.set(A.clientX,A.clientY)}function $(A){f.set(A.clientX,A.clientY),x.subVectors(f,u).multiplyScalar(n.rotateSpeed);const N=n.domElement;S(2*Math.PI*x.x/N.clientHeight),_(2*Math.PI*x.y/N.clientHeight),u.copy(f),n.update()}function nt(A){g.set(A.clientX,A.clientY),v.subVectors(g,b),v.y>0?R(M()):v.y<0&&U(M()),b.copy(g),n.update()}function mt(A){m.set(A.clientX,A.clientY),y.subVectors(m,p).multiplyScalar(n.panSpeed),P(y.x,y.y),p.copy(m),n.update()}function X(A){A.deltaY<0?U(M()):A.deltaY>0&&R(M()),n.update()}function rt(A){let N=!1;switch(A.code){case n.keys.UP:A.ctrlKey||A.metaKey||A.shiftKey?_(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(0,n.keyPanSpeed),N=!0;break;case n.keys.BOTTOM:A.ctrlKey||A.metaKey||A.shiftKey?_(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(0,-n.keyPanSpeed),N=!0;break;case n.keys.LEFT:A.ctrlKey||A.metaKey||A.shiftKey?S(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(n.keyPanSpeed,0),N=!0;break;case n.keys.RIGHT:A.ctrlKey||A.metaKey||A.shiftKey?S(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):P(-n.keyPanSpeed,0),N=!0;break}N&&(A.preventDefault(),n.update())}function ht(){if(w.length===1)u.set(w[0].pageX,w[0].pageY);else{const A=.5*(w[0].pageX+w[1].pageX),N=.5*(w[0].pageY+w[1].pageY);u.set(A,N)}}function H(){if(w.length===1)p.set(w[0].pageX,w[0].pageY);else{const A=.5*(w[0].pageX+w[1].pageX),N=.5*(w[0].pageY+w[1].pageY);p.set(A,N)}}function et(){const A=w[0].pageX-w[1].pageX,N=w[0].pageY-w[1].pageY,ut=Math.sqrt(A*A+N*N);b.set(0,ut)}function Q(){n.enableZoom&&et(),n.enablePan&&H()}function st(){n.enableZoom&&et(),n.enableRotate&&ht()}function at(A){if(w.length==1)f.set(A.pageX,A.pageY);else{const ut=J(A),xt=.5*(A.pageX+ut.x),wt=.5*(A.pageY+ut.y);f.set(xt,wt)}x.subVectors(f,u).multiplyScalar(n.rotateSpeed);const N=n.domElement;S(2*Math.PI*x.x/N.clientHeight),_(2*Math.PI*x.y/N.clientHeight),u.copy(f)}function tt(A){if(w.length===1)m.set(A.pageX,A.pageY);else{const N=J(A),ut=.5*(A.pageX+N.x),xt=.5*(A.pageY+N.y);m.set(ut,xt)}y.subVectors(m,p).multiplyScalar(n.panSpeed),P(y.x,y.y),p.copy(m)}function Mt(A){const N=J(A),ut=A.pageX-N.x,xt=A.pageY-N.y,wt=Math.sqrt(ut*ut+xt*xt);g.set(0,wt),v.set(0,Math.pow(g.y/b.y,n.zoomSpeed)),R(v.y),b.copy(g)}function Y(A){n.enableZoom&&Mt(A),n.enablePan&&tt(A)}function ct(A){n.enableZoom&&Mt(A),n.enableRotate&&at(A)}function gt(A){n.enabled!==!1&&(w.length===0&&(n.domElement.setPointerCapture(A.pointerId),n.domElement.addEventListener("pointermove",bt),n.domElement.addEventListener("pointerup",ft)),F(A),A.pointerType==="touch"?z(A):Ct(A))}function bt(A){n.enabled!==!1&&(A.pointerType==="touch"?C(A):Dt(A))}function ft(A){V(A),w.length===0&&(n.domElement.releasePointerCapture(A.pointerId),n.domElement.removeEventListener("pointermove",bt),n.domElement.removeEventListener("pointerup",ft)),n.dispatchEvent(gc),r=i.NONE}function Rt(A){V(A)}function Ct(A){let N;switch(A.button){case 0:N=n.mouseButtons.LEFT;break;case 1:N=n.mouseButtons.MIDDLE;break;case 2:N=n.mouseButtons.RIGHT;break;default:N=-1}switch(N){case _i.DOLLY:if(n.enableZoom===!1)return;j(A),r=i.DOLLY;break;case _i.ROTATE:if(A.ctrlKey||A.metaKey||A.shiftKey){if(n.enablePan===!1)return;W(A),r=i.PAN}else{if(n.enableRotate===!1)return;B(A),r=i.ROTATE}break;case _i.PAN:if(A.ctrlKey||A.metaKey||A.shiftKey){if(n.enableRotate===!1)return;B(A),r=i.ROTATE}else{if(n.enablePan===!1)return;W(A),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Co)}function Dt(A){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;$(A);break;case i.DOLLY:if(n.enableZoom===!1)return;nt(A);break;case i.PAN:if(n.enablePan===!1)return;mt(A);break}}function Wt(A){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(A.preventDefault(),n.dispatchEvent(Co),X(A),n.dispatchEvent(gc))}function zt(A){n.enabled===!1||n.enablePan===!1||rt(A)}function z(A){switch(K(A),w.length){case 1:switch(n.touches.ONE){case yi.ROTATE:if(n.enableRotate===!1)return;ht(),r=i.TOUCH_ROTATE;break;case yi.PAN:if(n.enablePan===!1)return;H(),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case yi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Q(),r=i.TOUCH_DOLLY_PAN;break;case yi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;st(),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(Co)}function C(A){switch(K(A),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;at(A),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;tt(A),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Y(A),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ct(A),n.update();break;default:r=i.NONE}}function k(A){n.enabled!==!1&&A.preventDefault()}function F(A){w.push(A)}function V(A){delete E[A.pointerId];for(let N=0;N<w.length;N++)if(w[N].pointerId==A.pointerId){w.splice(N,1);return}}function K(A){let N=E[A.pointerId];N===void 0&&(N=new dt,E[A.pointerId]=N),N.set(A.pageX,A.pageY)}function J(A){const N=A.pointerId===w[0].pointerId?w[1]:w[0];return E[N.pointerId]}n.domElement.addEventListener("contextmenu",k),n.domElement.addEventListener("pointerdown",gt),n.domElement.addEventListener("pointercancel",Rt),n.domElement.addEventListener("wheel",Wt,{passive:!1}),this.update()}}class mx extends fh{constructor(){super();const t=new zn;t.deleteAttribute("uv");const e=new Wi({side:Ue}),n=new Wi,i=new Sh(16777215,5,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new te(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new te(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new te(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new te(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new te(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new te(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new te(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new te(t,Fi(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new te(t,Fi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const x=new te(t,Fi(17));x.position.set(14.904,12.198,-1.832),x.scale.set(.15,4.265,6.331),this.add(x);const p=new te(t,Fi(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const m=new te(t,Fi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const y=new te(t,Fi(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Fi(s){const t=new zs;return t.color.setScalar(s),t}class gx{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const xx=new va(-1,1,1,-1,0,1),Ra=new Ne;Ra.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3));Ra.setAttribute("uv",new oe([0,2,0,0,2,0],2));class Eh{constructor(t){this._mesh=new te(Ra,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,xx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class vx{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}dot4(t,e,n,i,r){return t[0]*e+t[1]*n+t[2]*i+t[3]*r}noise(t,e){let n,i,r;const a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,d=(l+c)*h,u=l-d,f=c-d,x=t-u,p=e-f;let m,y;x>p?(m=1,y=0):(m=0,y=1);const b=x-m+h,g=p-y+h,v=x-1+2*h,w=p-1+2*h,E=l&255,T=c&255,M=this.perm[E+this.perm[T]]%12,S=this.perm[E+m+this.perm[T+y]]%12,_=this.perm[E+1+this.perm[T+1]]%12;let D=.5-x*x-p*p;D<0?n=0:(D*=D,n=D*D*this.dot(this.grad3[M],x,p));let L=.5-b*b-g*g;L<0?i=0:(L*=L,i=L*L*this.dot(this.grad3[S],b,g));let P=.5-v*v-w*w;return P<0?r=0:(P*=P,r=P*P*this.dot(this.grad3[_],v,w)),70*(n+i+r)}noise3d(t,e,n){let i,r,a,o;const c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),u=Math.floor(n+c),f=1/6,x=(h+d+u)*f,p=h-x,m=d-x,y=u-x,b=t-p,g=e-m,v=n-y;let w,E,T,M,S,_;b>=g?g>=v?(w=1,E=0,T=0,M=1,S=1,_=0):b>=v?(w=1,E=0,T=0,M=1,S=0,_=1):(w=0,E=0,T=1,M=1,S=0,_=1):g<v?(w=0,E=0,T=1,M=0,S=1,_=1):b<v?(w=0,E=1,T=0,M=0,S=1,_=1):(w=0,E=1,T=0,M=1,S=1,_=0);const D=b-w+f,L=g-E+f,P=v-T+f,R=b-M+2*f,U=g-S+2*f,B=v-_+2*f,j=b-1+3*f,W=g-1+3*f,$=v-1+3*f,nt=h&255,mt=d&255,X=u&255,rt=this.perm[nt+this.perm[mt+this.perm[X]]]%12,ht=this.perm[nt+w+this.perm[mt+E+this.perm[X+T]]]%12,H=this.perm[nt+M+this.perm[mt+S+this.perm[X+_]]]%12,et=this.perm[nt+1+this.perm[mt+1+this.perm[X+1]]]%12;let Q=.6-b*b-g*g-v*v;Q<0?i=0:(Q*=Q,i=Q*Q*this.dot3(this.grad3[rt],b,g,v));let st=.6-D*D-L*L-P*P;st<0?r=0:(st*=st,r=st*st*this.dot3(this.grad3[ht],D,L,P));let at=.6-R*R-U*U-B*B;at<0?a=0:(at*=at,a=at*at*this.dot3(this.grad3[H],R,U,B));let tt=.6-j*j-W*W-$*$;return tt<0?o=0:(tt*=tt,o=tt*tt*this.dot3(this.grad3[et],j,W,$)),32*(i+r+a+o)}noise4d(t,e,n,i){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,d,u,f,x;const p=(t+e+n+i)*l,m=Math.floor(t+p),y=Math.floor(e+p),b=Math.floor(n+p),g=Math.floor(i+p),v=(m+y+b+g)*c,w=m-v,E=y-v,T=b-v,M=g-v,S=t-w,_=e-E,D=n-T,L=i-M,P=S>_?32:0,R=S>D?16:0,U=_>D?8:0,B=S>L?4:0,j=_>L?2:0,W=D>L?1:0,$=P+R+U+B+j+W,nt=a[$][0]>=3?1:0,mt=a[$][1]>=3?1:0,X=a[$][2]>=3?1:0,rt=a[$][3]>=3?1:0,ht=a[$][0]>=2?1:0,H=a[$][1]>=2?1:0,et=a[$][2]>=2?1:0,Q=a[$][3]>=2?1:0,st=a[$][0]>=1?1:0,at=a[$][1]>=1?1:0,tt=a[$][2]>=1?1:0,Mt=a[$][3]>=1?1:0,Y=S-nt+c,ct=_-mt+c,gt=D-X+c,bt=L-rt+c,ft=S-ht+2*c,Rt=_-H+2*c,Ct=D-et+2*c,Dt=L-Q+2*c,Wt=S-st+3*c,zt=_-at+3*c,z=D-tt+3*c,C=L-Mt+3*c,k=S-1+4*c,F=_-1+4*c,V=D-1+4*c,K=L-1+4*c,J=m&255,A=y&255,N=b&255,ut=g&255,xt=o[J+o[A+o[N+o[ut]]]]%32,wt=o[J+nt+o[A+mt+o[N+X+o[ut+rt]]]]%32,Et=o[J+ht+o[A+H+o[N+et+o[ut+Q]]]]%32,At=o[J+st+o[A+at+o[N+tt+o[ut+Mt]]]]%32,kt=o[J+1+o[A+1+o[N+1+o[ut+1]]]]%32;let Ut=.6-S*S-_*_-D*D-L*L;Ut<0?h=0:(Ut*=Ut,h=Ut*Ut*this.dot4(r[xt],S,_,D,L));let Xt=.6-Y*Y-ct*ct-gt*gt-bt*bt;Xt<0?d=0:(Xt*=Xt,d=Xt*Xt*this.dot4(r[wt],Y,ct,gt,bt));let G=.6-ft*ft-Rt*Rt-Ct*Ct-Dt*Dt;G<0?u=0:(G*=G,u=G*G*this.dot4(r[Et],ft,Rt,Ct,Dt));let it=.6-Wt*Wt-zt*zt-z*z-C*C;it<0?f=0:(it*=it,f=it*it*this.dot4(r[At],Wt,zt,z,C));let pt=.6-k*k-F*F-V*V-K*K;return pt<0?x=0:(pt*=pt,x=pt*pt*this.dot4(r[kt],k,F,V,K)),27*(h+d+u+f+x)}}const hr={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new dt},cameraProjectionMatrix:{value:new ne},cameraInverseProjectionMatrix:{value:new ne},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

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

		}`},ur={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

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

		}`},dr={uniforms:{tDiffuse:{value:null},resolution:{value:new dt}},vertexShader:`varying vec2 vUv;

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

		}`},Lo={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class En extends gx{constructor(t,e,n,i){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=e,this.scene=t,this.kernelRadius=8,this.kernelSize=32,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=new Map,this.generateSampleKernel(),this.generateRandomKernelRotations();const r=new dh;r.format=di,r.type=li,this.beautyRenderTarget=new Je(this.width,this.height),this.normalRenderTarget=new Je(this.width,this.height,{minFilter:pe,magFilter:pe,depthTexture:r}),this.ssaoRenderTarget=new Je(this.width,this.height),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new Ze({defines:Object.assign({},hr.defines),uniforms:ps.clone(hr.uniforms),vertexShader:hr.vertexShader,fragmentShader:hr.fragmentShader,blending:Ee}),this.ssaoMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new ex,this.normalMaterial.blending=Ee,this.blurMaterial=new Ze({defines:Object.assign({},dr.defines),uniforms:ps.clone(dr.uniforms),vertexShader:dr.vertexShader,fragmentShader:dr.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new Ze({defines:Object.assign({},ur.defines),uniforms:ps.clone(ur.uniforms),vertexShader:ur.vertexShader,fragmentShader:ur.fragmentShader,blending:Ee}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ze({uniforms:ps.clone(Lo.uniforms),vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ua,blendDst:yr,blendEquation:Tn,blendSrcAlpha:Vc,blendDstAlpha:yr,blendEquationAlpha:Tn}),this.fsQuad=new Eh(null),this.originalClearColor=new $t}dispose(){this.beautyRenderTarget.dispose(),this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(t,e){switch(t.capabilities.isWebGL2===!1&&(this.noiseTexture.format=jc),t.setRenderTarget(this.beautyRenderTarget),t.clear(),t.render(this.scene,this.camera),this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this.renderPass(t,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(t,this.blurMaterial,this.blurRenderTarget),this.output){case En.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=Ee,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case En.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Ee,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case En.OUTPUT.Beauty:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=Ee,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case En.OUTPUT.Depth:this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case En.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ee,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case En.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.beautyRenderTarget.texture,this.copyMaterial.blending=Ee,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=ha,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}renderPass(t,e,n,i,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,e,n,i,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,r=e.clearAlpha||r,i!=null&&(t.setClearColor(i),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,e){this.width=t,this.height=e,this.beautyRenderTarget.setSize(t,e),this.ssaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.blurRenderTarget.setSize(t,e),this.ssaoMaterial.uniforms.resolution.value.set(t,e),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(t,e)}generateSampleKernel(){const t=this.kernelSize,e=this.kernel;for(let n=0;n<t;n++){const i=new O;i.x=Math.random()*2-1,i.y=Math.random()*2-1,i.z=Math.random(),i.normalize();let r=n/t;r=pd.lerp(.1,1,r*r),i.multiplyScalar(r),e.push(i)}}generateRandomKernelRotations(){const n=new vx,i=4*4,r=new Float32Array(i);for(let a=0;a<i;a++){const o=Math.random()*2-1,l=Math.random()*2-1,c=0;r[a]=n.noise3d(o,l,c)}this.noiseTexture=new M0(r,4,4,qc,Hn),this.noiseTexture.wrapS=jn,this.noiseTexture.wrapT=jn,this.noiseTexture.needsUpdate=!0}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){const i=e.get(n);n.visible=i}),e.clear()}}En.OUTPUT={Default:0,SSAO:1,Blur:2,Beauty:3,Depth:4,Normal:5};let Vt=Math.random;function _x(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const en={planks:1101,siding:1102,plaster:1103,ground:1104,concrete:1105,woodBoards:1106,tile:1107,plankBump:1108,plankRough:1109,cloth:1110,grain:1111},xc=1/(8*.303);class oi{constructor(t){Nt(this,"lib",{});Nt(this,"sidingTex");Nt(this,"sidingMats",new Map);Nt(this,"custom",new Map);Nt(this,"plankTex");Nt(this,"plasterBump");Nt(this,"tileTex");Nt(this,"plankBump");Nt(this,"plankRough");Nt(this,"clothBump");Nt(this,"grainTex");Nt(this,"variantMats",new Map);Nt(this,"photo",null);Nt(this,"plankMats",new Set);Nt(this,"tileMats",new Set);Nt(this,"defaults",new Map);this.renderer=t;const e=oi.std;this.plankTex=this.canvasTex(1024,1024,yx,en.planks),this.plankTex.repeat.set(xc,xc),this.plankBump=this.linearTex(1024,1024,Mx,en.plankBump),this.plankRough=this.linearTex(512,512,bx,en.plankRough),this.clothBump=this.linearTex(512,512,wx,en.cloth),this.clothBump.repeat.set(2.2,2.2),this.grainTex=this.canvasTex(256,1024,Sx,en.grain),this.loadPhotoTextures(),this.sidingTex=this.canvasTex(64,8,Tx,en.siding);const n=this.plasterBump=this.noiseTex(256,110,150,40,en.plaster);this.tileTex=this.canvasTex(256,256,Ex,en.tile),n.encoding=pn,n.repeat.set(3,3);const i=this.noiseTex(256,218,255,120,en.ground);i.repeat.set(20,20);const r=this.noiseTex(256,228,255,80,en.concrete);r.repeat.set(2,2);const a=this.canvasTex(256,256,Ax,en.woodBoards);Object.assign(this.lib,{ext:e(13882835),lining:e(15987180,{roughness:.92,envMapIntensity:.4,bumpMap:this.clothBump,bumpScale:.0012}),floor:this.floorMaterial(12556908,.42),tread:e(11766108,{roughness:.6,map:this.plankTex}),ceil:e(16184817,{roughness:.95}),roof:e(3948097,{roughness:.6}),found:e(9342860,{map:r}),glass:new Wi({color:10468556,transparent:!0,opacity:.22,roughness:.02,metalness:.25,envMapIntensity:2.2,depthWrite:!1}),frame:e(14606301,{roughness:.5}),frosted:new Wi({color:13622752,transparent:!0,opacity:.45,roughness:.55,metalness:.1,depthWrite:!1}),door:e(6965812,{roughness:.55,map:this.grainTex}),steel:e(3026995,{roughness:.45,metalness:.3}),flatSteel:e(2303015,{roughness:.45,metalness:.35}),white:e(16053490,{roughness:.3}),lamp:new zs({color:16774884}),rug:e(12169635,{roughness:1}),cushion:e(9211782),wood:e(11569762,{roughness:.7}),woodExt:e(16777215,{map:a,roughness:.75}),fabric:e(11117722),bed:e(15921386),black:e(1908256,{roughness:.4}),tile:e(14210768,{roughness:.35}),alu:e(13224909,{roughness:.4,metalness:.4}),concrete:e(11119270,{roughness:.95,map:r}),grass:e(9085548,{roughness:1,map:i}),gravel:e(11770746,{roughness:1,map:i}),asphalt:e(4540493,{roughness:.95,map:i}),road:e(5593181,{roughness:.95,map:i}),leaf:e(6984783),trunk:e(7032633),stainless:e(9409173,{roughness:.25,metalness:.6})})}floorMaterial(t,e){const n=new tx({color:t,map:this.plankTex,bumpMap:this.plankBump,bumpScale:.0016,roughnessMap:this.plankRough,roughness:Math.min(1,e*1.25),clearcoat:.35,clearcoatRoughness:.22,envMapIntensity:.75});return this.plankMats.add(n),this.photo&&this.usePhotoWood(n),n}loadPhotoTextures(){const t=new ox,e="./textures/",n=(i,r)=>t.loadAsync(e+i).then(a=>(a.wrapS=a.wrapT=jn,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),a.encoding=r?Jt:pn,a));Promise.all([n("tex-wood-color.jpg",!0),n("tex-wood-normal.jpg",!1),n("tex-wood-rough.jpg",!1),n("tex-plaster-normal.jpg",!1),n("tex-tile-color.jpg",!0),n("tex-tile-normal.jpg",!1),n("tex-tile-rough.jpg",!1)]).then(([i,r,a,o,l,c,h])=>{i.repeat.set(1/3.6,1/3.6),o.repeat.set(1/1.2,1/1.2),l.repeat.set(1,1),this.photo={woodColor:i,woodNormal:r,woodRough:a,plasterNormal:o,tileColor:l,tileNormal:c,tileRough:h},this.plankMats.forEach(d=>this.usePhotoWood(d)),this.tileMats.forEach(d=>this.usePhotoTile(d)),this.usePhotoTile(this.lib.tile),this.usePhotoWall(this.lib.lining)}).catch(i=>console.warn("写真の質感を読み込めなかったので、計算で作った模様を使います",i))}usePhotoWood(t){const e=this.photo;Object.assign(t,{map:e.woodColor,normalMap:e.woodNormal,roughnessMap:e.woodRough,bumpMap:null}),t.normalScale.set(.6,.6),t.needsUpdate=!0}usePhotoTile(t){const e=this.photo;Object.assign(t,{map:e.tileColor,normalMap:e.tileNormal,roughnessMap:e.tileRough,bumpMap:null}),t.normalScale.set(.8,.8),t.needsUpdate=!0}usePhotoWall(t){!t.bumpMap&&!t.normalMap||(Object.assign(t,{normalMap:this.photo.plasterNormal,bumpMap:null}),t.normalScale.set(.18,.18),t.needsUpdate=!0)}static std(t,e={}){return new Wi(Object.assign({color:t,roughness:.85,metalness:0,envMapIntensity:.3},e))}get(t,e="white"){if(t==null)return this.lib[e];if(typeof t=="string"){const r=this.lib[t];return r||console.warn("未登録の材質:",t),r??this.lib[e]}const n=JSON.stringify(t);let i=this.custom.get(n);return i||(i=oi.std(t.color,{roughness:t.roughness??.85,metalness:t.metalness??0,side:t.side==="double"?Cn:Nn}),this.custom.set(n,i)),i}siding(t){const e=Math.round(t*20)/20;let n=this.sidingMats.get(e);if(!n){const i=this.sidingTex.clone();i.needsUpdate=!0,i.repeat.set(Math.max(1,e/.42),1),n=oi.std(this.lib.ext.color.getHex(),{map:i,bumpMap:i,bumpScale:.012,roughness:.55}),this.sidingMats.set(e,n)}return n}sidingWorld(){let t=this.sidingMats.get(-1);if(!t){const e=this.sidingTex.clone();e.needsUpdate=!0,e.wrapS=e.wrapT=jn,e.repeat.set(1/.42,1),t=oi.std(this.lib.ext.color.getHex(),{map:e,bumpMap:e,bumpScale:.012,roughness:.55}),this.sidingMats.set(-1,t)}return t}setRoofColor(t){this.lib.roof.color.set(t)}setExteriorColor(t){this.lib.ext.color.set(t),this.sidingMats.forEach(e=>e.color.set(t))}variantMaterial(t,e){let n=this.variantMats.get(t);return n||(n=e.pattern==="planks"?this.floorMaterial(Po(e.color).getHex(),e.roughness??.45):oi.std(Po(e.color).getHex(),{roughness:e.roughness??.6,envMapIntensity:.5}),this.dress(n,e),this.variantMats.set(t,n)),n}resetLibrary(){for(const[t,e]of this.defaults){const n=this.lib[t];n.color.setHex(e.color),n.roughness=e.roughness,n.bumpMap=e.bumpMap,n.map=e.map,n.needsUpdate=!0}}applyToLibrary(t,e){const n=this.lib[t];this.defaults.has(t)||this.defaults.set(t,{color:n.color.getHex(),roughness:n.roughness,bumpMap:n.bumpMap,map:n.map}),n.color.copy(Po(e.color)),n.roughness=e.roughness??n.roughness,t==="lining"&&(n.bumpMap=e.pattern==="cloth"?this.clothBump:null,n.bumpScale=.0012,n.normalMap=null,this.photo&&e.pattern==="cloth"&&this.usePhotoWall(n)),t==="door"&&(n.map=e.pattern==="woodgrain"?this.grainTex:null),n.needsUpdate=!0}dress(t,e){if(e.pattern!=="planks")if(e.pattern==="tile"){const[n,i]=e.size??[.3,.3],r=this.tileTex.clone();r.needsUpdate=!0,r.repeat.set(1/n,1/i),t.map=r,t.bumpMap=r,t.bumpScale=.002,this.tileMats.add(t),this.photo&&this.usePhotoTile(t)}else e.pattern==="cloth"?(t.bumpMap=this.clothBump,t.bumpScale=.0012):e.pattern==="woodgrain"&&(t.map=this.grainTex)}setFloorColor(t){this.lib.floor.color.set(t)}canvasTex(t,e,n,i){const r=document.createElement("canvas");r.width=t,r.height=e,Vt=_x(i),n(r.getContext("2d"),t,e),Vt=Math.random;const a=new Ir(r);return a.wrapS=a.wrapT=jn,a.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),a.encoding=Jt,a}linearTex(t,e,n,i){const r=this.canvasTex(t,e,n,i);return r.encoding=pn,r}noiseTex(t,e,n,i,r){return this.canvasTex(t,t,(a,o,l)=>{const c=a.createImageData(o,l);for(let h=0;h<o*l;h++){const d=e+Vt()*(n-e);c.data[h*4]=c.data[h*4+1]=c.data[h*4+2]=d,c.data[h*4+3]=255}a.putImageData(c,0,0);for(let h=0;h<i;h++){const d=Vt()*o,u=Vt()*l,f=8+Vt()*o/6,x=Vt()<.5,p=a.createRadialGradient(d,u,0,d,u,f);p.addColorStop(0,x?"rgba(0,0,0,.06)":"rgba(255,255,255,.06)"),p.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=p,a.fillRect(d-f,u-f,f*2,f*2)}},r)}}function yx(s){for(let n=0;n<8;n++){let i=-(n*346%800);for(;i<1024;){const r=520+(n*194+i)%360,a=196+Math.floor(Vt()*44);s.fillStyle=`rgb(${a},${a},${a})`,s.fillRect(i,n*128,r,128);for(let o=0;o<26;o++){const l=n*128+4+Vt()*120,c=.03+Vt()*.07;s.strokeStyle=`rgba(60,40,20,${c})`,s.lineWidth=.6+Vt()*1.6,s.beginPath(),s.moveTo(i,l);for(let h=0;h<=r;h+=40)s.lineTo(i+h,l+Math.sin((h+o*37)/(60+o*3))*2.2);s.stroke()}s.fillStyle="rgba(0,0,0,.2)",s.fillRect(i,n*128,3,128),i+=r}s.fillStyle="rgba(0,0,0,.22)",s.fillRect(0,n*128,1024,3)}}function Po(s){return new $t(s).convertSRGBToLinear()}function Th(s){for(let n=0;n<8;n++){let i=-(n*346%800);for(;i<1024;){const r=520+(n*194+i)%360;s(i,n*128,r,n),i+=r}}}function Mx(s){s.fillStyle="rgb(200,200,200)",s.fillRect(0,0,1024,1024),Th((t,e,n)=>{for(let i=0;i<18;i++){const r=e+6+Vt()*116;s.strokeStyle=`rgba(0,0,0,${.05+Vt()*.08})`,s.lineWidth=.8+Vt()*1.5,s.beginPath(),s.moveTo(t,r);for(let a=0;a<=n;a+=40)s.lineTo(t+a,r+Math.sin((a+i*41)/(55+i*4))*2);s.stroke()}s.fillStyle="rgb(70,70,70)",s.fillRect(t,e,3,128),s.fillRect(t,e,n,3)})}function bx(s,t,e){const n=t/1024;s.scale(n,n),Th((i,r,a)=>{const o=175+Math.floor(Vt()*55);s.fillStyle=`rgb(${o},${o},${o})`,s.fillRect(i,r,a,128);for(let l=0;l<10;l++)s.fillStyle=`rgba(255,255,255,${.04+Vt()*.06})`,s.fillRect(i,r+Vt()*128,a,1+Vt()*2)})}function wx(s,t,e){s.fillStyle="rgb(128,128,128)",s.fillRect(0,0,t,e);for(let n=0;n<9e3;n++){const i=Vt()*t,r=Vt()*e,a=2+Vt()*6,o=Vt()*Math.PI;s.strokeStyle=Vt()<.5?`rgba(255,255,255,${.08+Vt()*.1})`:`rgba(0,0,0,${.08+Vt()*.1})`,s.lineWidth=1,s.beginPath(),s.moveTo(i,r),s.lineTo(i+Math.cos(o)*a,r+Math.sin(o)*a),s.stroke()}}function Sx(s,t,e){s.fillStyle="rgb(225,225,225)",s.fillRect(0,0,t,e);for(let n=0;n<70;n++){const i=Vt()*t,r=2+Vt()*6,a=80+Vt()*160;s.strokeStyle=`rgba(60,40,25,${.05+Vt()*.12})`,s.lineWidth=.6+Vt()*2.2,s.beginPath();for(let o=0;o<=e;o+=16)s.lineTo(i+Math.sin(o/a+n)*r,o);s.stroke()}}function Ex(s,t,e){const n=236+Math.floor(Vt()*10);s.fillStyle=`rgb(${n},${n},${n})`,s.fillRect(0,0,t,e);for(let i=0;i<300;i++)s.fillStyle=`rgba(0,0,0,${.015+Vt()*.02})`,s.fillRect(Vt()*t,Vt()*e,2+Vt()*6,2+Vt()*6);s.fillStyle="rgba(90,85,78,.55)",s.fillRect(0,0,t,4),s.fillRect(0,0,4,e)}function Tx(s,t,e){s.fillStyle="#fff",s.fillRect(0,0,t,e),s.fillStyle="rgba(0,0,0,.22)",s.fillRect(0,0,3,e),s.fillStyle="rgba(255,255,255,1)",s.fillRect(3,0,2,e),s.fillStyle="rgba(0,0,0,.05)",s.fillRect(32,0,1,e)}function Ax(s){for(let t=0;t<8;t++){const e=120+Math.floor(Vt()*40);s.fillStyle=`rgb(${e+60},${e+20},${e-20})`,s.fillRect(0,t*32,256,32),s.fillStyle="rgba(0,0,0,.25)",s.fillRect(0,t*32,256,2),s.fillStyle="rgba(0,0,0,.06)";for(let n=0;n<6;n++)s.fillRect(0,t*32+5+n*4+Vt()*3,256,1)}}class Cx{constructor(t,e){Nt(this,"root",new Pn);Nt(this,"layers",new Map);Nt(this,"labelGroups",new Map);Nt(this,"elev",new Map);this.model=t,this.M=e,t.levels.forEach(n=>this.elev.set(n.id,n.elevation)),t.layers.forEach(n=>this.layer(n.id))}build(){var e,n,i,r,a;const t=this.model;return t.slabs.forEach(o=>this.slab(o)),t.walls.forEach(o=>this.wall(o)),(e=t.profileWalls)==null||e.forEach(o=>this.profileWall(o)),(n=t.stairs)==null||n.forEach(o=>this.flight(o)),(i=t.rails)==null||i.forEach(o=>this.rail(o)),(r=t.primitives)==null||r.forEach(o=>this.primitive(o)),(a=t.lights)==null||a.forEach(o=>{const l=new Sh(o.color??16769728,o.intensity,o.distance??8,o.decay??1.8);l.position.set(o.at[0],this.y(o.level)+o.at[1],o.at[2]),(o.layer?this.layer(o.layer):this.root).add(l)}),this.makeLabels(),this}makeLabels(){this.labelGroups.forEach(t=>t.clear());for(const t of this.model.rooms){const e=this.model.levels.find(i=>i.id===t.level);if(!e)continue;let n=this.labelGroups.get(t.level);n||(n=new Pn,n.visible=!1,this.labelGroups.set(t.level,n),this.root.add(n)),t.name&&n.add(Rx(t.name,t.sub??"",t.label[0],t.label[1],e.elevation+2.6,t.labelSize??1.2))}}layer(t){let e=this.layers.get(t);return e||(e=new Pn,e.name=t,this.layers.set(t,e),this.root.add(e)),e}y(t){return t?this.elev.get(t)??0:0}mesh(t,e,n,i=!0){const r=new te(e,n);return r.castShadow=i,r.receiveShadow=!0,t.add(r),r}boxR(t,e,n,i,r,a,o,l,c=!0){const h=this.mesh(t,new zn(Math.abs(n-e),Math.abs(r-i),Math.abs(o-a)),l,c);return h.position.set((e+n)/2,(i+r)/2,(a+o)/2),h}plate(t,e,n,i,r,a){const o=new O(...e),l=new O(...n),c=l.clone().sub(o),h=c.length();c.normalize();const d=new O(c.x,0,c.z).normalize(),u=new O(-d.z,0,d.x),f=new O().crossVectors(u,c).normalize(),x=this.mesh(t,new zn(h,i,r),a);return x.quaternion.setFromRotationMatrix(new ne().makeBasis(c,f,u)),x.position.copy(o.add(l).multiplyScalar(.5).sub(f.multiplyScalar(i/2))),x}slab(t){const e=Px(t.polygon,t.holes),n=new bs(e,{depth:t.thickness,bevelEnabled:!1});n.rotateX(-Math.PI/2);const i=this.mesh(this.layer(t.layer),n,this.M.get(t.material));i.position.y=this.y(t.level)+t.y,t.tag&&(i.userData={tag:t.tag,tagLabel:t.tagLabel??t.tag})}wallFrame(t,e,n,i){const r=n[0]-e[0],a=n[1]-e[1],o=new Pn;return o.position.set(e[0],i,e[1]),o.rotation.y=-Math.atan2(a,r),this.layer(t).add(o),{g:o,L:Math.hypot(r,a)}}wall(t){const e=this.y(t.level)+(t.base??0),{g:n,L:i}=this.wallFrame(t.layer,t.a,t.b,e),r=t.thickness,a=t.height,o=t.inside??0,l=t.liningHeight??a,c=t.kind==="ext",h=this.M.sidingWorld(),d=w=>t.material?this.M.get(t.material):c?h:this.M.lib.lining,u=t.b[0]-t.a[0],f=t.b[1]-t.a[1],x=Math.hypot(u,f)||1,p=Math.abs(u)>=Math.abs(f),m=t.extendEnds??c?r/2:0,y=(w,E,T,M,S,_,D)=>{const L=new zn(T,M,S);if(D===this.M.lib.lining&&Lx(L,T,M,S),D===h){const R=L.attributes.position,U=L.attributes.uv;for(let B=0;B<R.count;B++){const j=w+R.getX(B),W=p?t.a[0]+u/x*j:t.a[1]+f/x*j;U.setXY(B,W,e+E+M/2+R.getY(B))}U.needsUpdate=!0}const P=this.mesh(n,L,D);return P.position.set(w,E+M/2,_),P},b=(w,E,T,M)=>{if(E-w<.002||M<.002)return;const S=(w+E)/2,_=E-w;if(y(S,T,_,M,r,0,d()),o){const D=Math.min(M,l-T);D>.002&&y(S,T,_,D,.012,o*(r/2+.006),this.M.lib.lining)}},g=(t.openings??[]).slice().sort((w,E)=>w.from-E.from);let v=-m;for(const w of g){b(v,w.from,0,a),w.sill>0&&b(w.from,w.to,0,w.sill),w.type==="arch"?this.archHead(n,w,a,r,t.material):b(w.from,w.to,w.head,a-w.head);const E=(w.from+w.to)/2,T=w.to-w.from,M=Math.max(0,w.sill),S=w.head-M;w.type==="window"?this.windowShape(y,w,E,M,T,S,r,o):w.type==="door"&&this.doorShape(y,w,M,T,S,r),v=w.to}b(v,i+m,0,a)}windowShape(t,e,n,i,r,a,o,l){const c=t(n,i,r,a,.02,0,this.M.lib.glass);c.castShadow=!1;const h=.05,d=o*.55,u=this.M.lib.frame,f=e.style??"";t(n,i,r,h,d,0,u),t(n,i+a-h,r,h,d,0,u),t(e.from+h/2,i,h,a,d,0,u),t(e.to-h/2,i,h,a,d,0,u),(e.bars??[]).forEach(m=>t(n,m,r,.05,d,0,u));const x=.035,p=(m,y,b)=>{const g=(m+y)/2,v=y-m;t(g,i+h,v-2*h,x,.03,.02,u),t(g,i+a-h-x,v-2*h,x,.03,.02,u),t(m+h+x/2,i+h,x,a-2*h,.03,.02,u),t(y-h-x/2,i+h,x,a-2*h,.03,.02,u);const w=b?e.hinge==="p2"?m+h+.06:y-h-.06:g,E=b?i+Math.min(a/2,1)-.06:i+h+.02;t(w,E,b?.02:.12,b?.12:.02,.03,l?l*.05:.05,this.M.lib.stainless)};f==="window_fix"||(f==="window_vertical"||f==="window_horizontal"?p(e.from,e.to,f==="window_vertical"):f==="window_vertical_fix"&&e.split!=null&&e.split>e.from+.15&&e.split<e.to-.15?(t(e.split,i,.045,a,d,0,u),e.hinge==="p2"?p(e.split,e.to,!0):p(e.from,e.split,!0)):f==="window_vertical_fix"||f==="window_horizontal_fix"?f==="window_vertical_fix"?t(e.from+r/3,i,.045,a,d,0,u):t(n,i+a/3,r,.045,d,0,u):r>.6&&(t(n-.02,i,x,a,.025,.012,u),t(n+.02,i,x,a,.025,-.012,u))),l&&t(n,i-.02,r+.06,.03,o+.08,-l*.04,u)}glassDoor(t,e,n,i,r){var f;const a=(e.from+e.to)/2,o=r-.01,l=.035,c=this.M.lib.alu,h=.035,d=t(a,n+l,i-2*l,o-2*l,.012,0,this.M.lib.frosted);d.castShadow=!1,t(a,n,i,l,h,0,c),t(a,n+o-l,i,l,h,0,c),t(e.from+l/2,n,l,o,h,0,c),t(e.to-l/2,n,l,o,h,0,c),(f=e.style)!=null&&f.startsWith("folding")&&t(a,n,l*.7,o,h,0,c);const u=e.hinge==="p2"?e.from+.09:e.to-.09;for(const x of[h/2+.015,-.0325])t(u,n+.85,.02,.3,.015,x,this.M.lib.stainless)}doorShape(t,e,n,i,r,a){if(e.glass)return this.glassDoor(t,e,n,i,r);const o=e.style??"swing",l=this.M.get(e.material,"door"),c=this.M.lib.stainless,h=this.M.lib.black,d=r-.01,u=.04,f=e.hinge!=="p2",x=y=>{for(const b of[u/2+.02,-.04])t(y,n+.95,.12,.02,.02,b,c)},p=(y,b)=>t(y,n+.75,.025,.3,.012,b,h),m=(y,b,g)=>{const v=(i-.02+g*(y-1))/y;for(let w=0;w<y;w++){const E=e.from+.01+w*(v-g),T=(w%2===0?1:-1)*b;t(E+v/2,n,v,d,u,T,l),p(w%2===0?E+v-.08:E+.08,T+(T>=0?u/2+.006:-.026000000000000002))}};if(o==="double_swing"||o==="parent_child"||o==="entrance_parent_child"){const y=o==="double_swing"?.5:.65,b=e.from+.01+(i-.02)*(f?y:1-y);t((e.from+.01+b)/2,n,b-e.from-.015,d,u,0,l),t((b+e.to-.01)/2,n,e.to-.01-b-.005,d,u,0,l),x(b-.08),x(b+.08)}else if(o==="sliding_in_wall"||o==="sliding_outset"){const y=o==="sliding_outset"?a/2+u/2+.01:0;t(e.from+i/2,n,i-.02,d,u,y,l),p(f?e.to-.08:e.from+.08,y+u/2+.006),p(f?e.to-.08:e.from+.08,y-u/2-.006)}else if(o==="sliding_2"||o==="sliding_double")m(2,.022,.03);else if(o==="sliding_3")m(3,.022,.03);else if(o.startsWith("folding")){const y=Number(o.split("_")[1])||2,b=(i-.02)/y;for(let g=0;g<y;g++)t(e.from+.01+b*(g+.5),n,b-.006,d,u,g%2*.012,l);t(f?e.to-.06:e.from+.06,n+.9,.02,.15,.02,u/2+.02,c)}else t(e.from+i/2,n,i-.02,d,o.startsWith("entrance")?.06:u,0,l),x(f?e.to-.08:e.from+.08)}archHead(t,e,n,i,r){const a=Math.min(e.radius??.25,(e.to-e.from)/2,e.head),o=new wr([new dt(e.from,e.head-a),new dt(e.from,n),new dt(e.to,n),new dt(e.to,e.head-a)]);o.absarc(e.to-a,e.head-a,a,0,Math.PI/2,!1),o.lineTo(e.from+a,e.head),o.absarc(e.from+a,e.head-a,a,Math.PI/2,Math.PI,!1);const l=new bs(o,{depth:i,bevelEnabled:!1,curveSegments:16}),c=this.mesh(t,l,r?this.M.get(r):this.M.lib.lining);c.position.z=-i/2}profileWall(t){const{g:e}=this.wallFrame(t.layer,t.a,t.b,this.y(t.level)+(t.base??0)),n=new wr(t.profile.map(([a,o])=>new dt(a,o))),i=new bs(n,{depth:t.thickness,bevelEnabled:!1}),r=this.mesh(e,i,t.material?this.M.get(t.material):this.M.lib.lining);r.position.z=-t.thickness/2}flight(t){const e=this.layer(t.layer),n=this.y(t.level)+t.bottom,i=(t.end-t.start)/t.treads,r=Math.sign(i),a=t.dir.endsWith("x"),o=t.treadThickness??.035,l=t.nosing??.02,c=this.M.get(t.treadMaterial,"tread"),[h,d]=t.across,u=(y,b,g)=>a?[y,b,g]:[g,b,y],f=(y,b,g,v)=>{const[w,E]=[Math.min(y,b),Math.max(y,b)];a?this.boxR(e,w,E,g,v,h,d,c):this.boxR(e,h,d,g,v,w,E,c)};for(let y=1;y<=t.treads;y++){const b=n+t.rise*y;f(t.start+i*(y-1)-r*l,t.start+i*y,b-o,b)}const x=y=>n+t.rise*(y-t.start)/i,p=t.start-r*(t.stringerStartExtend??0),m=t.end+r*(t.stringerEndExtend??0);(t.stringers??[]).forEach(y=>this.plate(e,u(p,x(p)+.03,y),u(m,x(m)+.03,y),.24,.012,this.M.lib.flatSteel))}rail(t){const e=this.layer(t.layer),n=this.y(t.level),i=t.height??.85,r=t.pitch??.11,a=new O(t.from[0],n+t.from[1],t.from[2]),o=new O(t.to[0],n+t.to[1],t.to[2]),l=this.M.lib.flatSteel;this.plate(e,[a.x,a.y+i,a.z],[o.x,o.y+i,o.z],.012,.04,l);const c=Math.hypot(o.x-a.x,o.z-a.z),h=Math.max(1,Math.round(c/r));for(let d=0;d<=h;d++){const u=a.clone().lerp(o,d/h);this.boxR(e,u.x-.006,u.x+.006,u.y,u.y+i,u.z-.006,u.z+.006,l)}}primitive(t){const e=this.layer(t.layer),n="level"in t?this.y(t.level):0;switch(t.type){case"box":{const[i,r,a,o,l,c]=t.box,h=t.material==="siding"?this.M.siding(Math.max(Math.abs(r-i),Math.abs(c-l))):this.M.get(t.material);this.boxR(e,i,r,n+a,n+o,l,c,h,t.shadow??!0);break}case"cylinder":{this.mesh(e,new Ls(t.radius,t.radius,t.height,40),this.M.get(t.material)).position.set(t.at[0],n+t.at[1],t.at[2]);break}case"cone":{this.mesh(e,new Ea(t.radius,t.height,28,1,t.open??!1),this.M.get(t.material),!1).position.set(t.at[0],n+t.at[1],t.at[2]);break}case"sphere":{const i=this.mesh(e,new Ca(t.radius,16,12),this.M.get(t.material),!1);i.position.set(t.at[0],n+t.at[1],t.at[2]),t.tag&&(i.userData.tag=t.tag);break}case"downlight":{this.mesh(e,new Ls(.055,.055,.012,20),this.M.lib.lamp,!1).position.set(t.at[0],n+t.at[1]-.006,t.at[2]);break}case"tree":{const[i,r]=t.at,a=t.scale;this.boxR(e,i-.06*a,i+.06*a,0,2.2*a,r-.06*a,r+.06*a,this.M.lib.trunk),this.mesh(e,new Aa(.9*a,1),this.M.lib.leaf).position.set(i,2.7*a,r);break}case"plate":this.plate(e,[t.from[0],n+t.from[1],t.from[2]],[t.to[0],n+t.to[1],t.to[2]],t.thickness,t.width,this.M.get(t.material));break;case"mesh":{const i=new Ne;i.setAttribute("position",new oe(t.triangles.flatMap(([a,o,l])=>[a,n+o,l]),3)),t.uv&&i.setAttribute("uv",new oe(t.triangles.flatMap(([a,o,l])=>[t.uv==="x"?a:l,n+o]),2)),i.computeVertexNormals();const r=this.mesh(e,i,t.material==="siding"?this.M.sidingWorld():this.M.get(t.material),!1);r.receiveShadow=!0;break}}}}function Lx(s,t,e,n){const i=s.attributes.uv,r=[[n,e],[n,e],[t,n],[t,n],[t,e],[t,e]];for(let a=0;a<6;a++)for(let o=0;o<4;o++){const l=a*4+o;i.setXY(l,i.getX(l)*r[a][0],i.getY(l)*r[a][1])}i.needsUpdate=!0}function Px(s,t=[]){const e=new wr(s.map(n=>new dt(n[0],-n[1])));return t.forEach(n=>e.holes.push(new Xo(n.map(i=>new dt(i[0],-i[1]))))),e}function Rx(s,t,e,n,i,r){const a=document.createElement("canvas");a.width=512,a.height=256;const o=a.getContext("2d");o.textAlign="center",o.textBaseline="middle";const l='700 84px "Zen Kaku Gothic New", "Hiragino Sans", sans-serif',c='500 54px "IBM Plex Mono", monospace';o.font=l;const h=o.measureText(s).width;o.font=c;const d=t?o.measureText(t).width:0,u=Math.min(500,Math.max(h,d)+60),f=t?200:130;o.fillStyle="rgba(255,255,255,.88)",o.beginPath(),o.roundRect?o.roundRect((512-u)/2,(256-f)/2,u,f,20):o.rect((512-u)/2,(256-f)/2,u,f),o.fill(),o.fillStyle="#2a2824",o.font=l,o.fillText(s,256,t?100:128),t&&(o.font=c,o.fillStyle="#5b2a22",o.fillText(t,256,172));const x=new Ir(a);x.encoding=Jt,x.anisotropy=8;const p=new te(new Rr(r,r/2),new zs({map:x,transparent:!0,depthWrite:!1}));return p.rotation.x=-Math.PI/2,p.position.set(e,i,n),p.renderOrder=5,p}function Dx(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ne;let c=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let x=0;x<f.count;++x)d.push(f.getX(x)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=vc(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let p=0;p<a[h].length;++p)f.push(a[h][p][u]);const x=vc(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeBufferGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function vc(s){let t,e,n,i=0;for(let o=0;o<s.length;++o){const l=s[o];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeBufferAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;i+=l.array.length}const r=new t(i);let a=0;for(let o=0;o<s.length;++o)r.set(s[o].array,a),a+=s[o].array.length;return new Te(r,e,n)}function x_(s,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let a=0;const o=Object.keys(s.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let m=0,y=o.length;m<y;m++){const b=o[m],g=s.attributes[b];l[b]=new Te(new g.array.constructor(g.count*g.itemSize),g.itemSize,g.normalized);const v=s.morphAttributes[b];v&&(c[b]=new Te(new v.array.constructor(v.count*v.itemSize),v.itemSize,v.normalized))}const f=Math.log10(1/t),x=Math.pow(10,f);for(let m=0;m<r;m++){const y=n?n.getX(m):m;let b="";for(let g=0,v=o.length;g<v;g++){const w=o[g],E=s.getAttribute(w),T=E.itemSize;for(let M=0;M<T;M++)b+=`${~~(E[d[M]](y)*x)},`}if(b in e)h.push(e[b]);else{for(let g=0,v=o.length;g<v;g++){const w=o[g],E=s.getAttribute(w),T=s.morphAttributes[w],M=E.itemSize,S=l[w],_=c[w];for(let D=0;D<M;D++){const L=d[D],P=u[D];if(S[P](a,E[L](y)),T)for(let R=0,U=T.length;R<U;R++)_[R][P](a,T[R][L](y))}}e[b]=a,h.push(a),a++}}const p=s.clone();for(const m in s.attributes){const y=l[m];if(p.setAttribute(m,new Te(y.array.slice(0,a*y.itemSize),y.itemSize,y.normalized)),m in c)for(let b=0;b<c[m].length;b++){const g=c[m][b];p.morphAttributes[m][b]=new Te(g.array.slice(0,a*g.itemSize),g.itemSize,g.normalized)}}return p.setIndex(h),p}function Ix(s,t=new Set){var i;s.updateMatrixWorld(!0);let e=0,n=0;for(const r of[...s.children]){if(t.has(r))continue;const a=r.matrixWorld.clone().invert(),o=new Map;r.traverse(l=>{const c=l;if(!c.isMesh||(e++,Object.keys(c.userData).length||Array.isArray(c.material)||!c.visible||t.has(c.parent)))return;const h=c.geometry,d=c.material;if(Object.keys(h.morphAttributes).length)return;const u=[d.uuid,c.castShadow,c.receiveShadow,c.renderOrder,Object.keys(h.attributes).sort().join(",")].join("|"),f=o.get(u)??[];f.push(c),o.set(u,f)});for(const l of o.values()){if(l.length<2)continue;const c=l.map(u=>{const f=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();return f.applyMatrix4(a.clone().multiply(u.matrixWorld)),f.clearGroups(),f}),h=Dx(c,!1);if(c.forEach(u=>u.dispose()),!h)continue;const d=new te(h,l[0].material);d.castShadow=l[0].castShadow,d.receiveShadow=l[0].receiveShadow,d.renderOrder=l[0].renderOrder,d.name="merged";for(const u of l)(i=u.parent)==null||i.remove(u),u.geometry.dispose();r.add(d)}}return s.traverse(r=>r.isMesh?n++:0),{before:e,after:n}}var Fc;class zx{constructor(t){Nt(this,"renderer");Nt(this,"scene",new fh);Nt(this,"camera",new We(45,1,.08,120));Nt(this,"controls");Nt(this,"materials");Nt(this,"builder");Nt(this,"model");Nt(this,"onViewChange");Nt(this,"anim",null);Nt(this,"ready",!1);Nt(this,"hq");Nt(this,"last",performance.now());Nt(this,"reduce",((Fc=window.matchMedia)==null?void 0:Fc.call(window,"(prefers-reduced-motion: reduce)").matches)??!1);Nt(this,"sun");Nt(this,"walking",!1);Nt(this,"issueMarkers",!0);Nt(this,"keys",new Set);Nt(this,"ray",new uc);Nt(this,"override",null);Nt(this,"ssao",null);Nt(this,"aoTarget",null);Nt(this,"aoQuad",null);Nt(this,"pinGroup",new Pn);Nt(this,"dirty",2);Nt(this,"aoPending",!1);Nt(this,"lastDraw",0);Nt(this,"rising",null);Nt(this,"mergeInfo",{before:0,after:0});this.host=t;const e=Math.min(window.innerWidth,window.innerHeight)<600;this.hq=!e;const n=this.renderer=new ya({antialias:!0});n.shadowMap.enabled=!0,n.shadowMap.type=ca,n.outputEncoding=Jt,n.toneMapping=Wc,n.toneMappingExposure=.86,t.prepend(n.domElement),this.scene.background=Nx();try{const r=new Wo(n);this.scene.environment=r.fromScene(new mx,.04).texture}catch{}this.scene.fog=new Ma(14673900,35,95),this.scene.add(new ax(15266040,9075816,.32));const i=this.sun=new hx(16773596,1.35);i.position.set(-6,22,18),i.target.position.set(3.5,0,5),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),n.shadowMap.autoUpdate=!1,n.domElement.addEventListener("pointerdown",()=>this.rising&&this.finishAnimation(),{capture:!0}),Object.assign(i.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:70}),i.shadow.bias=-8e-4,i.shadow.normalBias=.015,this.scene.add(i,i.target),this.controls=new px(this.camera,n.domElement),this.controls.enableDamping=!1,this.controls.addEventListener("change",()=>this.invalidate()),this.materials=new oi(n),this.scene.add(this.pinGroup),this.setupAO(),this.setupWalk(n.domElement),new ResizeObserver(()=>this.resize()).observe(t),this.applyQuality(),requestAnimationFrame(r=>this.loop(r))}load(t){var e;this.rising=null,this.builder&&(this.scene.remove(this.builder.root),this.builder.root.traverse(n=>{var i;return(i=n.geometry)==null?void 0:i.dispose()})),this.model=t,this.builder=new Cx(t,this.materials).build(),this.mergeInfo=Ix(this.builder.root,new Set(this.builder.labelGroups.values())),this.scene.add(this.builder.root),this.updateShadows(),(e=document.fonts)==null||e.ready.then(()=>{var n;return(n=this.builder)==null?void 0:n.makeLabels()}),this.showIssueMarkers(this.issueMarkers),this.fitSun(),this.ready=!1,t.views[0]&&this.setView(t.views[0].id)}rebuild(t,e){const n=this.camera.position.clone(),i=this.controls.target.clone();this.load(t),this.ready=!1,e&&this.setView(e),this.camera.position.copy(n),this.controls.target.copy(i),this.controls.update(),this.invalidate()}rise(t=1.4){if(!this.builder||this.walking||this.reduce)return;this.finishAnimation();const e=this.camera.position.clone(),n=this.controls.target,i=e.distanceTo(n)*1.15,r=new O(n.x,n.y+i,n.z+i*.04);this.rising={t:0,length:t,from:r,to:e},this.builder.root.scale.y=.001,this.camera.position.copy(r),this.controls.update(),this.invalidate()}stepRise(t){const e=this.rising;if(!e||!this.builder)return!1;e.t=Math.min(1,e.t+t/e.length);const n=e.t<.5?4*e.t**3:1-Math.pow(-2*e.t+2,3)/2;return this.builder.root.scale.y=Math.max(.001,n),this.camera.position.lerpVectors(e.from,e.to,n),this.renderer.shadowMap.needsUpdate=!0,e.t>=1&&(this.rising=null),!0}setView(t){var a,o;const e=(a=this.model)==null?void 0:a.views.find(l=>l.id===t);if(!e||!this.builder)return;this.rising&&this.finishAnimation(),this.builder.layers.forEach((l,c)=>l.visible=!(e.hide??[]).includes(c)),this.updateShadows(),this.builder.labelGroups.forEach((l,c)=>l.visible=e.labels===c);const n=new O(...e.pos);let i;const r=this.controls;if(this.walking=!!e.look,e.look){const l=new O(...e.look).sub(n).normalize();i=n.clone().add(l.multiplyScalar(.01)),Object.assign(r,{enableZoom:!1,enablePan:!1,rotateSpeed:-.35,minDistance:0,maxDistance:1/0,minPolarAngle:.15,maxPolarAngle:Math.PI-.15}),this.camera.fov=68}else i=new O(...e.target??[0,0,0]),Object.assign(r,{enableZoom:!0,enablePan:!0,rotateSpeed:.9,minDistance:3,maxDistance:60,minPolarAngle:0,maxPolarAngle:Math.PI/2+.05}),this.camera.fov=45;this.camera.updateProjectionMatrix(),this.reduce||!this.ready?(this.camera.position.copy(n),r.target.copy(i),this.ready=!0,this.anim=null):this.anim={t:0,p0:this.camera.position.clone(),t0:r.target.clone(),p1:n,t1:i},(o=this.onViewChange)==null||o.call(this,e)}get highQuality(){return this.hq}set highQuality(t){this.hq=t,this.applyQuality()}invalidate(t=2){this.dirty=Math.max(this.dirty,t)}updateShadows(){this.renderer.shadowMap.needsUpdate=!0,this.invalidate()}applyQuality(){const t=window.devicePixelRatio||1;this.renderer.setPixelRatio(this.hq?Math.min(t,2):Math.min(t,1)),this.resize(),this.updateShadows()}resize(){const t=this.host.clientWidth,e=this.host.clientHeight;if(!(!t||!e)){if(this.renderer.setSize(t,e,!1),this.ssao){const n=this.renderer.getPixelRatio(),i=Math.round(t*n),r=Math.round(e*n);this.ssao.setSize(i,r),this.ssao.beautyRenderTarget.setSize(1,1),this.aoTarget.setSize(i,r)}this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.invalidate()}}snapshot(t=1200,e=800,n="image/jpeg"){const i=this.renderer,r=new dt;i.getSize(r);const a=i.getPixelRatio();i.setPixelRatio(1),i.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.controls.update(),i.render(this.scene,this.camera);const o=i.domElement.toDataURL(n,.9);return i.setPixelRatio(a),i.setSize(r.x,r.y,!1),this.camera.aspect=r.x/r.y,this.camera.updateProjectionMatrix(),o}finishAnimation(){this.rising&&this.builder&&(this.builder.root.scale.y=1,this.camera.position.copy(this.rising.to),this.rising=null,this.controls.update(),this.updateShadows(),this.invalidate()),this.anim&&(this.camera.position.copy(this.anim.p1),this.controls.target.copy(this.anim.t1),this.anim=null)}setRenderOverride(t){this.override=t,this.invalidate()}loop(t){if(this.override){this.last=t,this.override(),requestAnimationFrame(l=>this.loop(l));return}const e=Math.min(.1,(t-this.last)/1e3);this.last=t;const n=this.anim;if(n){n.t=Math.min(1,n.t+e/.35);const l=n.t<.5?2*n.t*n.t:1-Math.pow(-2*n.t+2,2)/2;this.camera.position.lerpVectors(n.p0,n.p1,l),this.controls.target.lerpVectors(n.t0,n.t1,l),n.t>=1&&(this.anim=null)}const i=this.stepRise(e),r=this.walking&&!n?this.walkStep(e):!1,a=this.controls.update(),o=!!n||i||r||a;o||this.dirty>0?(this.renderer.render(this.scene,this.camera),this.hq&&this.ssao&&!o?this.renderAO():this.hq&&this.ssao&&(this.aoPending=!0),this.dirty>0&&this.dirty--,this.lastDraw=t):(this.aoPending||t-this.lastDraw>1e3)&&(this.renderer.render(this.scene,this.camera),this.hq&&this.ssao&&this.renderAO(),this.aoPending=!1,this.lastDraw=t),requestAnimationFrame(l=>this.loop(l))}setupAO(){try{const t=this.renderer;if(!t.capabilities.isWebGL2)return;const e=t.getSize(new dt),n=Math.max(1,e.x),i=Math.max(1,e.y),r=new En(this.scene,this.camera,n,i);Object.assign(r,{kernelRadius:.45,minDistance:4e-4,maxDistance:.012,output:2}),r.beautyRenderTarget.setSize(1,1),this.ssao=r,this.aoTarget=new Je(n,i),this.aoQuad=new Eh(new Ze({uniforms:{tAO:{value:this.aoTarget.texture},strength:{value:.85}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:["uniform sampler2D tAO;","uniform float strength;","varying vec2 vUv;","void main() {","  float ao = texture2D(tAO, vUv).r;","  gl_FragColor = vec4(vec3(mix(1.0, ao, strength)), 1.0);","}"].join(`
`),blending:ha,blendEquation:Tn,blendSrc:ua,blendDst:yr,depthTest:!1,depthWrite:!1,toneMapped:!1}))}catch(t){console.warn("部屋の隅の陰（SSAO）が使えないため、通常の描き方にします",t),this.ssao=null}}renderAO(){const t=this.renderer;this.ssao.render(t,this.aoTarget,this.aoTarget,0,!1),t.setRenderTarget(null);const n=t.autoClear;t.autoClear=!1,this.aoQuad.render(t),t.autoClear=n}applyAt(t,e,n,i,r){if(!this.builder)return{ok:!1,reason:"間取りが開かれていません"};const a=this.hitAt(t,e);if(!a)return{ok:!1,reason:"建物の上に落としてください"};const o=a.object,l=this.materials.lib;if(n==="floor"||n==="wetFloor"){const c=o.userData.tag;return c!=null&&c.startsWith("floor:")?(this.applyToTarget(c,i,r),{ok:!0,target:c,label:`${o.userData.tagLabel} の床`}):{ok:!1,reason:"床材は、部屋の床の上に落としてください"}}return n==="wallcloth"?o.material!==l.lining?{ok:!1,reason:"クロスは、室内の壁に落としてください"}:(this.applyToTarget("house:wallcloth",i,r),{ok:!0,target:"house:wallcloth",label:"家全体のクロス"}):n==="door"?o.material!==l.door?{ok:!1,reason:"建具は、室内のドアに落としてください"}:(this.applyToTarget("house:door",i,r),{ok:!0,target:"house:door",label:"家全体の室内建具"}):{ok:!1,reason:"この建材は、まだ 3D に当てられません（形の置き換えと一緒に、あとの段階で対応）"}}applyToTarget(t,e,n){var i;if(this.invalidate(),t.startsWith("floor:")){const r=this.materials.variantMaterial(e,n);(i=this.builder)==null||i.root.traverse(a=>{if(a.userData.tag!==t)return;const o=a;a.userData.origMat||(a.userData.origMat=o.material),o.material=r})}else t==="house:wallcloth"?this.materials.applyToLibrary("lining",n):t==="house:door"&&this.materials.applyToLibrary("door",n)}pickPoint(t,e){var o;const n=this.hitAt(t,e,!0);if(!n)return null;const i=n.point;let r=(o=n.object.userData.tag)!=null&&o.startsWith("floor:")?String(n.object.userData.tagLabel):"";if(!r&&this.builder){const l=this.ray.ray.direction.clone().multiplyScalar(-.15),h=new uc(i.clone().add(l).add(new O(0,.05,0)),new O(0,-1,0),0,4).intersectObject(this.builder.root,!0).find(d=>{var u;return((u=d.object.userData.tag)==null?void 0:u.startsWith("floor:"))&&Ro(d.object)});h&&(r=String(h.object.userData.tagLabel))}const a=l=>Math.round(l*1e3)/1e3;return{at:[a(i.x),a(i.y),a(i.z)],place:r}}cameraState(t){const e=n=>Math.round(n*1e3)/1e3;return{pos:this.camera.position.toArray().map(e),target:this.controls.target.toArray().map(e),fov:this.camera.fov,viewId:t}}flyTo(t){t.viewId&&this.setView(t.viewId),this.finishAnimation(),this.camera.fov=t.fov,this.camera.updateProjectionMatrix(),this.anim={t:0,p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:new O(...t.pos),t1:new O(...t.target)},this.reduce&&this.finishAnimation()}setPins(t,e){this.invalidate(),this.pinGroup.children.forEach(n=>{var i;return(i=n.material.map)==null||i.dispose(),n.material.dispose()}),this.pinGroup.clear();for(const n of t){const i=new y0(new ph({map:kx(n.no,n.done,n.id===e),depthTest:!1,depthWrite:!1,sizeAttenuation:!1,transparent:!0}));i.position.set(...n.at);const r=n.id===e?.085:.065;i.scale.set(r,r,1),i.center.set(.5,0),i.renderOrder=10,i.userData.pinId=n.id,this.pinGroup.add(i)}}pinAt(t,e){this.setRay(t,e);const n=this.ray.intersectObjects(this.pinGroup.children,!1)[0];return n?String(n.object.userData.pinId):null}setRay(t,e){const n=this.renderer.domElement.getBoundingClientRect();this.camera.updateMatrixWorld(),this.ray.setFromCamera(new dt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),this.camera)}hitAt(t,e,n=!1){return this.builder?(this.setRay(t,e),this.ray.intersectObject(this.builder.root,!0).find(i=>{const r=i.object,a=r.material;return!r.isMesh||!Ro(r)?!1:a.transparent?n&&a.type!=="MeshBasicMaterial":!0})??null):null}showIssueMarkers(t){var e;this.issueMarkers=t,this.updateShadows(),(e=this.builder)==null||e.root.traverse(n=>{n.userData.tag==="issue"&&(n.visible=t)})}findFloorTarget(t){var n;let e=null;return(n=this.builder)==null||n.root.traverse(i=>{!e&&i.userData.tagLabel===t&&String(i.userData.tag).startsWith("floor:")&&(e=i.userData.tag)}),e}floorLabel(t){var n;let e="";return(n=this.builder)==null||n.root.traverse(i=>{!e&&i.userData.tag===t&&(e=String(i.userData.tagLabel??""))}),e}hasTarget(t){var n;if(t.startsWith("house:"))return!0;let e=!1;return(n=this.builder)==null||n.root.traverse(i=>e||(e=i.userData.tag===t)),e}resetMaterials(){var t;this.invalidate(),(t=this.builder)==null||t.root.traverse(e=>{e.userData.origMat&&(e.material=e.userData.origMat,delete e.userData.origMat)}),this.materials.resetLibrary()}setupWalk(t){const e=()=>{var r;return/INPUT|TEXTAREA|SELECT/.test(((r=document.activeElement)==null?void 0:r.tagName)??"")};window.addEventListener("keydown",r=>{if(!this.walking||e())return;const a=r.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(a)&&(this.keys.add(a),r.preventDefault())}),window.addEventListener("keyup",r=>this.keys.delete(r.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear()),t.addEventListener("dblclick",r=>this.walkTo(r.clientX,r.clientY));let n=null,i=null;t.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&(i={x:r.clientX,y:r.clientY,t:r.timeStamp})}),t.addEventListener("pointerup",r=>{if(r.pointerType!=="touch"||!i)return;const a=Math.hypot(r.clientX-i.x,r.clientY-i.y)<10&&r.timeStamp-i.t<300;i=null,a&&(n&&r.timeStamp-n.t<350&&Math.hypot(r.clientX-n.x,r.clientY-n.y)<40?(n=null,this.walkTo(r.clientX,r.clientY)):n={x:r.clientX,y:r.clientY,t:r.timeStamp})})}walkTo(t,e){if(!this.walking||!this.builder)return;const n=this.renderer.domElement,i=n.getBoundingClientRect();this.camera.updateMatrixWorld(),this.ray.setFromCamera(new dt((t-i.left)/i.width*2-1,-((e-i.top)/i.height)*2+1),this.camera);const r=this.ray.intersectObject(this.builder.root,!0).find(l=>{var c;return l.object.visible&&(((c=l.face)==null?void 0:c.normal.y)??0)>.5&&Ro(l.object)});if(!r)return;const a=this.controls.target.clone().sub(this.camera.position),o=new O(r.point.x,r.point.y+1.5,r.point.z);this.anim={t:0,p0:this.camera.position.clone(),t0:this.controls.target.clone(),p1:o,t1:o.clone().add(a)}}press(t,e){e&&this.walking?this.keys.add(t):this.keys.delete(t)}get isWalking(){return this.walking}walkStep(t){if(!this.keys.size)return!1;const e=this.keys,n=(e.has("w")||e.has("arrowup")?1:0)-(e.has("s")||e.has("arrowdown")?1:0),i=(e.has("d")?1:0)-(e.has("a")?1:0),r=(e.has("arrowleft")?1:0)-(e.has("arrowright")?1:0),a=this.camera.position,o=this.controls.target,l=o.clone().sub(a);r&&(l.applyAxisAngle(new O(0,1,0),r*t*1.4),o.copy(a).add(l));const c=new O(l.x,0,l.z).normalize(),h=new O(-c.z,0,c.x),d=c.multiplyScalar(n).add(h.multiplyScalar(i));return d.lengthSq()===0?!!r:(d.normalize().multiplyScalar(1.4*t),a.add(d),o.add(d),!0)}fitSun(){if(!this.builder)return;const t=new Ji;if(this.builder.layers.forEach((i,r)=>r!=="site"&&t.expandByObject(i)),t.isEmpty())return;const e=t.getCenter(new O),n=t.getSize(new O).length()/2+2;this.sun.target.position.copy(e),this.sun.position.copy(e).add(new O(-.45,1,.75).normalize().multiplyScalar(n*2.2)),Object.assign(this.sun.shadow.camera,{left:-n,right:n,top:n,bottom:-n,near:.5,far:n*4.5}),this.sun.shadow.camera.updateProjectionMatrix()}}function kx(s,t,e){const n=document.createElement("canvas");n.width=128,n.height=128;const i=n.getContext("2d"),r=t?"#8f8b84":e?"#b0321f":"#d8432f";i.fillStyle=r,i.beginPath(),i.moveTo(52,98),i.lineTo(76,98),i.lineTo(64,126),i.closePath(),i.fill(),i.beginPath(),i.arc(64,56,46,0,Math.PI*2),i.fill(),i.lineWidth=7,i.strokeStyle="#ffffff",i.stroke(),i.fillStyle="#ffffff",i.font='700 50px "IBM Plex Mono", ui-monospace, monospace',i.textAlign="center",i.textBaseline="middle",i.fillText(t?"✓":String(s),64,58);const a=new Ir(n);return a.encoding=Jt,a}function Ro(s){for(let t=s;t;t=t.parent)if(!t.visible)return!1;return!0}function Nx(){const s=document.createElement("canvas");s.width=4,s.height=256;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#9fbfd9"),e.addColorStop(.55,"#d6e3ec"),e.addColorStop(1,"#eef1ef"),t.fillStyle=e,t.fillRect(0,0,4,256);const n=new Ir(s);return n.encoding=Jt,n}const Ah={firstFloorHeight:.5,storyHeight:2.9,ceiling:2.4,doorHead:2,entranceDoorHead:2.33,openingHead:2,windowHead:2,windowHeight:1.1,sweepWindowMin:1.8,wainscotHeight:1.1,hangingDrop:.4,parapetHeight:1.1,extThickness:.15,intThickness:.11,lowConfidence:.6},Ox={exterior:{thickness:160,render:!0},interior:{thickness:130,render:!0},koshikabe:{thickness:130,render:!0},sagari:{thickness:130,render:!0},opening:{thickness:0,render:!1},kamachi:{thickness:100,render:!0}},_c={inner:65,outer:95},$i={jo:1.6562,tsubo:3.3124};function Fx(s){const t=/^\d{3}(\d{2})/.exec(s??"");if(!t)return null;const e=Number(t[1]);return e<18?e*100+70:e*100+30}function Ch(s){const t=/^(\d{3})(\d{2})/.exec(s??"");return t?{width:Number(t[1])*10,height:Number(t[2])*100}:null}class Ux{constructor(){Nt(this,"counts",new Map)}add(t,e=1){this.counts.set(t,(this.counts.get(t)??0)+e)}list(){return[...this.counts].map(([t,e])=>`${t}（${e} 件）`)}}const Bx={kitchen:850,vanity:800,toilet:400,slop_sink:600,fridge:1800,cupboard:2e3,genkan_tall:2400,genkan_low:900,counter:850,shelf:2e3,washer:1e3,dining:700,desk:700,tvboard:450,sofa3:800,sofa2:800,bed_s:450,bed_sd:450,bed_d:450},yc=900,Mc=550,si={pitch:4,eaveMm:600,thickness:.18,aboveCeiling:.55,wallOuter:.095},Zo={grid:910,railInset:95,railHeight:.8},v_={scale:100,pen:{wallMin:.15,face:[.17,.3],sash:[.136,.16],markMin:.12,treadMax:.07},wall:{thickness:[90,130],grid:227.5,snap:35,joinGap:170,reach:140,minLength:150,groupMin:1500,clusterGap:800,floorMin:1e4},opening:{min:350,markLength:[280,650],entranceMin:900,wideSliding:1200,entranceNear:2500},windowNote:{widthTolerance:120,distance:3e3},doorNote:{distance:500},room:{minArea:12e5,domaLevel:-200,joTolerance:.5},stair:{tread:[750,1e3],pitch:[190,290]},slant:{minAngle:4,angle:1.5,length:[600,5e3],face:[35,75],cover:.4,end:150},maxPages:6,bed:{penMin:.05,gap:65,long:[1750,2350],short:[700,1850],edge:60,pillow:650},fixture:{penMax:.1,join:3,wallHalf:65,burner:[110,320],kitchenLong:[1500,3600],kitchenShort:[550,1250],sink:[280,1100],tubMin:450,toiletLong:[500,950],toiletShort:[300,650],basinLong:[350,950],basinShort:[250,650],basinGap:450,counterGap:15,counterWidth:[450,2300],counterDepth:[350,800]},porch:{depth:1365,side:455,step:300,minDepth:600,maxDepth:3e3,maxSide:2275,overlap:300}},Rn={slab:.3,capHeight:.05,capOver:.05,probe:.2,step:.1,ductWidth:.25,ductEnd:.45,ductMinArea:10},bc=.01,ds={drop:.03,tile:.02},fe={kitchen:.85,tub:.55,tubRim:.08,toiletSeat:.42,toiletTank:.8,vanity:.8,mirror:[1,1.8],bed:.45,headboard:.8,futon:.12},Er="flatroof",ye=s=>Math.round(s*1e4)/1e4;function Lh([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,c]=e[r];o>t!=c>t&&s<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function Ph(s,t){const e=Math.max(1,Math.ceil(s/Rn.step)),n=[];for(let i=0;i<e;i++){const r=s*i/e,a=s*(i+1)/e;if(!t((r+a)/2))continue;const o=n[n.length-1];o&&r-o[1]<1e-6?o[1]=a:n.push([r,a])}return n}function Gx(s,t,e,n){return s.filter(i=>i.level===t&&i.kind==="ext").flatMap(i=>{const r=(i.base??0)+i.height,a=i.b[0]-i.a[0],o=i.b[1]-i.a[1],l=Math.hypot(a,o),c=Math.abs(o)<.001;if(r<e+Rn.slab||!c&&Math.abs(a)>.001||l<.05)return[];const h=[a/l,o/l],d=[-h[1],h[0]],u=x=>[-.2,Rn.probe].every(p=>!n.some(m=>Lh([i.a[0]+h[0]*x+d[0]*p,i.a[1]+h[1]*x+d[1]*p],m))),f=(i.thickness+Rn.capOver)/2;return Ph(l,u).map(([x,p])=>{const m=x<1e-6?-f:x,y=p>l-1e-6?l+f:p,b=c?[i.a[0]+h[0]*m,i.a[0]+h[0]*y]:[i.a[0]-f,i.a[0]+f],g=c?[i.a[1]-f,i.a[1]+f]:[i.a[1]+h[1]*m,i.a[1]+h[1]*y];return{type:"box",layer:"roof",level:t,tag:Er,material:"roof",box:[ye(Math.min(...b)),ye(Math.max(...b)),ye(r-.01),ye(r+Rn.capHeight),ye(Math.min(...g)),ye(Math.max(...g))]}})})}function Vx(s,t){const e=s.filter(m=>m.level===t&&m.material==="roof"),n=e.flatMap(m=>m.polygon);if(!n.length)return[];const i=n.map(m=>m[0]),r=n.map(m=>m[1]),a=Math.min(...i),o=Math.max(...i),l=Math.min(...r),c=Math.max(...r);if((o-a)*(c-l)<Rn.ductMinArea)return[];const h=o-a>=c-l,d=h?(l+c)/2:(a+o)/2,u=(h?a:l)+Rn.ductEnd,f=(h?o-a:c-l)-Rn.ductEnd*2,x=Math.max(...e.map(m=>m.y+m.thickness));return Ph(f,m=>e.some(y=>Lh(h?[u+m,d]:[d,u+m],y.polygon))).map(([m,y])=>{const b=Rn.ductWidth/2;return{type:"box",layer:"roof",level:t,tag:Er,material:"flatSteel",shadow:!1,box:h?[ye(u+m),ye(u+y),ye(x),ye(x+.006),ye(d-b),ye(d+b)]:[ye(d-b),ye(d+b),ye(x),ye(x+.006),ye(u+m),ye(u+y)]}})}function ks(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[r,a]=s[(e+1)%s.length];t+=n*a-r*i}return t/2}function wc(s){const t=ks(s);if(Math.abs(t)<1e-9){const i=s.length||1;return[s.reduce((r,a)=>r+a[0],0)/i,s.reduce((r,a)=>r+a[1],0)/i]}let e=0,n=0;for(let i=0;i<s.length;i++){const[r,a]=s[i],[o,l]=s[(i+1)%s.length],c=r*l-o*a;e+=(r+o)*c,n+=(a+l)*c}return[e/(6*t),n/(6*t)]}function qn([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,c]=e[r];o>t!=c>t&&s<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}const yt=s=>Math.round(s*1e4)/1e4;function Hx(s){const t=[...s.levels].sort((g,v)=>g.elevation-v.elevation),e=t[t.length-1],n=[],i=[],r=[],a=[],o=[],l=[],c=g=>s.rooms.filter(v=>v.level===g&&v.polygon.length>=3),h=g=>t[g+1];t.forEach((g,v)=>{const w=h(v),E=c(g.id);for(const T of E){const M=T.polygon.map(([P,R])=>[yt(P),yt(R)]);if(r.push({level:g.id,name:T.name,sub:qx(T),label:wc(T.polygon).map(yt),labelSize:Yx(T),polygon:M,floorOffset:T.floorOffset,ceiling:T.ceiling}),T.void)continue;const S=T.floorOffset;v===0?n.push({layer:g.id,level:g.id,polygon:M,y:-g.elevation,thickness:yt(g.elevation+S-.03),material:"found"}):n.push({layer:g.id,level:g.id,polygon:M,y:yt(S-.4),thickness:.37,material:"ceil"}),n.push({layer:g.id,level:g.id,polygon:M,y:yt(S-.03),thickness:.03,material:Zx(T.name)?"tile":"floor",tag:`floor:${T.id}`,tagLabel:`${g.name} ${T.name}`});const[_,D]=wc(T.polygon),L=T.ceiling??g.ceiling;a.push({layer:g.id,level:g.id,at:[yt(_),yt(S+L-.25),yt(D)],intensity:.3,distance:7,decay:1.8}),o.push({type:"downlight",layer:g.id,level:g.id,at:[yt(_),yt(S+L),yt(D)]})}for(const T of E){const M=T.polygon.map(([P,R])=>[yt(P),yt(R)]),S=T.void?g.ceiling:T.ceiling??g.ceiling,_=T.floorOffset+S,{covered:D,open:L}=$x(M,w?c(w.id).map(P=>P.polygon):[]);if(!T.void)for(const P of D)n.push({layer:"roof",level:g.id,polygon:P,y:yt(_),thickness:.02,material:"ceil"});for(const P of L)n.push({layer:"roof",level:g.id,polygon:P,y:yt(_),thickness:.3,material:"ceil"}),n.push({layer:"roof",level:g.id,polygon:P,y:yt(_+.3),thickness:.02,material:"roof"})}for(const T of s.walls.filter(M=>M.level===g.id)){const M=T.kind==="ext",S=T.base??Math.min(0,...tv(T,E).map(D=>D.floorOffset)),_=(T.height??(M?g===e?g.ceiling+.55:g.height:g.ceiling))-(T.base==null?S:0);i.push({level:g.id,layer:g.id,a:[yt(T.a[0]),yt(T.a[1])],b:[yt(T.b[0]),yt(T.b[1])],thickness:T.thickness,kind:T.kind,...S?{base:yt(S)}:{},height:yt(_),...M?{inside:Qx(T,E),liningHeight:yt((g===e?g.ceiling:g.height)-S)}:{},openings:T.openings.map(D=>({type:D.type,from:yt(D.from),to:yt(D.to),sill:yt(D.sill-S),head:yt(D.head-S),...D.type==="door"&&Kx(T,D,E)?{glass:!0}:{},...D.style?{style:D.style}:{},...D.hinge?{hinge:D.hinge}:{},...D.split!=null?{split:yt(D.split)}:{}}))})}});const d=t[0];for(const g of i){if(g.level!==d.id||g.kind!=="ext")continue;const v=g.base??0,w=yt(d.elevation+v-.001),E=g.b[0]-g.a[0],T=g.b[1]-g.a[1],M=Math.hypot(E,T);if(w<=0||M<.01)continue;const S=g.thickness/2-bc,_=g.thickness/2-bc,D=E/M,L=T/M,P=-L*S,R=D*S,U=[g.a[0]-D*_,g.a[1]-L*_],B=[g.b[0]+D*_,g.b[1]+L*_],j=[[U[0]+P,U[1]+R],[B[0]+P,B[1]+R],[B[0]-P,B[1]-R],[U[0]-P,U[1]-R]].map(([W,$])=>[yt(W),yt($)]);n.push({layer:d.id,level:d.id,polygon:j,y:yt(-d.elevation),thickness:w,material:"found"})}t.forEach((g,v)=>{const w=h(v)?c(h(v).id).map(E=>E.polygon):[];o.push(...Gx(i,g.id,g.ceiling,w))}),e&&o.push(...Vx(n,e.id));const u=ev(s);o.push({type:"box",layer:"site",box:[yt(u.minX-30),yt(u.maxX+30),-.1,0,yt(u.minZ-30),yt(u.maxZ+30)],material:"grass",shadow:!1}),o.push({type:"box",layer:"site",box:[yt(u.minX-2),yt(u.maxX+2),0,.01,yt(u.minZ-2),yt(u.maxZ+2)],material:"gravel",shadow:!1});const f=(u.minX+u.maxX)/2,x=(u.minZ+u.maxZ)/2,p=u.maxX-u.minX,m=u.maxZ-u.minZ,y=Math.max(p,m)*.95+6,b=(e.elevation+e.ceiling)/2;l.push({id:"extSW",label:"南西",group:"exterior",pos:[yt(f-y*.7),4.5,yt(x+y)],target:[yt(f),yt(b),yt(x)]}),l.push({id:"extSE",label:"南東",group:"exterior",pos:[yt(f+y*.8),5.5,yt(x+y)],target:[yt(f),yt(b),yt(x)]}),l.push({id:"extNW",label:"北西",group:"exterior",pos:[yt(f-y*.8),4.5,yt(x-y)],target:[yt(f),yt(b),yt(x)]}),t.forEach((g,v)=>{const w=["roof",...t.slice(v+1).map(E=>E.id)];l.push({id:`plan${g.id}`,label:g.name,group:"plan",pos:[yt(f),yt(g.elevation+Math.max(p,m)*1.7+4),yt(x+m*.35+1)],target:[yt(f),g.elevation,yt(x)],hide:w,labels:g.id})});for(const g of t)for(const v of c(g.id)){if(v.void||Math.abs(ks(v.polygon))<3)continue;const w=g.elevation+v.floorOffset,{stand:E,look:T}=Xx(v.polygon);l.push({id:`int${v.id}`,label:v.name||"部屋",group:"interior",pos:[yt(E[0]),yt(w+1.5),yt(E[1])],look:[yt(T[0]),yt(w+1.1),yt(T[1])]})}return{version:1,meta:{name:s.name,subtitle:"図面をなぞって作成",note:"高さ（床・天井・屋根）は、なぞりデータの階高・天井高・床の上がり下がりから自動で作っています。"},levels:t.map(g=>({id:g.id,name:g.name,elevation:g.elevation,height:g.height,ceiling:g.ceiling})),layers:[...t.map(g=>({id:g.id,name:g.name})),{id:"roof",name:"屋根"},{id:"site",name:"敷地"}],rooms:r,walls:i,slabs:n,primitives:o,lights:a,views:l}}const Sc=.3;function Wx(s,[t,e,n,i]){return[[0,t,1],[0,n,-1],[1,e,1],[1,i,-1]].reduce((a,[o,l,c])=>a.flatMap((h,d)=>{const u=a[(d+1)%a.length],f=(h[o]-l)*c,x=(u[o]-l)*c,p=f>=0?[h]:[];if(f*x<0){const m=f/(f-x);p.push([yt(h[0]+(u[0]-h[0])*m),yt(h[1]+(u[1]-h[1])*m)])}return p}),s)}function $x(s,t){if(!t.length)return{covered:[],open:[s]};const e=s.every((d,u)=>{const f=s[(u+1)%s.length];return Math.abs(d[0]-f[0])<.001||Math.abs(d[1]-f[1])<.001}),n=s.map(d=>d[0]),i=s.map(d=>d[1]),r=(d,u)=>d>Math.min(...u)&&d<Math.max(...u),a=(d,u)=>[...new Set([...u,...t.flatMap(f=>f.map(x=>yt(x[d]))).filter(f=>r(f,u))])].sort((f,x)=>f-x),o=a(0,n),l=a(1,i),c={covered:[],open:[]},h={covered:0,open:0};for(let d=0;d+1<l.length;d++){let u=null;const f=()=>{u&&c[u.kind].push([[u.x0,l[d]],[u.x1,l[d]],[u.x1,l[d+1]],[u.x0,l[d+1]]]),u=null};for(let x=0;x+1<o.length;x++){const p=[(o[x]+o[x+1])/2,(l[d]+l[d+1])/2];if(!e){const y=Wx(s,[o[x],l[d],o[x+1],l[d+1]]),b=y.length>=3?Math.abs(ks(y)):0;if(b<1e-4)continue;const g=[y.reduce((w,E)=>w+E[0],0)/y.length,y.reduce((w,E)=>w+E[1],0)/y.length],v=t.some(w=>qn(g,w))?"covered":"open";h[v]+=b,c[v].push(y);continue}if(!qn(p,s)){f();continue}const m=t.some(y=>qn(p,y))?"covered":"open";h[m]+=(o[x+1]-o[x])*(l[d+1]-l[d]),u&&u.kind===m?u.x1=o[x+1]:(f(),u={kind:m,x0:o[x],x1:o[x+1]})}f()}return h.open<Sc&&h.covered>=h.open?{covered:[s],open:[]}:h.covered<Sc?{covered:[],open:[s]}:c}function Xx(s){const[t,e,n,i]=jx(s),r=Math.min(.45,(n-t)/2),a=Math.min(.45,(i-e)/2);return{stand:[yt(n-r),yt(i-a)],look:[yt(t),yt(e)]}}function jx(s){const t=[...new Set(s.map(o=>yt(o[0])))].sort((o,l)=>o-l),e=[...new Set(s.map(o=>yt(o[1])))].sort((o,l)=>o-l),n=[t[0],e[0],t[t.length-1],e[e.length-1]],i=e.slice(1).map((o,l)=>t.slice(1).map((c,h)=>{const d=(t[h]+c)/2,u=(e[l]+o)/2;return[0,.96].every(f=>[-1,1].every(x=>[-1,1].every(p=>qn([d+(c-t[h])/2*f*x,u+(o-e[l])/2*f*p],s))))}));let r=n,a=0;for(let o=0;o+1<t.length;o++)for(let l=0;l+1<e.length;l++){let c=t.length-1;for(let h=l;h+1<e.length;h++){let d=o;for(;d<c&&i[h][d];)d++;if(c=d,c===o)break;const u=t[c]-t[o],f=e[h+1]-e[l],x=u*f*Math.min(u,f);x>a+1e-9&&(a=x,r=[t[o],e[l],t[c],e[h+1]])}}return r}function qx(s){if(!s.name)return"";const t=[],e=Math.abs(ks(s.polygon));return!s.void&&e>0&&t.push(`${(e/$i.jo).toFixed(1)}帖`),s.floorOffset&&t.push(`${s.floorOffset>0?"+":""}${Math.round(s.floorOffset*1e3)}`),s.ceiling&&t.push(`CH${Math.round(s.ceiling*1e3)}`),t.join(" ")}function Yx(s){const t=Math.abs(ks(s.polygon));return Math.max(.8,Math.min(1.6,Math.sqrt(t)*.45))}const Zx=s=>/浴|ポーチ|玄関|土間/.test(s),Jx=/浴室|ユニットバス|バスルーム|^(UB|BATH)$/;function Kx(s,t,e){const n=s.b[0]-s.a[0],i=s.b[1]-s.a[1],r=Math.hypot(n,i)||1,a=(t.from+t.to)/2,o=s.thickness/2+.15,l=[s.a[0]+n/r*a,s.a[1]+i/r*a];return[1,-1].some(c=>{const h=[l[0]-i/r*o*c,l[1]+n/r*o*c];return e.some(d=>Jx.test(d.name)&&qn(h,d.polygon))})}function Qx(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=[-n/i,e/i],a=[(s.a[0]+s.b[0])/2,(s.a[1]+s.b[1])/2],o=[a[0]+r[0]*.3,a[1]+r[1]*.3];if(t.some(c=>qn(o,c.polygon)))return 1;const l=[a[0]-r[0]*.3,a[1]-r[1]*.3];return t.some(c=>qn(l,c.polygon))?-1:1}function tv(s,t){const e=s.b[0]-s.a[0],n=s.b[1]-s.a[1],i=Math.hypot(e,n)||1,r=[-n/i,e/i],a=new Set;for(const o of[.25,.5,.75]){const l=[s.a[0]+e*o,s.a[1]+n*o];for(const c of[1,-1]){const h=[l[0]+r[0]*(s.thickness/2+.05)*c,l[1]+r[1]*(s.thickness/2+.05)*c];t.filter(d=>!d.void&&qn(h,d.polygon)).forEach(d=>a.add(d))}}return[...a]}function ev(s){const t=[...s.walls.flatMap(i=>[i.a,i.b]),...s.rooms.flatMap(i=>i.polygon)];if(!t.length)return{minX:0,maxX:8,minZ:0,maxZ:8};const e=t.map(i=>i[0]),n=t.map(i=>i[1]);return{minX:Math.min(...e),maxX:Math.max(...e),minZ:Math.min(...n),maxZ:Math.max(...n)}}const Jo=.5,gs=s=>`${Math.round(s[0]/Jo)}_${Math.round(s[1]/Jo)}`;function Do(s,t,e){const n=e[0]-t[0],i=e[1]-t[1],r=n*n+i*i;if(r<1e-9)return null;const a=((s[0]-t[0])*n+(s[1]-t[1])*i)/r;if(a<=1e-6||a>=1-1e-6)return null;const o=t[0]+n*a,l=t[1]+i*a;return Math.hypot(s[0]-o,s[1]-l)<=Jo?a:null}function nv(s,t,e,n){const i=[t[0]-s[0],t[1]-s[1]],r=[n[0]-e[0],n[1]-e[1]],a=i[0]*r[1]-i[1]*r[0];if(Math.abs(a)<1e-9)return null;const o=((e[0]-s[0])*r[1]-(e[1]-s[1])*r[0])/a,l=((e[0]-s[0])*i[1]-(e[1]-s[1])*i[0])/a;return o<=1e-6||o>=1-1e-6||l<=1e-6||l>=1-1e-6?null:[s[0]+i[0]*o,s[1]+i[1]*o]}function iv(s){const t=s.map(()=>[]);s.forEach((i,r)=>{s.forEach((a,o)=>{if(r!==o){for(const l of[a.a,a.b]){const c=Do(l,i.a,i.b);c!==null&&t[r].push({t:c,p:l})}if(r<o){const l=nv(i.a,i.b,a.a,a.b);if(l){const c=Do(l,i.a,i.b),h=Do(l,a.a,a.b);c!==null&&t[r].push({t:c,p:l}),h!==null&&t[o].push({t:h,p:l})}}}})});const e=[],n=new Set;return s.forEach((i,r)=>{const a=[i.a,...t[r].sort((o,l)=>o.t-l.t).map(o=>o.p),i.b];for(let o=0;o+1<a.length;o++){const l=a[o],c=a[o+1];if(gs(l)===gs(c))continue;const h=[gs(l),gs(c)].sort().join("|");n.has(h)||(n.add(h),e.push({a:l,b:c}))}}),e}function sv(s){const t=iv(s),e=new Map,n=new Map,i=l=>{const c=gs(l);return e.has(c)||(e.set(c,l),n.set(c,[])),c};for(const l of t){const c=i(l.a),h=i(l.b);n.get(c).push(h),n.get(h).push(c)}const r=(l,c)=>{const h=e.get(l),d=e.get(c);return Math.atan2(d[1]-h[1],d[0]-h[0])};for(const[l,c]of n)c.sort((h,d)=>r(l,h)-r(l,d));const a=new Set,o=[];for(const[l,c]of n)for(const h of c){if(a.has(`${l}>${h}`))continue;const d=[];let u=l,f=h,x=0;for(;!a.has(`${u}>${f}`)&&x++<1e4;){a.add(`${u}>${f}`),d.push(e.get(u));const p=n.get(f),m=p.indexOf(u),y=p[(m-1+p.length)%p.length];u=f,f=y}d.length>=3&&Ko(d)>1&&o.push(d)}return o}function Ko(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[r,a]=s[(e+1)%s.length];t+=n*a-r*i}return t/2}function rv([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,c]=e[r];o>t!=c>t&&s<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function ov(s,t){const e=[s,[s[0]+7,s[1]+11],[s[0]-11,s[1]-7],[s[0]+11,s[1]-7],[s[0]-7,s[1]+11]];for(const n of e){const i=t.filter(r=>rv(n,r)).sort((r,a)=>Ko(r)-Ko(a));if(i.length)return i[0]}return null}function av(s){const t=[];for(let e=0;e<s.length;e++){const n=s[(e-1+s.length)%s.length],i=s[e],r=s[(e+1)%s.length],a=(i[0]-n[0])*(r[1]-i[1])-(i[1]-n[1])*(r[0]-i[0]);Math.abs(a)>1e-6&&t.push(i)}return t}function lv(s){const t=s;return!t||t.format!=="plan-interchange"||!Array.isArray(t.floors)?!1:"y_up"in t||t.floors.some(e=>(e.walls??[]).some(n=>Array.isArray(n.p1)))}const Io=Ox,Sn=(_c.outer-_c.inner)/2;function cv(s){var r,a,o,l;if(s.y_up===!1)throw new Error("y が下向きの座標には、まだ対応していません");const t=[],e=[],n=s.floors.map((c,h)=>{var M,S;const d=[],u=[],f=[],x=[],p=new Map((c.walls??[]).map(_=>[_.id,_])),m=new Map,y=Math.min(0,...(c.rooms??[]).map(_=>_.floor_level_mm??0));for(const _ of c.walls??[]){if(_.kind==="kamachi"&&y===0)continue;const D=Io[_.kind],L=D??Io.interior;if(!L.render)continue;D||e.push({floor:c.id,message:`知らない壁の種類「${_.kind}」（${_.id}）を内壁として表示`,position:[(_.p1[0]+_.p2[0])/2,(_.p1[1]+_.p2[1])/2]});let P=[..._.p1],R=[..._.p2];if(_.kind==="exterior"&&_.outside){const B=R[0]-P[0],j=R[1]-P[1],W=Math.hypot(B,j)||1,$=_.outside==="right"?[j/W,-B/W]:[-j/W,B/W],nt=[B/W,j/W];P=[P[0]+$[0]*Sn-nt[0]*Sn,P[1]+$[1]*Sn-nt[1]*Sn],R=[R[0]+$[0]*Sn+nt[0]*Sn,R[1]+$[1]*Sn+nt[1]*Sn],m.set(_.id,Sn)}const U=_.kind==="exterior"?"exterior":_.kind==="koshikabe"?"wainscot":"interior";d.push({id:_.id,kind:U,start:P,end:R,thickness:L.thickness,..._.kind==="koshikabe"&&_.height_mm?{heightMm:_.height_mm}:{},..._.kind==="sagari"?{hanging:!0,hangMm:_.drop_mm??null}:{},..._.kind==="kamachi"?{baseMm:y,heightMm:-y}:{}})}for(const _ of c.openings??[]){const D=p.get(_.wall),L=_.type,P=L.startsWith("window")?"window":L==="pass_through"?"opening":"door";if(D&&!((M=Io[D.kind])!=null&&M.render))continue;const R=_.height_mm==null&&P==="window"?Fx(_.code):null,U=_.height_mm??R;u.push({id:_.id,category:P,type:L,wallId:_.wall,offset:_.from_mm+_.width_mm/2+(m.get(_.wall)??0),width:_.width_mm,height:U,sillHeight:_.sill_mm??null,symbol:null,isEntrance:L.startsWith("entrance"),hinge:_.hinge??null,..._.split_mm!=null?{split:_.split_mm+(m.get(_.wall)??0)}:{},...R!=null?{heightSource:"code"}:{}})}const b=(c.walls??[]).map(_=>({a:_.p1,b:_.p2})),g=sv(b);for(const _ of c.rooms??[]){const D=ov(_.seed,g);D||e.push({floor:c.id,message:`部屋「${_.name}」が壁で閉じていない（床を作れない）`,position:_.seed}),f.push({id:`${c.id}-${_.id}`,name:_.name,polygon:D?av(D).map(L=>[Math.round(L[0]),Math.round(L[1])]):null,labelPosition:_.seed,floorLevelMm:_.floor_level_mm??0,ceilingMm:_.ceiling_mm??null})}for(const _ of[...c.fixtures??[],...c.storage??[],...c.furniture??[]]){if(!_.size_mm){e.push({floor:c.id,message:`設備 ${_.id}（${_.kind??_.part??"?"}）は大きさ（size_mm）がないので置けない`,position:_.pos});continue}const[D,L]=_.size_mm;x.push({id:_.id,type:hv(_.kind),position:[_.pos[0],_.pos[1]],size:[D,L],rotation:_.rot_deg??0,height:_.height_mm??null,..._.back?{back:_.back,parts:(_.parts??[]).map(P=>({kind:P.kind,position:P.pos,size:P.size_mm}))}:{}})}const v=[];for(const _ of c.stairs??[]){if(!((S=_.cells)!=null&&S.length)){e.push({floor:c.id,message:`階段 ${_.id} にマスがない（作らない）`});continue}v.push({id:_.id,cells:_.cells,rail:_.rail??null})}const w=(c.roofs??[]).map(_=>({id:_.id,kind:_.kind,points:_.points,pitch:_.pitch??null,eaveMm:_.eave_mm??null,ridge:_.ridge??null,slope:_.slope??null})),E=(c.ceilings??[]).map(_=>({id:_.id,kind:_.kind,points:_.points,heightMm:_.height_mm??null})),T=(c.outdoor??[]).filter(_=>{var D;return(_.kind==="porch"||_.kind==="step")&&(((D=_.points)==null?void 0:D.length)??0)>=3}).map(_=>({kind:_.kind,points:_.points}));return{id:c.id,level:h+1,levelMm:c.level_mm??null,floorHeightMm:c.floor_height_mm??null,walls:d,openings:u,rooms:f,fixtures:x,stairs:v,roofs:w,ceilings:E,outdoor:T}});return{pi:{format:"plan-interchange",version:s.version,units:"mm",source:{tool:((r=s.meta)==null?void 0:r.created_by)??"jw-auto-plan",cad:"walkinhome",stage:s.stage??"detected",title:((a=s.meta)==null?void 0:a.title)??null,projectId:((o=s.meta)==null?void 0:o.project_id)??null},glToFlMm:((l=s.meta)==null?void 0:l.gl_to_fl_mm)??null,floors:n,warnings:[...s.warnings??[],...e,...t.map(c=>{const h=/^([^：]+)：(.*)$/.exec(c);return h?{floor:h[1],message:h[2]}:{message:c}})]},notes:t}}function hv(s){return s?/kitchen/i.test(s)?"kitchen":/^ub$|unit_?bath|^bath/i.test(s)?"unit_bath":/toilet|^wc$/i.test(s)?"toilet":/slop/i.test(s)?"slop_sink":/^washer$/i.test(s)?"washer":/vanity|wash|sink/i.test(s)?"vanity":s:"other"}const nn=s=>Math.round(s*1e4)/1e4;function uv(s,t,e){const n=(g,v)=>{const[w,E]=e(g),T=v[0]/2e3,M=v[1]/2e3;return[w-T,w+T,E-M,E+M]},i=n(s.position,s.size),r=g=>{var w;const v=(w=s.parts)==null?void 0:w.find(E=>E.kind===g);return v?n(v.position,v.size):null},a=[],o=([g,v,w,E],T,M,S)=>{v-g>.005&&E-w>.005&&a.push({type:"box",layer:t,level:t,material:S,box:[nn(g),nn(v),nn(T),nn(M),nn(w),nn(E)]})},l=(g,v,w,E,T,M)=>a.push({type:"cylinder",layer:t,level:t,material:M,at:[nn(g),nn((E+T)/2),nn(v)],radius:nn(w),height:nn(T-E)}),c=([g,v,w,E],T)=>[g+T,v-T,w+T,E-T],h=s.back??"n",d=h==="n"||h==="s",u=d?i[1]-i[0]:i[3]-i[2],f=d?i[3]-i[2]:i[1]-i[0],x=d?(i[0]+i[1])/2:(i[2]+i[3])/2,p=h==="n"?i[2]:h==="s"?i[3]:h==="w"?i[0]:i[1],m=h==="n"||h==="w"?1:-1,y=(g,v)=>d?[x+g,p+m*v]:[p+m*v,x+g],b=(g,v,w,E)=>{const[T,M]=y(g,w),[S,_]=y(v,E);return[Math.min(T,S),Math.max(T,S),Math.min(M,_),Math.max(M,_)]};if(s.type==="kitchen"){const g=fe.kitchen;o(c(i,.02),0,g-.04,"wood"),o(i,g-.04,g,"white");const v=r("sink");if(v){o(v,g,g+.003,"alu"),o(c(v,.035),g+.003,g+.004,"stainless");const[E,T,M,S]=v,_=T-E>=S-M,D=_?(E+T)/2:E-.06,L=_?M-.06:(M+S)/2;l(D,L,.018,g,g+.32,"stainless"),o(_?[D-.012,D+.012,L,L+.2]:[D,D+.2,L-.012,L+.012],g+.3,g+.32,"stainless")}const w=r("cooktop");if(w){o(w,g,g+.008,"black");const[E,T,M,S]=w,_=T-E>=S-M,D=_?T-E:S-M,L=_?S-M:T-E;for(const[P,R,U]of[[.28,.5,1],[.72,.5,1],[.5,.8,.6]]){const B=_?E+D*P:E+L*R,j=_?M+L*R:M+D*P;l(B,j,Math.min(D,L)*.17*U,g+.008,g+.01,"steel")}}}else if(s.type==="unit_bath"){o(i,0,.05,"white");const g=i[1]-i[0]>=i[3]-i[2],v=r("tub")??(g?[i[0]+.05,i[1]-.05,i[2]+.05,i[2]+(i[3]-i[2])*.5]:[i[0]+.05,i[0]+(i[1]-i[0])*.5,i[2]+.05,i[3]-.05]),[w,E,T,M]=v,S=fe.tubRim;o(v,.05,.14,"white"),o([w,E,T,T+S],.14,fe.tub,"white"),o([w,E,M-S,M],.14,fe.tub,"white"),o([w,w+S,T+S,M-S],.14,fe.tub,"white"),o([E-S,E,T+S,M-S],.14,fe.tub,"white")}else if(s.type==="toilet"){const g=Math.min(u*.46,f*.3),v=f*.28;o(b(-u/2,u/2,.01,v),.38,fe.toiletTank,"white"),o(b(-u*.3,u*.3,.04,f-g),0,fe.toiletSeat-.03,"white");const[w,E]=y(0,f-g);l(w,E,g*.8,0,fe.toiletSeat-.05,"white"),l(w,E,g,fe.toiletSeat-.05,fe.toiletSeat,"white"),o(b(-g,g,v,f-g),fe.toiletSeat-.04,fe.toiletSeat,"white")}else if(s.type==="bed"||s.type==="futon"){const g=s.type==="futon",v=g?fe.futon:fe.bed;g||(o(i,.04,v*.5,"wood"),o(b(-u/2,u/2,0,.05),0,fe.headboard,"wood")),o(c(i,.02),g?0:v*.5,v,"bed"),o(b(-u/2,u/2,f*.32,f-.01),v,v+.05,"fabric");const w=r("pillow")??b(-u*.3,u*.3,.1,.45);o(w,v,v+.1,"white")}else{const g=fe.vanity;o(b(-u/2+.01,u/2-.01,0,f-.03),.12,g-.05,"wood"),o(b(-u/2,u/2,0,f),g-.05,g,"white");const v=r("basin");v&&(o(v,g,g+.012,"alu"),o(c(v,.03),g+.012,g+.014,"white"));const[w,E]=y(0,.08);l(w,E,.016,g,g+.18,"stainless"),o(b(-.012,.012,.08,.2),g+.16,g+.18,"stainless"),o(b(-u/2+.03,u/2-.03,.002,.02),fe.mirror[0],fe.mirror[1],"alu")}return a}const Vn=s=>Math.round(s*1e4)/1e4,Gi=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],Rh=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],dv=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2];function Dn(s,t,e){const n=s.filter((i,r)=>r===0||Math.hypot(...Gi(i,s[r-1]))>1e-6);n.length>2&&Math.hypot(...Gi(n[0],n[n.length-1]))<1e-6&&n.pop();for(let i=1;i+1<n.length;i++){const r=n[0],a=n[i],o=n[i+1],l=Rh(Gi(a,r),Gi(o,r));if(Math.hypot(...l)<1e-9)continue;const c=dv(l,t)>=0?[r,a,o]:[r,o,a];e.push(...c.map(h=>h.map(Vn)))}}function xr(s,t,e,n){const i=s.reduce((a,o)=>a+o[0],0)/s.length,r=s.reduce((a,o)=>a+o[1],0)/s.length;Dn(s.map(([a,o])=>[a,e,o]),[0,1,0],n),Dn(s.map(([a,o])=>[a,t,o]),[0,-1,0],n);for(let a=0;a<s.length;a++){const o=s[a],l=s[(a+1)%s.length],c=[(o[0]+l[0])/2-i,0,(o[1]+l[1])/2-r];Dn([[o[0],t,o[1]],[l[0],t,l[1]],[l[0],e,l[1]],[o[0],e,o[1]]],c,n)}}function fv(s,t,e,n,i,r={}){const a=[],o=s.pitch??si.pitch,l=(s.eaveMm??si.eaveMm)/1e3;s.pitch==null&&a.push(`屋根の勾配：既定値 ${si.pitch} 寸`),s.eaveMm==null&&a.push(`軒の出：既定値 ${si.eaveMm}mm`);const c=s.points.map(n),h=c.map(et=>et[0]),d=c.map(et=>et[1]),u=Math.min(...h),f=Math.max(...h),x=Math.min(...d),p=Math.max(...d);c.length===4&&c.every(([et,Q])=>(Math.abs(et-u)<.002||Math.abs(et-f)<.002)&&(Math.abs(Q-x)<.002||Math.abs(Q-p)<.002))||i.push(`屋根 ${s.id} が軸にそった四角でないので、外側を囲む四角で作った`);const y=o/10,b=si.thickness,g=si.wallOuter,v=e+y*g+.01,w=f-u,E=p-x,T=r.x0?u:u-l,M=r.x1?f:f+l,S=r.z0?x:x-l,_=r.z1?p:p+l,D=v-y*l,L=[],P=[],R=s.kind;if(R==="flat")L.push([[T,v,S],[M,v,S],[M,v,_],[T,v,_]]);else if(R==="shed"){const et=s.slope??"s";s.slope==null&&a.push("片流れの向き：既定値 南へ下がる");const st=et==="s"||et==="n"?E:w,at=(Mt,Y)=>v+y*(et==="s"?p-Y:et==="n"?Y-x:et==="e"?f-Mt:Mt-u);L.push([[T,S],[M,S],[M,_],[T,_]].map(([Mt,Y])=>[Mt,at(Mt,Y),Y]));const tt=v+y*st;et==="s"&&P.push([[u,v,x],[u,tt,x],[u,v,p]],[[f,v,x],[f,tt,x],[f,v,p]],[[u,v,x],[f,v,x],[f,tt,x],[u,tt,x]]),et==="n"&&P.push([[u,v,p],[u,tt,p],[u,v,x]],[[f,v,p],[f,tt,p],[f,v,x]],[[u,v,p],[f,v,p],[f,tt,p],[u,tt,p]]),et==="e"&&P.push([[u,v,x],[u,tt,x],[f,v,x]],[[u,v,p],[u,tt,p],[f,v,p]],[[u,v,x],[u,v,p],[u,tt,p],[u,tt,x]]),et==="w"&&P.push([[f,v,x],[f,tt,x],[u,v,x]],[[f,v,p],[f,tt,p],[u,v,p]],[[f,v,x],[f,v,p],[f,tt,p],[f,tt,x]])}else{const et=s.ridge&&s.ridge!=="auto"?s.ridge:w>=E?"x":"y";!s.ridge&&R!=="hip"&&a.push("切妻の棟の向き：既定値 長い辺の向き");const Q=R==="hip"?w>=E:et==="x",st=(Q?E:w)/2,at=v+y*st;if(Q){const tt=(x+p)/2;if(R==="hip"){const Mt=u+st,Y=f-st;L.push([[T,D,S],[M,D,S],[Y,at,tt],[Mt,at,tt]]),L.push([[T,D,_],[M,D,_],[Y,at,tt],[Mt,at,tt]]),L.push([[T,D,S],[Mt,at,tt],[T,D,_]]),L.push([[M,D,S],[Y,at,tt],[M,D,_]])}else L.push([[T,v-y*(x-S),S],[M,v-y*(x-S),S],[M,at,tt],[T,at,tt]]),L.push([[T,v-y*(_-p),_],[M,v-y*(_-p),_],[M,at,tt],[T,at,tt]]),P.push([[u,v,x],[u,at,tt],[u,v,p]],[[f,v,x],[f,at,tt],[f,v,p]])}else{const tt=(u+f)/2;if(R==="hip"){const Mt=x+st,Y=p-st;L.push([[T,D,S],[T,D,_],[tt,at,Y],[tt,at,Mt]]),L.push([[M,D,S],[M,D,_],[tt,at,Y],[tt,at,Mt]]),L.push([[T,D,S],[tt,at,Mt],[M,D,S]]),L.push([[T,D,_],[tt,at,Y],[M,D,_]])}else L.push([[T,v-y*(u-T),S],[T,v-y*(u-T),_],[tt,at,_],[tt,at,S]]),L.push([[M,v-y*(M-f),S],[M,v-y*(M-f),_],[tt,at,_],[tt,at,S]]),P.push([[u,v,x],[tt,at,x],[f,v,x]],[[u,v,p],[tt,at,p],[f,v,p]])}R!=="gable"&&R!=="hip"&&i.push(`屋根 ${s.id} の種類「${R}」は知らないので、切妻として作った`)}const U=[],B=[],j=[],W=(T+M)/2,$=(S+_)/2,nt=(et,Q)=>[et,Q].map(st=>`${st[0].toFixed(3)},${st[1].toFixed(3)},${st[2].toFixed(3)}`).sort().join("|"),mt=new Map;L.forEach(et=>et.forEach((Q,st)=>mt.set(nt(Q,et[(st+1)%et.length]),(mt.get(nt(Q,et[(st+1)%et.length]))??0)+1)));for(const et of L){const Q=Rh(Gi(et[1],et[0]),Gi(et[2],et[0])),st=Q[1]>=0?Q:[-Q[0],-Q[1],-Q[2]];Dn(et,st,U);const at=et.map(tt=>[tt[0],tt[1]-b,tt[2]]);Dn(at,[-st[0],-st[1],-st[2]],B),et.forEach((tt,Mt)=>{const Y=et[(Mt+1)%et.length];(mt.get(nt(tt,Y))??0)>1||Dn([tt,Y,[Y[0],Y[1]-b,Y[2]],[tt[0],tt[1]-b,tt[2]]],[(tt[0]+Y[0])/2-W,0,(tt[2]+Y[2])/2-$],j)})}const X=[],rt=[],ht=1e-6;for(const et of P){const Q=et.every(Y=>Math.abs(Y[0]-et[0][0])<ht),st=et.every(Y=>Math.abs(Y[2]-et[0][2])<ht);if(st&&(r.z0&&Math.abs(et[0][2]-x)<ht||r.z1&&Math.abs(et[0][2]-p)<ht)||Q&&(r.x0&&Math.abs(et[0][0]-u)<ht||r.x1&&Math.abs(et[0][0]-f)<ht))continue;const at=et.map(([Y,ct,gt])=>[Q?Y+(Y<(u+f)/2?-g:g):Y,Math.abs(ct-v)<ht?e:ct,st?gt+(gt<(x+p)/2?-g:g):gt]),tt=at.reduce((Y,ct)=>Y+ct[0],0)/at.length,Mt=at.reduce((Y,ct)=>Y+ct[2],0)/at.length;Dn(at,[tt-(u+f)/2,0,Mt-(x+p)/2],Q?rt:X)}const H=[{type:"mesh",layer:"roof",level:t,triangles:U,material:"roof"},{type:"mesh",layer:"roof",level:t,triangles:[...B,...j],material:"ceil"}];return X.length&&H.push({type:"mesh",layer:"roof",level:t,triangles:X,material:"siding",uv:"x"}),rt.length&&H.push({type:"mesh",layer:"roof",level:t,triangles:rt,material:"siding",uv:"z"}),{prims:H,defaulted:a}}const un=Zo.grid,Dh=s=>s.kind==="straight"&&s.len?s.len:un,Ec=s=>s>0?1:s<0?-1:0;function Ih(s){const t=(n,i)=>[Ec(i.at[0]-n.at[0]),Ec(i.at[1]-n.at[1])],e=s.length;return s.map((n,i)=>{const r=i>0?t(s[i-1],s[i]):s[0].dir??(e>1?t(s[0],s[1]):[0,1]),a=i<e-1?t(s[i],s[i+1]):s[i].out??r;return{din:r,dout:a}})}function zh(s,t){const e=Dh(s);return[s.at[0],s.at[1],t[0]?e:un,t[0]?un:e]}const pv=s=>s.reduce((t,e)=>t+(e.kind==="straight"?e.steps??0:e.kind==="winder3"?3:e.kind==="winder2"?2:1),0);function mv(s,t,e,n,i){const r=s.cells??[],a=pv(r);if(!r.length||!a)return{prims:[],rails:[],rise:0,steps:0};const o=e/(a+1),l=Ih(r),c=[],h=[];let d=0;const u=f=>f.map(n);return r.forEach((f,x)=>{const{din:p,dout:m}=l[x],[y,b,g,v]=zh(f,p),w=p[0]!==m[0]||p[1]!==m[1];if(f.kind==="straight"){const E=f.steps??0,T=Dh(f);if(!E)return;const M=R=>p[0]>0?y+R:p[0]<0?y+g-R:p[1]>0?b+R:b+v-R;for(let R=1;R<=E;R++){const U=M(T*(R-1)/E),B=M(T*R/E),j=p[0]?[[U,b],[B,b],[B,b+v],[U,b+v]]:[[y,U],[y+g,U],[y+g,B],[y,B]];xr(ws(u(j)),0,Vn((d+R)*o),c)}const S=f.rail??s.rail??null,_=[-p[1],p[0]],D=y+g/2,L=b+v/2,P=un/2-Zo.railInset;for(const R of S==="both"?[1,-1]:S==="left"?[1]:S==="right"?[-1]:[]){const U=[D+_[0]*P*R,L+_[1]*P*R],B=[U[0]-p[0]*T/2,U[1]-p[1]*T/2],j=[U[0]+p[0]*T/2,U[1]+p[1]*T/2],[W,$]=[n(B),n(j)];h.push({layer:t,level:t,from:[W[0],Vn((d+1)*o),W[1]],to:[$[0],Vn((d+E)*o),$[1]],height:Zo.railHeight})}d+=E}else if(f.kind==="landing"||!w)xr(ws(u([[y,b],[y+g,b],[y+g,b+v],[y,b+v]])),0,Vn((d+1)*o),c),f.kind!=="landing"&&i.push(`階段 ${s.id}：曲がらないマスに「${f.kind}」があるので、踊り場として作った`),d+=1;else{const E=f.kind==="winder2"?2:3,T=[y+g/2,b+v/2],M=[T[0]-p[0]*un/2+m[0]*un/2,T[1]-p[1]*un/2+m[1]*un/2],S=[-m[0],-m[1]],_=p,D=(P,R)=>[M[0]+un*(P*S[0]+R*_[0]),M[1]+un*(P*S[1]+R*_[1])],L=P=>{const R=Math.cos(P),U=Math.sin(P),B=Math.max(R,U);return D(R/B,U/B)};for(let P=0;P<E;P++){const R=Math.PI/2*(P/E),U=Math.PI/2*((P+1)/E),B=[M,L(R)];R<Math.PI/4&&U>Math.PI/4&&B.push(D(1,1)),B.push(L(U)),xr(ws(u(B)),0,Vn((d+P+1)*o),c)}d+=E}}),{prims:[{type:"mesh",layer:t,level:t,triangles:c,material:"tread"}],rails:h,rise:o,steps:a}}function ws(s){const t=s.reduce((n,i)=>n+i[0],0)/s.length,e=s.reduce((n,i)=>n+i[1],0)/s.length;return[...s].sort((n,i)=>Math.atan2(n[1]-e,n[0]-t)-Math.atan2(i[1]-e,i[0]-t))}function gv(s,t,e,n,i){const r=(s.heightMm??0)/1e3;if(!(r>0)||r>=e)return null;const a=[];return xr(ws(s.points.map(i)),Vn(n+r),Vn(n+e),a),{type:"mesh",layer:"roof",level:t,triangles:a,material:"ceil"}}function xv(s,t){const e=Ih(s.cells??[]);return(s.cells??[]).map((n,i)=>{const[r,a,o,l]=zh(n,e[i].din),c=t([r,a]),h=t([r+o,a+l]);return[Math.min(c[0],h[0]),Math.min(c[1],h[1]),Math.max(c[0],h[0]),Math.max(c[1],h[1])]})}function Tc(s,t){const n=t.filter(([h,d,u,f])=>s.some(()=>!0)&&vv(s,h,d,u,f));if(!n.length||!s.every((h,d)=>{const u=s[(d+1)%s.length];return Math.abs(h[0]-u[0])<1e-4||Math.abs(h[1]-u[1])<1e-4}))return null;const r=[...new Set([...s.map(h=>h[0]),...n.flatMap(h=>[h[0],h[2]])].map(h=>Math.round(h*1e4)/1e4))].sort((h,d)=>h-d),a=[...new Set([...s.map(h=>h[1]),...n.flatMap(h=>[h[1],h[3]])].map(h=>Math.round(h*1e4)/1e4))].sort((h,d)=>h-d),o=(h,d)=>{const u=(r[h]+r[h+1])/2,f=(a[d]+a[d+1])/2;return kh(s,u,f)&&!n.some(([x,p,m,y])=>u>x&&u<m&&f>p&&f<y)},l=[];let c=[];for(let h=0;h+1<a.length;h++){const d=[];for(let f=0;f+1<r.length;f++){if(!o(f,h))continue;const x=d[d.length-1];x&&Math.abs(x.x1-r[f])<1e-4?x.x1=r[f+1]:d.push({x0:r[f],x1:r[f+1],z0:a[h],z1:a[h+1]})}const u=[];for(const f of d){const x=c.find(p=>Math.abs(p.x0-f.x0)<1e-4&&Math.abs(p.x1-f.x1)<1e-4&&Math.abs(p.z1-f.z0)<1e-4);x?(x.z1=f.z1,u.push(x)):(l.push(f),u.push(f))}c=u}return l.map(h=>[[h.x0,h.z0],[h.x1,h.z0],[h.x1,h.z1],[h.x0,h.z1]])}function kh(s,t,e){let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++){const[a,o]=s[i],[l,c]=s[r];o>e!=c>e&&t<(l-a)*(e-o)/(c-o)+a&&(n=!n)}return n}function vv(s,t,e,n,i){for(let a=0;a<=4;a++)for(let o=0;o<=4;o++)if(kh(s,t+(n-t)*(a+.5)/5,e+(i-e)*(o+.5)/5))return!0;return s.some(([a,o])=>a>t&&a<n&&o>e&&o<i)}function _v(s,t,e,n,i){const r=ws(s.points.map(i)),a=r.reduce((c,h)=>c+h[0],0)/r.length,o=r.reduce((c,h)=>c+h[1],0)/r.length,l=[];Dn(r.map(([c,h])=>[c,n,h]),[0,-1,0],l);for(let c=0;c<r.length;c++){const h=r[c],d=r[(c+1)%r.length];Dn([[h[0],e,h[1]],[d[0],e,d[1]],[d[0],n,d[1]],[h[0],n,h[1]]],[a-(h[0]+d[0])/2,0,o-(h[1]+d[1])/2],l)}return{type:"mesh",layer:"roof",level:t,triangles:l,material:"ceil"}}function yv(s,t){const e=s.points.map(t),n=e.map(r=>r[0]),i=e.map(r=>r[1]);return[Math.min(...n),Math.min(...i),Math.max(...n),Math.max(...i)]}const Ot=s=>Math.round(s*1e4)/1e4;function Ac(s){const t=s;if(!t||t.format!=="plan-interchange")throw new Error("plan-interchange の形式ではありません");const e=/^(\d+)\.(\d+)\./.exec(String(t.version??""));if(!e)throw new Error(`バージョンが読めません：${t.version}`);if(e[1]!=="0"||e[2]!=="1")throw new Error(`このバージョン（${t.version}）にはまだ対応していません。対応しているのは 0.1.x です`);if(t.units&&t.units!=="mm")throw new Error(`単位が mm ではありません：${t.units}`);if(!Array.isArray(t.floors)||!t.floors.length)throw new Error("階のデータがありません")}function Mv(s,t=Ah){var E,T,M,S;lv(s)&&(Ac(s),s=cv(s).pi),Ac(s);const e=s,n=[],i=new Ux,r=e.glToFlMm!=null?e.glToFlMm/1e3:t.firstFloorHeight;e.glToFlMm==null&&i.add(`地面から 1 階の床まで：既定値 ${t.firstFloorHeight}m`);const a=[...e.floors].sort((_,D)=>_.level-D.level),o=a.flatMap(_=>[...(_.walls??[]).flatMap(D=>[D.start,D.end]),...(_.rooms??[]).flatMap(D=>D.polygon??[])]);if(!o.length)throw new Error("壁も部屋もありません");const l=Math.min(...o.map(_=>_[0])),c=Math.max(...o.map(_=>_[1])),h=_=>[Ot((_[0]-l)/1e3),Ot((c-_[1])/1e3)],d=a.map(_=>(_.levelMm==null&&i.add(`階の床の高さ：既定値（階高 ${t.storyHeight}m × 下の階の数）`),_.floorHeightMm||i.add(`階高：既定値 ${t.storyHeight}m`),{id:_.id,name:`${_.level}階`,elevation:Ot(r+(_.levelMm!=null?_.levelMm/1e3:(_.level-1)*t.storyHeight)),height:_.floorHeightMm?Ot(_.floorHeightMm/1e3):t.storyHeight,ceiling:t.ceiling})),u=[],f=[],x=[],p=_=>_!=null&&_<t.lowConfidence;for(const _ of a){const D=new Map;for(const L of _.walls??[]){const P=L.kind==="exterior"||L.kind==="outdoor";L.thickness||i.add(`壁の厚み：既定値 ${P?t.extThickness:t.intThickness}m`),L.kind==="wainscot"&&!L.heightMm&&i.add(`腰壁の高さ：既定値 ${t.wainscotHeight}m`),L.hanging&&!L.hangMm&&i.add(`下がり壁の下がり量：既定値 ${t.hangingDrop}m`);const R=L.hanging?L.hangMm?L.hangMm/1e3:t.hangingDrop:L.hangMm?L.hangMm/1e3:0,U={id:L.id,level:_.id,a:h(L.start),b:h(L.end),kind:P?"ext":"int",thickness:L.thickness?Ot(L.thickness/1e3):P?t.extThickness:t.intThickness,openings:[],...L.kind==="wainscot"?{height:L.heightMm?Ot(L.heightMm/1e3):t.wainscotHeight}:L.kind==="outdoor"?{height:t.parapetHeight}:{},...R?{base:Ot(t.ceiling-R),height:Ot(R)}:{},...L.baseMm!=null&&L.heightMm?{base:Ot(L.baseMm/1e3),height:Ot(L.heightMm/1e3)}:{}};u.push(U),D.set(L.id,U),p(L.confidence)&&n.push({level:_.id,at:Cv(U.a,U.b),message:`壁 ${L.id} の読み取りに自信がない（${L.confidence}）`})}for(const L of _.openings??[]){const P=D.get(L.wallId);if(!P){n.push({level:_.id,message:`開口 ${L.id} の壁 ${L.wallId} が見つからない（表示しない）`});continue}const R=Math.hypot(P.b[0]-P.a[0],P.b[1]-P.a[1]);let U=(L.offset-L.width/2)/1e3,B=(L.offset+L.width/2)/1e3;if((U<-.01||B>R+.01)&&n.push({level:_.id,at:Lc(P,Math.min(Math.max(L.offset/1e3,0),R)),message:`開口 ${L.id} が壁からはみ出している（はみ出した分は切った）`}),U=Math.max(0,U),B=Math.min(R,B),B-U<.05)continue;const{sill:j,head:W}=Sv(L,t);wv(L,i,t);const $={id:L.id,type:L.category==="window"?"window":L.category==="door"?"door":"opening",from:Ot(U),to:Ot(B),sill:Ot(j),head:Ot(W),...L.type?{style:L.type}:{},...L.hinge?{hinge:L.hinge}:{},...L.split!=null?{split:Ot(L.split/1e3)}:{}};P.openings.push($),p(L.confidence)&&n.push({level:_.id,at:Lc(P,(U+B)/2),message:`${L.category==="window"?"窓":"建具"} ${L.id} の読み取りに自信がない（${L.confidence}）`})}for(const L of _.rooms??[]){if(!L.polygon||L.polygon.length<3){n.push({level:_.id,at:L.labelPosition?h(L.labelPosition):void 0,message:`部屋「${L.name}」の範囲がない（床を作らない）`});continue}const P=/吹抜|吹き抜け/.test(L.name)||_.level>1&&/階段/.test(L.name);!L.ceilingMm&&!P&&i.add(`天井高：既定値 ${t.ceiling}m`),f.push({id:L.id,level:_.id,name:L.name,polygon:L.polygon.map(h),floorOffset:Ot((L.floorLevelMm??0)/1e3),...L.ceilingMm?{ceiling:Ot(L.ceilingMm/1e3)}:{},...P?{void:!0}:{}})}for(const L of _.fixtures??[])x.push(...Tv(L,_.id,h,i)),p(L.confidence)&&n.push({level:_.id,at:h(L.position),message:`設備 ${L.id}（${L.type}）の読み取りに自信がない（${L.confidence}）`})}for(const _ of e.warnings??[])n.push({level:_.floor,at:_.position?h(_.position):void 0,message:_.message??_.code??"警告"});const m={version:1,name:"間取り",levels:d,walls:u,rooms:f},y=Hx(m),b=(E=d[d.length-1])==null?void 0:E.id,g=[];for(const _ of a){const D=d.find(P=>P.id===_.id),L=[];if(!((T=_.roofs)!=null&&T.length)&&((M=y.primitives)!=null&&M.some(P=>P.type==="box"&&P.tag===Er&&P.level===_.id))&&i.add("屋根の形：指定がないので無落雪屋根（平らな屋根・笠木・スノーダクト）"),(S=_.roofs)!=null&&S.length){const P=_.id===b?D.ceiling+si.aboveCeiling:D.height;for(const R of _.roofs){const U=a.find(st=>st.level===_.level+1),B=R.points.map(h),j=B.map(st=>st[0]),W=B.map(st=>st[1]),$=Math.min(...j),nt=Math.max(...j),mt=Math.min(...W),X=Math.max(...W),rt=((U==null?void 0:U.walls)??[]).filter(st=>st.kind==="exterior").map(st=>[h(st.start),h(st.end)]),ht=(st,at)=>{const tt=st===0?1:0,Mt=tt===0?$:mt,Y=tt===0?nt:X;return rt.some(([ct,gt])=>Math.abs(ct[st]-at)>.05||Math.abs(gt[st]-at)>.05?!1:Math.min(Y,Math.max(ct[tt],gt[tt]))-Math.max(Mt,Math.min(ct[tt],gt[tt]))>.1)},H=U?{x0:ht(0,$),x1:ht(0,nt),z0:ht(1,mt),z1:ht(1,X)}:{},{prims:et,defaulted:Q}=fv(R,_.id,P,h,L,H);x.push(...et),Q.forEach(st=>i.add(st))}y.slabs=y.slabs.filter(R=>!(R.layer==="roof"&&R.material==="roof"&&R.level===_.id)),y.primitives=(y.primitives??[]).filter(R=>!(R.type==="box"&&R.tag===Er&&R.level===_.id))}for(const P of _.stairs??[]){_.floorHeightMm||i.add(`階段の蹴上：階高の既定値 ${t.storyHeight}m から計算`);const R=mv(P,_.id,D.height,h,L);x.push(...R.prims),g.push(...R.rails);const U=a.find(B=>B.level===_.level+1);if(U){const B=xv(P,h);y.slabs=y.slabs.flatMap(j=>{const W=j.level===U.id&&j.layer===U.id,$=j.level===_.id&&j.layer==="roof"&&j.material==="ceil";if(!W&&!$)return[j];const nt=Tc(j.polygon,B);return nt?nt.map(mt=>({...j,polygon:mt})):[j]})}}for(const P of _.ceilings??[]){const R=h(P.points.reduce((j,W)=>[j[0]+W[0]/P.points.length,j[1]+W[1]/P.points.length],[0,0])),U=f.find(j=>j.level===_.id&&!j.void&&Cc(R,j.polygon)),B=(U==null?void 0:U.ceiling)??D.ceiling;if(P.kind==="drop"){const j=gv(P,_.id,B,(U==null?void 0:U.floorOffset)??0,h);j?x.push(j):n.push({level:_.id,at:R,message:`下がり天井 ${P.id} の高さ（${P.heightMm??"なし"}）が部屋の天井より低くないので作らない`})}else if(P.kind==="raise"){const j=(U==null?void 0:U.floorOffset)??0,W=j+B,$=d[d.findIndex(rt=>rt.id===_.id)+1],nt=!!$&&f.some(rt=>rt.level===$.id&&!rt.void&&Cc(R,rt.polygon)),mt=nt?$.elevation-D.elevation-.4:W+.3,X=j+(P.heightMm??0)/1e3;if(!(X>W))n.push({level:_.id,at:R,message:`折り上げ天井 ${P.id} の高さ（${P.heightMm??"なし"}）が部屋の天井より高くないので作らない`});else{const rt=Math.min(X,mt);X>mt+1e-6&&n.push({level:_.id,at:R,message:`折り上げ天井 ${P.id}：${nt?"上の階の床":"屋根"}に当たるので、天井高 ${Math.round((rt-j)*1e3)} までにした（指定 ${P.heightMm}）`});const ht=yv(P,h);y.slabs=y.slabs.flatMap(Q=>{if(!(Q.level===_.id&&Q.layer==="roof"&&Q.material==="ceil"&&Math.abs(Q.y-W)<.005))return[Q];const st=Tc(Q.polygon,[ht]);return st?st.map(at=>({...Q,polygon:at})):[Q]}),x.push(_v(P,_.id,Ot(W),Ot(rt),h));const H=(Q,st)=>Q>ht[0]&&Q<ht[2]&&st>ht[1]&&st<ht[3],et=Ot(rt-W);y.primitives=(y.primitives??[]).map(Q=>Q.type==="downlight"&&Q.level===_.id&&H(Q.at[0],Q.at[2])?{...Q,at:[Q.at[0],Ot(Q.at[1]+et),Q.at[2]]}:Q),y.lights=(y.lights??[]).map(Q=>Q.level===_.id&&H(Q.at[0],Q.at[2])?{...Q,at:[Q.at[0],Ot(Q.at[1]+et),Q.at[2]]}:Q)}}else n.push({level:_.id,at:R,message:`天井区画 ${P.id} の種類「${P.kind}」は知らないので作らない`})}for(const P of L)n.push({level:_.id,message:P})}for(const _ of a){const D=d.find(L=>L.id===_.id);for(const L of _.outdoor??[]){const P=D.elevation-ds.drop,R=L.kind==="porch"?P:P/2;if(R<=ds.tile)continue;const U=L.points.map(h),B=Ot(R-D.elevation);y.slabs.push({layer:_.id,level:_.id,polygon:U,y:Ot(-D.elevation),thickness:Ot(R-ds.tile),material:"found"},{layer:_.id,level:_.id,polygon:U,y:Ot(B-ds.tile),thickness:ds.tile,material:"tile"})}}g.length&&(y.rails=[...y.rails??[],...g]),y.primitives=[...y.primitives??[],...x,...n.filter(_=>_.at).map(_=>Av(_,d))];const v=e.source??{};y.meta={name:v.title??"間取り",subtitle:`${bv(v.stage)}／${v.tool??"不明なツール"}${v.toolVersion?" "+v.toolVersion:""}`,specs:d.map(_=>({label:_.name,value:`壁 ${u.filter(D=>D.level===_.id).length}・部屋 ${f.filter(D=>D.level===_.id).length}`})),note:"高さ（床・天井・建具・窓）は、JSON に値がないものを既定値で補っています（「修正」タブの「既定値で補ったところ」）。設備は仮の形です。"};const w=`階 ${d.length}・壁 ${u.length}・開口 ${u.reduce((_,D)=>_+D.openings.length,0)}・部屋 ${f.length}・設備 ${a.reduce((_,D)=>{var L;return _+(((L=D.fixtures)==null?void 0:L.length)??0)},0)}・警告 ${n.length}`;return{model:y,sketch:m,issues:n,summary:w,defaulted:i.list()}}function bv(s){return s==="confirmed"?"確認済み":"読み取り直後（未確認）"}function wv(s,t,e){if(s.category==="door"){s.height==null&&t.add(s.isEntrance?`玄関ドアの高さ：既定値 ${e.entranceDoorHead}m`:`建具の高さ：既定値 ${e.doorHead}m`);return}if(s.category!=="window"){s.height==null&&t.add(`建具のない開口の高さ：既定値 ${e.openingHead}m`);return}s.heightSource==="code"?t.add("窓の高さ：呼称（code）から計算"):s.height==null&&!Ch(s.symbol)&&t.add(`窓の高さ：既定値 ${e.windowHeight}m`),s.sillHeight==null&&t.add(`窓の下端：上端を ${e.windowHead}m にそろえて計算（掃き出し窓は 0）`)}function Sv(s,t=Ah){const e=Ev(s,t);return{sill:Ot(e.sill),head:Ot(e.head)}}function Ev(s,t){var a;const e=s.height!=null?s.height/1e3:null;if(s.category==="door")return{sill:0,head:e??(s.isEntrance?t.entranceDoorHead:t.doorHead)};if(s.category!=="window")return{sill:0,head:e??t.openingHead};const n=(a=Ch(s.symbol))==null?void 0:a.height,i=e??(n?n/1e3:null);if(s.sillHeight!=null){const o=s.sillHeight/1e3;return{sill:o,head:o+(i??t.windowHeight)}}const r=i??t.windowHeight;return r>=t.sweepWindowMin?{sill:0,head:Math.max(t.windowHead,r)}:{sill:Math.max(0,t.windowHead-r),head:t.windowHead}}function Cc([s,t],e){let n=!1;for(let i=0,r=e.length-1;i<e.length;r=i++){const[a,o]=e[i],[l,c]=e[r];o>t!=c>t&&s<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function Tv(s,t,e,n){if(s.back&&["kitchen","unit_bath","toilet","vanity","bed","futon"].includes(s.type))return n==null||n.add("設備と寝具：位置と大きさは図面から。高さと形は決まった値（rules.ts）"),uv(s,t,e);const[i,r]=e(s.position),a=((s.rotation??0)%360+360)%360,o=Math.round(a/90)%2===1,l=(o?s.size[1]:s.size[0])/1e3,c=(o?s.size[0]:s.size[1])/1e3,h=(f,x,p=0,m=0)=>({type:"box",layer:t,level:t,material:x,box:[Ot(i-l/2+m),Ot(i+l/2-m),Ot(p),Ot(p+f),Ot(r-c/2+m),Ot(r+c/2-m)]});if(s.type==="unit_bath"){s.height&&(n==null||n.add("ユニットバス：中が見えるよう、床の段と浴槽だけを描く（height_mm は使わない）"));const f=Math.min(c,l)*.45,x=l>=c,p={type:"box",layer:t,level:t,material:"white",box:x?[Ot(i-l/2+.05),Ot(i+l/2-.05),0,Ot(Mc/1e3),Ot(r-c/2+.05),Ot(r-c/2+.05+f)]:[Ot(i-l/2+.05),Ot(i-l/2+.05+f),0,Ot(Mc/1e3),Ot(r-c/2+.05),Ot(r+c/2-.05)]};return[h(.05,"white"),p]}const d=Bx[s.type];s.height==null&&(n==null||n.add(d?"設備・家具の高さ：既定値（種類ごと、rules.ts）":"設備・家具の高さ：種類がわからないので既定値 "+yc+"mm"));const u=(s.height??d??yc)/1e3;switch(s.type){case"kitchen":case"vanity":case"counter":return[h(u-.03,"wood"),h(.03,"white",u-.03)];case"toilet":case"slop_sink":case"fridge":case"washer":return[h(u,"white",0,.02)];case"sofa3":case"sofa2":return[h(u*.5,"fabric"),h(u*.5,"fabric",u*.5,0)];case"bed_s":case"bed_sd":case"bed_d":return[h(u,"bed")];default:return[h(u,"wood")]}}function Av(s,t){const e=t.find(n=>n.id===s.level)??t[0];return{type:"sphere",layer:e.id,level:e.id,at:[s.at[0],1.2,s.at[1]],radius:.12,material:{color:"#d8432f",roughness:.4},tag:"issue"}}const Cv=(s,t)=>[Ot((s[0]+t[0])/2),Ot((s[1]+t[1])/2)];function Lc(s,t){const e=Math.hypot(s.b[0]-s.a[0],s.b[1]-s.a[1])||1;return[Ot(s.a[0]+(s.b[0]-s.a[0])*t/e),Ot(s.a[1]+(s.b[1]-s.a[1])*t/e)]}const je=s=>s.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Lv(s){const t=a=>`<td>${a.toFixed(2)}</td><td>${(a/$i.jo).toFixed(1)}</td><td>${(a/$i.tsubo).toFixed(2)}</td>`,e=s.areas.reduce((a,o)=>a+o.rooms.reduce((l,c)=>l+c.m2,0),0),n=s.areas.filter(a=>a.rooms.length).map(a=>{const o=a.rooms.reduce((l,c)=>l+c.m2,0);return`<table class="ps-areas"><caption>${je(a.level)}</caption><thead><tr><th>部屋</th><th>㎡</th><th>帖</th><th>坪</th></tr></thead><tbody>${a.rooms.map(l=>`<tr><th>${je(l.name)}</th>${t(l.m2)}</tr>`).join("")}</tbody><tfoot><tr><th>合計</th>${t(o)}</tr></tfoot></table>`}).join(""),i=s.picks.length?`<table class="ps-picks"><thead><tr><th></th><th>場所</th><th>建材</th><th>品番</th></tr></thead><tbody>${s.picks.map(a=>`<tr><td><i style="background:${je(a.variant.color)}"></i></td><th>${je(a.targetLabel)}</th><td>${je(`${a.product.maker} ${a.product.series} ${a.variant.name}`)}${a.variant.verified?"":"<small>（色は仮）</small>"}</td><td>${je(a.variant.code??"")}</td></tr>`).join("")}</tbody></table>`:'<p class="ps-none">まだ選んでいません</p>',r=s.pins.length?`<ol class="ps-pins">${[...s.pins].sort((a,o)=>a.pin.no-o.pin.no).map(({pin:a,url:o})=>`<li>${o?`<img src="${o}" alt="">`:""}<div><b>${a.no}</b>${a.place?`<span>${je(a.place)}</span>`:""}${a.done?"<em>対応済み</em>":""}<p>${je(a.text.trim()||"（文なし）")}</p></div></li>`).join("")}</ol>`:'<p class="ps-none">ありません</p>';return`<header class="ps-head"><div><small>MIRUIE 打ち合わせのまとめ</small><h1>${je(s.planName)}</h1></div><div class="ps-date">${je(s.date)}</div></header>
<section class="ps-shots">${s.shots.map(a=>`<figure><img src="${a.url}" alt=""><figcaption>${je(a.label)}</figcaption></figure>`).join("")}</section>
<section><h2>選んだ建材</h2>${i}${s.doorHeight?`<p class="ps-note">室内ドアの高さ：すべて ${je(s.doorHeight)}</p>`:""}</section>
<section><h2>修正のお願い</h2>${r}</section>
<section class="ps-area-box"><h2>部屋の広さ<small>（合計 ${e.toFixed(2)}㎡・${(e/$i.tsubo).toFixed(2)}坪）</small></h2><div class="ps-area-grid">${n}</div><p class="ps-note">壁の芯で測った広さです（帖＝㎡÷1.6562、坪＝㎡÷3.3124）。画面の色は実物と少し違います。品番・色は必ず見本で確かめてください。</p></section>`}const Nh=["plan",2e3,2400],Da=s=>s==="plan"?"図面どおり":`H${s}`,Oh=(s,t)=>s.kind==="int"&&t.type==="door"&&!t.glass,Pv=s=>s.walls.some(t=>(t.openings??[]).some(e=>Oh(t,e)));function Fh(s,t){return t==="plan"?s:{...s,walls:s.walls.map(e=>{var n;return{...e,openings:(n=e.openings)==null?void 0:n.map(i=>Oh(e,i)?{...i,head:Math.min(i.sill+t/1e3,e.height)}:i)}})}}const Pc={start:.1,spread:1.2},Tr={start:1.45,spread:.5},Rv=2,Dv=2.9,Uh="http://www.w3.org/2000/svg";function fr(s,t,e){const n=document.createElementNS(Uh,s);for(const[i,r]of Object.entries(t))n.setAttribute(i,String(r));return e.appendChild(n),n}function Iv(s,t=!1){const e=(s.floors??[]).filter(y=>{var b;return(b=y.walls)==null?void 0:b.some(g=>Array.isArray(g.p1))});if(!e.length)return null;const n=document.createElementNS(Uh,"svg"),i=e.flatMap(y=>y.walls.flatMap(b=>[b.p1,b.p2])),r=Math.min(...i.map(y=>y[0])),a=Math.max(...i.map(y=>y[0])),o=Math.min(...i.map(y=>y[1])),l=Math.max(...i.map(y=>y[1])),c=2200,h=Math.max(300,(t?a-r:l-o)/30);let d=0,u=0,f=0,x=0,p=0;for(const[y,b]of e.entries()){const g=b.walls.flatMap(B=>[B.p1[0],B.p2[0]]),v=b.walls.flatMap(B=>[B.p1[1],B.p2[1]]),w=t?r:Math.min(...g),E=t?Math.max(...v):l,T=t?a-r:Math.max(...g)-w,M=E-(t?Math.min(...v):o),S=d,_=u,D=([B,j])=>[S+B-w,_+E-j],L=[...b.walls].sort((B,j)=>B.p1[0]+B.p2[0]-(j.p1[0]+j.p2[0])),P=new Map(L.map(B=>[B.id,B]));L.forEach((B,j)=>{const[W,$]=[D(B.p1),D(B.p2)],nt=fr("line",{x1:W[0],y1:W[1],x2:$[0],y2:$[1],pathLength:1,class:B.kind==="exterior"?"w ext":"w"},n);nt.style.animationDelay=`${(Pc.start+Pc.spread*j/L.length).toFixed(3)}s`});const R=b.openings??[];R.forEach((B,j)=>{const W=P.get(B.wall);if(!W)return;const $=W.p2[0]-W.p1[0],nt=W.p2[1]-W.p1[1],mt=Math.hypot($,nt)||1,X=et=>D([W.p1[0]+$/mt*et,W.p1[1]+nt/mt*et]),[rt,ht]=[X(B.from_mm),X(B.from_mm+B.width_mm)],H=fr("line",{x1:rt[0],y1:rt[1],x2:ht[0],y2:ht[1],pathLength:1,class:B.type.startsWith("window")?"o window":"o"},n);H.style.animationDelay=`${(Tr.start+Tr.spread*j/R.length).toFixed(3)}s`});for(const B of b.rooms??[]){if(!B.name)continue;const[j,W]=D(B.seed),$=fr("text",{x:j,y:W,"font-size":h,class:"n"},n);$.textContent=B.name,$.style.animationDelay=`${Rv+p++%4*.08}s`}const U=fr("text",{x:S+T/2,y:_+M+h*2.6,"font-size":h*1.15,class:"f"},n);U.textContent=`${y+1}階`,f=Math.max(f,S+T),x=Math.max(x,_+M+h*3.4),t?u+=M+h*3.4+c:d+=T+c}const m=h*1.5;return n.setAttribute("viewBox",`${-m} ${-m} ${f+m*2} ${x+m*2}`),n}function zv(s){const t=s.floors??[],e=t.flatMap(i=>i.openings??[]),n=e.filter(i=>i.type.startsWith("window")).length;return[["壁",t.reduce((i,r)=>{var a;return i+(((a=r.walls)==null?void 0:a.length)??0)},0)],["窓",n],["ドア",e.filter(i=>!i.type.startsWith("window")&&i.type!=="pass_through").length],["部屋",t.reduce((i,r)=>{var a;return i+(((a=r.rooms)==null?void 0:a.filter(o=>o.name).length)??0)},0)]]}function kv(s){const t=s.querySelector("[data-stage]"),e=s.querySelector("[data-message]"),n=s.querySelector("[data-counts]"),i=s.querySelector("[data-skip]"),r=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;let a=null;return i.addEventListener("click",()=>a==null?void 0:a()),window.addEventListener("keydown",o=>{!s.hidden&&(o.key==="Escape"||o.key==="Enter")&&(a==null||a())}),{get visible(){return!s.hidden},show(o="図面を読み取っています"){delete document.documentElement.dataset.loading,s.classList.remove("leaving","drawn"),t.replaceChildren(),n.replaceChildren(),e.textContent=o,i.hidden=!0,s.hidden=!1},play(o){const l=Iv(o,t.clientHeight>t.clientWidth);if(!l)return Promise.resolve();t.replaceChildren(l),e.textContent="間取りを立ち上げます",i.hidden=!1;const c=zv(o).map(([d,u])=>{const f=document.createElement("li"),x=document.createElement("b");return f.append(d,x),n.appendChild(f),{b:x,total:u}}),h=r()?.4:Dv;return new Promise(d=>{const u=performance.now();let f=!1,x=0;const p=()=>{if(!f){f=!0,a=null,clearInterval(x),s.classList.add("drawn");for(const y of c)y.b.textContent=String(y.total);d()}};a=p;const m=()=>{const y=(performance.now()-u)/1e3,b=Math.min(1,y/(Tr.start+Tr.spread));for(const g of c)g.b.textContent=String(Math.round(g.total*b));y>=h&&p()};x=window.setInterval(m,50),m()})},leave(){return s.classList.add("leaving"),new Promise(o=>setTimeout(()=>{s.hidden=!0,o()},r()?0:700))},hide(){delete document.documentElement.dataset.loading,a==null||a(),s.hidden=!0}}}const Bh="http://www.w3.org/2000/svg",Nv={window_fix:"窓（はめ殺し）",window_vertical:"窓（縦すべり）",window_vertical_fix:"窓（縦すべり・はめ殺し）",window_sliding:"窓（引き違い）",swing:"開き戸",entrance:"玄関ドア",folding_2:"折れ戸",sliding_2:"引き違い戸",sliding_in_wall:"引き込み戸",pass_through:"開口（ドアなし）"},Ov=s=>Nv[s]??(s.startsWith("window")?"窓":s),Rc=s=>s.type.startsWith("window"),pr=s=>Math.hypot(s.p2[0]-s.p1[0],s.p2[1]-s.p1[1]),mr=(s,t,e)=>Math.max(t,Math.min(e,s));function De(s,t,e){const n=document.createElementNS(Bh,s);for(const[i,r]of Object.entries(t))n.setAttribute(i,String(r));return e==null||e.appendChild(n),n}function St(s,t={},...e){const n=document.createElement(s),{class:i,...r}=t;return i&&(n.className=i),Object.assign(n,r),n.append(...e),n}function Fv(s,t){let e,n,i=0,r="select",a="window",o=null,l=!0,c=null,h=null,d=0;const u=new Set,f=new Set;let x=[],p={x:0,y:0,w:1e3,h:1e3};const m=St("div",{class:"ed-tabs",role:"tablist"}),y=St("button",{type:"button",class:"ed-btn ghost",textContent:"元に戻す"}),b=St("button",{type:"button",class:"ed-btn ghost",textContent:"閉じる"}),g=St("button",{type:"button",class:"ed-btn",textContent:"3D に反映"}),v=St("span",{class:"ed-file"}),w=St("header",{class:"ed-head"},St("span",{class:"ed-logo",textContent:"MIRUIE"}),v,m,St("span",{class:"ed-sp"}),y,b,g),E=document.createElementNS(Bh,"svg");E.setAttribute("class","ed-svg");const T=St("div",{class:"ed-tools"}),M=St("div",{class:"ed-legend"},St("span",{},St("s"),"図面から読んだ"),St("span",{},St("s",{class:"d"}),"決まった値で補った")),S=St("div",{class:"ed-zoom"}),_=St("div",{class:"ed-stage"},E,T,M,S),D=St("aside",{class:"ed-side"});s.replaceChildren(w,St("main",{class:"ed-main"},_,D));const L=()=>n.floors[i],P=()=>L().walls??[],R=()=>L().openings??[],U=()=>L().rooms??[],B=(k,F)=>{let V;do V=`${k}${++d}`;while(F.has(V));return V},j=()=>{x.push(JSON.stringify(n.floors)),x.length>60&&x.shift(),y.disabled=!1},W=()=>f.size>0||x.length>0,$=k=>-k;function nt(k){const F=E.getScreenCTM();if(!F)return[0,0];const V=new DOMPoint(k.clientX,k.clientY).matrixTransform(F.inverse());return[V.x,-V.y]}const mt=()=>E.setAttribute("viewBox",`${p.x} ${p.y} ${p.w} ${p.h}`);function X(){const k=L(),F=[...(k.walls??[]).flatMap(kt=>[kt.p1,kt.p2]),...(k.fixtures??[]).map(kt=>kt.pos)];F.length||F.push([0,0],[1e4,8e3]);const V=Math.min(...F.map(kt=>kt[0])),K=Math.max(...F.map(kt=>kt[0])),J=Math.min(...F.map(kt=>kt[1])),A=Math.max(...F.map(kt=>kt[1])),N=1800,ut=_.clientWidth||1e3,xt=_.clientHeight||700;let wt=K-V+N*2,Et=A-J+N*2;const At=Math.max(wt/ut,Et/xt);wt=ut*At,Et=xt*At,p={x:(V+K)/2-wt/2,y:$((J+A)/2)-Et/2,w:wt,h:Et},mt()}function rt(k,F){const V=F?F[0]:p.x+p.w/2,K=F?$(F[1]):p.y+p.h/2;p={x:V-(V-p.x)*k,y:K-(K-p.y)*k,w:p.w*k,h:p.h*k},mt()}function ht(k){p={...p,x:k[0]-p.w/2,y:$(k[1])-p.h/2},mt()}function H(k,F){const V=P().flatMap(N=>[N.p1[0],N.p2[0]]),K=P().flatMap(N=>[N.p1[1],N.p2[1]]),J=(N,ut)=>{const xt=ut.reduce((wt,Et)=>Math.abs(Et-N)<Math.abs(wt-N)?Et:wt,1/0);return Math.abs(xt-N)<=250?xt:Math.round(N/10)*10};let A=[J(k[0],V),J(k[1],K)];return F&&(A=Math.abs(A[0]-F[0])>=Math.abs(A[1]-F[1])?[A[0],F[1]]:[F[0],A[1]]),A}function et(k,F){const V=F.p2[0]-F.p1[0],K=F.p2[1]-F.p1[1],J=Math.hypot(V,K)||1,A=mr(((k[0]-F.p1[0])*V+(k[1]-F.p1[1])*K)/J,0,J);return{t:A,d:Math.hypot(k[0]-(F.p1[0]+V/J*A),k[1]-(F.p1[1]+K/J*A))}}function Q(k){const F=P().find(N=>N.id===k.wall);if(!F)return null;const V=F.p2[0]-F.p1[0],K=F.p2[1]-F.p1[1],J=Math.hypot(V,K)||1,A=N=>[F.p1[0]+V/J*N,$(F.p1[1]+K/J*N)];return[A(k.from_mm),A(k.from_mm+k.width_mm)]}function st(){var J;E.replaceChildren();const k=L(),F=e.underlays.find(A=>A.floor===k.id),V=F?e.images[F.page]:null;l&&F&&V&&De("image",{href:V,x:F.left,y:$(F.top),width:F.width,height:F.height,preserveAspectRatio:"none",class:"ed-under"},E).setAttribute("opacity",".55");for(const A of k.outdoor??[])(J=A.points)!=null&&J.length&&De("polygon",{points:A.points.map(N=>`${N[0]},${$(N[1])}`).join(" "),class:"ed-out"},E);for(const A of k.fixtures??[])A.size_mm&&De("rect",{x:A.pos[0]-A.size_mm[0]/2,y:$(A.pos[1])-A.size_mm[1]/2,width:A.size_mm[0],height:A.size_mm[1],class:"ed-fix"},E);for(const A of P()){const N=(o==null?void 0:o.kind)==="wall"&&o.id===A.id;De("line",{x1:A.p1[0],y1:$(A.p1[1]),x2:A.p2[0],y2:$(A.p2[1]),class:`ed-wall${A.kind==="exterior"?" ext":""}${N?" on":""}`},E)}for(const A of R()){const N=Q(A);if(!N)continue;const ut=A.height_mm==null;De("line",{x1:N[0][0],y1:N[0][1],x2:N[1][0],y2:N[1][1],class:`ed-open${Rc(A)?" win":""}${ut?" fill":""}`},E)}const K=l&&!!V;for(const A of U()){if(!A.name)continue;const N=(o==null?void 0:o.kind)==="room"&&o.id===A.id;if(K&&!N){De("circle",{cx:A.seed[0],cy:$(A.seed[1]),r:80,class:"ed-seed"},E);continue}const ut=De("text",{x:A.seed[0],y:$(A.seed[1]),class:`ed-room${(o==null?void 0:o.kind)==="room"&&o.id===A.id?" on":""}`},E);ut.textContent=A.name}if((o==null?void 0:o.kind)==="opening"){const A=R().find(ut=>ut.id===o.id),N=A&&Q(A);if(A&&N){De("line",{x1:N[0][0],y1:N[0][1],x2:N[1][0],y2:N[1][1],class:"ed-sel"},E);for(const xt of N)De("rect",{x:xt[0]-150,y:xt[1]-150,width:300,height:300,class:"ed-handle"},E);const ut=De("text",{x:(N[0][0]+N[1][0])/2,y:Math.min(N[0][1],N[1][1])-420,class:"ed-dim"},E);ut.textContent=String(A.width_mm)}}at().forEach(({w:A,n:N})=>{if(!A.position||A.floor&&A.floor!==k.id)return;const ut=De("g",{class:`ed-mark${u.has(A)?" done":""}`,"data-n":N},E);De("circle",{cx:A.position[0],cy:$(A.position[1]),r:300},ut);const xt=De("text",{x:A.position[0],y:$(A.position[1])+115},ut);xt.textContent=String(N)}),r==="wall"&&c&&h&&De("line",{x1:c[0],y1:$(c[1]),x2:h[0],y2:$(h[1]),class:"ed-wall ghost"},E),r==="wall"&&h&&De("circle",{cx:h[0],cy:$(h[1]),r:90,class:"ed-cur"},E)}const at=()=>(n.warnings??[]).filter(k=>k.position||k.floor).map((k,F)=>({w:k,n:F+1}));function tt(k,F,V){const K=St("input",{type:"number",step:"10",min:String(V.min??0),inputMode:"numeric",value:F==null?"":String(F),placeholder:"決まった値"});K.addEventListener("change",()=>{const N=K.value.trim(),ut=N===""?null:Math.round(Number(N));if(ut!=null&&(!Number.isFinite(ut)||ut<(V.min??0)))return ft();j(),V.onChange(ut),f.add(V.key),ft()});const J=F==null&&V.fill!==!1,A=St("span",{class:`ed-tag${J?" fill":""}`,textContent:J?"補った":f.has(V.key)?"直した":"図面"});return St("label",{class:"ed-row"},St("span",{textContent:k}),St("span",{class:"ed-val"},K,St("small",{textContent:V.unit??"mm"}),A))}function Mt(){const k=St("div",{class:"ed-sel-box"});if((o==null?void 0:o.kind)==="opening"){const F=R().find(J=>J.id===o.id);if(!F)return k;const V=P().find(J=>J.id===F.wall),K=J=>`${F.id}.${J}`;k.append(St("h4",{textContent:"選んだもの"}),St("div",{class:"ed-ttl",textContent:Ov(F.type)}),tt("幅",F.width_mm,{key:K("w"),min:300,onChange:J=>{F.width_mm=J??F.width_mm,V&&(F.from_mm=mr(F.from_mm,0,Math.max(0,pr(V)-F.width_mm)))},fill:!1}),tt("高さ",F.height_mm,{key:K("h"),min:300,onChange:J=>F.height_mm=J}),...Rc(F)?[tt("床から",F.sill_mm,{key:K("s"),onChange:J=>F.sill_mm=J})]:[],tt("左端の位置",F.from_mm,{key:K("f"),onChange:J=>{F.from_mm=mr(J??0,0,V?Math.max(0,pr(V)-F.width_mm):1e6)},fill:!1}),St("p",{class:"ed-help",textContent:"左端の位置は、壁の始まりからの距離です。空にすると「決まった値」で作ります。"}),St("div",{class:"ed-two"},St("button",{type:"button",class:"ed-btn ghost",textContent:"削除",onclick:()=>Rt()})))}else if((o==null?void 0:o.kind)==="wall"){const F=P().find(K=>K.id===o.id);if(!F)return k;const V=R().filter(K=>K.wall===F.id).length;k.append(St("h4",{textContent:"選んだもの"}),St("div",{class:"ed-ttl",textContent:F.kind==="exterior"?"外壁":"内壁"}),St("div",{class:"ed-row"},St("span",{textContent:"長さ"}),St("span",{class:"ed-val"},St("b",{textContent:String(Math.round(pr(F)))}),St("small",{textContent:"mm"}))),St("p",{class:"ed-help",textContent:V?`この壁の窓・ドア ${V} 個も一緒に消えます。壁の位置を変えるときは、消して引き直してください。`:"壁の位置を変えるときは、消して引き直してください。"}),St("div",{class:"ed-two"},St("button",{type:"button",class:"ed-btn ghost",textContent:"削除",onclick:()=>Rt()})))}else if((o==null?void 0:o.kind)==="room"){const F=U().find(K=>K.id===o.id);if(!F)return k;const V=St("input",{type:"text",value:F.name,maxLength:20});V.addEventListener("change",()=>{j(),F.name=V.value.trim(),f.add(`${F.id}.name`),ft()}),k.append(St("h4",{textContent:"選んだもの"}),St("div",{class:"ed-ttl",textContent:"部屋の名前"}),St("label",{class:"ed-row"},V))}else r==="add"?k.append(St("h4",{textContent:"足すもの"}),Y([["window","窓"],["door","ドア"]],a,F=>{a=F,ft()}),St("p",{class:"ed-help",textContent:"足したい壁をクリックします。大きさは決まった値で入り、あとから数字で直せます。"})):r==="wall"?k.append(St("h4",{textContent:"壁を引く"}),St("p",{class:"ed-help",textContent:"始まりと終わりをクリックします。縦か横にそろい、近くの壁の位置に吸い付きます。Esc でやめます。"})):k.append(St("h4",{textContent:"選んだもの"}),St("p",{class:"ed-help",textContent:"窓・ドア・壁・部屋の名前をクリックすると、数字で直せます。図面と重ねて見比べてください。"}));return k}function Y(k,F,V){return St("div",{class:"ed-seg"},...k.map(([K,J])=>St("button",{type:"button",class:K===F?"on":"",textContent:J,onclick:()=>V(K)})))}function ct(){const k=at(),F=St("div",{class:"ed-checks"},St("h4",{textContent:`確認が必要　${k.filter(({w:V})=>!u.has(V)).length} 件`}));for(const{w:V,n:K}of k){const J=u.has(V),A=St("div",{class:`ed-chk${J?" done":""}`},St("span",{class:"ed-n",textContent:String(K)}),St("div",{class:"ed-chk-t"},St("span",{textContent:`${V.floor&&!(V.message??"").includes(`${V.floor.replace("F","")}階`)?`${V.floor.replace("F","")}階　`:""}${V.message??""}`})),St("button",{type:"button",class:"ed-ok",title:J?"確認を取り消す":"確認した",textContent:J?"↺":"確認した",onclick:N=>{N.stopPropagation(),J?u.delete(V):u.add(V),ft()}}));A.addEventListener("click",()=>{const N=n.floors.findIndex(ut=>ut.id===V.floor);N>=0&&N!==i&&(i=N,o=null,X()),V.position&&ht(V.position),ft()}),F.append(A)}return k.length||F.append(St("p",{class:"ed-help",textContent:"確認が必要なところはありません。"})),F}function gt(){m.replaceChildren(...n.floors.map((k,F)=>{const V=at().filter(({w:J})=>J.floor===k.id&&!u.has(J)).length,K=St("button",{type:"button",class:`ed-tab${F===i?" on":""}`,textContent:`${k.id.replace("F","")}階`,onclick:()=>{i=F,o=null,c=null,X(),ft()}});return V&&K.append(St("i",{textContent:String(V)})),K}))}function bt(){const k=[["select","選ぶ"],["wall","壁を引く"],["add","窓・ドアを足す"]],F=e.underlays.find(K=>K.floor===L().id),V=!!(F&&e.images[F.page]);T.replaceChildren(...k.map(([K,J])=>St("button",{type:"button",class:K===r?"on":"",textContent:J,onclick:()=>{r=K,c=null,K!=="select"&&(o=null),ft()}})),...V?[St("button",{type:"button",class:"under","aria-pressed":String(l),textContent:"元の図面",onclick:()=>{l=!l,ft()}})]:[]),S.replaceChildren(St("button",{type:"button",textContent:"＋",ariaLabel:"拡大",onclick:()=>rt(.8)}),St("button",{type:"button",textContent:"－",ariaLabel:"縮小",onclick:()=>rt(1.25)}),St("button",{type:"button",textContent:"全体",onclick:()=>X()}))}function ft(){gt(),bt(),st(),D.replaceChildren(Mt(),ct()),y.disabled=x.length===0,_.dataset.tool=r}function Rt(){if(!o)return;j();const k=L();o.kind==="opening"?k.openings=R().filter(F=>F.id!==o.id):o.kind==="wall"&&(k.walls=P().filter(F=>F.id!==o.id),k.openings=R().filter(F=>F.wall!==o.id)),o=null,ft()}function Ct(){const k=x.pop();k&&(n.floors=JSON.parse(k),o=null,ft())}function Dt(k,F){var K;if(Math.hypot(F[0]-k[0],F[1]-k[1])<100)return;j();const V=B(`${L().id}w`,new Set(P().map(J=>J.id)));((K=L()).walls??(K.walls=[])).push({id:V,kind:"interior",p1:k,p2:F,height_mm:null,drop_mm:null}),f.add(`${V}.new`)}function Wt(k,F){var ut;const V=a==="window",K=V?1690:780,J=pr(k);if(J<K+100)return;j();const A=B(`${L().id}o`,new Set(R().map(xt=>xt.id))),N={id:A,wall:k.id,type:V?"window_fix":"swing",from_mm:Math.round(mr(F-K/2,0,J-K)),width_mm:K,height_mm:null,sill_mm:null,code:null,hinge:V?null:"p1",side:null};((ut=L()).openings??(ut.openings=[])).push(N),f.add(`${A}.new`),r="select",o={kind:"opening",id:A}}let zt=null;E.addEventListener("pointerdown",k=>{E.setPointerCapture(k.pointerId),zt={x:k.clientX,y:k.clientY,vx:p.x,vy:p.y,moved:!1}}),E.addEventListener("pointermove",k=>{if(h=r==="wall"?H(nt(k),c):null,zt){const F=k.clientX-zt.x,V=k.clientY-zt.y;if(Math.hypot(F,V)>4&&(zt.moved=!0),zt.moved){const K=p.w/E.clientWidth;p={...p,x:zt.vx-F*K,y:zt.vy-V*K},mt()}}r==="wall"&&st()}),E.addEventListener("pointerup",k=>{const F=zt==null?void 0:zt.moved;zt=null,!F&&z(nt(k),k)}),E.addEventListener("wheel",k=>{k.preventDefault(),rt(k.deltaY>0?1.15:1/1.15,nt(k))},{passive:!1});function z(k,F){const V=p.w/Math.max(1,E.clientWidth)*(F.pointerType==="touch"?22:10);if(r==="wall"){const J=H(k,c);return c?(Dt(c,J),c=J):c=H(k),ft()}if(r==="add"){const J=P().map(A=>({w:A,...et(k,A)})).filter(A=>A.d<=Math.max(V,150)).sort((A,N)=>A.d-N.d)[0];return J&&Wt(J.w,J.t),ft()}const K=R().map(J=>{const A=P().find(N=>N.id===J.wall);return A?{o:J,...et(k,A),w:A}:null}).filter(J=>!!J&&J.d<=Math.max(V,160)&&J.t>=J.o.from_mm-V&&J.t<=J.o.from_mm+J.o.width_mm+V).sort((J,A)=>J.d-A.d)[0];if(K)o={kind:"opening",id:K.o.id};else{const J=U().filter(N=>N.name&&Math.abs(N.seed[0]-k[0])<1e3&&Math.abs(N.seed[1]-k[1])<350).sort((N,ut)=>Math.hypot(N.seed[0]-k[0],N.seed[1]-k[1])-Math.hypot(ut.seed[0]-k[0],ut.seed[1]-k[1]))[0],A=P().map(N=>({w:N,...et(k,N)})).filter(N=>N.d<=Math.max(V,160)).sort((N,ut)=>N.d-ut.d)[0];o=J?{kind:"room",id:J.id}:A?{kind:"wall",id:A.w.id}:null}ft()}window.addEventListener("keydown",k=>{var V;if(s.hidden)return;const F=(V=k.target)==null?void 0:V.matches("input, textarea");k.key==="Escape"?c?(c=null,ft()):o?(o=null,ft()):F||C():!F&&(k.key==="Delete"||k.key==="Backspace")?(k.preventDefault(),Rt()):!F&&(k.ctrlKey||k.metaKey)&&k.key.toLowerCase()==="z"&&(k.preventDefault(),Ct())}),y.addEventListener("click",Ct),b.addEventListener("click",()=>C()),g.addEventListener("click",()=>{const k=JSON.parse(JSON.stringify(n)),F=W();F&&(k.stage="confirmed",k.warnings=(k.warnings??[]).filter(V=>{var K;return!((K=n.warnings)!=null&&K.some(J=>u.has(J)&&J.message===V.message&&J.floor===V.floor&&JSON.stringify(J.position)===JSON.stringify(V.position)))})),s.hidden=!0,t(k,F)}),window.addEventListener("resize",()=>{s.hidden||X()});function C(k=!1){!k&&W()&&!window.confirm("直したところは、まだ 3D に反映されていません。閉じますか？")||(s.hidden=!0)}return{get visible(){return!s.hidden},open(k){e=k,n=JSON.parse(JSON.stringify(k.plan)),i=0,r="select",o=null,c=null,l=!0,x=[],u.clear(),f.clear(),d=0,v.textContent=k.name,s.hidden=!1,X(),ft(),X()},redraw(){s.hidden||(bt(),st())},close:()=>C(!0)}}function kr(s){let t=2166136261,e=16777619^s.length;for(let n=0;n<s.length;n++){const i=s.charCodeAt(n);t=Math.imul(t^i,16777619)>>>0,e=Math.imul(e^i,16777623)>>>0}return t.toString(16).padStart(8,"0")+e.toString(16).padStart(8,"0")}function Gh(s,t,e,n=[],i=new Date){return{format:"miruie-selection",version:"1.1.0",plan:s,planName:t,savedAt:i.toISOString(),picks:[...e].map(r=>({target:r.target,targetLabel:r.targetLabel,category:r.category,productId:r.product.id,variantId:r.variant.id,maker:r.product.maker,series:r.product.series,variantName:r.variant.name,code:r.variant.code??null,verified:r.variant.verified})),pins:n.map(r=>({...r}))}}function Ia(s){var e,n;const t=s;if(!t||t.format!=="miruie-selection")throw new Error("選んだ建材のファイルではありません");if(!/^1\./.test(String(t.version??"")))throw new Error(`このバージョン（${t.version}）には対応していません`);if(!Array.isArray(t.picks))throw new Error("picks がありません");for(const i of t.picks)if(!(i!=null&&i.target)||!i.productId||!i.variantId)throw new Error("選んだ建材の中に、足りない項目があります");if(t.pins!==void 0){if(!Array.isArray(t.pins))throw new Error("pins の形式が違います");for(const i of t.pins){const r=a=>Array.isArray(a)&&a.length===3&&a.every(o=>typeof o=="number"&&Number.isFinite(o));if(!(i!=null&&i.id)||!r(i.at)||!r((e=i.view)==null?void 0:e.pos)||!r((n=i.view)==null?void 0:n.target))throw new Error("修正のピンの中に、足りない項目があります");if(typeof i.text!="string")throw new Error("修正のピンの文が不正です")}}return t}function Uv(s,t){const e=[],n=[];for(const i of s.picks){const r=t.products.find(o=>o.id===i.productId),a=r==null?void 0:r.variants.find(o=>o.id===i.variantId);r&&a?e.push({category:r.category,target:i.target,targetLabel:i.targetLabel,product:r,variant:a}):n.push(i)}return{picks:e,missing:n}}function Bv(s,t,e=[]){const n=[...t].map(r=>`・${r.targetLabel}：${r.product.maker} ${r.product.series} ${r.variant.name}${r.variant.code?`（${r.variant.code}）`:""}${r.variant.verified?"":"　※色は仮"}`),i=[`【選んだ建材】${s}`,...n.length?n:["・なし"]];if(e.length){i.push("","【修正のお願い】");for(const r of[...e].sort((a,o)=>a.no-o.no))i.push(`${r.no}. ${r.place?`（${r.place}）`:""}${r.text.trim()||"（文なし）"}${r.done?"　※対応済み":""}`)}return i.join(`
`)}const Vh={floor:{label:"床材",scope:"room"},wetFloor:{label:"水回りの床",scope:"room"},wallcloth:{label:"クロス",scope:"house"},door:{label:"室内の建具",scope:"house"},entranceDoor:{label:"玄関ドア",scope:"house"},sash:{label:"サッシ",scope:"house"},kitchen:{label:"キッチン",scope:"house"},bath:{label:"浴室",scope:"house"},toilet:{label:"トイレ",scope:"house"},vanity:{label:"洗面",scope:"house"},porchTile:{label:"ポーチ・玄関のタイル",scope:"house"}};function Gv(s){const t=s;if(!t||t.format!=="miruie-catalog")throw new Error("建材カタログの形式ではありません");if(!/^1\./.test(String(t.version??"")))throw new Error(`カタログのバージョン（${t.version}）に対応していません`);if(!Array.isArray(t.products))throw new Error("products がありません");const e=new Set;for(const n of t.products){if(!(n!=null&&n.id)||!(n.category in Vh))throw new Error(`商品 ${(n==null?void 0:n.id)??"?"} の場所（category）が不正です`);if(!Array.isArray(n.variants)||!n.variants.length)throw new Error(`商品 ${n.id} に色がありません`);for(const i of n.variants){const r=`${n.id}/${i.id}`;if(e.has(r))throw new Error(`同じ id が2つあります：${r}`);if(e.add(r),!/^#[0-9a-fA-F]{6}$/.test(i.color??""))throw new Error(`${r} の色（color）が不正です`);if(!["planks","tile","cloth","plain","woodgrain"].includes(i.pattern))throw new Error(`${r} の模様（pattern）が不正です`)}}return t}const vt=s=>document.querySelector(s),Pt=new zx(vt("#view")),zo=vt("#hint"),Hh=[{name:"ホワイト",color:"#ecebe6"},{name:"ライトグレー",color:"#d3d5d3"},{name:"ベージュ",color:"#b9ad99"},{name:"グレー",color:"#7d7a73"},{name:"チャコール",color:"#55575b"},{name:"ブラック",color:"#2a2b2e"},{name:"ブラウン",color:"#5a3d2b"}],Vv=[{name:"チャコール",color:"#3c3e41"},{name:"ブラック",color:"#222326"},{name:"グレー",color:"#7d7f82"},{name:"ブラウン",color:"#5a4033"}];let Wh=Hh,Qo="#d3d5d3",Dc="#3c3e41";function Hv(s,t){var e,n;document.title=`${t} - MIRUIE`,vt("#title").textContent=t,vt("#subtitle").textContent=s.meta.subtitle??"",vt("#specs").innerHTML=(s.meta.specs??[]).map(i=>`<dt>${Oe(i.label)}</dt><dd>${Oe(i.value)}</dd>`).join(""),vt("#note").textContent=s.meta.note??"",Wh=(n=(e=s.palettes)==null?void 0:e.exterior)!=null&&n.length?s.palettes.exterior:Hh,za(s)}let cn="exterior";function ta(s,t){var e;return t.group==="exterior"?"exterior":t.labels??t.level??((e=s.levels.find(n=>t.id.startsWith(`int${n.id}-`)||t.id===`plan${n.id}`))==null?void 0:e.id)??"exterior"}function za(s,t=cn,e=!1){cn=t==="exterior"||s.levels.some(o=>o.id===t)?t:"exterior";const n=vt("#floorSeg");n.innerHTML="";for(const o of[{id:"exterior",label:"外観"},...s.levels.map(l=>({id:l.id,label:l.name}))]){const l=document.createElement("button");l.type="button",l.setAttribute("role","radio"),l.setAttribute("aria-checked",String(o.id===cn)),l.textContent=o.label,l.addEventListener("click",()=>za(s,o.id,!0)),n.appendChild(l)}const i=vt("#subViews");i.innerHTML="";const r=(o,l)=>{const c=document.createElement("button");c.type="button",c.dataset.v=o.id,c.textContent=l,c.setAttribute("aria-pressed",String(o.id===vi)),c.addEventListener("click",()=>Pt.setView(o.id)),i.appendChild(c)},a=s.views.filter(o=>ta(s,o)===cn);if(cn==="exterior"?a.forEach(o=>r(o,`${o.label}から`)):(a.filter(o=>o.group==="plan").forEach(o=>r(o,"上から")),a.filter(o=>o.group==="interior").forEach(o=>r(o,o.label))),vt("#views").innerHTML="",cn!=="exterior"&&Wv(s,cn),e){cn==="exterior"?$n="exterior":($n==="exterior"||$n==="roof")&&($n="floor");const o=cn==="exterior"?a[0]:a.find(l=>l.group==="plan")??a[0];o&&Pt.setView(o.id)}Yn()}function $h(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[r,a]=s[(e+1)%s.length];t+=n*a-r*i}return Math.abs(t/2)}function Wv(s,t){const e=s.rooms.filter(a=>a.level===t&&a.polygon&&/帖/.test(a.sub??"")).map(a=>({name:a.name,m2:$h(a.polygon)}));if(!e.length)return;const n=e.reduce((a,o)=>a+o.m2,0),i=a=>`<td>${a.toFixed(2)}</td><td>${(a/$i.jo).toFixed(1)}</td><td>${(a/$i.tsubo).toFixed(2)}</td>`,r=document.createElement("div");r.className="group",r.innerHTML=`<h2>この階の広さ</h2><table class="areas"><thead><tr><th>部屋</th><th>㎡</th><th>帖</th><th>坪</th></tr></thead><tbody>${e.map(a=>`<tr><th>${Oe(a.name)}</th>${i(a.m2)}</tr>`).join("")}</tbody><tfoot><tr><th>合計</th>${i(n)}</tr></tfoot></table><p class="help">壁の芯で測った広さです（帖＝㎡÷1.6562、坪＝㎡÷3.3124）。</p>`,vt("#views").appendChild(r)}let ea=[],vr=[];function $v(s,t=[]){ea=s,vr=t,vt("#issuesBox").hidden=!s.length&&!t.length,vt("#defaultedBox").hidden=!t.length,vt("#defaultedCount").textContent=t.length?`（${t.length}種類）`:"",vt("#defaulted").innerHTML=t.map(e=>`<li>${Oe(e)}</li>`).join(""),vt("#issueCount").textContent=s.length?`（${s.length}件）`:"",nu=s.length,Fa(),vt("#issues").innerHTML=s.map(e=>`<li><b>${Oe(e.level??"全体")}</b>${Oe(e.message)}</li>`).join("")}function Oe(s){return s.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}let vi;Pt.onViewChange=s=>{vi=s.id,Pt.model&&ta(Pt.model,s)!==cn&&za(Pt.model,ta(Pt.model,s)),l_(),document.querySelectorAll("[data-v]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.v===s.id?"true":"false")),Fe||Na(),Yn()};const na=vt("#hqBtn"),Xh=()=>{na.setAttribute("aria-pressed",String(Pt.highQuality)),na.textContent=Pt.highQuality?"高精細：オン":"高精細：オフ"};na.addEventListener("click",()=>{Pt.highQuality=!Pt.highQuality,Xh()});Xh();const hi=kv(vt("#loader"));let jh=null;async function qh(){await hi.play(jh),Pt.rise(),await hi.leave()}let Is=null,mi="plan";const Yh=s=>`miruie:door:${s}`;function Xv(s){try{const t=localStorage.getItem(Yh(s));return Nh.find(e=>String(e)===t)??"plan"}catch{return"plan"}}function jv(s){if(!(!Is||s===mi)){mi=s;try{localStorage.setItem(Yh(ee.id),String(s))}catch{}Pt.rebuild(Fh(Is,s),vi);for(const t of ae.values())Pt.applyToTarget(t.target,Zi(t.product,t.variant),t.variant);Pt.materials.setExteriorColor(Qo),On(),Yn(),Ns("室内ドアの高さ",Da(s))}}function qv(){const s=document.createElement("div");s.className="doorh",s.setAttribute("role","group"),s.setAttribute("aria-label","室内ドアの高さ");const t=document.createElement("div");for(const n of Nh){const i=document.createElement("button");i.type="button",i.textContent=Da(n),i.setAttribute("aria-pressed",String(n===mi)),i.addEventListener("click",()=>jv(n)),t.appendChild(i)}const e=document.createElement("span");return e.textContent="ドアの高さ",s.append(t,e),s}function Nr(s,t,e,n=!1){var o;let i,r=[],a=[];if((s==null?void 0:s.format)==="plan-interchange"){const l=Mv(s);i=l.model,r=l.issues,a=l.defaulted,console.info("[MIRUIE]",l.summary)}else if((s==null?void 0:s.version)===1&&Array.isArray(s.walls))i=s;else throw new Error("間取りデータの形式が違います（plan-interchange の JSON を開いてください）");jh=s,Is=i,mi=Xv(e),Pt.load(Fh(i,mi)),Pt.materials.resetLibrary(),Pt.invalidate(),ae.clear(),Fe=null,Na(),se=[],ee={id:e,name:t,sample:n},Xi=null,Ye=null,vt("#planSave").hidden=!0,vt("#reviewBtn").hidden=!0,vt("#startCard").hidden=!n,Os(),On(),s_(),$n=((o=i.views[0])==null?void 0:o.group)==="exterior"?"exterior":"floor",Hv(i,t),$v(r,a),i.views[0]&&Pt.setView(i.views[0].id)}const Ss=vt("#fileInput");vt("#openBtn").addEventListener("click",()=>Ss.click());vt("#startOpen").addEventListener("click",()=>Ss.click());vt("#startClose").addEventListener("click",()=>vt("#startCard").hidden=!0);Ss.addEventListener("change",()=>{const s=[...Ss.files??[]];Ss.value="",s.length&&Or(s)});const ka=vt("#drop");let Ar=0;const Yv=s=>{var t;return!!((t=s.dataTransfer)!=null&&t.types.includes("Files"))};window.addEventListener("dragenter",s=>{s.preventDefault(),Yv(s)&&(Ar++,ka.hidden=!1)});window.addEventListener("dragleave",()=>{--Ar<=0&&(Ar=0,ka.hidden=!0)});window.addEventListener("dragover",s=>s.preventDefault());window.addEventListener("drop",s=>{var i,r,a;s.preventDefault(),Ar=0,ka.hidden=!0;const t=(i=s.dataTransfer)==null?void 0:i.getData(Jh);if(t){const o=Kv(t);o&&Qh(s.clientX,s.clientY,o.product,o.variant);return}const e=[...((r=s.dataTransfer)==null?void 0:r.items)??[]].map(o=>{var l;return((l=o.webkitGetAsEntry)==null?void 0:l.call(o))??null}),n=[...((a=s.dataTransfer)==null?void 0:a.files)??[]];Zv(e,n).then(({files:o,folder:l})=>{o.length&&Or(o,l)})});async function Zv(s,t){var r;const e=s.filter(a=>!!a);if(!e.some(a=>a.isDirectory))return{files:t};const n=[],i=async(a,o)=>{if(a.isFile&&a.file)n.push(await new Promise((l,c)=>a.file(l,c)));else if(a.isDirectory&&a.createReader&&o<3){const l=a.createReader();for(;;){const c=await new Promise((h,d)=>l.readEntries(h,d));if(!c.length)break;for(const h of c)await i(h,o+1)}}};for(const a of e)await i(a,0);return{files:n,folder:(r=e.find(a=>a.isDirectory))==null?void 0:r.name}}async function Or(s,t){var i;const e=s.filter(r=>/\.json$/i.test(r.name)).sort((r,a)=>+(a.name.toLowerCase()==="plan.json")-+(r.name.toLowerCase()==="plan.json")),n=s.filter(r=>/\.pdf$/i.test(r.name));if(!e.length)return n.length===1?Jv(n[0]):alert(n.length?"PDF が複数あります。読み取る平面図の PDF を 1 つだけ選んでください。":"平面図の PDF か、間取りデータ（plan.json）が見つかりませんでした。");for(const r of e){if(r.size>20*1024*1024)continue;let a,o;try{o=await r.text(),a=JSON.parse(o)}catch{continue}const l=a==null?void 0:a.format;try{if(l==="miruie-selection")return o_(Ia(a));if(l==="plan-interchange"||(a==null?void 0:a.version)===1){const c=r.name.replace(/\.json$/i,""),h=(i=a==null?void 0:a.meta)==null?void 0:i.title,d=t??h??(c.toLowerCase()==="plan"?"間取り（plan.json）":c);return Nr(a,d,kr(o))}}catch(c){return alert(`開けませんでした：${c.message}`)}}alert("開ける JSON が見つかりませんでした（plan-interchange の plan.json を開いてください）")}let Xi=null,ko=!1,Ye=null;const Zh=Fv(vt("#editor"),(s,t)=>{if(!Ye||!t||(ae.size||se.length)&&!confirm("直した間取りで 3D を作り直します。選んだ建材と修正のピンは外れます。よろしいですか？"))return;const{name:e,underlays:n,images:i}=Ye,r=JSON.stringify(s,null,1);Nr(s,e,kr(r)),Xi={name:e,text:r},vt("#planSave").hidden=!1,Ye={plan:s,name:e,underlays:n,images:i},vt("#reviewBtn").hidden=!1,Pt.rise(),be("直した間取りで 3D を作り直しました",4e3)});vt("#reviewBtn").addEventListener("click",()=>{Ye&&Zh.open({plan:Ye.plan,name:Ye.name,underlays:Ye.underlays,images:Ye.images})});async function Jv(s){if(!ko){ko=!0,vt("#toast").hidden=!0,hi.show();try{const{readPdfPlan:t,renderPdfPages:e}=await Uc(async()=>{const{readPdfPlan:u,renderPdfPages:f}=await import("./pdfplan-CffFUuy4.js");return{readPdfPlan:u,renderPdfPages:f}},__vite__mapDeps([0,1]),import.meta.url),n=await s.arrayBuffer(),{plan:i,counts:r,underlays:a}=await t(n),o=JSON.stringify(i,null,1),l=s.name.replace(/\.pdf$/i,"");Nr(i,l,kr(o)),Xi={name:l,text:o},vt("#planSave").hidden=!1;const c={};Ye={plan:i,name:l,underlays:a,images:c},vt("#reviewBtn").hidden=!1;const h=Ye,d=[...new Set(a.map(u=>u.page))];e(n,d).then(u=>{if(Ye!==h){u.forEach(f=>f&&URL.revokeObjectURL(f));return}d.forEach((f,x)=>c[f]=u[x]),Zh.redraw()}),await qh(),be(`読み取りました（${r.floors}階分・壁${r.walls}・窓${r.windows}（寸法あり${r.sized}）・ドア${r.doors}（高さあり${r.doorsSized}）・部屋${r.rooms}・設備${r.fixtures}）。右上の「読み取りを確認」で、図面と見比べて直せます`,9e3)}catch(t){hi.hide(),console.error(t),alert(`読み取れませんでした：${t.message}`)}finally{ko=!1}}}vt("#planSave").addEventListener("click",()=>{if(!Xi)return;const s=document.createElement("a");s.href=URL.createObjectURL(new Blob([Xi.text],{type:"application/json"})),s.download=`${Xi.name}.plan.json`,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),1e3)});const Jh="application/x-miruie-material";let ze=null,Fe=null;const ae=new Map,Zi=(s,t)=>`${s.id}/${t.id}`;function Kv(s){const[t,e]=s.split("/"),n=ze==null?void 0:ze.products.find(r=>r.id===t),i=n==null?void 0:n.variants.find(r=>r.id===e);return n&&i?{product:n,variant:i}:null}function Kh(){const s=vi;if(!(s!=null&&s.startsWith("int")))return null;const t=`floor:${s.slice(3)}`;return Pt.hasTarget(t)?t:null}const ia=vt("#now");function Ns(s,t=""){ia.innerHTML=`${Oe(s)}${t?`<b>${Oe(t)}</b>`:""}`,ia.hidden=!1}function Na(){ia.hidden=!0}const Qv={floor:"床",wetFloor:"水まわりの床",wallcloth:"壁紙",door:"建具",exterior:"外壁",roof:"屋根"},t_=["floor","wallcloth","door","wetFloor","exterior","roof"];let $n="floor";function e_(s){if(s==="wallcloth")return ae.get("house:wallcloth");if(s==="door")return ae.get("house:door");if(s==="floor"||s==="wetFloor"){const t=Kh();return t?ae.get(t):void 0}}function Ic(s,t,e,n){const i=document.createElement("button");return i.type="button",i.className=e.on?"chip on":"chip",i.setAttribute("aria-pressed",String(!!e.pending)),e.key&&(i.dataset.key=e.key),i.title=e.title??s,i.innerHTML=`<i style="background:${t}"></i><span>${Oe(s)}</span>`,i.addEventListener("click",n),i}function Yn(){const s=vt("#cats"),t=vt("#chips"),e=vt("#prodNote"),n=t_.filter(a=>a==="exterior"||a==="roof"||(ze==null?void 0:ze.products.some(o=>o.category===a))),i=n.includes($n)?$n:n[0];s.innerHTML="";for(const a of n){const o=document.createElement("button");o.type="button",o.setAttribute("role","tab"),o.setAttribute("aria-selected",String(a===i)),o.textContent=Qv[a],o.addEventListener("click",()=>{$n=a,Yn()}),s.appendChild(o)}if(ae.size){const a=document.createElement("button");a.type="button",a.className="undo",a.textContent="すべて元に戻す",a.addEventListener("click",()=>vt("#selReset").click()),s.appendChild(a)}const r=t.scrollLeft;if(t.innerHTML="",e.textContent="",i==="exterior"||i==="roof"){const a=i==="exterior"?Wh:Vv,o=i==="exterior"?Qo:Dc;for(const{name:l,color:c}of a)t.appendChild(Ic(l,c,{on:c===o},()=>{i==="exterior"?(Qo=c,Pt.materials.setExteriorColor(c)):(Dc=c,Pt.materials.setRoofColor(c)),Pt.invalidate(),Ns(i==="exterior"?"家全体の外壁":"屋根",l),Yn()}))}else{const a=(ze==null?void 0:ze.products.filter(l=>l.category===i))??[];e.textContent=a.map(l=>`${l.maker} ${l.series}`).join("、")+(a.some(l=>l.variants.some(c=>!c.verified))?"（色は目安です）":"");const o=e_(i);i==="door"&&Is&&Pv(Is)&&t.appendChild(qv());for(const l of a)for(const c of l.variants){const h=Zi(l,c),d=Ic(c.name,c.color,{on:!!o&&Zi(o.product,o.variant)===h,pending:(Fe==null?void 0:Fe.product)===l&&Fe.variant===c,key:h,title:c.verified?c.name:`${c.name}：色は目安です`},()=>i_(l,c));d.draggable=!0,d.addEventListener("dragstart",u=>{var f;(f=u.dataTransfer)==null||f.setData(Jh,h),u.dataTransfer.effectAllowed="copy"}),t.appendChild(d)}}t.scrollLeft=r}function n_(s){Yn()}function i_(s,t){if(Vh[s.category].scope==="house"){if(s.category==="wallcloth")return No("house:wallcloth","家全体の壁紙",s,t);if(s.category==="door")return No("house:door","家全体の室内建具",s,t)}const e=Kh();if(e)return No(e,`${Pt.floorLabel(e)} の床`,s,t);Fr((Fe==null?void 0:Fe.variant)===t?null:{product:s,variant:t})}function No(s,t,e,n){Pt.applyToTarget(s,Zi(e,n),n),ae.set(s,{category:e.category,target:s,targetLabel:t,product:e,variant:n}),Fe=null,Os(),kn(),Ns(t,n.name)}function Fr(s){Fe=s,s?Ns("変えたい部屋の床を、3D の上で触ってください",s.variant.name):Na(),Yn()}function Qh(s,t,e,n){const i=Pt.applyAt(s,t,e.category,Zi(e,n),n);if(!i.ok)return be(i.reason);ae.set(i.target,{category:e.category,target:i.target,targetLabel:i.label,product:e,variant:n}),Os(),kn(),Ns(i.label,n.name)}function Os(){const s=[...ae.values()];if(Fa(),ze&&(vt("#picksBox").hidden=!1),Yn(),!s.length){vt("#picks").innerHTML='<li class="empty">まだ選んでいません</li>';return}vt("#picks").innerHTML=s.map(t=>`<li><i style="background:${t.variant.color}"></i><div><b>${Oe(t.targetLabel)}</b><span>${Oe(t.product.maker)} ${Oe(t.product.series)} ${Oe(t.variant.name)}${t.variant.verified?"":"（色は仮）"}</span></div></li>`).join("")}let zc=0;function be(s,t=3200){const e=vt("#toast");e.textContent=s,e.hidden=!1,clearTimeout(zc),zc=window.setTimeout(()=>e.hidden=!0,t)}{const s=Pt.renderer.domElement;let t=null;s.addEventListener("pointerdown",e=>t={x:e.clientX,y:e.clientY,t:performance.now()}),s.addEventListener("pointerup",e=>{if(!t)return;const n=Math.hypot(e.clientX-t.x,e.clientY-t.y),i=performance.now()-t.t;if(t=null,n>=6||i>=500)return;if(Ur)return a_(e.clientX,e.clientY);const r=Pt.pinAt(e.clientX,e.clientY);if(r)return aa(r);Fe&&Qh(e.clientX,e.clientY,Fe.product,Fe.variant)})}const tu=fetch("catalog/catalog.json").then(s=>{if(!s.ok)throw new Error("建材カタログが見つかりません");return s.json()}).then(s=>{ze=Gv(s),n_(),vt("#picksBox").hidden=!1}).catch(s=>console.error(s));let ee={id:"",name:"",sample:!1};const sa="miruie:last",ra=()=>`miruie:selection:${ee.id}`;function kn(){if(ee.id)try{ae.size||se.length?localStorage.setItem(ra(),JSON.stringify(Gh(ee.id,ee.name,ae.values(),se))):localStorage.removeItem(ra())}catch{}}async function s_(){await tu;let s=null;try{s=localStorage.getItem(ra())}catch{return}if(!s&&ze&&!ee.sample)return r_();try{ee.sample||localStorage.setItem(sa,JSON.stringify({id:ee.id,name:ee.name}))}catch{}if(!(!s||!ze))try{const t=Ia(JSON.parse(s)),e=Oa(t);se=t.pins??[],On(),(e||se.length)&&be(`前回の状態を戻しました（建材 ${e} 件・ピン ${se.length} 件）`)}catch{}}async function r_(){let s=null,t=null;try{s=JSON.parse(localStorage.getItem(sa)??"null"),t=s&&s.id!==ee.id?localStorage.getItem(`miruie:selection:${s.id}`):null,localStorage.setItem(sa,JSON.stringify({id:ee.id,name:ee.name}))}catch{return}if(!s||!t)return;let e;try{e=Ia(JSON.parse(t))}catch{return}if(!e.picks.length&&!(e.pins??[]).length||!confirm(`前に開いた「${s.name}」で選んだ建材 ${e.picks.length} 件と修正のピン ${(e.pins??[]).length} 件を、この間取りに引き継ぎますか？
（図面を直して出力し直したときに使います。部屋の名前で合わせます）`))return;const n=Oa(e);se=e.pins??[],On(),kn(),be(`引き継ぎました（建材 ${n} 件・ピン ${se.length} 件）`)}function Oa(s){if(!ze)return 0;const{picks:t,missing:e}=Uv(s,ze);let n=0;for(let i of t){if(!Pt.hasTarget(i.target)){const r=i.target.startsWith("floor:")?Pt.findFloorTarget(i.targetLabel.replace(/ の床$/,"")):null;if(!r)continue;i={...i,target:r}}Pt.applyToTarget(i.target,Zi(i.product,i.variant),i.variant),ae.set(i.target,i),n++}return Os(),e.length&&be(`カタログにない建材が ${e.length} 件あり、戻せませんでした`),n}async function o_(s){if(await tu,s.plan!==ee.id&&!confirm(`「${s.planName}」で選んだ建材です。今開いている間取りとは違いますが、当てはまる場所だけ反映しますか？`))return;Pt.resetMaterials(),ae.clear();const t=Oa(s),e=s.plan===ee.id;e&&(se=s.pins??[]),On(),kn(),be(`読み込みました（建材 ${t} 件${e?`・ピン ${se.length} 件`:"。ピンは違う間取りなので読み込んでいません"}）`)}vt("#selExport").addEventListener("click",()=>{if(!ae.size&&!se.length)return be("まだ建材もピンもありません");const s=new Blob([JSON.stringify(Gh(ee.id,ee.name,ae.values(),se),null,2)],{type:"application/json"}),t=document.createElement("a");t.href=URL.createObjectURL(s),t.download=`${ee.name}_選んだ建材.json`.replace(/[\\/:*?"<>|]/g,"_"),t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)});const _r=vt("#selInput");vt("#selImport").addEventListener("click",()=>_r.click());_r.addEventListener("change",()=>{var t;const s=(t=_r.files)==null?void 0:t[0];_r.value="",s&&Or([s])});vt("#selCopy").addEventListener("click",async()=>{if(!ae.size&&!se.length)return be("まだ建材もピンもありません");const s=Bv(ee.name,ae.values(),se);try{await navigator.clipboard.writeText(s)}catch{const t=document.createElement("textarea");t.value=s,document.body.appendChild(t),t.select(),document.execCommand("copy"),t.remove()}be("一覧をコピーしました。メールや見積もりに貼り付けられます")});vt("#selReset").addEventListener("click",()=>{ae.size&&confirm("選んだ建材をすべて外して、最初の見た目に戻しますか？（このブラウザの保存も消えます）")&&(Pt.resetMaterials(),ae.clear(),Os(),kn(),be("最初の見た目に戻しました"))});const Cr=vt("#issueToggle");function eu(s,t=!0){if(Pt.showIssueMarkers(s),Cr.setAttribute("aria-pressed",String(s)),Cr.textContent=s?"赤い目印：表示":"赤い目印：非表示",t)try{localStorage.setItem("miruie:issueMarkers",s?"on":"off")}catch{}}Cr.addEventListener("click",()=>eu(Cr.getAttribute("aria-pressed")!=="true"));try{localStorage.getItem("miruie:issueMarkers")==="off"&&eu(!1,!1)}catch{}vt("#issueCopy").addEventListener("click",async()=>{if(!ea.length&&!vr.length)return be("確認が必要なところはありません");const s=[`【図面の読み取りの確認】${ee.name}`,...ea.map(t=>`・${t.level??"全体"}：${t.message}`),...vr.length?["","【既定値で補ったところ】",...vr.map(t=>`・${t}`)]:[]].join(`
`);try{await navigator.clipboard.writeText(s),be("確認事項をコピーしました。設計やえんちゃんへの連絡に貼り付けられます")}catch{be("コピーできませんでした")}});let se=[],Ur=!1;const oa=vt("#pinMode");function Fs(s){Ur=s,oa.setAttribute("aria-pressed",String(s)),oa.textContent=s?"3D の場所を触ってください（やめる）":"ピンを立てる";const t=vt("#quickPin");t.setAttribute("aria-pressed",String(s)),t.textContent=s?"やめる":"ピンを立てる",s&&(Fr(null),Qi(),be("直してほしい場所を、3D の上で触ってください"))}oa.addEventListener("click",()=>Fs(!Ur));function a_(s,t){var r;const e=Pt.pickPoint(s,t);if(!e)return be("建物の上を触ってください");const n=se.reduce((a,o)=>Math.max(a,o.no),0)+1,i={id:Math.random().toString(36).slice(2,10),no:n,at:e.at,place:e.place,view:Pt.cameraState(vi),text:"",done:!1,createdAt:new Date().toISOString()};se.push(i),Fs(!1),On(i.id),kn(),Va("fix"),(r=document.querySelector(`#pins li[data-id="${i.id}"] textarea`))==null||r.focus()}function aa(s,t=!1){var n;const e=se.find(i=>i.id===s);e&&(Pt.flyTo(e.view),On(s),t?Qi():(Va("fix"),(n=document.querySelector(`#pins li[data-id="${s}"]`))==null||n.scrollIntoView({block:"nearest"})))}let kc=0;function On(s){Pt.setPins(se,s),Fa(),vt("#pinsBox").hidden=!1;const t=vt("#pins");t.innerHTML="";for(const e of[...se].sort((n,i)=>n.no-i.no)){const n=document.createElement("li");n.dataset.id=e.id,n.className=e.done?"done":"",n.innerHTML=`<button type="button" class="no" title="この見え方に戻る">${e.no}</button><textarea placeholder="直してほしいことを書く（例：窓をもう少し大きく）"></textarea><div class="row"><span>${Oe(e.place||"場所の名前なし")}</span><button type="button" data-a="see">見る</button><button type="button" data-a="done">${e.done?"未対応に戻す":"対応済み"}</button><button type="button" data-a="del">削除</button></div>`;const i=n.querySelector("textarea");i.value=e.text,i.addEventListener("input",()=>{e.text=i.value,clearTimeout(kc),kc=window.setTimeout(kn,400)}),n.querySelector(".no").addEventListener("click",()=>aa(e.id,!0)),n.querySelector('[data-a="see"]').addEventListener("click",()=>aa(e.id,!0)),n.querySelector('[data-a="done"]').addEventListener("click",()=>{e.done=!e.done,On(e.id),kn()}),n.querySelector('[data-a="del"]').addEventListener("click",()=>{confirm(`ピン ${e.no} を削除しますか？`)&&(se=se.filter(r=>r!==e),On(),kn())}),t.appendChild(n)}}let Nc=0;function l_(){var e;const s=(e=Pt.model)==null?void 0:e.views.find(n=>n.id===vi),t=matchMedia("(pointer: coarse)").matches;zo.textContent=s!=null&&s.look?t?"指でなぞって見回す ・ 下のボタンで歩く ・ 床を 2 回タップで移動":"ドラッグで見回す ・ W A S D で歩く ・ 床をダブルクリックで移動":t?"1 本指で回転 ・ 2 本指で拡大と移動":"ドラッグで回転 ・ ホイールで拡大 ・ 右ドラッグで移動",vt("#walkpad").hidden=!(s!=null&&s.look),zo.classList.remove("fade"),clearTimeout(Nc),Nc=window.setTimeout(()=>zo.classList.add("fade"),6e3)}let nu=0;function Fa(){const s=(e,n)=>{const i=vt(e);i.hidden=!n,i.textContent=String(n)},t=se.filter(e=>!e.done).length;s("#badgeMaterial",ae.size),s("#badgeFix",t+nu),s("#badgeMenu",t)}function Ua(s,t=!0){var e;if(document.querySelectorAll(".tabs [data-tab]").forEach(n=>n.setAttribute("aria-selected",String(n.dataset.tab===s))),document.querySelectorAll(".panel").forEach(n=>n.hidden=n.dataset.panel!==s),(e=document.querySelector(".drawer-body"))==null||e.scrollTo({top:0}),t)try{localStorage.setItem("miruie:tab",s)}catch{}}document.querySelectorAll(".tabs [data-tab]").forEach(s=>s.addEventListener("click",()=>Ua(s.dataset.tab)));try{const s=localStorage.getItem("miruie:tab");s&&document.querySelector(`.panel[data-panel="${s}"]`)&&Ua(s,!1)}catch{}const Br=vt("#drawer"),Ba=vt("#scrim"),Ga=vt("#menuBtn");function Va(s){s&&Ua(s,!1),Br.hidden=!1,Ba.hidden=!1,Ga.setAttribute("aria-expanded","true")}function Qi(){Br.hidden=!0,Ba.hidden=!0,Ga.setAttribute("aria-expanded","false")}Ga.addEventListener("click",()=>Br.hidden?Va():Qi());vt("#drawerClose").addEventListener("click",Qi);Ba.addEventListener("click",Qi);document.addEventListener("keydown",s=>{s.key==="Escape"&&!Br.hidden&&Qi()});vt("#quickPin").addEventListener("click",()=>Fs(!Ur));const c_=300;let Xn=null;vt("#quickRender").addEventListener("click",async()=>{if(Xn)return;const s=vt("#renderBox"),t=vt("#renderBar");s.hidden=!1,vt("#renderTitle").textContent="準備しています…",vt("#renderProg").textContent="",t.value=0,Fs(!1),Fr(null);try{const{startRender:e}=await Uc(async()=>{const{startRender:n}=await import("./render-iaS8mgIM.js");return{startRender:n}},__vite__mapDeps([2,1]),import.meta.url);Xn=await e(Pt,{target:c_,onProgress:(n,i,r)=>{vt("#renderTitle").textContent="高画質で描いています",t.value=n/i,vt("#renderProg").textContent=`${n} / ${i} 回 ・ ${Math.round(r)} 秒`},onDone:()=>{vt("#renderTitle").textContent="できあがりました"}})}catch(e){console.error(e),vt("#renderTitle").textContent="この端末では高画質で描けませんでした",vt("#renderProg").textContent=String(e.message??e).slice(0,120)}});vt("#renderSave").addEventListener("click",async()=>{if(!Xn)return;const s=await Xn.snapshot();if(!s)return be("画像を取り出せませんでした");const t=document.createElement("a");t.href=URL.createObjectURL(s),t.download=`${ee.name||"MIRUIE"}_高画質.png`.replace(/[\\/:*?"<>|]/g,"_"),t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)});vt("#renderClose").addEventListener("click",()=>{Xn==null||Xn.stop(),Xn=null,vt("#renderBox").hidden=!0});async function h_(){var c,h;const s=Pt.model;if(!s)return;Fs(!1),Fr(null),be("まとめを作っています…"),await new Promise(d=>setTimeout(d,50));const t=Pt.cameraState(vi),e=[],n=(d,u)=>{const f=s.views.find(x=>x.id===d);f&&(Pt.setView(f.id),Pt.finishAnimation(),e.push({label:u,url:Pt.snapshot(1200,800)}))},i=s.views.find(d=>d.group==="exterior");n(i==null?void 0:i.id,"外観");const r=s.views.find(d=>d.id===t.viewId);r&&r.id!==(i==null?void 0:i.id)?(Pt.flyTo(t),Pt.finishAnimation(),e.push({label:`今の見え方（${r.label}）`,url:Pt.snapshot(1200,800)})):r||n((c=s.views.find(d=>d.group==="plan"))==null?void 0:c.id,"上から");const a=[...se].map(d=>(Pt.flyTo(d.view),Pt.finishAnimation(),{pin:d,url:Pt.snapshot(720,480)}));Pt.flyTo(t),Pt.finishAnimation();const o=s.levels.map(d=>({level:d.name,rooms:s.rooms.filter(u=>u.level===d.id&&u.polygon&&/帖/.test(u.sub??"")).map(u=>({name:u.name,m2:$h(u.polygon)}))})),l=vt("#printSheet");l.innerHTML=Lv({planName:ee.name||((h=s.meta)==null?void 0:h.name)||"間取り",date:new Date().toLocaleDateString("ja-JP",{year:"numeric",month:"long",day:"numeric"}),shots:e,areas:o,picks:[...ae.values()],pins:a,doorHeight:mi==="plan"?void 0:Da(mi)}),l.hidden=!1,document.title=`${ee.name||"MIRUIE"}_打ち合わせのまとめ`.replace(/[\\/:*?"<>|]/g,"_"),await Promise.all([...l.querySelectorAll("img")].map(d=>d.complete?null:new Promise(u=>d.onload=d.onerror=u))),window.print()}window.addEventListener("afterprint",()=>{vt("#printSheet").hidden=!0,document.title=ee.name?`${ee.name} - MIRUIE`:"MIRUIE"});document.querySelectorAll(".printBtn").forEach(s=>s.addEventListener("click",()=>h_()));document.querySelectorAll("#walkpad [data-k]").forEach(s=>{const t=s.dataset.k,e=i=>{i.preventDefault(),Pt.press(t,!0);try{s.setPointerCapture(i.pointerId)}catch{}},n=()=>Pt.press(t,!1);s.addEventListener("pointerdown",e),s.addEventListener("pointerup",n),s.addEventListener("pointercancel",n),s.addEventListener("lostpointercapture",n),s.addEventListener("contextmenu",i=>i.preventDefault())});for(const s of["#floorSeg","#subViews","#cats","#chips"]){const t=vt(s);t.addEventListener("wheel",e=>{t.scrollWidth<=t.clientWidth||Math.abs(e.deltaX)>Math.abs(e.deltaY)||(e.preventDefault(),t.scrollLeft+=e.deltaMode===1?e.deltaY*40:e.deltaY)},{passive:!1})}const Oc=()=>fetch("samples/jw-sample-2f.plan.json").then(s=>{if(!s.ok)throw new Error("サンプルが見つかりません");return s.text()}).then(s=>Nr(JSON.parse(s),"架空の2階建て（サンプル）",kr(s),!0)).catch(s=>{vt("#title").textContent="間取りデータを開いてください",console.error(s)});(async()=>{const s=new URLSearchParams(location.search).has("open")?await cu():[];if(location.search&&history.replaceState(null,"",location.pathname),!s.length)return Oc();hi.show("図面を開いています"),await Or(s),Pt.model&&hi.visible&&await qh(),Pt.model||(hi.hide(),await Oc())})();export{In as $,$i as A,Te as B,$t as C,Cn as D,x_ as E,Eh as F,te as G,We as H,Uu as I,Fo as J,jn as K,m_ as L,ne as M,Ee as N,sn as O,v_ as P,qe as Q,rn as R,Ze as S,fn as T,ai as U,dt as V,Je as W,fc as X,f_ as Y,zs as Z,Uc as _,Sh as a,Qc as a0,Ts as a1,g_ as a2,fi as a3,La as a4,p_ as a5,pd as a6,pa as a7,pe as b,Hn as c,ie as d,Vi as e,sv as f,O as g,ni as h,ma as i,Ue as j,Ji as k,Nn as l,M0 as m,ui as n,Xc as o,Ou as p,Fu as q,ov as r,ju as s,Xu as t,Wu as u,$u as v,qc as w,Ne as x,ke as y,Dx as z};
