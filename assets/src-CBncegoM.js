import{S as pi,z as et,W as Xe,B as ee,R as k,C as B,F as Fe,V as Y,E as re,G as xe,H as gi,J as te,K as M,L as Qt,M as X,T as ft,O as vi,Q as L,U as Zt,X as Kt,Y as Te,Z as ht,$ as De,a0 as W,a1 as it,a2 as dt,a3 as xi,a4 as Tt,a5 as yi,a6 as mt,a7 as Jt,a8 as bi,a9 as Ti,aa as _e,ab as Qe,ac as wi,ad as Si,ae as Ii,af as Ri,ag as Ai,ah as Mi,ai as ue,aj as de,ak as O,al as Pi,am as ei,an as ti,ao as ii,ap as Di,aq as Ci,ar as Fi,as as _i,at as Ei,au as zi,av as at,aw as Bi}from"./app-Dzgy8jLJ.js";import"./pending-C_xOjWmQ.js";class tt extends pi{constructor(e){super(e);for(const t in this.uniforms)Object.defineProperty(this,t,{get(){return this.uniforms[t].value},set(i){this.uniforms[t].value=i}})}setDefine(e,t=void 0){t==null?e in this.defines&&(delete this.defines[e],this.needsUpdate=!0):this.defines[e]!==t&&(this.defines[e]=t,this.needsUpdate=!0)}}class Oi extends tt{constructor(e){super({blending:et,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				uniform float opacity;

				uniform sampler2D target1;
				uniform sampler2D target2;

				varying vec2 vUv;

				void main() {

					vec4 color1 = texture2D( target1, vUv );
					vec4 color2 = texture2D( target2, vUv );

					float invOpacity = 1.0 - opacity;
					float totalAlpha = color1.a * invOpacity + color2.a * opacity;

					if ( color1.a != 0.0 || color2.a != 0.0 ) {

						gl_FragColor.rgb = color1.rgb * ( invOpacity * color1.a / totalAlpha ) + color2.rgb * ( opacity * color2.a / totalAlpha );
						gl_FragColor.a = totalAlpha;

					} else {

						gl_FragColor = vec4( 0.0 );

					}

				}`}),this.setValues(e)}}function ze(s=1){let e="uint";return s>1&&(e="uvec"+s),`
		${e} sobolReverseBits( ${e} x ) {

			x = ( ( ( x & 0xaaaaaaaau ) >> 1 ) | ( ( x & 0x55555555u ) << 1 ) );
			x = ( ( ( x & 0xccccccccu ) >> 2 ) | ( ( x & 0x33333333u ) << 2 ) );
			x = ( ( ( x & 0xf0f0f0f0u ) >> 4 ) | ( ( x & 0x0f0f0f0fu ) << 4 ) );
			x = ( ( ( x & 0xff00ff00u ) >> 8 ) | ( ( x & 0x00ff00ffu ) << 8 ) );
			return ( ( x >> 16 ) | ( x << 16 ) );

		}

		${e} sobolHashCombine( uint seed, ${e} v ) {

			return seed ^ ( v + ${e}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}

		${e} sobolLaineKarrasPermutation( ${e} x, ${e} seed ) {

			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}

		${e} nestedUniformScrambleBase2( ${e} x, ${e} seed ) {

			x = sobolLaineKarrasPermutation( x, seed );
			x = sobolReverseBits( x );
			return x;

		}
	`}function Be(s=1){let e="uint",t="float",i="",a=".r",n="1u";return s>1&&(e="uvec"+s,t="vec"+s,i=s+"",s===2?(a=".rg",n="uvec2( 1u, 2u )"):s===3?(a=".rgb",n="uvec3( 1u, 2u, 3u )"):(a="",n="uvec4( 1u, 2u, 3u, 4u )")),`

		${t} sobol${i}( int effect ) {

			uint seed = sobolGetSeed( sobolBounceIndex, uint( effect ) );
			uint index = sobolPathIndex;

			uint shuffle_seed = sobolHashCombine( seed, 0u );
			uint shuffled_index = nestedUniformScrambleBase2( sobolReverseBits( index ), shuffle_seed );
			${t} sobol_pt = sobolGetTexturePoint( shuffled_index )${a};
			${e} result = ${e}( sobol_pt * 16777216.0 );

			${e} seed2 = sobolHashCombine( seed, ${n} );
			result = nestedUniformScrambleBase2( result, seed2 );

			return SOBOL_FACTOR * ${t}( result >> 8 );

		}
	`}const ai=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${ze(1)}
	${ze(2)}
	${ze(3)}
	${ze(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,Ni=`

	const uint SOBOL_DIRECTIONS_1[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const uint SOBOL_DIRECTIONS_2[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const uint SOBOL_DIRECTIONS_3[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const uint SOBOL_DIRECTIONS_4[ 32 ] = uint[ 32 ](
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

	uint getMaskedSobol( uint index, uint directions[ 32 ] ) {

		uint X = 0u;
		for ( int bit = 0; bit < 32; bit ++ ) {

			uint mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}

	vec4 generateSobolPoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			return vec4( 0.0 );

		}

		// NOTEL this sobol "direction" is also available but we can't write out 5 components
		// uint x = index & 0x00ffffffu;
		uint x = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_1 ) ) & 0x00ffffffu;
		uint y = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_2 ) ) & 0x00ffffffu;
		uint z = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_3 ) ) & 0x00ffffffu;
		uint w = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_4 ) ) & 0x00ffffffu;

		return vec4( x, y, z, w ) * SOBOL_FACTOR;

	}

`,ki=`

	// Seeds
	uniform sampler2D sobolTexture;
	uint sobolPixelIndex;
	uint sobolPathIndex;
	uint sobolBounceIndex;

	uint sobolGetSeed( uint bounce, uint effect ) {

		return sobolHash(
			sobolHashCombine(
				sobolHashCombine(
					sobolHash( bounce ),
					sobolPixelIndex
				),
				effect
			)
		);

	}

	vec4 sobolGetTexturePoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			index = index % SOBOL_MAX_POINTS;

		}

		uvec2 dim = uvec2( textureSize( sobolTexture, 0 ).xy );
		uint y = index / dim.x;
		uint x = index - y * dim.x;
		vec2 uv = vec2( x, y ) / vec2( dim );
		return texture( sobolTexture, uv );

	}

	${Be(1)}
	${Be(2)}
	${Be(3)}
	${Be(4)}

`;class Li extends tt{constructor(){super({blending:et,uniforms:{resolution:{value:new Y}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${ai}
				${Ni}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}}class Wi{generate(e,t=256){const i=new Xe(t,t,{type:B,format:k,minFilter:ee,magFilter:ee,generateMipmaps:!1}),a=e.getRenderTarget();e.setRenderTarget(i);const n=new Fe(new Li);return n.material.resolution.set(t,t),n.render(e),e.setRenderTarget(a),n.dispose(),i}}const _=new re,me=new re;function*Vi(){const{_renderer:s,_fsQuad:e,_blendQuad:t,_primaryTarget:i,_blendTargets:a,_sobolTarget:n,_subframe:o,alpha:r,camera:c,material:d}=this,f=new re,l=new re,h=t.material;let[g,m]=a;for(;;){r?(h.opacity=this._opacityFactor/(this._samples+1),d.blending=et,d.opacity=1):(d.opacity=this._opacityFactor/(this._samples+1),d.blending=gi);const[y,v,u,p]=o,x=i.width,b=i.height;d.resolution.set(x*u,b*p),d.sobolTexture=n.texture,d.seed++;const T=this.tiles.x||1,w=this.tiles.y||1,I=T*w,R=1/s.getPixelRatio();for(let S=0;S<w;S++)for(let A=0;A<T;A++){d.cameraWorldMatrix.copy(c.matrixWorld),d.invProjectionMatrix.copy(c.projectionMatrixInverse);let P=0;c.projectionMatrix.elements[15]>0&&(P=1),c.isEquirectCamera&&(P=2),d.setDefine("CAMERA_TYPE",P);const D=s.getRenderTarget(),C=s.autoClear,F=s.getScissorTest();s.getScissor(f),s.getViewport(l);let E=A,N=S;if(!this.stableTiles){const z=this._currentTile%(T*w);E=z%T,N=~~(z/T),this._currentTile=z+1}s.setRenderTarget(i),s.setScissorTest(!0),_.x=E*x/T,_.y=(w-N-1)*b/w,_.z=x/T,_.w=b/w,_.x=y*x+u*_.x,_.y=v*b+p*_.y,_.z=u*_.z,_.w=p*_.w,_.x=_.x,_.y=_.y,_.z=_.z,_.w=_.w,_.multiplyScalar(R).ceil(),me.x=y*x,me.y=v*b,me.z=u*x,me.w=p*b,me.multiplyScalar(R).ceil(),s.setScissor(_),s.setViewport(me),s.autoClear=!1,e.render(s),s.setViewport(l),s.setScissor(f),s.setScissorTest(F),s.setRenderTarget(D),s.autoClear=C,r&&(h.target1=g.texture,h.target2=i.texture,s.setRenderTarget(m),t.render(s),s.setRenderTarget(D)),this._samples+=1/I,A===T-1&&S===w-1&&(this._samples=Math.round(this._samples)),yield}[g,m]=[m,g]}}const wt=new xe;class sr{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get samples(){return this._samples}constructor(e){this.camera=null,this.tiles=new Y(1,1),this.stableNoise=!1,this.stableTiles=!0,this._samples=0,this._subframe=new re(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Fe(null),this._blendQuad=new Fe(new Oi),this._task=null,this._currentTile=0,this._sobolTarget=new Wi().generate(e),this._primaryTarget=new Xe(1,1,{format:k,type:B}),this._blendTargets=[new Xe(1,1,{format:k,type:B}),new Xe(1,1,{format:k,type:B})]}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),!(this._primaryTarget.width===e&&this._primaryTarget.height===t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){const{_renderer:e,_primaryTarget:t,_blendTargets:i}=this,a=e.getRenderTarget(),n=e.getClearAlpha();e.getClearColor(wt),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(i[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(i[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(wt,n),e.setRenderTarget(a),this._samples=0,this._task=null,this.stableNoise&&(this.material.seed=0)}update(){this._task||(this._task=Vi.call(this)),this._task.next()}}const ri=0,Ui=1,si=2,St=2,rt=1.25,It=1,fe=6*4+4+4,pt=65535,Hi=Math.pow(2,-24);class Oe{constructor(){}}function q(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function Rt(s){let e=-1,t=-1/0;for(let i=0;i<3;i++){const a=s[i+3]-s[i];a>t&&(t=a,e=i)}return e}function At(s,e){e.set(s)}function Mt(s,e,t){let i,a;for(let n=0;n<3;n++){const o=n+3;i=s[n],a=e[n],t[n]=i<a?i:a,i=s[o],a=e[o],t[o]=i>a?i:a}}function Ne(s,e,t){for(let i=0;i<3;i++){const a=e[s+2*i],n=e[s+2*i+1],o=a-n,r=a+n;o<t[i]&&(t[i]=o),r>t[i+3]&&(t[i+3]=r)}}function Se(s){const e=s[3]-s[0],t=s[4]-s[1],i=s[5]-s[2];return 2*(e*t+t*i+i*e)}function qi(s,e){if(!s.index){const t=s.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer;let a;t>65535?a=new Uint32Array(new i(4*t)):a=new Uint16Array(new i(2*t)),s.setIndex(new te(a,1));for(let n=0;n<t;n++)a[n]=n}}function Gi(s){if(!s.groups||!s.groups.length)return[{offset:0,count:s.index.count/3}];const e=[],t=new Set;for(const a of s.groups)t.add(a.start),t.add(a.start+a.count);const i=Array.from(t.values()).sort((a,n)=>a-n);for(let a=0;a<i.length-1;a++){const n=i[a],o=i[a+1];e.push({offset:n/3,count:(o-n)/3})}return e}function st(s,e,t,i,a=null){let n=1/0,o=1/0,r=1/0,c=-1/0,d=-1/0,f=-1/0,l=1/0,h=1/0,g=1/0,m=-1/0,y=-1/0,v=-1/0;const u=a!==null;for(let p=e*6,x=(e+t)*6;p<x;p+=6){const b=s[p+0],T=s[p+1],w=b-T,I=b+T;w<n&&(n=w),I>c&&(c=I),u&&b<l&&(l=b),u&&b>m&&(m=b);const R=s[p+2],S=s[p+3],A=R-S,P=R+S;A<o&&(o=A),P>d&&(d=P),u&&R<h&&(h=R),u&&R>y&&(y=R);const D=s[p+4],C=s[p+5],F=D-C,E=D+C;F<r&&(r=F),E>f&&(f=E),u&&D<g&&(g=D),u&&D>v&&(v=D)}i[0]=n,i[1]=o,i[2]=r,i[3]=c,i[4]=d,i[5]=f,u&&(a[0]=l,a[1]=h,a[2]=g,a[3]=m,a[4]=y,a[5]=v)}function Yi(s,e,t,i){let a=1/0,n=1/0,o=1/0,r=-1/0,c=-1/0,d=-1/0;for(let f=e*6,l=(e+t)*6;f<l;f+=6){const h=s[f+0];h<a&&(a=h),h>r&&(r=h);const g=s[f+2];g<n&&(n=g),g>c&&(c=g);const m=s[f+4];m<o&&(o=m),m>d&&(d=m)}i[0]=a,i[1]=n,i[2]=o,i[3]=r,i[4]=c,i[5]=d}function $i(s,e,t,i,a){let n=t,o=t+i-1;const r=a.pos,c=a.axis*2;for(;;){for(;n<=o&&e[n*6+c]<r;)n++;for(;n<=o&&e[o*6+c]>=r;)o--;if(n<o){for(let d=0;d<3;d++){let f=s[n*3+d];s[n*3+d]=s[o*3+d],s[o*3+d]=f;let l=e[n*6+d*2+0];e[n*6+d*2+0]=e[o*6+d*2+0],e[o*6+d*2+0]=l;let h=e[n*6+d*2+1];e[n*6+d*2+1]=e[o*6+d*2+1],e[o*6+d*2+1]=h}n++,o--}else return n}}const $=32,ji=(s,e)=>s.candidate-e.candidate,J=new Array($).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),ke=new Float32Array(6);function Xi(s,e,t,i,a,n){let o=-1,r=0;if(n===ri)o=Rt(e),o!==-1&&(r=(e[o]+e[o+3])/2);else if(n===Ui)o=Rt(s),o!==-1&&(r=Qi(t,i,a,o));else if(n===si){const c=Se(s);let d=rt*a;const f=i*6,l=(i+a)*6;for(let h=0;h<3;h++){const g=e[h],v=(e[h+3]-g)/$;if(a<$/4){const u=[...J];u.length=a;let p=0;for(let b=f;b<l;b+=6,p++){const T=u[p];T.candidate=t[b+2*h],T.count=0;const{bounds:w,leftCacheBounds:I,rightCacheBounds:R}=T;for(let S=0;S<3;S++)R[S]=1/0,R[S+3]=-1/0,I[S]=1/0,I[S+3]=-1/0,w[S]=1/0,w[S+3]=-1/0;Ne(b,t,w)}u.sort(ji);let x=a;for(let b=0;b<x;b++){const T=u[b];for(;b+1<x&&u[b+1].candidate===T.candidate;)u.splice(b+1,1),x--}for(let b=f;b<l;b+=6){const T=t[b+2*h];for(let w=0;w<x;w++){const I=u[w];T>=I.candidate?Ne(b,t,I.rightCacheBounds):(Ne(b,t,I.leftCacheBounds),I.count++)}}for(let b=0;b<x;b++){const T=u[b],w=T.count,I=a-T.count,R=T.leftCacheBounds,S=T.rightCacheBounds;let A=0;w!==0&&(A=Se(R)/c);let P=0;I!==0&&(P=Se(S)/c);const D=It+rt*(A*w+P*I);D<d&&(o=h,d=D,r=T.candidate)}}else{for(let x=0;x<$;x++){const b=J[x];b.count=0,b.candidate=g+v+x*v;const T=b.bounds;for(let w=0;w<3;w++)T[w]=1/0,T[w+3]=-1/0}for(let x=f;x<l;x+=6){let w=~~((t[x+2*h]-g)/v);w>=$&&(w=$-1);const I=J[w];I.count++,Ne(x,t,I.bounds)}const u=J[$-1];At(u.bounds,u.rightCacheBounds);for(let x=$-2;x>=0;x--){const b=J[x],T=J[x+1];Mt(b.bounds,T.rightCacheBounds,b.rightCacheBounds)}let p=0;for(let x=0;x<$-1;x++){const b=J[x],T=b.count,w=b.bounds,R=J[x+1].rightCacheBounds;T!==0&&(p===0?At(w,ke):Mt(w,ke,ke)),p+=T;let S=0,A=0;p!==0&&(S=Se(ke)/c);const P=a-p;P!==0&&(A=Se(R)/c);const D=It+rt*(S*p+A*P);D<d&&(o=h,d=D,r=b.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${n} used.`);return{axis:o,pos:r}}function Qi(s,e,t,i){let a=0;for(let n=e,o=e+t;n<o;n++)a+=s[n*6+i*2];return a/t}function Zi(s,e){const t=s.attributes.position,i=s.index.array,a=i.length/3,n=new Float32Array(a*6),o=t.normalized,r=t.array,c=t.offset||0;let d=3;t.isInterleavedBufferAttribute&&(d=t.data.stride);const f=["getX","getY","getZ"];for(let l=0;l<a;l++){const h=l*3,g=l*6;let m,y,v;o?(m=i[h+0],y=i[h+1],v=i[h+2]):(m=i[h+0]*d+c,y=i[h+1]*d+c,v=i[h+2]*d+c);for(let u=0;u<3;u++){let p,x,b;o?(p=t[f[u]](m),x=t[f[u]](y),b=t[f[u]](v)):(p=r[m+u],x=r[y+u],b=r[v+u]);let T=p;x<T&&(T=x),b<T&&(T=b);let w=p;x>w&&(w=x),b>w&&(w=b);const I=(w-T)/2,R=u*2;n[g+R+0]=T+I,n[g+R+1]=I+(Math.abs(T)+I)*Hi,T<e[u]&&(e[u]=T),w>e[u+3]&&(e[u+3]=w)}}return n}function Ki(s,e){function t(u){h&&h(u/g)}function i(u,p,x,b=null,T=0){if(!m&&T>=c&&(m=!0,d&&(console.warn(`MeshBVH: Max depth of ${c} reached when generating BVH. Consider increasing maxDepth.`),console.warn(s))),x<=f||T>=c)return t(p+x),u.offset=p,u.count=x,u;const w=Xi(u.boundingData,b,o,p,x,l);if(w.axis===-1)return t(p+x),u.offset=p,u.count=x,u;const I=$i(r,o,p,x,w);if(I===p||I===p+x)t(p+x),u.offset=p,u.count=x;else{u.splitAxis=w.axis;const R=new Oe,S=p,A=I-p;u.left=R,R.boundingData=new Float32Array(6),st(o,S,A,R.boundingData,n),i(R,S,A,n,T+1);const P=new Oe,D=I,C=x-A;u.right=P,P.boundingData=new Float32Array(6),st(o,D,C,P.boundingData,n),i(P,D,C,n,T+1)}return u}qi(s,e);const a=new Float32Array(6),n=new Float32Array(6),o=Zi(s,a),r=s.index.array,c=e.maxDepth,d=e.verbose,f=e.maxLeafTris,l=e.strategy,h=e.onProgress,g=s.index.count/3;let m=!1;const y=[],v=Gi(s);if(v.length===1){const u=v[0],p=new Oe;p.boundingData=a,Yi(o,u.offset,u.count,n),i(p,u.offset,u.count,n),y.push(p)}else for(let u of v){const p=new Oe;p.boundingData=new Float32Array(6),st(o,u.offset,u.count,p.boundingData,n),i(p,u.offset,u.count,n),y.push(p)}return y}function Ji(s,e){const t=Ki(s,e);let i,a,n;const o=[],r=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer;for(let f=0;f<t.length;f++){const l=t[f];let h=c(l);const g=new r(fe*h);i=new Float32Array(g),a=new Uint32Array(g),n=new Uint16Array(g),d(0,l),o.push(g)}return o;function c(f){return f.count?1:1+c(f.left)+c(f.right)}function d(f,l){const h=f/4,g=f/2,m=!!l.count,y=l.boundingData;for(let v=0;v<6;v++)i[h+v]=y[v];if(m){const v=l.offset,u=l.count;return a[h+6]=v,n[g+14]=u,n[g+15]=pt,f+fe}else{const v=l.left,u=l.right,p=l.splitAxis;let x;if(x=d(f+fe,v),x/4>Math.pow(2,32))throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return a[h+6]=x/4,x=d(x,u),a[h+7]=p,x}}}class Q{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,a=-1/0;for(let n=0,o=e.length;n<o;n++){const c=e[n][t];i=c<i?c:i,a=c>a?c:a}this.min=i,this.max=a}setFromPoints(e,t){let i=1/0,a=-1/0;for(let n=0,o=t.length;n<o;n++){const r=t[n],c=e.dot(r);i=c<i?c:i,a=c>a?c:a}this.min=i,this.max=a}isSeparated(e){return this.min>e.max||e.min>this.max}}Q.prototype.setFromBox=function(){const s=new M;return function(t,i){const a=i.min,n=i.max;let o=1/0,r=-1/0;for(let c=0;c<=1;c++)for(let d=0;d<=1;d++)for(let f=0;f<=1;f++){s.x=a.x*c+n.x*(1-c),s.y=a.y*d+n.y*(1-d),s.z=a.z*f+n.z*(1-f);const l=t.dot(s);o=Math.min(l,o),r=Math.max(l,r)}this.min=o,this.max=r}}();const ea=function(){const s=new M,e=new M,t=new M;return function(a,n,o){const r=a.start,c=s,d=n.start,f=e;t.subVectors(r,d),s.subVectors(a.end,a.start),e.subVectors(n.end,n.start);const l=t.dot(f),h=f.dot(c),g=f.dot(f),m=t.dot(c),v=c.dot(c)*g-h*h;let u,p;v!==0?u=(l*h-m*g)/v:u=0,p=(l+u*h)/g,o.x=u,o.y=p}}(),bt=function(){const s=new Y,e=new M,t=new M;return function(a,n,o,r){ea(a,n,s);let c=s.x,d=s.y;if(c>=0&&c<=1&&d>=0&&d<=1){a.at(c,o),n.at(d,r);return}else if(c>=0&&c<=1){d<0?n.at(0,r):n.at(1,r),a.closestPointToPoint(r,!0,o);return}else if(d>=0&&d<=1){c<0?a.at(0,o):a.at(1,o),n.closestPointToPoint(o,!0,r);return}else{let f;c<0?f=a.start:f=a.end;let l;d<0?l=n.start:l=n.end;const h=e,g=t;if(a.closestPointToPoint(l,!0,e),n.closestPointToPoint(f,!0,t),h.distanceToSquared(l)<=g.distanceToSquared(f)){o.copy(h),r.copy(l);return}else{o.copy(f),r.copy(g);return}}}}(),ta=function(){const s=new M,e=new M,t=new Qt,i=new X;return function(n,o){const{radius:r,center:c}=n,{a:d,b:f,c:l}=o;if(i.start=d,i.end=f,i.closestPointToPoint(c,!0,s).distanceTo(c)<=r||(i.start=d,i.end=l,i.closestPointToPoint(c,!0,s).distanceTo(c)<=r)||(i.start=f,i.end=l,i.closestPointToPoint(c,!0,s).distanceTo(c)<=r))return!0;const y=o.getPlane(t);if(Math.abs(y.distanceToPoint(c))<=r){const u=y.projectPoint(c,e);if(o.containsPoint(u))return!0}return!1}}(),ia=1e-15;function pe(s){return Math.abs(s)<ia}class Z extends ft{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new M),this.satBounds=new Array(4).fill().map(()=>new Q),this.points=[this.a,this.b,this.c],this.sphere=new vi,this.plane=new Qt,this.needsUpdate=!0}intersectsSphere(e){return ta(e,this)}update(){const e=this.a,t=this.b,i=this.c,a=this.points,n=this.satAxes,o=this.satBounds,r=n[0],c=o[0];this.getNormal(r),c.setFromPoints(r,a);const d=n[1],f=o[1];d.subVectors(e,t),f.setFromPoints(d,a);const l=n[2],h=o[2];l.subVectors(t,i),h.setFromPoints(l,a);const g=n[3],m=o[3];g.subVectors(i,e),m.setFromPoints(g,a),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(r,e),this.needsUpdate=!1}}Z.prototype.closestPointToSegment=function(){const s=new M,e=new M,t=new X;return function(a,n=null,o=null){const{start:r,end:c}=a,d=this.points;let f,l=1/0;for(let h=0;h<3;h++){const g=(h+1)%3;t.start.copy(d[h]),t.end.copy(d[g]),bt(t,a,s,e),f=s.distanceToSquared(e),f<l&&(l=f,n&&n.copy(s),o&&o.copy(e))}return this.closestPointToPoint(r,s),f=r.distanceToSquared(s),f<l&&(l=f,n&&n.copy(s),o&&o.copy(r)),this.closestPointToPoint(c,s),f=c.distanceToSquared(s),f<l&&(l=f,n&&n.copy(s),o&&o.copy(c)),Math.sqrt(l)}}();Z.prototype.intersectsTriangle=function(){const s=new Z,e=new Array(3),t=new Array(3),i=new Q,a=new Q,n=new M,o=new M,r=new M,c=new M,d=new X,f=new X,l=new X;return function(g,m=null,y=!1){this.needsUpdate&&this.update(),g.isExtendedTriangle?g.needsUpdate&&g.update():(s.copy(g),s.update(),g=s);const v=this.plane,u=g.plane;if(Math.abs(v.normal.dot(u.normal))>1-1e-10){const p=this.satBounds,x=this.satAxes;t[0]=g.a,t[1]=g.b,t[2]=g.c;for(let w=0;w<4;w++){const I=p[w],R=x[w];if(i.setFromPoints(R,t),I.isSeparated(i))return!1}const b=g.satBounds,T=g.satAxes;e[0]=this.a,e[1]=this.b,e[2]=this.c;for(let w=0;w<4;w++){const I=b[w],R=T[w];if(i.setFromPoints(R,e),I.isSeparated(i))return!1}for(let w=0;w<4;w++){const I=x[w];for(let R=0;R<4;R++){const S=T[R];if(n.crossVectors(I,S),i.setFromPoints(n,e),a.setFromPoints(n,t),i.isSeparated(a))return!1}}return m&&(y||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),m.start.set(0,0,0),m.end.set(0,0,0)),!0}else{const p=this.points;let x=!1,b=0;for(let F=0;F<3;F++){const E=p[F],N=p[(F+1)%3];d.start.copy(E),d.end.copy(N),d.delta(o);const z=x?f.start:f.end,V=pe(u.distanceToPoint(E));if(pe(u.normal.dot(o))&&V){f.copy(d),b=2;break}if((u.intersectLine(d,z)||V)&&!pe(z.distanceTo(N))){if(b++,x)break;x=!0}}if(b===1&&g.containsPoint(f.end))return m&&(m.start.copy(f.end),m.end.copy(f.end)),!0;if(b!==2)return!1;const T=g.points;let w=!1,I=0;for(let F=0;F<3;F++){const E=T[F],N=T[(F+1)%3];d.start.copy(E),d.end.copy(N),d.delta(r);const z=w?l.start:l.end,V=pe(v.distanceToPoint(E));if(pe(v.normal.dot(r))&&V){l.copy(d),I=2;break}if((v.intersectLine(d,z)||V)&&!pe(z.distanceTo(N))){if(I++,w)break;w=!0}}if(I===1&&this.containsPoint(l.end))return m&&(m.start.copy(l.end),m.end.copy(l.end)),!0;if(I!==2)return!1;if(f.delta(o),l.delta(r),o.dot(r)<0){let F=l.start;l.start=l.end,l.end=F}const R=f.start.dot(o),S=f.end.dot(o),A=l.start.dot(o),P=l.end.dot(o),D=S<A,C=R<P;return R!==P&&A!==S&&D===C?!1:(m&&(c.subVectors(f.start,l.start),c.dot(o)>0?m.start.copy(f.start):m.start.copy(l.start),c.subVectors(f.end,l.end),c.dot(o)<0?m.end.copy(f.end):m.end.copy(l.end)),!0)}}}();Z.prototype.distanceToPoint=function(){const s=new M;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}}();Z.prototype.distanceToTriangle=function(){const s=new M,e=new M,t=["a","b","c"],i=new X,a=new X;return function(o,r=null,c=null){const d=r||c?i:null;if(this.intersectsTriangle(o,d))return(r||c)&&(r&&d.getCenter(r),c&&d.getCenter(c)),0;let f=1/0;for(let l=0;l<3;l++){let h;const g=t[l],m=o[g];this.closestPointToPoint(m,s),h=m.distanceToSquared(s),h<f&&(f=h,r&&r.copy(s),c&&c.copy(m));const y=this[g];o.closestPointToPoint(y,s),h=y.distanceToSquared(s),h<f&&(f=h,r&&r.copy(y),c&&c.copy(s))}for(let l=0;l<3;l++){const h=t[l],g=t[(l+1)%3];i.set(this[h],this[g]);for(let m=0;m<3;m++){const y=t[m],v=t[(m+1)%3];a.set(o[y],o[v]),bt(i,a,s,e);const u=s.distanceToSquared(e);u<f&&(f=u,r&&r.copy(s),c&&c.copy(e))}}return Math.sqrt(f)}}();class G{constructor(e,t,i){this.isOrientedBox=!0,this.min=new M,this.max=new M,this.matrix=new L,this.invMatrix=new L,this.points=new Array(8).fill().map(()=>new M),this.satAxes=new Array(3).fill().map(()=>new M),this.satBounds=new Array(3).fill().map(()=>new Q),this.alignedSatBounds=new Array(3).fill().map(()=>new Q),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}}G.prototype.update=function(){return function(){const e=this.matrix,t=this.min,i=this.max,a=this.points;for(let d=0;d<=1;d++)for(let f=0;f<=1;f++)for(let l=0;l<=1;l++){const h=1*d|2*f|4*l,g=a[h];g.x=d?i.x:t.x,g.y=f?i.y:t.y,g.z=l?i.z:t.z,g.applyMatrix4(e)}const n=this.satBounds,o=this.satAxes,r=a[0];for(let d=0;d<3;d++){const f=o[d],l=n[d],h=1<<d,g=a[h];f.subVectors(r,g),l.setFromPoints(f,a)}const c=this.alignedSatBounds;c[0].setFromPointsField(a,"x"),c[1].setFromPointsField(a,"y"),c[2].setFromPointsField(a,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}}();G.prototype.intersectsBox=function(){const s=new Q;return function(t){this.needsUpdate&&this.update();const i=t.min,a=t.max,n=this.satBounds,o=this.satAxes,r=this.alignedSatBounds;if(s.min=i.x,s.max=a.x,r[0].isSeparated(s)||(s.min=i.y,s.max=a.y,r[1].isSeparated(s))||(s.min=i.z,s.max=a.z,r[2].isSeparated(s)))return!1;for(let c=0;c<3;c++){const d=o[c],f=n[c];if(s.setFromBox(d,t),f.isSeparated(s))return!1}return!0}}();G.prototype.intersectsTriangle=function(){const s=new Z,e=new Array(3),t=new Q,i=new Q,a=new M;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);const r=this.satBounds,c=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let h=0;h<3;h++){const g=r[h],m=c[h];if(t.setFromPoints(m,e),g.isSeparated(t))return!1}const d=o.satBounds,f=o.satAxes,l=this.points;for(let h=0;h<3;h++){const g=d[h],m=f[h];if(t.setFromPoints(m,l),g.isSeparated(t))return!1}for(let h=0;h<3;h++){const g=c[h];for(let m=0;m<4;m++){const y=f[m];if(a.crossVectors(g,y),t.setFromPoints(a,e),i.setFromPoints(a,l),t.isSeparated(i))return!1}}return!0}}();G.prototype.closestPointToPoint=function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}}();G.prototype.distanceToPoint=function(){const s=new M;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}}();G.prototype.distanceToBox=function(){const s=["x","y","z"],e=new Array(12).fill().map(()=>new X),t=new Array(12).fill().map(()=>new X),i=new M,a=new M;return function(o,r=0,c=null,d=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||d)&&(o.getCenter(a),this.closestPointToPoint(a,i),o.closestPointToPoint(i,a),c&&c.copy(i),d&&d.copy(a)),0;const f=r*r,l=o.min,h=o.max,g=this.points;let m=1/0;for(let v=0;v<8;v++){const u=g[v];a.copy(u).clamp(l,h);const p=u.distanceToSquared(a);if(p<m&&(m=p,c&&c.copy(u),d&&d.copy(a),p<f))return Math.sqrt(p)}let y=0;for(let v=0;v<3;v++)for(let u=0;u<=1;u++)for(let p=0;p<=1;p++){const x=(v+1)%3,b=(v+2)%3,T=u<<x|p<<b,w=1<<v|u<<x|p<<b,I=g[T],R=g[w];e[y].set(I,R);const A=s[v],P=s[x],D=s[b],C=t[y],F=C.start,E=C.end;F[A]=l[A],F[P]=u?l[P]:h[P],F[D]=p?l[D]:h[P],E[A]=h[A],E[P]=u?l[P]:h[P],E[D]=p?l[D]:h[P],y++}for(let v=0;v<=1;v++)for(let u=0;u<=1;u++)for(let p=0;p<=1;p++){a.x=v?h.x:l.x,a.y=u?h.y:l.y,a.z=p?h.z:l.z,this.closestPointToPoint(a,i);const x=a.distanceToSquared(i);if(x<m&&(m=x,c&&c.copy(i),d&&d.copy(a),x<f))return Math.sqrt(x)}for(let v=0;v<12;v++){const u=e[v];for(let p=0;p<12;p++){const x=t[p];bt(u,x,i,a);const b=i.distanceToSquared(a);if(b<m&&(m=b,c&&c.copy(i),d&&d.copy(a),b<f))return Math.sqrt(b)}}return Math.sqrt(m)}}();const Le=new M,We=new M,Ve=new M,Pt=new Y,Dt=new Y,Ct=new Y,Ft=new M;function aa(s,e,t,i,a,n){let o;return n===Zt?o=s.intersectTriangle(i,t,e,!0,a):o=s.intersectTriangle(e,t,i,n!==Kt,a),o===null?null:{distance:s.origin.distanceTo(a),point:a.clone()}}function ra(s,e,t,i,a,n,o){Le.fromBufferAttribute(e,i),We.fromBufferAttribute(e,a),Ve.fromBufferAttribute(e,n);const r=aa(s,Le,We,Ve,Ft,o);if(r){t&&(Pt.fromBufferAttribute(t,i),Dt.fromBufferAttribute(t,a),Ct.fromBufferAttribute(t,n),r.uv=ft.getUV(Ft,Le,We,Ve,Pt,Dt,Ct,new Y));const c={a:i,b:a,c:n,normal:new M,materialIndex:0};ft.getNormal(Le,We,Ve,c.normal),r.face=c,r.faceIndex=i}return r}function oi(s,e,t,i,a){const n=i*3,o=s.index.getX(n),r=s.index.getX(n+1),c=s.index.getX(n+2),d=ra(t,s.attributes.position,s.attributes.uv,o,r,c,e);return d?(d.faceIndex=i,a&&a.push(d),d):null}function sa(s,e,t,i,a,n){for(let o=i,r=i+a;o<r;o++)oi(s,e,t,o,n)}function oa(s,e,t,i,a){let n=1/0,o=null;for(let r=i,c=i+a;r<c;r++){const d=oi(s,e,t,r);d&&d.distance<n&&(o=d,n=d.distance)}return o}function H(s,e,t,i){const a=s.a,n=s.b,o=s.c;let r=e,c=e+1,d=e+2;t&&(r=t.getX(e),c=t.getX(e+1),d=t.getX(e+2)),a.x=i.getX(r),a.y=i.getY(r),a.z=i.getZ(r),n.x=i.getX(c),n.y=i.getY(c),n.z=i.getZ(c),o.x=i.getX(d),o.y=i.getY(d),o.z=i.getZ(d)}function _t(s,e,t,i,a,n,o){const r=t.index,c=t.attributes.position;for(let d=s,f=e+s;d<f;d++)if(H(o,d*3,r,c),o.needsUpdate=!0,i(o,d,a,n))return!0;return!1}class ni{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){const e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}function j(s,e){return e[s+15]===65535}function he(s,e){return e[s+6]}function ye(s,e){return e[s+14]}function Ee(s){return s+8}function be(s,e){return e[s+6]}function ci(s,e){return e[s+7]}const ve=new Te,Ke=new M,na=["x","y","z"];function gt(s,e,t,i,a){let n=s*2,o=we,r=ie,c=ae;if(j(n,r)){const f=he(s,c),l=ye(n,r);sa(e,t,i,f,l,a)}else{const f=Ee(s);Je(f,o,i,Ke)&&gt(f,e,t,i,a);const l=be(s,c);Je(l,o,i,Ke)&&gt(l,e,t,i,a)}}function vt(s,e,t,i){let a=s*2,n=we,o=ie,r=ae;if(j(a,o)){const d=he(s,r),f=ye(a,o);return oa(e,t,i,d,f)}else{const d=ci(s,r),f=na[d],h=i.direction[f]>=0;let g,m;h?(g=Ee(s),m=be(s,r)):(g=be(s,r),m=Ee(s));const v=Je(g,n,i,Ke)?vt(g,e,t,i):null;if(v){const x=v.point[f];if(h?x<=n[m+d]:x>=n[m+d+3])return v}const p=Je(m,n,i,Ke)?vt(m,e,t,i):null;return v&&p?v.distance<=p.distance?v:p:v||p||null}}const ca=function(){let s,e;const t=[],i=new ni(()=>new Te);return function(...o){s=i.getPrimitive(),e=i.getPrimitive(),t.push(s,e);const r=a(...o);i.releasePrimitive(s),i.releasePrimitive(e),t.pop(),t.pop();const c=t.length;return c>0&&(e=t[c-1],s=t[c-2]),r};function a(n,o,r,c,d=null,f=0,l=0){function h(x){let b=x*2,T=ie,w=ae;for(;!j(b,T);)x=Ee(x),b=x*2;return he(x,w)}function g(x){let b=x*2,T=ie,w=ae;for(;!j(b,T);)x=be(x,w),b=x*2;return he(x,w)+ye(b,T)}let m=n*2,y=we,v=ie,u=ae;if(j(m,v)){const x=he(n,u),b=ye(m,v);return q(n,y,s),c(x,b,!1,l,f+n,s)}else{const x=Ee(n),b=be(n,u);let T=x,w=b,I,R,S,A;if(d&&(S=s,A=e,q(T,y,S),q(w,y,A),I=d(S),R=d(A),R<I)){T=b,w=x;const z=I;I=R,R=z,S=A}S||(S=s,q(T,y,S));const P=j(T*2,v),D=r(S,P,I,l+1,f+T);let C;if(D===St){const z=h(T),K=g(T)-z;C=c(z,K,!0,l+1,f+T,S)}else C=D&&a(T,o,r,c,d,f,l+1);if(C)return!0;A=e,q(w,y,A);const F=j(w*2,v),E=r(A,F,R,l+1,f+w);let N;if(E===St){const z=h(w),K=g(w)-z;N=c(z,K,!0,l+1,f+w,A)}else N=E&&a(w,o,r,c,d,f,l+1);return!!N}}}(),la=function(){const s=new Z,e=new Z,t=new L,i=new G,a=new G;return function n(o,r,c,d,f=null){let l=o*2,h=we,g=ie,m=ae;if(f===null&&(c.boundingBox||c.computeBoundingBox(),i.set(c.boundingBox.min,c.boundingBox.max,d),f=i),j(l,g)){const v=r,u=v.index,p=v.attributes.position,x=c.index,b=c.attributes.position,T=he(o,m),w=ye(l,g);if(t.copy(d).invert(),c.boundsTree)return q(o,h,a),a.matrix.copy(t),a.needsUpdate=!0,c.boundsTree.shapecast({intersectsBounds:R=>a.intersectsBox(R),intersectsTriangle:R=>{R.a.applyMatrix4(d),R.b.applyMatrix4(d),R.c.applyMatrix4(d),R.needsUpdate=!0;for(let S=T*3,A=(w+T)*3;S<A;S+=3)if(H(e,S,u,p),e.needsUpdate=!0,R.intersectsTriangle(e))return!0;return!1}});for(let I=T*3,R=w+T*3;I<R;I+=3){H(s,I,u,p),s.a.applyMatrix4(t),s.b.applyMatrix4(t),s.c.applyMatrix4(t),s.needsUpdate=!0;for(let S=0,A=x.count;S<A;S+=3)if(H(e,S,x,b),e.needsUpdate=!0,s.intersectsTriangle(e))return!0}}else{const v=o+8,u=m[o+6];return q(v,h,ve),!!(f.intersectsBox(ve)&&n(v,r,c,d,f)||(q(u,h,ve),f.intersectsBox(ve)&&n(u,r,c,d,f)))}}}();function Je(s,e,t,i){return q(s,e,ve),t.intersectBox(ve,i)}const xt=[];let Ze,we,ie,ae;function Me(s){Ze&&xt.push(Ze),Ze=s,we=new Float32Array(s),ie=new Uint16Array(s),ae=new Uint32Array(s)}function Ue(){Ze=null,we=null,ie=null,ae=null,xt.length&&Me(xt.pop())}const ot=Symbol("skip tree generation"),nt=new Te,ct=new Te,ge=new L,se=new G,Ie=new G,Re=new M,He=new M,ua=new M,fa=new M,ha=new M,Et=new Te,U=new ni(()=>new Z);class Ce{static serialize(e,t={}){if(t.isBufferGeometry)return console.warn("MeshBVH.serialize: The arguments for the function have changed. See documentation for new signature."),Ce.serialize(arguments[0],{cloneBuffers:arguments[2]===void 0?!0:arguments[2]});t={cloneBuffers:!0,...t};const i=e.geometry,a=e._roots,n=i.getIndex();let o;return t.cloneBuffers?o={roots:a.map(r=>r.slice()),index:n.array.slice()}:o={roots:a,index:n.array},o}static deserialize(e,t,i={}){if(typeof i=="boolean")return console.warn("MeshBVH.deserialize: The arguments for the function have changed. See documentation for new signature."),Ce.deserialize(arguments[0],arguments[1],{setIndex:arguments[2]===void 0?!0:arguments[2]});i={setIndex:!0,...i};const{index:a,roots:n}=e,o=new Ce(t,{...i,[ot]:!0});if(o._roots=n,i.setIndex){const r=t.getIndex();if(r===null){const c=new te(e.index,1,!1);t.setIndex(c)}else r.array!==a&&(r.array.set(a),r.needsUpdate=!0)}return o}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({strategy:ri,maxDepth:40,maxLeafTris:10,verbose:!0,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,[ot]:!1},t),t.useSharedArrayBuffer&&typeof SharedArrayBuffer>"u")throw new Error("MeshBVH: SharedArrayBuffer is not available.");this._roots=null,t[ot]||(this._roots=Ji(e,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new Te))),this.geometry=e}refit(e=null){e&&Array.isArray(e)&&(e=new Set(e));const t=this.geometry,i=t.index.array,a=t.attributes.position;let n,o,r,c,d=0;const f=this._roots;for(let h=0,g=f.length;h<g;h++)n=f[h],o=new Uint32Array(n),r=new Uint16Array(n),c=new Float32Array(n),l(0,d),d+=n.byteLength;function l(h,g,m=!1){const y=h*2;if(r[y+15]===pt){const u=o[h+6],p=r[y+14];let x=1/0,b=1/0,T=1/0,w=-1/0,I=-1/0,R=-1/0;for(let S=3*u,A=3*(u+p);S<A;S++){const P=i[S],D=a.getX(P),C=a.getY(P),F=a.getZ(P);D<x&&(x=D),D>w&&(w=D),C<b&&(b=C),C>I&&(I=C),F<T&&(T=F),F>R&&(R=F)}return c[h+0]!==x||c[h+1]!==b||c[h+2]!==T||c[h+3]!==w||c[h+4]!==I||c[h+5]!==R?(c[h+0]=x,c[h+1]=b,c[h+2]=T,c[h+3]=w,c[h+4]=I,c[h+5]=R,!0):!1}else{const u=h+8,p=o[h+6],x=u+g,b=p+g;let T=m,w=!1,I=!1;e?T||(w=e.has(x),I=e.has(b),T=!w&&!I):(w=!0,I=!0);const R=T||w,S=T||I;let A=!1;R&&(A=l(u,g,T));let P=!1;S&&(P=l(p,g,T));const D=A||P;if(D)for(let C=0;C<3;C++){const F=u+C,E=p+C,N=c[F],z=c[F+3],V=c[E],K=c[E+3];c[h+C]=N<V?N:V,c[h+C+3]=z>K?z:K}return D}}}traverse(e,t=0){const i=this._roots[t],a=new Uint32Array(i),n=new Uint16Array(i);o(0);function o(r,c=0){const d=r*2,f=n[d+15]===pt;if(f){const l=a[r+6],h=n[d+14];e(c,f,new Float32Array(i,r*4,6),l,h)}else{const l=r+fe/4,h=a[r+6],g=a[r+7];e(c,f,new Float32Array(i,r*4,6),g)||(o(l,c+1),o(h,c+1))}}}raycast(e,t=ht){const i=this._roots,a=this.geometry,n=[],o=t.isMaterial,r=Array.isArray(t),c=a.groups,d=o?t.side:t;for(let f=0,l=i.length;f<l;f++){const h=r?t[c[f].materialIndex].side:d,g=n.length;if(Me(i[f]),gt(0,a,h,e,n),Ue(),r){const m=c[f].materialIndex;for(let y=g,v=n.length;y<v;y++)n[y].face.materialIndex=m}}return n}raycastFirst(e,t=ht){const i=this._roots,a=this.geometry,n=t.isMaterial,o=Array.isArray(t);let r=null;const c=a.groups,d=n?t.side:t;for(let f=0,l=i.length;f<l;f++){const h=o?t[c[f].materialIndex].side:d;Me(i[f]);const g=vt(0,a,h,e);Ue(),g!=null&&(r==null||g.distance<r.distance)&&(r=g,o&&(g.face.materialIndex=c[f].materialIndex))}return r}intersectsGeometry(e,t){const i=this.geometry;let a=!1;for(const n of this._roots)if(Me(n),a=la(0,i,e,t),Ue(),a)break;return a}shapecast(e,t,i){const a=this.geometry;if(e instanceof Function){if(t){const h=t;t=(g,m,y,v)=>{const u=m*3;return h(g,u,u+1,u+2,y,v)}}e={boundsTraverseOrder:i,intersectsBounds:e,intersectsTriangle:t,intersectsRange:null},console.warn("MeshBVH: Shapecast function signature has changed and now takes an object of callbacks as a second argument. See docs for new signature.")}const n=U.getPrimitive();let{boundsTraverseOrder:o,intersectsBounds:r,intersectsRange:c,intersectsTriangle:d}=e;if(c&&d){const h=c;c=(g,m,y,v,u)=>h(g,m,y,v,u)?!0:_t(g,m,a,d,y,v,n)}else c||(d?c=(h,g,m,y)=>_t(h,g,a,d,m,y,n):c=(h,g,m)=>m);let f=!1,l=0;for(const h of this._roots){if(Me(h),f=ca(0,a,r,c,o,l),Ue(),f)break;l+=h.byteLength}return U.releasePrimitive(n),f}bvhcast(e,t,i){let{intersectsRanges:a,intersectsTriangles:n}=i;const o=this.geometry.index,r=this.geometry.attributes.position,c=e.geometry.index,d=e.geometry.attributes.position;ge.copy(t).invert();const f=U.getPrimitive(),l=U.getPrimitive();if(n){let g=function(m,y,v,u,p,x,b,T){for(let w=v,I=v+u;w<I;w++){H(l,w*3,c,d),l.a.applyMatrix4(t),l.b.applyMatrix4(t),l.c.applyMatrix4(t),l.needsUpdate=!0;for(let R=m,S=m+y;R<S;R++)if(H(f,R*3,o,r),f.needsUpdate=!0,n(f,l,R,w,p,x,b,T))return!0}return!1};if(a){const m=a;a=function(y,v,u,p,x,b,T,w){return m(y,v,u,p,x,b,T,w)?!0:g(y,v,u,p,x,b,T,w)}}else a=g}e.getBoundingBox(ct),ct.applyMatrix4(t);const h=this.shapecast({intersectsBounds:g=>ct.intersectsBox(g),intersectsRange:(g,m,y,v,u,p)=>(nt.copy(p),nt.applyMatrix4(ge),e.shapecast({intersectsBounds:x=>nt.intersectsBox(x),intersectsRange:(x,b,T,w,I)=>a(g,m,x,b,v,u,w,I)}))});return U.releasePrimitive(f),U.releasePrimitive(l),h}intersectsBox(e,t){return se.set(e.min,e.max,t),se.needsUpdate=!0,this.shapecast({intersectsBounds:i=>se.intersectsBox(i),intersectsTriangle:i=>se.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},a={},n=0,o=1/0){e.boundingBox||e.computeBoundingBox(),se.set(e.boundingBox.min,e.boundingBox.max,t),se.needsUpdate=!0;const r=this.geometry,c=r.attributes.position,d=r.index,f=e.attributes.position,l=e.index,h=U.getPrimitive(),g=U.getPrimitive();let m=He,y=ua,v=null,u=null;a&&(v=fa,u=ha);let p=1/0,x=null,b=null;return ge.copy(t).invert(),Ie.matrix.copy(ge),this.shapecast({boundsTraverseOrder:T=>se.distanceToBox(T),intersectsBounds:(T,w,I)=>I<p&&I<o?(w&&(Ie.min.copy(T.min),Ie.max.copy(T.max),Ie.needsUpdate=!0),!0):!1,intersectsRange:(T,w)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:I=>Ie.distanceToBox(I),intersectsBounds:(I,R,S)=>S<p&&S<o,intersectsRange:(I,R)=>{for(let S=I*3,A=(I+R)*3;S<A;S+=3){H(g,S,l,f),g.a.applyMatrix4(t),g.b.applyMatrix4(t),g.c.applyMatrix4(t),g.needsUpdate=!0;for(let P=T*3,D=(T+w)*3;P<D;P+=3){H(h,P,d,c),h.needsUpdate=!0;const C=h.distanceToTriangle(g,m,v);if(C<p&&(y.copy(m),u&&u.copy(v),p=C,x=P/3,b=S/3),C<n)return!0}}}});{const I=l?l.count:f.count;for(let R=0,S=I;R<S;R+=3){H(g,R,l,f),g.a.applyMatrix4(t),g.b.applyMatrix4(t),g.c.applyMatrix4(t),g.needsUpdate=!0;for(let A=T*3,P=(T+w)*3;A<P;A+=3){H(h,A,d,c),h.needsUpdate=!0;const D=h.distanceToTriangle(g,m,v);if(D<p&&(y.copy(m),u&&u.copy(v),p=D,x=A/3,b=R/3),D<n)return!0}}}}}),U.releasePrimitive(h),U.releasePrimitive(g),p===1/0?null:(i.point?i.point.copy(y):i.point=y.clone(),i.distance=p,i.faceIndex=x,a&&(a.point?a.point.copy(u):a.point=u.clone(),a.point.applyMatrix4(ge),y.applyMatrix4(ge),a.distance=y.sub(a.point).length(),a.faceIndex=b),i)}closestPointToPoint(e,t={},i=0,a=1/0){const n=i*i,o=a*a;let r=1/0,c=null;if(this.shapecast({boundsTraverseOrder:f=>(Re.copy(e).clamp(f.min,f.max),Re.distanceToSquared(e)),intersectsBounds:(f,l,h)=>h<r&&h<o,intersectsTriangle:(f,l)=>{f.closestPointToPoint(e,Re);const h=e.distanceToSquared(Re);return h<r&&(He.copy(Re),r=h,c=l),h<n}}),r===1/0)return null;const d=Math.sqrt(r);return t.point?t.point.copy(He):t.point=He.clone(),t.distance=d,t.faceIndex=c,t}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{q(0,new Float32Array(i),Et),e.union(Et)}),e}}function da(s){switch(s){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function ma(s){switch(s){case 1:return _e;case 2:return Ti;case 3:return k;case 4:return k}}function zt(s){switch(s){case 1:return bi;case 2:return Jt;case 3:return mt;case 4:return mt}}class li extends W{constructor(){super(),this.minFilter=ee,this.magFilter=ee,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){const t=this.overrideItemSize,i=e.itemSize,a=e.count;if(t!==null){if(i*a%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");e.itemSize=t,e.count=a*i/t}const n=e.itemSize,o=e.count,r=e.normalized,c=e.array.constructor,d=c.BYTES_PER_ELEMENT;let f=this._forcedType,l=n;if(f===null)switch(c){case Float32Array:f=B;break;case Uint8Array:case Uint16Array:case Uint32Array:f=De;break;case Int8Array:case Int16Array:case Int32Array:f=it;break}let h,g,m,y,v=da(n);switch(f){case B:m=1,g=ma(n),r&&d===1?(y=c,v+="8",c===Uint8Array?h=dt:(h=Tt,v+="_SNORM")):(y=Float32Array,v+="32F",h=B);break;case it:v+=d*8+"I",m=r?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,g=zt(n),d===1?(y=Int8Array,h=Tt):d===2?(y=Int16Array,h=yi):(y=Int32Array,h=it);break;case De:v+=d*8+"UI",m=r?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,g=zt(n),d===1?(y=Uint8Array,h=dt):d===2?(y=Uint16Array,h=xi):(y=Uint32Array,h=De);break}l===3&&(g===k||g===mt)&&(l=4);const u=Math.ceil(Math.sqrt(o)),p=l*u*u,x=new y(p),b=e.normalized;e.normalized=!1;for(let T=0;T<o;T++){const w=l*T;x[w]=e.getX(T)/m,n>=2&&(x[w+1]=e.getY(T)/m),n>=3&&(x[w+2]=e.getZ(T)/m,l===4&&(x[w+3]=1)),n>=4&&(x[w+3]=e.getW(T)/m)}e.normalized=b,this.internalFormat=v,this.format=g,this.type=h,this.image.width=u,this.image.height=u,this.image.data=x,this.needsUpdate=!0,this.dispose(),e.itemSize=i,e.count=a}}class ui extends li{constructor(){super(),this._forcedType=De}}class fi extends li{constructor(){super(),this._forcedType=B}}function pa(s,e,t){const i=s._roots;if(i.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");const a=i[0],n=new Uint16Array(a),o=new Uint32Array(a),r=new Float32Array(a),c=a.byteLength/fe,d=2*Math.ceil(Math.sqrt(c/2)),f=new Float32Array(4*d*d),l=Math.ceil(Math.sqrt(c)),h=new Uint32Array(2*l*l);for(let g=0;g<c;g++){const m=g*fe/4,y=m*2,v=m;for(let u=0;u<3;u++)f[8*g+0+u]=r[v+0+u],f[8*g+4+u]=r[v+3+u];if(j(y,n)){const u=ye(y,n),p=he(m,o),x=4294901760|u;h[g*2+0]=x,h[g*2+1]=p}else{const u=4*be(m,o)/fe,p=ci(m,o);h[g*2+0]=p,h[g*2+1]=u}}e.image.data=f,e.image.width=d,e.image.height=d,e.format=k,e.type=B,e.internalFormat="RGBA32F",e.minFilter=ee,e.magFilter=ee,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose(),t.image.data=h,t.image.width=l,t.image.height=l,t.format=Jt,t.type=De,t.internalFormat="RG32UI",t.minFilter=ee,t.magFilter=ee,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose()}class ga{constructor(){this.autoDispose=!0,this.index=new ui,this.position=new fi,this.bvhBounds=new W,this.bvhContents=new W,this.index.overrideItemSize=3}updateFrom(e){const{geometry:t}=e;pa(e,this.bvhBounds,this.bvhContents),this.index.updateFrom(t.index),this.position.updateFrom(t.attributes.position)}dispose(){const{index:e,position:t,bvhBounds:i,bvhContents:a}=this;e&&e.dispose(),t&&t.dispose(),i&&i.dispose(),a&&a.dispose()}}const va=`
#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`,xa=`

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}

// Raycasting
float intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	float dist = max( t0, 0.0 );

	return t1 >= dist ? dist : INFINITY;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	BVH bvh, vec3 rayOrigin, vec3 rayDirection, uint offset, uint count,
	inout float minDistance,

	// output variables
	out uvec4 faceIndices, out vec3 faceNormal, out vec3 barycoord,
	out float side, out float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( bvh.index, i ).xyz;
		vec3 a = texelFetch1D( bvh.position, indices.x ).rgb;
		vec3 b = texelFetch1D( bvh.position, indices.y ).rgb;
		vec3 c = texelFetch1D( bvh.position, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

float intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, BVH bvh, uint currNodeIndex ) {

	vec3 boundsMin = texelFetch1D( bvh.bvhBounds, currNodeIndex * 2u + 0u ).xyz;
	vec3 boundsMax = texelFetch1D( bvh.bvhBounds, currNodeIndex * 2u + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax );

}

bool bvhIntersectFirstHit(
	BVH bvh, vec3 rayOrigin, vec3 rayDirection,

	// output variables
	out uvec4 faceIndices, out vec3 faceNormal, out vec3 barycoord,
	out float side, out float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ 60 ];
	stack[ 0 ] = 0u;

	float triangleDistance = 1e20;
	bool found = false;
	while ( ptr > - 1 && ptr < 60 ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance = intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh, currNodeIndex );
		if ( boundsHitDistance == INFINITY || boundsHitDistance > triangleDistance ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh.bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh, rayOrigin, rayDirection, offset, count, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`,oe=new M,ne=new M,ce=new M,Bt=new re,qe=new M,lt=new M,Ot=new re,Nt=new re,Ge=new L,kt=new L;function Ae(s,e){if(!s&&!e)return;const t=s.count===e.count,i=s.normalized===e.normalized,a=s.array.constructor===e.array.constructor,n=s.itemSize===e.itemSize;if(!t||!i||!a||!n)throw new Error}function Pe(s,e=null){const t=s.array.constructor,i=s.normalized,a=s.itemSize,n=e===null?s.count:e;return new te(new t(a*n),a,i)}function hi(s,e,t=0){if(s.isInterleavedBufferAttribute){const i=s.itemSize;for(let a=0,n=s.count;a<n;a++){const o=a+t;e.setX(o,s.getX(a)),i>=2&&e.setY(o,s.getY(a)),i>=3&&e.setZ(o,s.getZ(a)),i>=4&&e.setW(o,s.getW(a))}}else{const i=e.array,a=i.constructor,n=i.BYTES_PER_ELEMENT*s.itemSize*t;new a(i.buffer,n,s.array.length).set(s.array)}}function ya(s,e,t){const i=s.elements,a=e.elements;for(let n=0,o=a.length;n<o;n++)i[n]+=a[n]*t}function Lt(s,e,t){const i=s.skeleton,a=s.geometry,n=i.bones,o=i.boneInverses;Ot.fromBufferAttribute(a.attributes.skinIndex,e),Nt.fromBufferAttribute(a.attributes.skinWeight,e),Ge.elements.fill(0);for(let r=0;r<4;r++){const c=Nt.getComponent(r);if(c!==0){const d=Ot.getComponent(r);kt.multiplyMatrices(n[d].matrixWorld,o[d]),ya(Ge,kt,c)}}return Ge.multiply(s.bindMatrix).premultiply(s.bindMatrixInverse),t.transformDirection(Ge),t}function ut(s,e,t,i,a){qe.set(0,0,0);for(let n=0,o=s.length;n<o;n++){const r=e[n],c=s[n];r!==0&&(lt.fromBufferAttribute(c,i),t?qe.addScaledVector(lt,r):qe.addScaledVector(lt.sub(a),r))}a.add(qe)}function ba(s,e={useGroups:!1,updateIndex:!1,skipAttributes:[]},t=new Qe){const i=s[0].index!==null,{useGroups:a=!1,updateIndex:n=!1,skipAttributes:o=[]}=e,r=new Set(Object.keys(s[0].attributes)),c={};let d=0;t.clearGroups();for(let f=0;f<s.length;++f){const l=s[f];let h=0;if(i!==(l.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(const g in l.attributes){if(!r.has(g))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.');c[g]===void 0&&(c[g]=[]),c[g].push(l.attributes[g]),h++}if(h!==r.size)throw new Error("StaticGeometryGenerator: Make sure all geometries have the same number of attributes.");if(a){let g;if(i)g=l.index.count;else if(l.attributes.position!==void 0)g=l.attributes.position.count;else throw new Error("StaticGeometryGenerator: The geometry must have either an index or a position attribute");t.addGroup(d,g,f),d+=g}}if(i){let f=!1;if(!t.index){let l=0;for(let h=0;h<s.length;++h)l+=s[h].index.count;t.setIndex(new te(new Uint32Array(l),1,!1)),f=!0}if(n||f){const l=t.index;let h=0,g=0;for(let m=0;m<s.length;++m){const y=s[m],v=y.index;if(o[m]!==!0)for(let u=0;u<v.count;++u)l.setX(h,v.getX(u)+g),h++;g+=y.attributes.position.count}}}for(const f in c){const l=c[f];if(!(f in t.attributes)){let m=0;for(const y in l)m+=l[y].count;t.setAttribute(f,Pe(c[f][0],m))}const h=t.attributes[f];let g=0;for(let m=0,y=l.length;m<y;m++){const v=l[m];o[m]!==!0&&hi(v,h,g),g+=v.count}}return t}function Ta(s,e){if(s===null||e===null)return s===e;if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}class wa{constructor(e){this.matrixWorld=new L,this.geometryHash=null,this.boneMatrices=null,this.primitiveCount=-1,this.mesh=e,this.update()}update(){const e=this.mesh,t=e.geometry,i=e.skeleton,a=(t.index?t.index.count:t.attributes.position.count)/3;if(this.matrixWorld.copy(e.matrixWorld),this.geometryHash=t.attributes.position.version,this.primitiveCount=a,i){i.boneTexture||i.computeBoneTexture(),i.update();const n=i.boneMatrices;!this.boneMatrices||this.boneMatrices.length!==n.length?this.boneMatrices=n.slice():this.boneMatrices.set(n)}else this.boneMatrices=null}didChange(){const e=this.mesh,t=e.geometry,i=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===t.attributes.position.version&&Ta(e.skeleton&&e.skeleton.boneMatrices||null,this.boneMatrices)&&this.primitiveCount===i)}}class Sa{constructor(e){Array.isArray(e)||(e=[e]);const t=[];e.forEach(i=>{i.traverseVisible(a=>{a.isMesh&&t.push(a)})}),this.meshes=t,this.useGroups=!0,this.applyWorldTransforms=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Array(t.length).fill().map(()=>new Qe),this._diffMap=new WeakMap}getMaterials(){const e=[];return this.meshes.forEach(t=>{Array.isArray(t.material)?e.push(...t.material):e.push(t.material)}),e}generate(e=new Qe){let t=[];const{meshes:i,useGroups:a,_intermediateGeometry:n,_diffMap:o}=this;for(let r=0,c=i.length;r<c;r++){const d=i[r],f=n[r],l=o.get(d);!l||l.didChange(d)?(this._convertToStaticGeometry(d,f),t.push(!1),l?l.update():o.set(d,new wa(d))):t.push(!0)}ba(n,{useGroups:a,skipAttributes:t},e);for(const r in e.attributes)e.attributes[r].needsUpdate=!0;return e}_convertToStaticGeometry(e,t=new Qe){const i=e.geometry,a=this.applyWorldTransforms,n=this.attributes.includes("normal"),o=this.attributes.includes("tangent"),r=i.attributes,c=t.attributes;t.index||(t.index=i.index),c.position||t.setAttribute("position",Pe(r.position)),n&&!c.normal&&r.normal&&t.setAttribute("normal",Pe(r.normal)),o&&!c.tangent&&r.tangent&&t.setAttribute("tangent",Pe(r.tangent)),Ae(i.index,t.index),Ae(r.position,c.position),n&&Ae(r.normal,c.normal),o&&Ae(r.tangent,c.tangent);const d=r.position,f=n?r.normal:null,l=o?r.tangent:null,h=i.morphAttributes.position,g=i.morphAttributes.normal,m=i.morphAttributes.tangent,y=i.morphTargetsRelative,v=e.morphTargetInfluences,u=new wi;u.getNormalMatrix(e.matrixWorld);for(let p=0,x=r.position.count;p<x;p++)oe.fromBufferAttribute(d,p),f&&ne.fromBufferAttribute(f,p),l&&(Bt.fromBufferAttribute(l,p),ce.fromBufferAttribute(l,p)),v&&(h&&ut(h,v,y,p,oe),g&&ut(g,v,y,p,ne),m&&ut(m,v,y,p,ce)),e.isSkinnedMesh&&(e.boneTransform(p,oe),f&&Lt(e,p,ne),l&&Lt(e,p,ce)),a&&oe.applyMatrix4(e.matrixWorld),c.position.setXYZ(p,oe.x,oe.y,oe.z),f&&(a&&ne.applyNormalMatrix(u),c.normal.setXYZ(p,ne.x,ne.y,ne.z)),l&&(a&&ce.transformDirection(e.matrixWorld),c.tangent.setXYZW(p,ce.x,ce.y,ce.z,Bt.w));for(const p in this.attributes){const x=this.attributes[p];x==="position"||x==="tangent"||x==="normal"||!(x in r)||(c[x]||t.setAttribute(x,Pe(r[x])),Ae(r[x],c[x]),hi(r[x],c[x]))}return t}}function Ia(s,e,t){const i=s.index,n=s.attributes.position.count,o=i?i.count:n;let r=s.groups;r.length===0&&(r=[{count:o,start:0,materialIndex:0}]);let c;t.length<=255?c=new Uint8Array(n):c=new Uint16Array(n);for(let d=0;d<r.length;d++){const f=r[d],l=f.start,h=f.count,g=Math.min(h,o-l),m=Array.isArray(e)?e[f.materialIndex]:e,y=t.indexOf(m);for(let v=0;v<g;v++){let u=l+v;i&&(u=i.getX(u)),c[u]=y}}return new te(c,1,!1)}function Ra(s,e){if(e)for(const t in s.attributes)e.includes(t)||s.deleteAttribute(t)}function Aa(s,e){const{attributes:t=[],normalMapRequired:i=!1}=e;if(!s.attributes.normal&&t&&t.includes("normal")&&s.computeVertexNormals(),!s.attributes.uv&&t&&t.includes("uv")){const a=s.attributes.position.count;s.setAttribute("uv",new te(new Float32Array(a*2),2,!1))}if(!s.attributes.tangent&&t&&t.includes("tangent"))if(i)s.index===null&&(s=Ii(s)),s.computeTangents();else{const a=s.attributes.position.count;s.setAttribute("tangent",new te(new Float32Array(a*4),4,!1))}if(!s.attributes.color&&t&&t.includes("color")){const a=s.attributes.position.count,n=new Float32Array(a*4);n.fill(1),s.setAttribute("color",new te(n,4))}if(!s.index){const a=s.attributes.position.count,n=new Array(a);for(let o=0;o<a;o++)n[o]=o;s.setIndex(n)}}function Ma(s,e={}){e={attributes:null,cloneGeometry:!0,...e};const t=[],i=new Set;for(let c=0,d=s.length;c<d;c++){const f=s[c];f.visible!==!1&&(Array.isArray(f.material)?f.material.forEach(l=>i.add(l)):i.add(f.material))}const a=Array.from(i);for(let c=0,d=s.length;c<d;c++){const f=s[c];if(f.visible===!1)continue;f.updateMatrixWorld();const l=s[c].geometry,h=e.cloneGeometry?l.clone():l;h.applyMatrix4(f.matrixWorld),Aa(h,{attributes:e.attributes,normalMapRequired:!!f.material.normalMap}),Ra(h,e.attributes);const g=Ia(h,f.material,a);h.setAttribute("materialIndex",g),t.push(h)}const n=new Set;a.forEach(c=>{for(const d in c){const f=c[d];f&&f.isTexture&&n.add(f)}});const o=Si(t,!1),r=Array.from(n);return{geometry:o,materials:a,textures:r}}class or{prepScene(e){e=Array.isArray(e)?e:[e];const t=[],i=[];for(let a=0,n=e.length;a<n;a++)e[a].traverseVisible(o=>{if(o.isSkinnedMesh||o.isMesh&&o.morphTargetInfluences){const r=new Sa(o);r.attributes=["position","color","normal","tangent","uv","uv2"],r.applyWorldTransforms=!1;const c=new Ri(r.generate(),o.material);c.matrixWorld.copy(o.matrixWorld),c.matrix.copy(o.matrixWorld),c.matrix.decompose(c.position,c.quaternion,c.scale),t.push(c)}else o.isMesh?t.push(o):(o.isRectAreaLight||o.isSpotLight||o.isDirectionalLight||o.isPointLight)&&i.push(o)});return{...Ma(t,{attributes:["position","normal","tangent","uv","color"]}),lights:i}}generate(e,t={}){const{materials:i,textures:a,geometry:n,lights:o}=this.prepScene(e),r={strategy:si,...t,maxLeafTris:1};return{scene:e,materials:i,textures:a,lights:o,bvh:new Ce(n,r)}}}class Pa extends Ai{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}}const le=new Y,Wt=new Y,Ye=new Pi,$e=new xe;class Da extends W{constructor(e,t){super(new Float32Array(e*t*4),e,t,k,B,Mi,ue,de,O,O),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;const{data:e,width:t,height:i}=this.image;for(let a=0;a<t;a++)for(let n=0;n<i;n++){Wt.set(t,i),le.set(a/t,n/i),le.x-=.5,le.y=1-le.y,Ye.theta=le.x*2*Math.PI,Ye.phi=le.y*Math.PI,Ye.radius=1,this.generationCallback(Ye,le,Wt,$e);const r=4*(n*t+a);e[r+0]=$e.r,e[r+1]=$e.g,e[r+2]=$e.b,e[r+3]=1}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}}const Vt=new M;class nr extends Da{constructor(e=512){super(e,e),this.topColor=new xe().set(16777215),this.bottomColor=new xe().set(0),this.exponent=2,this.generationCallback=(t,i,a,n)=>{Vt.setFromSpherical(t);const o=Vt.y*.5+.5;n.lerpColors(this.bottomColor,this.topColor,o**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}}function yt(s){return`${s.source.uuid}:${s.encoding}`}function di(s){const e=new Set,t=[];for(let i=0,a=s.length;i<a;i++){const n=s[i],o=yt(n);e.has(o)||(e.add(o),t.push(n))}return t}const mi=45,je=mi*4,Ut=14*4+0,Ht=14*4+1;class Ca extends W{constructor(){super(new Float32Array(4),1,1),this.format=k,this.type=B,this.wrapS=de,this.wrapT=de,this.generateMipmaps=!1,this.threeCompatibilityTransforms=!1}setCastShadow(e,t){const i=this.image.data,a=e*je+Ht;i[a]=t?0:1}getCastShadow(e){const t=this.image.data,i=e*je+Ht;return!t[i]}setMatte(e,t){const i=this.image.data,a=e*je+Ut;i[a]=t?1:0}getMatte(e){const t=this.image.data,i=e*je+Ut;return!!t[i]}updateFrom(e,t){function i(y,v,u=-1){if(v in y&&y[v]){const p=yt(y[v]);return g[p]}else return u}function a(y,v,u){return v in y?y[v]:u}function n(y){return y.map||y.specularMap||y.displacementMap||y.normalMap||y.bumpMap||y.roughnessMap||y.metalnessMap||y.alphaMap||y.emissiveMap||y.clearcoatMap||y.clearcoatNormalMap||y.clearcoatRoughnessMap||y.iridescenceMap||y.iridescenceThicknessMap||y.specularIntensityMap||y.specularColorMap||y.transmissionMap||y.thicknessMap||y.sheenColorMap||y.sheenRoughnessMap||null}function o(y,v,u,p){let x;if(f?x=n(y):x=y[v]&&y[v].isTexture?y[v]:null,x){const b=x.matrix.elements;let T=0;u[p+T++]=b[0],u[p+T++]=b[3],u[p+T++]=b[6],T++,u[p+T++]=b[1],u[p+T++]=b[4],u[p+T++]=b[7],T++}return 8}let r=0;const c=e.length*mi,d=Math.ceil(Math.sqrt(c)),{threeCompatibilityTransforms:f,image:l}=this,h=di(t),g={};for(let y=0,v=h.length;y<v;y++)g[yt(h[y])]=y;l.width!==d&&(this.dispose(),l.data=new Float32Array(d*d*4),l.width=d,l.height=d);const m=l.data;for(let y=0,v=e.length;y<v;y++){const u=e[y];m[r++]=u.color.r,m[r++]=u.color.g,m[r++]=u.color.b,m[r++]=i(u,"map"),m[r++]=a(u,"metalness",0),m[r++]=i(u,"metalnessMap"),m[r++]=a(u,"roughness",0),m[r++]=i(u,"roughnessMap"),m[r++]=a(u,"ior",1.5),m[r++]=a(u,"transmission",0),m[r++]=i(u,"transmissionMap"),m[r++]=a(u,"emissiveIntensity",0),"emissive"in u?(m[r++]=u.emissive.r,m[r++]=u.emissive.g,m[r++]=u.emissive.b):(m[r++]=0,m[r++]=0,m[r++]=0),m[r++]=i(u,"emissiveMap"),m[r++]=i(u,"normalMap"),"normalScale"in u?(m[r++]=u.normalScale.x,m[r++]=u.normalScale.y):(m[r++]=1,m[r++]=1),m[r++]=a(u,"clearcoat",0),m[r++]=i(u,"clearcoatMap"),m[r++]=a(u,"clearcoatRoughness",0),m[r++]=i(u,"clearcoatRoughnessMap"),m[r++]=i(u,"clearcoatNormalMap"),"clearcoatNormalScale"in u?(m[r++]=u.clearcoatNormalScale.x,m[r++]=u.clearcoatNormalScale.y):(m[r++]=1,m[r++]=1),r++,m[r++]=a(u,"sheen",0),"sheenColor"in u?(m[r++]=u.sheenColor.r,m[r++]=u.sheenColor.g,m[r++]=u.sheenColor.b):(m[r++]=0,m[r++]=0,m[r++]=0),m[r++]=i(u,"sheenColorMap"),m[r++]=a(u,"sheenRoughness",0),m[r++]=i(u,"sheenRoughnessMap"),m[r++]=i(u,"iridescenceMap"),m[r++]=i(u,"iridescenceThicknessMap"),m[r++]=a(u,"iridescence",0),m[r++]=a(u,"iridescenceIOR",1.3);const p=a(u,"iridescenceThicknessRange",[100,400]);m[r++]=p[0],m[r++]=p[1],"specularColor"in u?(m[r++]=u.specularColor.r,m[r++]=u.specularColor.g,m[r++]=u.specularColor.b):(m[r++]=1,m[r++]=1,m[r++]=1),m[r++]=i(u,"specularColorMap"),m[r++]=a(u,"specularIntensity",1),m[r++]=i(u,"specularIntensityMap");const x=a(u,"thickness",0)===0&&a(u,"attenuationDistance",1/0)===1/0;if(m[r++]=Number(x),r++,"attenuationColor"in u?(m[r++]=u.attenuationColor.r,m[r++]=u.attenuationColor.g,m[r++]=u.attenuationColor.b):(m[r++]=1,m[r++]=1,m[r++]=1),m[r++]=a(u,"attenuationDistance",1/0),m[r++]=i(u,"alphaMap"),m[r++]=u.opacity,m[r++]=u.alphaTest,!x&&u.transmission>0)m[r++]=0;else switch(u.side){case ht:m[r++]=1;break;case Zt:m[r++]=-1;break;case Kt:m[r++]=0;break}r++,r++,m[r++]=Number(u.vertexColors)|Number(u.flatShading)<<1,m[r++]=Number(u.transparent),r+=o(u,"map",m,r),r+=o(u,"metalnessMap",m,r),r+=o(u,"roughnessMap",m,r),r+=o(u,"transmissionMap",m,r),r+=o(u,"emissiveMap",m,r),r+=o(u,"normalMap",m,r),r+=o(u,"clearcoatMap",m,r),r+=o(u,"clearcoatNormalMap",m,r),r+=o(u,"clearcoatRoughnessMap",m,r),r+=o(u,"sheenColorMap",m,r),r+=o(u,"sheenRoughnessMap",m,r),r+=o(u,"iridescenceMap",m,r),r+=o(u,"iridescenceThicknessMap",m,r),r+=o(u,"specularColorMap",m,r),r+=o(u,"specularIntensityMap",m,r)}this.needsUpdate=!0}}const qt=new xe;class Fa extends ei{constructor(...e){super(...e);const t=this.texture;t.format=k,t.type=dt,t.minFilter=O,t.magFilter=O,t.wrapS=ue,t.wrapT=ue,t.setTextures=(...a)=>{this.setTextures(...a)};const i=new Fe(new ti);this.fsQuad=i}setTextures(e,t,i,a){const n=di(a),o=e.getRenderTarget(),r=e.toneMapping,c=e.getClearAlpha();e.getClearColor(qt);const d=n.length||1;this.setSize(t,i,d),e.setClearColor(0,0),e.toneMapping=ii;const f=this.fsQuad;for(let l=0,h=d;l<h;l++){const g=n[l];g&&(g.matrixAutoUpdate=!1,g.matrix.identity(),f.material.map=g,f.material.transparent=!0,e.setRenderTarget(this,l),f.render(e),g.updateMatrix(),g.matrixAutoUpdate=!0)}f.material.map=null,e.setClearColor(qt,c),e.setRenderTarget(o),e.toneMapping=r}dispose(){super.dispose(),this.fsQuad.dispose()}}function Gt(s,e,t=0,i=s.length){let a=0,n=i-1;for(;a<n;){const o=~~(.5*n+.5*a);s[t+o]<e?a=o+1:n=o}return a}function _a(s,e,t){return .2126*s+.7152*e+.0722*t}function Ea(s){const e=s.clone();e.source=new Di({...e.image});const{width:t,height:i,data:a}=e.image;let n=a;if(e.type===Ci){n=new Float32Array(a.length);for(const o in a)n[o]=Fi.fromHalfFloat(a[o]);e.image.data=n,e.type=B}if(e.flipY){const o=n;n=n.slice();for(let r=0;r<i;r++)for(let c=0;c<t;c++){const d=i-r-1,f=4*(r*t+c),l=4*(d*t+c);n[l+0]=o[f+0],n[l+1]=o[f+1],n[l+2]=o[f+2],n[l+3]=o[f+3]}e.flipY=!1,e.image.data=n}return e}class za{constructor(){const e=new W(new Float32Array([1,1,1,1]),1,1);e.type=B,e.format=k,e.minFilter=O,e.magFilter=O,e.wrapS=ue,e.wrapT=ue,e.generateMipmaps=!1,e.needsUpdate=!0;const t=new W(new Float32Array([0,1]),1,2);t.type=B,t.format=_e,t.minFilter=O,t.magFilter=O,t.generateMipmaps=!1,t.needsUpdate=!0;const i=new W(new Float32Array([0,0,1,1]),2,2);i.type=B,i.format=_e,i.minFilter=O,i.magFilter=O,i.generateMipmaps=!1,i.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=i,this.totalSumWhole=1,this.totalSumDecimal=0}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){const t=Ea(e);t.wrapS=ue,t.wrapT=ue;const{width:i,height:a,data:n}=t.image,o=new Float32Array(i*a),r=new Float32Array(i*a),c=new Float32Array(a),d=new Float32Array(a);let f=0,l=0;for(let p=0;p<a;p++){let x=0;for(let b=0;b<i;b++){const T=p*i+b,w=n[4*T+0],I=n[4*T+1],R=n[4*T+2],S=_a(w,I,R);x+=S,f+=S,o[T]=S,r[T]=x}if(x!==0)for(let b=p*i,T=p*i+i;b<T;b++)o[b]/=x,r[b]/=x;l+=x,c[p]=x,d[p]=l}if(l!==0)for(let p=0,x=c.length;p<x;p++)c[p]/=l,d[p]/=l;const h=new Float32Array(a),g=new Float32Array(i*a);for(let p=0;p<a;p++){const x=(p+1)/a,b=Gt(d,x);h[p]=(b+.5)/a}for(let p=0;p<a;p++)for(let x=0;x<i;x++){const b=p*i+x,T=(x+1)/i,w=Gt(r,T,p*i,i);g[b]=(w+.5)/i}this.dispose();const{marginalWeights:m,conditionalWeights:y}=this;m.image={width:a,height:1,data:h},m.needsUpdate=!0,y.image={width:i,height:a,data:g},y.needsUpdate=!0;const v=~~f,u=f-v;this.totalSumWhole=v,this.totalSumDecimal=u,this.map=t}}class Ba{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Pa?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}}const Yt=6,Oa=0,Na=1,ka=2,La=3,Wa=4;class Va{constructor(){const e=new W(new Float32Array(4),1,1);e.format=k,e.type=B,e.wrapS=de,e.wrapT=de,e.generateMipmaps=!1,this.tex=e,this.count=0}updateFrom(e,t=[]){const i=this.tex,a=Math.max(e.length*Yt,1),n=Math.ceil(Math.sqrt(a));i.image.width!==n&&(i.dispose(),i.image.data=new Float32Array(n*n*4),i.image.width=n,i.image.height=n);const o=i.image.data,r=new M,c=new M,d=new L,f=new _i,l=new M,h=new M,g=new M;for(let m=0,y=e.length;m<y;m++){const v=e[m],u=m*Yt*4;let p=0;v.getWorldPosition(c),o[u+p++]=c.x,o[u+p++]=c.y,o[u+p++]=c.z;let x=Oa;if(v.isRectAreaLight&&v.isCircular?x=Na:v.isSpotLight?x=ka:v.isDirectionalLight?x=La:v.isPointLight&&(x=Wa),o[u+p++]=x,o[u+p++]=v.color.r,o[u+p++]=v.color.g,o[u+p++]=v.color.b,o[u+p++]=v.intensity,v.getWorldQuaternion(f),v.isRectAreaLight)r.set(v.width,0,0).applyQuaternion(f),o[u+p++]=r.x,o[u+p++]=r.y,o[u+p++]=r.z,p++,c.set(0,v.height,0).applyQuaternion(f),o[u+p++]=c.x,o[u+p++]=c.y,o[u+p++]=c.z,o[u+p++]=r.cross(c).length()*(v.isCircular?Math.PI/4:1);else if(v.isSpotLight){const b=v.radius;l.setFromMatrixPosition(v.matrixWorld),h.setFromMatrixPosition(v.target.matrixWorld),d.lookAt(l,h,g),f.setFromRotationMatrix(d),r.set(1,0,0).applyQuaternion(f),o[u+p++]=r.x,o[u+p++]=r.y,o[u+p++]=r.z,p++,c.set(0,1,0).applyQuaternion(f),o[u+p++]=c.x,o[u+p++]=c.y,o[u+p++]=c.z,o[u+p++]=Math.PI*b*b,o[u+p++]=b,o[u+p++]=v.shadow.camera.near,o[u+p++]=v.decay,o[u+p++]=v.distance,o[u+p++]=Math.cos(v.angle),o[u+p++]=Math.cos(v.angle*(1-v.penumbra)),o[u+p++]=t.indexOf(v.iesTexture)}else if(v.isPointLight){const b=r.setFromMatrixPosition(v.matrixWorld);o[u+p++]=b.x,o[u+p++]=b.y,o[u+p++]=b.z,p++,p+=4,p+=2,o[u+p++]=v.decay,o[u+p++]=v.distance}else if(v.isDirectionalLight){const b=r.setFromMatrixPosition(v.matrixWorld),T=c.setFromMatrixPosition(v.target.matrixWorld);h.subVectors(b,T).normalize(),o[u+p++]=h.x,o[u+p++]=h.y,o[u+p++]=h.z}}i.needsUpdate=!0,this.count=e.length}}function $t(s){const e=this,t=s.split(`
`);let i=0,a;e.verAngles=[],e.horAngles=[],e.candelaValues=[],e.tiltData={},e.tiltData.angles=[],e.tiltData.mulFactors=[];function n(l){return l=l.trim(),l=l.replace(/,/g," "),l=l.replace(/\s\s+/g," "),l.split(" ")}function o(l,h){for(;;){const g=t[i++],m=n(g);for(let y=0;y<m.length;++y)h.push(Number(m[y]));if(h.length===l)break}}function r(){let l=t[i++],h=n(l);e.tiltData.lampToLumGeometry=Number(h[0]),l=t[i++],h=n(l),e.tiltData.numAngles=Number(h[0]),o(e.tiltData.numAngles,e.tiltData.angles),o(e.tiltData.numAngles,e.tiltData.mulFactors)}function c(){const l=[];o(10,l),e.count=Number(l[0]),e.lumens=Number(l[1]),e.multiplier=Number(l[2]),e.numVerAngles=Number(l[3]),e.numHorAngles=Number(l[4]),e.gonioType=Number(l[5]),e.units=Number(l[6]),e.width=Number(l[7]),e.length=Number(l[8]),e.height=Number(l[9])}function d(){const l=[];o(3,l),e.ballFactor=Number(l[0]),e.blpFactor=Number(l[1]),e.inputWatts=Number(l[2])}for(;a=t[i++],!a.includes("TILT"););a.includes("NONE")||a.includes("INCLUDE")&&r(),c(),d();for(let l=0;l<e.numHorAngles;++l)e.candelaValues.push([]);o(e.numVerAngles,e.verAngles),o(e.numHorAngles,e.horAngles);for(let l=0;l<e.numHorAngles;++l)o(e.numVerAngles,e.candelaValues[l]);for(let l=0;l<e.numHorAngles;++l)for(let h=0;h<e.numVerAngles;++h)e.candelaValues[l][h]*=e.candelaValues[l][h]*e.multiplier*e.ballFactor*e.blpFactor;let f=-1;for(let l=0;l<e.numHorAngles;++l)for(let h=0;h<e.numVerAngles;++h){const g=e.candelaValues[l][h];f=f<g?g:f}if(f>0)for(let l=0;l<e.numHorAngles;++l)for(let h=0;h<e.numVerAngles;++h)e.candelaValues[l][h]/=f}class Ua extends Ei{_getIESValues(e){const n=new Float32Array(64800);function o(d,f){let l=0,h=0,g=0,m=0,y=0,v=0;for(let S=0;S<e.numHorAngles-1;++S)if(f<e.horAngles[S+1]||S==e.numHorAngles-2){h=S,g=e.horAngles[S],m=e.horAngles[S+1];break}for(let S=0;S<e.numVerAngles-1;++S)if(d<e.verAngles[S+1]||S==e.numVerAngles-2){l=S,y=e.verAngles[S],v=e.verAngles[S+1];break}const u=m-g,p=v-y;if(p===0)return 0;const x=u===0?0:(f-g)/u,b=(d-y)/p,T=u===0?h:h+1,w=at.lerp(e.candelaValues[h][l],e.candelaValues[T][l],x),I=at.lerp(e.candelaValues[h][l+1],e.candelaValues[T][l+1],x);return at.lerp(w,I,b)}const r=e.horAngles[0],c=e.horAngles[e.numHorAngles-1];for(let d=0;d<64800;++d){let f=d%360;const l=Math.floor(d/360);c-r!==0&&(f<r||f>=c)&&(f%=c*2,f>c&&(f=c*2-f)),n[d]=o(l,f)}return n}load(e,t,i,a){const n=new zi(this.manager);n.setResponseType("text"),n.setCrossOrigin(this.crossOrigin),n.setWithCredentials(this.withCredentials),n.setPath(this.path),n.setRequestHeader(this.requestHeader);const o=new W(null,360,180,_e,B);return o.minFilter=O,o.magFilter=O,n.load(e,r=>{const c=new $t(r);o.image.data=this._getIESValues(c),o.needsUpdate=!0,t!==void 0&&t(o)},i,a),o}parse(e){const t=new $t(e),i=new W(null,360,180,_e,B);return i.minFilter=O,i.magFilter=O,i.image.data=this._getIESValues(t),i.needsUpdate=!0,i}}const jt=new xe;class Ha extends ei{constructor(...e){super(...e);const t=this.texture;t.format=k,t.type=B,t.minFilter=O,t.magFilter=O,t.wrapS=de,t.wrapT=de,t.generateMipmaps=!1,t.updateFrom=(...a)=>{this.updateFrom(...a)};const i=new Fe(new ti);this.fsQuad=i,this.iesLoader=new Ua}async updateFrom(e,t){const i=e.getRenderTarget(),a=e.toneMapping,n=e.getClearAlpha();e.getClearColor(jt);const o=t.length||1;this.setSize(360,180,o),e.setClearColor(0,0),e.toneMapping=ii;const r=this.fsQuad;for(let c=0,d=o;c<d;c++){const f=t[c];f&&(f.matrixAutoUpdate=!1,f.matrix.identity(),r.material.map=f,r.material.transparent=!0,e.setRenderTarget(this,c),r.render(e),f.updateMatrix(),f.matrixAutoUpdate=!0)}r.material.map=null,e.setClearColor(jt,n),e.setRenderTarget(i),e.toneMapping=a,r.dispose()}dispose(){super.dispose(),this.fsQuad.dispose()}}const qa=`

	#ifndef RAY_OFFSET
	#define RAY_OFFSET 1e-4
	#endif

	// adjust the hit point by the surface normal by a factor of some offset and the
	// maximum component-wise value of the current point to accommodate floating point
	// error as values increase.
	vec3 stepRayOrigin( vec3 rayOrigin, vec3 rayDirection, vec3 offset, float dist ) {

		vec3 point = rayOrigin + rayDirection * dist;
		vec3 absPoint = abs( point );
		float maxPoint = max( absPoint.x, max( absPoint.y, absPoint.z ) );
		return point + offset * ( maxPoint + 1.0 ) * RAY_OFFSET;

	}

	// https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_volume/README.md#attenuation
	vec3 transmissionAttenuation( float dist, vec3 attColor, float attDist ) {

		vec3 ot = - log( attColor ) / attDist;
		return exp( - ot * dist );

	}

	// https://google.github.io/filament/Filament.md.html#materialsystem/diffusebrdf
	float schlickFresnel( float cosine, float f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	float dielectricFresnel( float cosThetaI, float eta ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float ni = eta;
		float nt = 1.0;

		// Check for total internal reflection
		float sinThetaISq = 1.0f - cosThetaI * cosThetaI;
		float sinThetaTSq = eta * eta * sinThetaISq;
		if( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		float sinThetaT = sqrt( sinThetaTSq );

		float cosThetaT = sqrt( max( 0.0, 1.0f - sinThetaT * sinThetaT ) );
		float rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		float rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

	// https://raytracing.github.io/books/RayTracingInOneWeekend.html#dielectrics/schlickapproximation
	float iorRatioToF0( float eta ) {

		return pow( ( 1.0 - eta ) / ( 1.0 + eta ), 2.0 );

	}

	// forms a basis with the normal vector as Z
	mat3 getBasisFromNormal( vec3 normal ) {

		vec3 other;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3( 0.0, 1.0, 0.0 );

		} else {

			other = vec3( 1.0, 0.0, 0.0 );

		}

		vec3 ortho = normalize( cross( normal, other ) );
		vec3 ortho2 = normalize( cross( normal, ortho ) );
		return mat3( ortho2, ortho, normal );

	}

	vec3 getHalfVector( vec3 wi, vec3 wo, float eta ) {

		// get the half vector - assuming if the light incident vector is on the other side
		// of the that it's transmissive.
		vec3 h;
		if ( wi.z > 0.0 ) {

			h = normalize( wi + wo );

		} else {

			// Scale by the ior ratio to retrieve the appropriate half vector
			// From Section 2.2 on computing the transmission half vector:
			// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
			h = normalize( wi + wo * eta );

		}

		h *= sign( h.z );
		return h;

	}

	vec3 getHalfVector( vec3 a, vec3 b ) {

		return normalize( a + b );

	}

	// The discrepancy between interpolated surface normal and geometry normal can cause issues when a ray
	// is cast that is on the top side of the geometry normal plane but below the surface normal plane. If
	// we find a ray like that we ignore it to avoid artifacts.
	// This function returns if the direction is on the same side of both planes.
	bool isDirectionValid( vec3 direction, vec3 surfaceNormal, vec3 geometryNormal ) {

		bool aboveSurfaceNormal = dot( direction, surfaceNormal ) > 0.0;
		bool aboveGeometryNormal = dot( direction, geometryNormal ) > 0.0;
		return aboveSurfaceNormal == aboveGeometryNormal;

	}

	vec3 getHemisphereSample( vec3 n, vec2 uv ) {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		float sign = n.z == 0.0 ? 1.0 : sign( n.z );
		float a = - 1.0 / ( sign + n.z );
		float b = n.x * n.y * a;
		vec3 b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		vec3 b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		float r = sqrt( uv.x );
		float theta = 2.0 * PI * uv.y;
		float x = r * cos( theta );
		float y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

	vec2 sampleTriangle( vec2 a, vec2 b, vec2 c, vec2 r ) {

		// get the edges of the triangle and the diagonal across the
		// center of the parallelogram
		vec2 e1 = a - b;
		vec2 e2 = c - b;
		vec2 diag = normalize( e1 + e2 );

		// pick the point in the parallelogram
		if ( r.x + r.y > 1.0 ) {

			r = vec2( 1.0 ) - r;

		}

		return e1 * r.x + e2 * r.y;

	}

	vec2 sampleCircle( vec2 uv ) {

		float angle = 2.0 * PI * uv.x;
		float radius = sqrt( uv.y );
		return vec2( cos( angle ), sin( angle ) ) * radius;

	}

	vec3 sampleSphere( vec2 uv ) {

		float u = ( uv.x - 0.5 ) * 2.0;
		float t = uv.y * PI * 2.0;
		float f = sqrt( 1.0 - u * u );

		return vec3( f * cos( t ), f * sin( t ), u );

	}

	vec2 sampleRegularNGon( int sides, vec3 uvw ) {

		sides = max( sides, 3 );

		vec3 r = uvw;
		float anglePerSegment = 2.0 * PI / float( sides );
		float segment = floor( float( sides ) * r.x );

		float angle1 = anglePerSegment * segment;
		float angle2 = angle1 + anglePerSegment;
		vec2 a = vec2( sin( angle1 ), cos( angle1 ) );
		vec2 b = vec2( 0.0, 0.0 );
		vec2 c = vec2( sin( angle2 ), cos( angle2 ) );

		return sampleTriangle( a, b, c, r.yz );

	}

	// samples an aperture shape with the given number of sides. 0 means circle
	vec2 sampleAperture( int blades, vec3 uvw ) {

		return blades == 0 ?
			sampleCircle( uvw.xy ) :
			sampleRegularNGon( blades, uvw );

	}

	// ray sampling x and z are swapped to align with expected background view
	vec2 equirectDirectionToUv( vec3 direction ) {

		// from Spherical.setFromCartesianCoords
		vec2 uv = vec2( atan( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

	vec3 equirectUvToDirection( vec2 uv ) {

		// undo above adjustments
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		// from Vector3.setFromSphericalCoords
		float theta = uv.x * 2.0 * PI;
		float phi = uv.y * PI;

		float sinPhi = sin( phi );

		return vec3( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

	// Fast arccos approximation used to remove banding artifacts caused by numerical errors in acos.
	// This is a cubic Lagrange interpolating polynomial for x = [-1, -1/2, 0, 1/2, 1].
	// For more information see: https://github.com/gkjohnson/three-gpu-pathtracer/pull/171#issuecomment-1152275248
	float acosApprox( float x ) {

		x = clamp( x, -1.0, 1.0 );
		return ( - 0.69813170079773212 * x * x - 0.87266462599716477 ) * x + 1.5707963267948966;

	}

	// An acos with input values bound to the range [-1, 1].
	float acosSafe( float x ) {

		return acos( clamp( x, -1.0, 1.0 ) );

	}

	float saturateCos( float val ) {

		return clamp( val, 0.001, 1.0 );

	}

	float square( float t ) {

		return t * t;

	}

	vec2 square( vec2 t ) {

		return t * t;

	}

	vec3 square( vec3 t ) {

		return t * t;

	}

	vec4 square( vec4 t ) {

		return t * t;

	}

	vec2 rotateVector( vec2 v, float t ) {

		float ac = cos( t );
		float as = sin( t );
		return vec2(
			v.x * ac - v.y * as,
			v.x * as + v.y * ac
		);

	}

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the rectangle on that same plane.
	// Plane intersection: https://lousodrome.net/blog/light/2020/07/03/intersection-of-a-ray-and-a-plane/
	bool intersectsRectangle( vec3 center, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, out float dist ) {

		float t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 p = rayOrigin + rayDirection * t;
			vec3 vi = p - center;

			// check if p falls inside the rectangle
			float a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				float a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					dist = t;
					return true;

				}

			}

		}

		return false;

	}

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the circle on that same plane. See above URL for a description of the plane intersection algorithm.
	bool intersectsCircle( vec3 position, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, out float dist ) {

		float t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 hit = rayOrigin + rayDirection * t;
			vec3 vi = hit - position;

			float a1 = dot( u, vi );
			float a2 = dot( v, vi );

			if( length( vec2( a1, a2 ) ) <= 0.5 ) {

				dist = t;
				return true;

			}

		}

		return false;

	}

	// power heuristic for multiple importance sampling
	float misHeuristic( float a, float b ) {

		float aa = a * a;
		float bb = b * b;
		return aa / ( aa + bb );

	}

	// tentFilter from Peter Shirley's 'Realistic Ray Tracing (2nd Edition)' book, pg. 60
	// erichlof/THREE.js-PathTracing-Renderer/
	float tentFilter( float x ) {

		return x < 0.5 ? sqrt( 2.0 * x ) - 1.0 : 1.0 - sqrt( 2.0 - ( 2.0 * x ) );

	}
`;class cr extends tt{constructor(e){super({blending:et,transparent:!1,depthWrite:!1,depthTest:!1,defines:{USE_SLIDER:0},uniforms:{sigma:{value:5},threshold:{value:.03},kSigma:{value:1},map:{value:null}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}

			`,fragmentShader:`

				//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
				//  Copyright (c) 2018-2019 Michele Morrone
				//  All rights reserved.
				//
				//  https://michelemorrone.eu - https://BrutPitt.com
				//
				//  me@michelemorrone.eu - brutpitt@gmail.com
				//  twitter: @BrutPitt - github: BrutPitt
				//
				//  https://github.com/BrutPitt/glslSmartDeNoise/
				//
				//  This software is distributed under the terms of the BSD 2-Clause license
				//~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

				uniform sampler2D map;

				uniform float sigma;
				uniform float threshold;
				uniform float kSigma;

				varying vec2 vUv;

				#define INV_SQRT_OF_2PI 0.39894228040143267793994605993439
				#define INV_PI 0.31830988618379067153776752674503

				// Parameters:
				//	 sampler2D tex	 - sampler image / texture
				//	 vec2 uv		   - actual fragment coord
				//	 float sigma  >  0 - sigma Standard Deviation
				//	 float kSigma >= 0 - sigma coefficient
				//		 kSigma * sigma  -->  radius of the circular kernel
				//	 float threshold   - edge sharpening threshold
				vec4 smartDeNoise( sampler2D tex, vec2 uv, float sigma, float kSigma, float threshold ) {

					float radius = round( kSigma * sigma );
					float radQ = radius * radius;

					float invSigmaQx2 = 0.5 / ( sigma * sigma );
					float invSigmaQx2PI = INV_PI * invSigmaQx2;

					float invThresholdSqx2 = 0.5 / ( threshold * threshold );
					float invThresholdSqrt2PI = INV_SQRT_OF_2PI / threshold;

					vec4 centrPx = texture2D( tex, uv );
					centrPx.rgb *= centrPx.a;

					float zBuff = 0.0;
					vec4 aBuff = vec4( 0.0 );
					vec2 size = vec2( textureSize( tex, 0 ) );

					vec2 d;
					for ( d.x = - radius; d.x <= radius; d.x ++ ) {

						float pt = sqrt( radQ - d.x * d.x );

						for ( d.y = - pt; d.y <= pt; d.y ++ ) {

							float blurFactor = exp( - dot( d, d ) * invSigmaQx2 ) * invSigmaQx2PI;

							vec4 walkPx = texture2D( tex, uv + d / size );
							walkPx.rgb *= walkPx.a;

							vec4 dC = walkPx - centrPx;
							float deltaFactor = exp( - dot( dC.rgba, dC.rgba ) * invThresholdSqx2 ) * invThresholdSqrt2PI * blurFactor;

							zBuff += deltaFactor;
							aBuff += deltaFactor * walkPx;

						}

					}

					return aBuff / zBuff;

				}

				void main() {

					gl_FragColor = smartDeNoise( map, vec2( vUv.x, vUv.y ), sigma, kSigma, threshold );
					#include <tonemapping_fragment>
					#include <encodings_fragment>
					#include <premultiplied_alpha_fragment>

				}

			`}),this.setValues(e)}}const Ga=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSumWhole;
		float totalSumDecimal;

	};

	struct Material {

		vec3 color;
		int map;

		float metalness;
		int metalnessMap;

		float roughness;
		int roughnessMap;

		float ior;
		float transmission;
		int transmissionMap;

		float emissiveIntensity;
		vec3 emissive;
		int emissiveMap;

		int normalMap;
		vec2 normalScale;

		float clearcoat;
		int clearcoatMap;
		int clearcoatNormalMap;
		vec2 clearcoatNormalScale;
		float clearcoatRoughness;
		int clearcoatRoughnessMap;

		int iridescenceMap;
		int iridescenceThicknessMap;
		float iridescence;
		float iridescenceIor;
		float iridescenceThicknessMinimum;
		float iridescenceThicknessMaximum;

		vec3 specularColor;
		int specularColorMap;

		float specularIntensity;
		int specularIntensityMap;
		bool thinFilm;

		vec3 attenuationColor;
		float attenuationDistance;

		int alphaMap;

		bool castShadow;
		float opacity;
		float alphaTest;

		float side;
		bool matte;

		float sheen;
		vec3 sheenColor;
		int sheenColorMap;
		float sheenRoughness;
		int sheenRoughnessMap;

		bool vertexColors;
		bool flatShading;
		bool transparent;

		mat3 mapTransform;
		mat3 metalnessMapTransform;
		mat3 roughnessMapTransform;
		mat3 transmissionMapTransform;
		mat3 emissiveMapTransform;
		mat3 normalMapTransform;
		mat3 clearcoatMapTransform;
		mat3 clearcoatNormalMapTransform;
		mat3 clearcoatRoughnessMapTransform;
		mat3 sheenColorMapTransform;
		mat3 sheenRoughnessMapTransform;
		mat3 iridescenceMapTransform;
		mat3 iridescenceThicknessMapTransform;
		mat3 specularColorMapTransform;
		mat3 specularIntensityMapTransform;

	};

	mat3 readTextureTransform( sampler2D tex, uint index ) {

		mat3 textureTransform;

		vec4 row1 = texelFetch1D( tex, index );
		vec4 row2 = texelFetch1D( tex, index + 1u );

		textureTransform[0] = vec3(row1.r, row2.r, 0.0);
		textureTransform[1] = vec3(row1.g, row2.g, 0.0);
		textureTransform[2] = vec3(row1.b, row2.b, 1.0);

		return textureTransform;

	}

	Material readMaterialInfo( sampler2D tex, uint index ) {

		uint i = index * 45u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );
		vec4 s4 = texelFetch1D( tex, i + 4u );
		vec4 s5 = texelFetch1D( tex, i + 5u );
		vec4 s6 = texelFetch1D( tex, i + 6u );
		vec4 s7 = texelFetch1D( tex, i + 7u );
		vec4 s8 = texelFetch1D( tex, i + 8u );
		vec4 s9 = texelFetch1D( tex, i + 9u );
		vec4 s10 = texelFetch1D( tex, i + 10u );
		vec4 s11 = texelFetch1D( tex, i + 11u );
		vec4 s12 = texelFetch1D( tex, i + 12u );
		vec4 s13 = texelFetch1D( tex, i + 13u );
		vec4 s14 = texelFetch1D( tex, i + 14u );

		Material m;
		m.color = s0.rgb;
		m.map = int( round( s0.a ) );

		m.metalness = s1.r;
		m.metalnessMap = int( round( s1.g ) );
		m.roughness = s1.b;
		m.roughnessMap = int( round( s1.a ) );

		m.ior = s2.r;
		m.transmission = s2.g;
		m.transmissionMap = int( round( s2.b ) );
		m.emissiveIntensity = s2.a;

		m.emissive = s3.rgb;
		m.emissiveMap = int( round( s3.a ) );

		m.normalMap = int( round( s4.r ) );
		m.normalScale = s4.gb;

		m.clearcoat = s4.a;
		m.clearcoatMap = int( round( s5.r ) );
		m.clearcoatRoughness = s5.g;
		m.clearcoatRoughnessMap = int( round( s5.b ) );
		m.clearcoatNormalMap = int( round( s5.a ) );
		m.clearcoatNormalScale = s6.rg;

		m.sheen = s6.a;
		m.sheenColor = s7.rgb;
		m.sheenColorMap = int( round( s7.a ) );
		m.sheenRoughness = s8.r;
		m.sheenRoughnessMap = int( round( s8.g ) );

		m.iridescenceMap = int( round( s8.b ) );
		m.iridescenceThicknessMap = int( round( s8.a ) );
		m.iridescence = s9.r;
		m.iridescenceIor = s9.g;
		m.iridescenceThicknessMinimum = s9.b;
		m.iridescenceThicknessMaximum = s9.a;

		m.specularColor = s10.rgb;
		m.specularColorMap = int( round( s10.a ) );

		m.specularIntensity = s11.r;
		m.specularIntensityMap = int( round( s11.g ) );
		m.thinFilm = bool( s11.b );

		m.attenuationColor = s12.rgb;
		m.attenuationDistance = s12.a;

		m.alphaMap = int( round( s13.r ) );

		m.opacity = s13.g;
		m.alphaTest = s13.b;
		m.side = s13.a;

		m.matte = bool( s14.r );
		m.castShadow = ! bool( s14.g );
		m.vertexColors = bool( int( s14.b ) & 1 );
		m.flatShading = bool( int( s14.b ) & 2 );
		m.transparent = bool( s14.a );

		uint firstTextureTransformIdx = i + 15u;

		m.mapTransform = m.map == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx );
		m.metalnessMapTransform = m.metalnessMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 2u );
		m.roughnessMapTransform = m.roughnessMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 4u );
		m.transmissionMapTransform = m.transmissionMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 6u );
		m.emissiveMapTransform = m.emissiveMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 8u );
		m.normalMapTransform = m.normalMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 10u );
		m.clearcoatMapTransform = m.clearcoatMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 12u );
		m.clearcoatNormalMapTransform = m.clearcoatNormalMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 14u );
		m.clearcoatRoughnessMapTransform = m.clearcoatRoughnessMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 16u );
		m.sheenColorMapTransform = m.sheenColorMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 18u );
		m.sheenRoughnessMapTransform = m.sheenRoughnessMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 20u );
		m.iridescenceMapTransform = m.iridescenceMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 22u );
		m.iridescenceThicknessMapTransform = m.iridescenceThicknessMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 24u );
		m.specularColorMapTransform = m.specularColorMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 26u );
		m.specularIntensityMapTransform = m.specularIntensityMap == - 1 ? mat3( 0 ) : readTextureTransform( tex, firstTextureTransformIdx + 28u );

		return m;

	}

`,Ya=`

	#define RECT_AREA_LIGHT_TYPE 0
	#define CIRC_AREA_LIGHT_TYPE 1
	#define SPOT_LIGHT_TYPE 2
	#define DIR_LIGHT_TYPE 3
	#define POINT_LIGHT_TYPE 4

	struct LightsInfo {

		sampler2D tex;
		uint count;

	};

	struct Light {

		vec3 position;
		int type;

		vec3 color;
		float intensity;

		vec3 u;
		vec3 v;
		float area;

		// spot light fields
		float radius;
		float near;
		float decay;
		float distance;
		float coneCos;
		float penumbraCos;
		int iesProfile;

	};

	Light readLightInfo( sampler2D tex, uint index ) {

		uint i = index * 6u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );

		Light l;
		l.position = s0.rgb;
		l.type = int( round( s0.a ) );

		l.color = s1.rgb;
		l.intensity = s1.a;

		l.u = s2.rgb;
		l.v = s3.rgb;
		l.area = s3.a;

		if ( l.type == SPOT_LIGHT_TYPE || l.type == POINT_LIGHT_TYPE ) {

			vec4 s4 = texelFetch1D( tex, i + 4u );
			vec4 s5 = texelFetch1D( tex, i + 5u );
			l.radius = s4.r;
			l.near = s4.g;
			l.decay = s4.b;
			l.distance = s4.a;

			l.coneCos = s5.r;
			l.penumbraCos = s5.g;
			l.iesProfile = int( round ( s5.b ) );

		}

		return l;

	}

	struct SpotLight {

		vec3 position;
		int type;

		vec3 color;
		float intensity;

		vec3 u;
		vec3 v;
		float area;

		float radius;
		float near;
		float decay;
		float distance;
		float coneCos;
		float penumbraCos;
		int iesProfile;

	};

`,$a=`
// The GGX functions provide sampling and distribution information for normals as output so
// in order to get probability of scatter direction the half vector must be computed and provided.
// [0] https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf
// [1] https://hal.archives-ouvertes.fr/hal-01509746/document
// [2] http://jcgt.org/published/0007/04/01/
// [4] http://jcgt.org/published/0003/02/03/

// trowbridge-reitz === GGX === GTR

vec3 ggxDirection( vec3 incidentDir, vec2 roughness, vec2 uv ) {

	// TODO: try GGXVNDF implementation from reference [2], here. Needs to update ggxDistribution
	// function below, as well

	// Implementation from reference [1]
	// stretch view
	vec3 V = normalize( vec3( roughness * incidentDir.xy, incidentDir.z ) );

	// orthonormal basis
	vec3 T1 = ( V.z < 0.9999 ) ? normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) ) : vec3( 1.0, 0.0, 0.0 );
	vec3 T2 = cross( T1, V );

	// sample point with polar coordinates (r, phi)
	float a = 1.0 / ( 1.0 + V.z );
	float r = sqrt( uv.x );
	float phi = ( uv.y < a ) ? uv.y / a * PI : PI + ( uv.y - a ) / ( 1.0 - a ) * PI;
	float P1 = r * cos( phi );
	float P2 = r * sin( phi ) * ( ( uv.y < a ) ? 1.0 : V.z );

	// compute normal
	vec3 N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

	// unstretch
	N = normalize( vec3( roughness * N.xy, max( 0.0, N.z ) ) );

	return N;

}

// Below are PDF and related functions for use in a Monte Carlo path tracer
// as specified in Appendix B of the following paper
// See equation (34) from reference [0]
float ggxLamda( float theta, float roughness ) {

	float tanTheta = tan( theta );
	float tanTheta2 = tanTheta * tanTheta;
	float alpha2 = roughness * roughness;

	float numerator = - 1.0 + sqrt( 1.0 + alpha2 * tanTheta2 );
	return numerator / 2.0;

}

// See equation (34) from reference [0]
float ggxShadowMaskG1( float theta, float roughness ) {

	return 1.0 / ( 1.0 + ggxLamda( theta, roughness ) );

}

// See equation (125) from reference [4]
float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) {

	float incidentTheta = acos( wi.z );
	float scatterTheta = acos( wo.z );
	return 1.0 / ( 1.0 + ggxLamda( incidentTheta, roughness ) + ggxLamda( scatterTheta, roughness ) );

}

// See equation (33) from reference [0]
float ggxDistribution( vec3 halfVector, float roughness ) {

	float a2 = roughness * roughness;
	a2 = max( EPSILON, a2 );
	float cosTheta = halfVector.z;
	float cosTheta4 = pow( cosTheta, 4.0 );

	if ( cosTheta == 0.0 ) return 0.0;

	float theta = acosSafe( halfVector.z );
	float tanTheta = tan( theta );
	float tanTheta2 = pow( tanTheta, 2.0 );

	float denom = PI * cosTheta4 * pow( a2 + tanTheta2, 2.0 );
	return ( a2 / denom );

}

// See equation (3) from reference [2]
float ggxPDF( vec3 wi, vec3 halfVector, float roughness ) {

	float incidentTheta = acos( wi.z );
	float D = ggxDistribution( halfVector, roughness );
	float G1 = ggxShadowMaskG1( incidentTheta, roughness );

	return D * G1 * max( 0.0, dot( wi, halfVector ) ) / wi.z;

}
`,ja=`

// See equation (2) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
float velvetD( float cosThetaH, float roughness ) {

	float alpha = max( roughness, 0.07 );
	alpha = alpha * alpha;

	float invAlpha = 1.0 / alpha;

	float sqrCosThetaH = cosThetaH * cosThetaH;
	float sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

	return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

}

float velvetParamsInterpolate( int i, float oneMinusAlphaSquared ) {

	const float p0[5] = float[5]( 25.3245, 3.32435, 0.16801, -1.27393, -4.85967 );
	const float p1[5] = float[5]( 21.5473, 3.82987, 0.19823, -1.97760, -4.32054 );

	return mix( p1[i], p0[i], oneMinusAlphaSquared );

}

float velvetL( float x, float alpha ) {

	float oneMinusAlpha = 1.0 - alpha;
	float oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

	float a = velvetParamsInterpolate( 0, oneMinusAlphaSquared );
	float b = velvetParamsInterpolate( 1, oneMinusAlphaSquared );
	float c = velvetParamsInterpolate( 2, oneMinusAlphaSquared );
	float d = velvetParamsInterpolate( 3, oneMinusAlphaSquared );
	float e = velvetParamsInterpolate( 4, oneMinusAlphaSquared );

	return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

}

// See equation (3) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
float velvetLambda( float cosTheta, float alpha ) {

	return abs( cosTheta ) < 0.5 ? exp( velvetL( cosTheta, alpha ) ) : exp( 2.0 * velvetL( 0.5, alpha ) - velvetL( 1.0 - cosTheta, alpha ) );

}

// See Section 3, Shadowing Term, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
float velvetG( float cosThetaO, float cosThetaI, float roughness ) {

	float alpha = max( roughness, 0.07 );
	alpha = alpha * alpha;

	return 1.0 / ( 1.0 + velvetLambda( cosThetaO, alpha ) + velvetLambda( cosThetaI, alpha ) );

}

float directionalAlbedoSheen( float cosTheta, float alpha ) {

	cosTheta = saturate( cosTheta );

	float c = 1.0 - cosTheta;
	float c3 = c * c * c;

	return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

}

float sheenAlbedoScaling( vec3 wo, vec3 wi, SurfaceRec surf ) {

	float alpha = max( surf.sheenRoughness, 0.07 );
	alpha = alpha * alpha;

	float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

	float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );
	float eWi = directionalAlbedoSheen( saturateCos( wi.z ), alpha );

	return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

}

// See Section 5, Layering, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
float sheenAlbedoScaling( vec3 wo, SurfaceRec surf ) {

	float alpha = max( surf.sheenRoughness, 0.07 );
	alpha = alpha * alpha;

	float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

	float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );

	return 1.0 - maxSheenColor * eWo;

}

`,Xa=`

// XYZ to sRGB color space
const mat3 XYZ_TO_REC709 = mat3(
	 3.2404542, -0.9692660,  0.0556434,
	-1.5371385,  1.8760108, -0.2040259,
	-0.4985314,  0.0415560,  1.0572252
);

vec3 fresnel0ToIor( vec3 fresnel0 ) {

	vec3 sqrtF0 = sqrt( fresnel0 );
	return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

}

// Conversion FO/IOR
vec3 iorToFresnel0( vec3 transmittedIor, float incidentIor ) {

	return square( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

}

// ior is a value between 1.0 and 3.0. 1.0 is air interface
float iorToFresnel0( float transmittedIor, float incidentIor ) {

	return square( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ) );

}

// Fresnel equations for dielectric/dielectric interfaces. See https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
vec3 evalSensitivity( float OPD, vec3 shift ) {

	float phase = 2.0 * PI * OPD * 1.0e-9;

	vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
	vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
	vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

	vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - square( phase ) * var );
	xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * square( phase ) );
	xyz /= 1.0685e-7;

	vec3 srgb = XYZ_TO_REC709 * xyz;
	return srgb;

}

// See Section 4. Analytic Spectral Integration, A Practical Extension to Microfacet Theory for the Modeling of Varying Iridescence, https://hal.archives-ouvertes.fr/hal-01518344/document
vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

	vec3 I;

	// Force iridescenceIor -> outsideIOR when thinFilmThickness -> 0.0
	float iridescenceIor = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );

	// Evaluate the cosTheta on the base layer (Snell law)
	float sinTheta2Sq = square( outsideIOR / iridescenceIor ) * ( 1.0 - square( cosTheta1 ) );

	// Handle TIR:
	float cosTheta2Sq = 1.0 - sinTheta2Sq;
	if ( cosTheta2Sq < 0.0 ) {

		return vec3( 1.0 );

	}

	float cosTheta2 = sqrt( cosTheta2Sq );

	// First interface
	float R0 = iorToFresnel0( iridescenceIor, outsideIOR );
	float R12 = schlickFresnel( cosTheta1, R0 );
	float R21 = R12;
	float T121 = 1.0 - R12;
	float phi12 = 0.0;
	if ( iridescenceIor < outsideIOR ) {

		phi12 = PI;

	}

	float phi21 = PI - phi12;

	// Second interface
	vec3 baseIOR = fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
	vec3 R1 = iorToFresnel0( baseIOR, iridescenceIor );
	vec3 R23 = schlickFresnel( cosTheta2, R1 );
	vec3 phi23 = vec3( 0.0 );
	if ( baseIOR[0] < iridescenceIor ) {

		phi23[ 0 ] = PI;

	}

	if ( baseIOR[1] < iridescenceIor ) {

		phi23[ 1 ] = PI;

	}

	if ( baseIOR[2] < iridescenceIor ) {

		phi23[ 2 ] = PI;

	}

	// Phase shift
	float OPD = 2.0 * iridescenceIor * thinFilmThickness * cosTheta2;
	vec3 phi = vec3( phi21 ) + phi23;

	// Compound terms
	vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
	vec3 r123 = sqrt( R123 );
	vec3 Rs = square( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

	// Reflectance term for m = 0 (DC term amplitude)
	vec3 C0 = R12 + Rs;
	I = C0;

	// Reflectance term for m > 0 (pairs of diracs)
	vec3 Cm = Rs - T121;
	for ( int m = 1; m <= 2; ++ m ) {

		Cm *= r123;
		vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
		I += Cm * Sm;

	}

	// Since out of gamut colors might be produced, negative color values are clamped to 0.
	return max( I, vec3( 0.0 ) );

}

`,Qa=`

struct SurfaceRec {
	vec3 normal;
	vec3 faceNormal;
	bool frontFace;
	float roughness;
	float filteredRoughness;
	float metalness;
	vec3 color;
	vec3 emission;
	float transmission;
	bool thinFilm;
	float ior;
	float eta;
	float f0;
	float clearcoat;
	float clearcoatRoughness;
	float filteredClearcoatRoughness;
	float sheen;
	vec3 sheenColor;
	float sheenRoughness;
	float iridescence;
	float iridescenceIor;
	float iridescenceThickness;
	vec3 specularColor;
	float specularIntensity;
	vec3 attenuationColor;
	float attenuationDistance;
};

struct SampleRec {
	float specularPdf;
	float pdf;
	vec3 direction;
	vec3 clearcoatDirection;
	vec3 color;
};

${$a}
${ja}
${Xa}

float disneyFresnel( SurfaceRec surf, vec3 wo, vec3 wi, vec3 wh ) {

	float dotHV = dot( wo, wh );
	float dotHL = dot( wi, wh );

	// TODO: some model-viewer test models look better when surf.eta is set to a non 1.5 eta here here?
	// and the furnace test seems to pass when it === 1.0
	// float dielectricFresnel = dielectricFresnel( abs( dotHV ), surf.eta );
	float dielectricFresnel = dielectricFresnel( abs( dotHV ), 1.0 / 1.1 );
	float metallicFresnel = schlickFresnel( dotHL, surf.f0 );

	return mix( dielectricFresnel, metallicFresnel, surf.metalness );

}

// diffuse
float diffuseEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRec surf, out vec3 color ) {

	// https://schuttejoe.github.io/post/disneybsdf/
	float fl = schlickFresnel( wi.z, 0.0 );
	float fv = schlickFresnel( wo.z, 0.0 );

	float metalFactor = ( 1.0 - surf.metalness );
	float transFactor = ( 1.0 - surf.transmission );
	float rr = 0.5 + 2.0 * surf.roughness * fl * fl;
	float retro = rr * ( fl + fv + fl * fv * ( rr - 1.0f ) );
	float lambert = ( 1.0f - 0.5f * fl ) * ( 1.0f - 0.5f * fv );

	// TODO: subsurface approx?

	float FM = disneyFresnel( surf, wo, wi, wh );

	color = ( 1.0 - FM ) * transFactor * metalFactor * wi.z * surf.color * ( retro + lambert ) / PI;
	return wi.z / PI;

}

vec3 diffuseDirection( vec3 wo, SurfaceRec surf ) {

	vec3 lightDirection = sampleSphere( sobol2( 11 ) );
	lightDirection.z += 1.0;
	lightDirection = normalize( lightDirection );

	return lightDirection;

}

// specular
float specularEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRec surf, out vec3 color ) {

	// if roughness is set to 0 then D === NaN which results in black pixels
	float metalness = surf.metalness;
	float roughness = surf.filteredRoughness;

	float eta = surf.eta;
	float f0 = surf.f0;
	float G = ggxShadowMaskG2( wi, wo, roughness );
	float D = ggxDistribution( wh, roughness );
	float FM = disneyFresnel( surf, wo, wi, wh );
	float cosTheta = min( wo.z, 1.0 );
	float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
	bool cannotRefract = eta * sinTheta > 1.0;
	if ( cannotRefract ) {

		FM = 1.0;

	}

	vec3 baseColor = mix( f0 * surf.specularColor * surf.specularIntensity, surf.color, surf.metalness );
	vec3 iridescenceFresnel = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, baseColor );

	vec3 metalMix = mix( surf.color, iridescenceFresnel, surf.iridescence );
	vec3 metalFresnel = mix( metalMix, vec3( 1.0 ), FM );

	vec3 dielectricIriMix = mix( iridescenceFresnel, vec3( 1.0 ), FM );
	vec3 dielectricMix = mix( f0 * surf.specularColor, vec3( 1.0 ), FM ) * surf.specularIntensity;
	vec3 dielectricFresnel = mix( dielectricMix, dielectricIriMix, surf.iridescence );

	vec3 F = mix( dielectricFresnel, metalFresnel, surf.metalness );
	color = wi.z * F * G * D / ( 4.0 * abs( wi.z * wo.z ) );

	// PDF
	// See 14.1.1 Microfacet BxDFs in https://www.pbr-book.org/
	float incidentTheta = acos( wo.z );
	float G1 = ggxShadowMaskG1( incidentTheta, roughness );
	float ggxPdf = D * G1 * max( 0.0, abs( dot( wo, wh ) ) ) / abs ( wo.z );
	return ggxPdf / ( 4.0 * dot( wo, wh ) );

}

vec3 specularDirection( vec3 wo, SurfaceRec surf ) {

	// sample ggx vndf distribution which gives a new normal
	float roughness = surf.filteredRoughness;
	vec3 halfVector = ggxDirection(
		wo,
		vec2( roughness ),
		sobol2( 12 )
	);

	// apply to new ray by reflecting off the new normal
	return - reflect( wo, halfVector );

}


// transmission
/*
float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRec surf, out vec3 color ) {

	// See section 4.2 in https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf

	float filteredRoughness = surf.filteredRoughness;
	float eta = surf.eta;
	bool frontFace = surf.frontFace;
	bool thinFilm = surf.thinFilm;

	vec3 col = thinFilm || frontFace ? surf.color : vec3( 1.0 );
	color = surf.transmission * col;

	float denom = pow( eta * dot( wi, wh ) + dot( wo, wh ), 2.0 );
	return ggxPDF( wo, wh, filteredRoughness ) / denom;

}

vec3 transmissionDirection( vec3 wo, SurfaceRec surf ) {

	float filteredRoughness = surf.filteredRoughness;
	float eta = surf.eta;
	bool frontFace = surf.frontFace;

	// sample ggx vndf distribution which gives a new normal
	vec3 halfVector = ggxDirection(
		wo,
		vec2( filteredRoughness ),
		sobol2( 13 )
	);


	// TODO: support thin film
	vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );
	return normalize( lightDirection );

}
*/

// TODO: This is just using a basic cosine-weighted specular distribution with an
// incorrect PDF value at the moment. Update it to correctly use a GGX distribution
float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRec surf, out vec3 color ) {

	// only attenuate the color if it's on the way in
	vec3 col = surf.thinFilm || surf.frontFace ? surf.color : vec3( 1.0 );
	color = surf.transmission * col;

	// PDF
	float eta = surf.eta;
	float f0 = surf.f0;
	float cosTheta = min( wo.z, 1.0 );
	float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
	float reflectance = schlickFresnel( cosTheta, f0 );
	bool cannotRefract = eta * sinTheta > 1.0;
	if ( cannotRefract ) {

		return 0.0;

	}

	return 1.0 / ( 1.0 - reflectance );

}

vec3 transmissionDirection( vec3 wo, SurfaceRec surf ) {

	float roughness = surf.filteredRoughness;
	float eta = surf.eta;
	vec3 halfVector = normalize( vec3( 0.0, 0.0, 1.0 ) + sampleSphere( sobol2( 13 ) ) * roughness );
	vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );

	if ( surf.thinFilm ) {

		lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

	}
	return normalize( lightDirection );

}

// clearcoat
float clearcoatEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRec surf, inout vec3 color ) {

	float ior = 1.5;
	float f0 = iorRatioToF0( ior );
	bool frontFace = surf.frontFace;
	float roughness = surf.filteredClearcoatRoughness;

	float eta = frontFace ? 1.0 / ior : ior;
	float G = ggxShadowMaskG2( wi, wo, roughness );
	float D = ggxDistribution( wh, roughness );
	float F = schlickFresnel( dot( wi, wh ), f0 );
	float cosTheta = min( wo.z, 1.0 );
	float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
	bool cannotRefract = eta * sinTheta > 1.0;
	if ( cannotRefract ) {

		F = 1.0;

	}

	float fClearcoat = F * D * G / ( 4.0 * abs( wi.z * wo.z ) );
	color = color * ( 1.0 - surf.clearcoat * F ) + fClearcoat * surf.clearcoat * wi.z;

	// PDF
	// See equation (27) in http://jcgt.org/published/0003/02/03/
	return ggxPDF( wo, wh, roughness ) / ( 4.0 * dot( wi, wh ) );

}

vec3 clearcoatDirection( vec3 wo, SurfaceRec surf ) {

	// sample ggx vndf distribution which gives a new normal
	float roughness = surf.filteredClearcoatRoughness;
	vec3 halfVector = ggxDirection(
		wo,
		vec2( roughness ),
		sobol2( 14 )
	);

	// apply to new ray by reflecting off the new normal
	return - reflect( wo, halfVector );

}

// sheen
vec3 sheenColor( vec3 wo, vec3 wi, vec3 wh, SurfaceRec surf ) {

	float cosThetaO = saturateCos( wo.z );
	float cosThetaI = saturateCos( wi.z );
	float cosThetaH = wh.z;

	float D = velvetD( cosThetaH, surf.sheenRoughness );
	float G = velvetG( cosThetaO, cosThetaI, surf.sheenRoughness );

	// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	vec3 color = surf.sheenColor;
	color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );
	color *= wi.z;

	return color;

}

// bsdf
void getLobeWeights(
	vec3 wo, vec3 wi, vec3 wh, vec3 clearcoatWo, SurfaceRec surf,
	out float diffuseWeight, out float specularWeight, out float transmissionWeight, out float clearcoatWeight
) {

	float metalness = surf.metalness;
	float transmission = surf.transmission;

	float eta = surf.eta;
	float f0 = surf.f0;
	float cosTheta = min( wo.z, 1.0 );
	float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );

	// TODO: does "cannot refract" belong in disney fresnel?
	float reflectance = disneyFresnel( surf, wo, wi, wh );
	bool cannotRefract = eta * sinTheta > 1.0;
	if ( cannotRefract ) {

		reflectance = 1.0;

	}

	float transSpecularProb = mix( max( 0.25, reflectance ), 1.0, metalness );
	float diffSpecularProb = 0.5 + 0.5 * metalness;

	diffuseWeight = ( 1.0 - transmission ) * ( 1.0 - diffSpecularProb );
	specularWeight = transmission * transSpecularProb + ( 1.0 - transmission ) * diffSpecularProb;
	transmissionWeight = transmission * ( 1.0 - transSpecularProb );
	clearcoatWeight = surf.clearcoat * schlickFresnel( clearcoatWo.z, 0.04 );

	float totalWeight = diffuseWeight + specularWeight + transmissionWeight + clearcoatWeight;
	diffuseWeight /= totalWeight;
	specularWeight /= totalWeight;
	transmissionWeight /= totalWeight;
	clearcoatWeight /= totalWeight;
}

float bsdfEval(
	vec3 wo, vec3 clearcoatWo, vec3 wi, vec3 clearcoatWi, SurfaceRec surf,
	float diffuseWeight, float specularWeight, float transmissionWeight, float clearcoatWeight, out float specularPdf, out vec3 color
) {

	float metalness = surf.metalness;
	float transmission = surf.transmission;

	float eta = surf.eta;
	float f0 = surf.f0;
	float cosTheta = min( wo.z, 1.0 );
	float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
	float reflectance = schlickFresnel( cosTheta, f0 );
	bool cannotRefract = eta * sinTheta > 1.0;
	if ( cannotRefract ) {

		reflectance = 1.0;

	}

	float spdf = 0.0;
	float dpdf = 0.0;
	float tpdf = 0.0;
	float cpdf = 0.0;
	color = vec3( 0.0 );

	vec3 halfVector = getHalfVector( wi, wo, surf.eta );

	// diffuse
	if ( diffuseWeight > 0.0 && wi.z > 0.0 ) {

		dpdf = diffuseEval( wo, wi, halfVector, surf, color );
		color *= 1.0 - surf.transmission;

	}

	// ggx specular
	if ( specularWeight > 0.0 && wi.z > 0.0 ) {

		vec3 outColor;
		spdf = specularEval( wo, wi, getHalfVector( wi, wo ), surf, outColor );
		color += outColor;

	}

	// transmission
	if ( transmissionWeight > 0.0 && wi.z < 0.0 ) {

		tpdf = transmissionEval( wo, wi, halfVector, surf, color );

	}

	// sheen
	color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );
	color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;

	// clearcoat
	if ( clearcoatWi.z >= 0.0 && clearcoatWeight > 0.0 ) {

		vec3 clearcoatHalfVector = getHalfVector( clearcoatWo, clearcoatWi );
		cpdf = clearcoatEval( clearcoatWo, clearcoatWi, clearcoatHalfVector, surf, color );

	}

	float pdf =
		  dpdf * diffuseWeight
		+ spdf * specularWeight
		+ tpdf * transmissionWeight
		+ cpdf * clearcoatWeight;

	// retrieve specular rays for the shadows flag
	specularPdf = spdf * specularWeight + cpdf * clearcoatWeight;

	return pdf;

}

float bsdfResult( vec3 wo, vec3 clearcoatWo, vec3 wi, vec3 clearcoatWi, SurfaceRec surf, out vec3 color ) {

	vec3 wh = getHalfVector( wo, wi, surf.eta );
	float diffuseWeight;
	float specularWeight;
	float transmissionWeight;
	float clearcoatWeight;
	getLobeWeights( wo, wi, wh, clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

	float specularPdf;
	return bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, specularPdf, color );

}

SampleRec bsdfSample( vec3 wo, vec3 clearcoatWo, mat3 normalBasis, mat3 invBasis, mat3 clearcoatNormalBasis, mat3 clearcoatInvBasis, SurfaceRec surf ) {

	float diffuseWeight;
	float specularWeight;
	float transmissionWeight;
	float clearcoatWeight;
	// using normal and basically-reflected ray since we don't have proper half vector here
	getLobeWeights( wo, wo, vec3( 0, 0, 1 ), clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

	float pdf[4];
	pdf[0] = diffuseWeight;
	pdf[1] = specularWeight;
	pdf[2] = transmissionWeight;
	pdf[3] = clearcoatWeight;

	float cdf[4];
	cdf[0] = pdf[0];
	cdf[1] = pdf[1] + cdf[0];
	cdf[2] = pdf[2] + cdf[1];
	cdf[3] = pdf[3] + cdf[2];

	if( cdf[3] != 0.0 ) {

		float invMaxCdf = 1.0 / cdf[3];
		cdf[0] *= invMaxCdf;
		cdf[1] *= invMaxCdf;
		cdf[2] *= invMaxCdf;
		cdf[3] *= invMaxCdf;

	} else {

		cdf[0] = 1.0;
		cdf[1] = 0.0;
		cdf[2] = 0.0;
		cdf[3] = 0.0;

	}

	vec3 wi;
	vec3 clearcoatWi;

	float r = sobol( 15 );
	if ( r <= cdf[0] ) { // diffuse

		wi = diffuseDirection( wo, surf );
		clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

	} else if ( r <= cdf[1] ) { // specular

		wi = specularDirection( wo, surf );
		clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

	} else if ( r <= cdf[2] ) { // transmission / refraction

		wi = transmissionDirection( wo, surf );
		clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

	} else if ( r <= cdf[3] ) { // clearcoat

		clearcoatWi = clearcoatDirection( clearcoatWo, surf );
		wi = normalize( invBasis * normalize( clearcoatNormalBasis * clearcoatWi ) );

	}

	SampleRec result;
	result.pdf = bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, result.specularPdf, result.color );
	result.direction = wi;
	result.clearcoatDirection = clearcoatWi;

	return result;

}
`,Za=`

vec3 sampleEquirectEnvMapColor( vec3 direction, sampler2D map ) {

	return texture2D( map, equirectDirectionToUv( direction ) ).rgb;

}

float envMapDirectionPdf( vec3 direction ) {

	vec2 uv = equirectDirectionToUv( direction );
	float theta = uv.y * PI;
	float sinTheta = sin( theta );
	if ( sinTheta == 0.0 ) {

		return 0.0;

	}

	return 1.0 / ( 2.0 * PI * PI * sinTheta );

}

float sampleEnvMap( EquirectHdrInfo info, vec3 direction, out vec3 color ) {

	vec2 uv = equirectDirectionToUv( direction );
	color = texture2D( info.map, uv ).rgb;

	float totalSum = info.totalSumWhole + info.totalSumDecimal;
	float lum = luminance( color );
	ivec2 resolution = textureSize( info.map, 0 );
	float pdf = lum / totalSum;

	return float( resolution.x * resolution.y ) * pdf * envMapDirectionPdf( direction );

}

float sampleEnvMapProbability( EquirectHdrInfo info, vec2 r, out vec3 color, out vec3 direction ) {

	// sample env map cdf
	float v = texture2D( info.marginalWeights, vec2( r.x, 0.0 ) ).x;
	float u = texture2D( info.conditionalWeights, vec2( r.y, v ) ).x;
	vec2 uv = vec2( u, v );

	vec3 derivedDirection = equirectUvToDirection( uv );
	direction = derivedDirection;
	color = texture2D( info.map, uv ).rgb;

	float totalSum = info.totalSumWhole + info.totalSumDecimal;
	float lum = luminance( color );
	ivec2 resolution = textureSize( info.map, 0 );
	float pdf = lum / totalSum;

	return float( resolution.x * resolution.y ) * pdf * envMapDirectionPdf( direction );

}

`,Ka=`

float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

	return smoothstep( coneCosine, penumbraCosine, angleCosine );

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );

	if ( cutoffDistance > 0.0 ) {

		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

	}

	return distanceFalloff;

}

float getPhotometricAttenuation( sampler2DArray iesProfiles, int iesProfile, vec3 posToLight, vec3 lightDir, vec3 u, vec3 v ) {

    float cosTheta = dot( posToLight, lightDir );
    float angle = acos( cosTheta ) * ( 1.0 / PI );

    return texture2D( iesProfiles, vec3( 0.0, angle, iesProfile ) ).r;

}

struct LightSampleRec {

	bool hit;
	float dist;
	vec3 direction;
	float pdf;
	vec3 emission;
	int type;

};

LightSampleRec lightsClosestHit( sampler2D lights, uint lightCount, vec3 rayOrigin, vec3 rayDirection ) {

	LightSampleRec lightSampleRec;
	lightSampleRec.hit = false;

	uint l;
	for ( l = 0u; l < lightCount; l ++ ) {

		Light light = readLightInfo( lights, l );

		vec3 u = light.u;
		vec3 v = light.v;

		// check for backface
		vec3 normal = normalize( cross( u, v ) );
		if ( dot( normal, rayDirection ) < 0.0 ) {
			continue;
		}

		u *= 1.0 / dot( u, u );
		v *= 1.0 / dot( v, v );

		float dist;

		// MIS / light intersection is not supported for punctual lights.
		if(
			( light.type == RECT_AREA_LIGHT_TYPE && intersectsRectangle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) ) ||
			( light.type == CIRC_AREA_LIGHT_TYPE && intersectsCircle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) )
		) {

			if ( dist < lightSampleRec.dist || ! lightSampleRec.hit ) {

				float cosTheta = dot( rayDirection, normal );

				lightSampleRec.hit = true;
				lightSampleRec.dist = dist;
				lightSampleRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
				lightSampleRec.emission = light.color * light.intensity;
				lightSampleRec.direction = rayDirection;
				lightSampleRec.type = light.type;

			}

		}

	}

	return lightSampleRec;

}

LightSampleRec randomAreaLightSample( Light light, vec3 rayOrigin, vec2 ruv ) {

	LightSampleRec lightSampleRec;
	lightSampleRec.hit = true;
	lightSampleRec.type = light.type;

	lightSampleRec.emission = light.color * light.intensity;

	vec3 randomPos;
	if( light.type == RECT_AREA_LIGHT_TYPE ) {

		// rectangular area light
		randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

	} else if( light.type == CIRC_AREA_LIGHT_TYPE ) {

		// circular area light
		float r = 0.5 * sqrt( ruv.x );
		float theta = ruv.y * 2.0 * PI;
		float x = r * cos( theta );
		float y = r * sin( theta );

		randomPos = light.position + light.u * x + light.v * y;

	}

	vec3 toLight = randomPos - rayOrigin;
	float lightDistSq = dot( toLight, toLight );
	lightSampleRec.dist = sqrt( lightDistSq );

	vec3 direction = toLight / lightSampleRec.dist;
	lightSampleRec.direction = direction;

	vec3 lightNormal = normalize( cross( light.u, light.v ) );
	lightSampleRec.pdf = lightDistSq / ( light.area * dot( direction, lightNormal ) );

	return lightSampleRec;

}

LightSampleRec randomSpotLightSample( Light light, sampler2DArray iesProfiles, vec3 rayOrigin, vec2 ruv ) {

	float radius = light.radius * sqrt( ruv.x );
	float theta = ruv.y * 2.0 * PI;
	float x = radius * cos( theta );
	float y = radius * sin( theta );

	vec3 u = light.u;
	vec3 v = light.v;
	vec3 normal = normalize( cross( u, v ) );

	float angle = acos( light.coneCos );
	float angleTan = tan( angle );
	float startDistance = light.radius / max( angleTan, EPSILON );

	vec3 randomPos = light.position - normal * startDistance + u * x + v * y;
	vec3 toLight = randomPos - rayOrigin;
	float lightDistSq = dot( toLight, toLight );
	float dist = sqrt( lightDistSq );

	vec3 direction = toLight / max( dist, EPSILON );
	float cosTheta = dot( direction, normal );

	float spotAttenuation = light.iesProfile != - 1 ?
		getPhotometricAttenuation( iesProfiles, light.iesProfile, direction, normal, u, v ) :
		getSpotAttenuation( light.coneCos, light.penumbraCos, cosTheta );

	float distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );
	LightSampleRec lightSampleRec;
	lightSampleRec.hit = true;
	lightSampleRec.type = light.type;
	lightSampleRec.dist = dist;
	lightSampleRec.direction = direction;
	lightSampleRec.emission = light.color * light.intensity * distanceAttenuation * spotAttenuation;
	lightSampleRec.pdf = 1.0;

	return lightSampleRec;

}

LightSampleRec randomLightSample( sampler2D lights, sampler2DArray iesProfiles, uint lightCount, vec3 rayOrigin, vec3 ruv ) {

	// pick a random light
	uint l = uint( ruv.x * float( lightCount ) );
	Light light = readLightInfo( lights, l );

	if ( light.type == SPOT_LIGHT_TYPE ) {

		return randomSpotLightSample( light, iesProfiles, rayOrigin, ruv.yz );

	} else if ( light.type == POINT_LIGHT_TYPE ) {

		vec3 lightRay = light.u - rayOrigin;
		float lightDist = length( lightRay );
		float cutoffDistance = light.distance;
		float distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDist / cutoffDistance ) ) );

		}

		LightSampleRec rec;
		rec.hit = true;
		rec.direction = normalize( lightRay );
		rec.dist = length( lightRay );
		rec.pdf = 1.0;
		rec.emission = light.color * light.intensity * distanceFalloff;
		rec.type = light.type;
		return rec;

	} else if ( light.type == DIR_LIGHT_TYPE ) {

		LightSampleRec rec;
		rec.hit = true;
		rec.dist = 1e10;
		rec.direction = light.u;
		rec.pdf = 1.0;
		rec.emission = light.color * light.intensity;
		rec.type = light.type;

		return rec;

	} else {

		// sample the light
		return randomAreaLightSample( light, rayOrigin, ruv.yz );

	}

}

`,Ja=`

	// add texel fetch functions for texture arrays
	vec4 texelFetch1D( sampler2DArray tex, int layer, uint index ) {

		uint width = uint( textureSize( tex, 0 ).x );
		uvec2 uv;
		uv.x = index % width;
		uv.y = index / width;

		return texelFetch( tex, ivec3( uv, layer ), 0 );

	}

	vec4 textureSampleBarycoord( sampler2DArray tex, int layer, vec3 barycoord, uvec3 faceIndices ) {

		return
			barycoord.x * texelFetch1D( tex, layer, faceIndices.x ) +
			barycoord.y * texelFetch1D( tex, layer, faceIndices.y ) +
			barycoord.z * texelFetch1D( tex, layer, faceIndices.z );

	}

`,er=`

	// https://www.shadertoy.com/view/wltcRS
	uvec4 WHITE_NOISE_SEED;

	void rng_initialize( vec2 p, int frame ) {

		// white noise seed
		WHITE_NOISE_SEED = uvec4( p, uint( frame ), uint( p.x ) + uint( p.y ) );

	}

	// https://www.pcg-random.org/
	void pcg4d( inout uvec4 v ) {

		v = v * 1664525u + 1013904223u;
		v.x += v.y * v.w;
		v.y += v.z * v.x;
		v.z += v.x * v.y;
		v.w += v.y * v.z;
		v = v ^ ( v >> 16u );
		v.x += v.y*v.w;
		v.y += v.z*v.x;
		v.z += v.x*v.y;
		v.w += v.y*v.z;

	}

	// returns [ 0, 1 ]
	float rand() {

		pcg4d( WHITE_NOISE_SEED );
		return float( WHITE_NOISE_SEED.x ) / float( 0xffffffffu );

	}

	vec2 rand2() {

		pcg4d( WHITE_NOISE_SEED );
		return vec2( WHITE_NOISE_SEED.xy ) / float(0xffffffffu);

	}

	vec3 rand3() {

		pcg4d( WHITE_NOISE_SEED );
		return vec3( WHITE_NOISE_SEED.xyz ) / float( 0xffffffffu );

	}

	vec4 rand4() {

		pcg4d( WHITE_NOISE_SEED );
		return vec4( WHITE_NOISE_SEED ) / float( 0xffffffffu );

	}
`;function Xt(s,e,t,i,a){if(e>i)throw new Error;const n=s.length/e,o=s.constructor.BYTES_PER_ELEMENT*8;let r=1;switch(s.constructor){case Uint8Array:case Uint16Array:case Uint32Array:r=2**o-1;break;case Int8Array:case Int16Array:case Int32Array:r=2**(o-1)-1;break}for(let c=0;c<n;c++){const d=4*c,f=e*c;for(let l=0;l<i;l++)t[a+d+l]=e>=l+1?s[f+l]/r:0}}class tr extends Bi{constructor(){super(),this._textures=[],this.type=B,this.format=k,this.internalFormat="RGBA32F"}updateAttribute(e,t){const i=this._textures[e];i.updateFrom(t);const a=i.image,n=this.image;if(a.width!==n.width||a.height!==n.height)throw new Error("FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.");const{width:o,height:r,data:c}=n,f=o*r*4*e;let l=t.itemSize;l===3&&(l=4),Xt(i.image.data,l,c,4,f),this.dispose(),this.needsUpdate=!0}setAttributes(e){const t=e[0].count,i=e.length;for(let l=0,h=i;l<h;l++)if(e[l].count!==t)throw new Error("FloatAttributeTextureArray: All attributes must have the same item count.");const a=this._textures;for(;a.length<i;){const l=new fi;a.push(l)}for(;a.length>i;)a.pop();for(let l=0,h=i;l<h;l++)a[l].updateFrom(e[l]);const o=a[0].image,r=this.image;(o.width!==r.width||o.height!==r.height||o.depth!==i)&&(r.width=o.width,r.height=o.height,r.depth=i,r.data=new Float32Array(r.width*r.height*r.depth*4));const{data:c,width:d,height:f}=r;for(let l=0,h=i;l<h;l++){const g=a[l],y=d*f*4*l;let v=e[l].itemSize;v===3&&(v=4),Xt(g.image.data,v,c,4,y)}this.dispose(),this.needsUpdate=!0}}class ir extends tr{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,i,a){this.setAttributes([e,t,i,a])}}class lr extends tt{onBeforeRender(){this.setDefine("FEATURE_DOF",this.physicalCamera.bokehSize===0?0:1),this.setDefine("FEATURE_BACKGROUND_MAP",this.backgroundMap?1:0)}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,CAMERA_TYPE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3},uniforms:{resolution:{value:new Y},bounces:{value:10},transmissiveBounces:{value:10},physicalCamera:{value:new Ba},bvh:{value:new ga},attributesArray:{value:new ir},materialIndexAttribute:{value:new ui},materials:{value:new Ca},textures:{value:new Fa().texture},lights:{value:new Va},iesProfiles:{value:new Ha().texture},cameraWorldMatrix:{value:new L},invProjectionMatrix:{value:new L},backgroundBlur:{value:0},environmentIntensity:{value:1},environmentRotation:{value:new L},envMapInfo:{value:new za},backgroundMap:{value:null},seed:{value:0},opacity:{value:1},filterGlossyFactor:{value:0},backgroundAlpha:{value:1},sobolTexture:{value:null}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vec4 mvPosition = vec4( position, 1.0 );
					mvPosition = modelViewMatrix * mvPosition;
					gl_Position = projectionMatrix * mvPosition;

					vUv = uv;

				}

			`,fragmentShader:`
				#define RAY_OFFSET 1e-4
				#define INFINITY 1e20

				precision highp isampler2D;
				precision highp usampler2D;
				precision highp sampler2DArray;
				vec4 envMapTexelToLinear( vec4 a ) { return a; }
				#include <common>

				${er}
				${ai}
				${ki}
				${va}
				${xa}
				${Ga}
				${Ya}

				${Ja}
				${qa}
				${Qa}
				${Za}

				uniform mat4 environmentRotation;
				uniform float backgroundBlur;
				uniform float backgroundAlpha;

				#if FEATURE_BACKGROUND_MAP

				uniform sampler2D backgroundMap;

				#endif

				#if FEATURE_DOF

				uniform PhysicalCamera physicalCamera;

				#endif

				uniform vec2 resolution;
				uniform int bounces;
				uniform int transmissiveBounces;
				uniform mat4 cameraWorldMatrix;
				uniform mat4 invProjectionMatrix;
				uniform sampler2DArray attributesArray;
				uniform usampler2D materialIndexAttribute;
				uniform BVH bvh;
				uniform float environmentIntensity;
				uniform float filterGlossyFactor;
				uniform int seed;
				uniform float opacity;
				uniform sampler2D materials;
				uniform LightsInfo lights;
				uniform sampler2DArray iesProfiles;

				${Ka}

				uniform EquirectHdrInfo envMapInfo;

				uniform sampler2DArray textures;
				varying vec2 vUv;

				float applyFilteredGlossy( float roughness, float accumulatedRoughness ) {

					return clamp(
						max(
							roughness,
							accumulatedRoughness * filterGlossyFactor * 5.0 ),
						0.0,
						1.0
					);

				}

				vec3 sampleBackground( vec3 direction, vec2 uv ) {

					vec3 sampleDir = normalize( direction + getHemisphereSample( direction, uv ) * 0.5 * backgroundBlur );

					#if FEATURE_BACKGROUND_MAP

					return sampleEquirectEnvMapColor( sampleDir, backgroundMap );

					#else

					return environmentIntensity * sampleEquirectEnvMapColor( sampleDir, envMapInfo.map );

					#endif

				}

				// step through multiple surface hits and accumulate color attenuation based on transmissive surfaces
				bool attenuateHit(
					BVH bvh, vec3 rayOrigin, vec3 rayDirection, float rayDist,
					int traversals, int transparentTraversals, bool isShadowRay, out vec3 color
				) {

					// hit results
					uvec4 faceIndices = uvec4( 0u );
					vec3 faceNormal = vec3( 0.0, 0.0, 1.0 );
					vec3 barycoord = vec3( 0.0 );
					float side = 1.0;
					float dist = 0.0;

					color = vec3( 1.0 );

					// TODO: we should be using sobol sampling here instead of rand but the sobol bounce and path indices need to be incremented
					// and then reset.
					for ( int i = 0; i < traversals; i ++ ) {

						if ( bvhIntersectFirstHit( bvh, rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist ) ) {

							if ( dist > rayDist ) {

								return true;

							}

							// TODO: attenuate the contribution based on the PDF of the resulting ray including refraction values
							// Should be able to work using the material BSDF functions which will take into account specularity, etc.
							// TODO: should we account for emissive surfaces here?

							vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, barycoord, faceIndices.xyz ).xy;
							vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, barycoord, faceIndices.xyz );

							uint materialIndex = uTexelFetch1D( materialIndexAttribute, faceIndices.x ).r;
							Material material = readMaterialInfo( materials, materialIndex );

							// adjust the ray to the new surface
							bool isEntering = side == 1.0;
							rayOrigin = stepRayOrigin( rayOrigin, rayDirection, - faceNormal, dist );

							if ( ! material.castShadow && isShadowRay ) {

								continue;

							}

							// Opacity Test

							// albedo
							vec4 albedo = vec4( material.color, material.opacity );
							if ( material.map != - 1 ) {

								vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
								albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

							}

							if ( material.vertexColors ) {

								albedo *= vertexColor;

							}

							// alphaMap
							if ( material.alphaMap != - 1 ) {

								albedo.a *= texture2D( textures, vec3( uv, material.alphaMap ) ).x;

							}

							// transmission
							float transmission = material.transmission;
							if ( material.transmissionMap != - 1 ) {

								vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
								transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

							}

							// metalness
							float metalness = material.metalness;
							if ( material.metalnessMap != - 1 ) {

								vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
								metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

							}

							float alphaTest = material.alphaTest;
							bool useAlphaTest = alphaTest != 0.0;
							float transmissionFactor = ( 1.0 - metalness ) * transmission;
							if (
								transmissionFactor < rand() && ! (
									// material sidedness
									material.side != 0.0 && side == material.side

									// alpha test
									|| useAlphaTest && albedo.a < alphaTest

									// opacity
									|| material.transparent && ! useAlphaTest && albedo.a < rand()
								)
							) {

								return true;

							}

							if ( side == 1.0 && isEntering ) {

								// only attenuate by surface color on the way in
								color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );

							} else if ( side == - 1.0 ) {

								// attenuate by medium once we hit the opposite side of the model
								color *= transmissionAttenuation( dist, material.attenuationColor, material.attenuationDistance );

							}

							bool isTransmissiveRay = dot( rayDirection, faceNormal * side ) < 0.0;
							if ( ( isTransmissiveRay || isEntering ) && transparentTraversals > 0 ) {

								transparentTraversals --;
								i --;

							}


						} else {

							return false;

						}

					}

					return true;

				}

				vec3 ndcToRayOrigin( vec2 coord ) {

					vec4 rayOrigin4 = cameraWorldMatrix * invProjectionMatrix * vec4( coord, - 1.0, 1.0 );
					return rayOrigin4.xyz / rayOrigin4.w;
				}

				void getCameraRay( out vec3 rayDirection, out vec3 rayOrigin ) {

					vec2 ssd = vec2( 1.0 ) / resolution;

					// Jitter the camera ray by finding a uv coordinate at a random sample
					// around this pixel's UV coordinate for AA
					vec2 ruv = sobol2( 0 );
					vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );

					#if CAMERA_TYPE == 2

						// Equirectangular projection
						vec4 rayDirection4 = vec4( equirectUvToDirection( jitteredUv ), 0.0 );
						vec4 rayOrigin4 = vec4( 0.0, 0.0, 0.0, 1.0 );

						rayDirection4 = cameraWorldMatrix * rayDirection4;
						rayOrigin4 = cameraWorldMatrix * rayOrigin4;

						rayDirection = normalize( rayDirection4.xyz );
						rayOrigin = rayOrigin4.xyz / rayOrigin4.w;

					#else

						// get [- 1, 1] normalized device coordinates
						vec2 ndc = 2.0 * jitteredUv - vec2( 1.0 );
						rayOrigin = ndcToRayOrigin( ndc );

						#if CAMERA_TYPE == 1

							// Orthographic projection
							rayDirection = ( cameraWorldMatrix * vec4( 0.0, 0.0, - 1.0, 0.0 ) ).xyz;
							rayDirection = normalize( rayDirection );

						#else

							// Perspective projection
							rayDirection = normalize( mat3(cameraWorldMatrix) * ( invProjectionMatrix * vec4( ndc, 0.0, 1.0 ) ).xyz );

						#endif

					#endif

					#if FEATURE_DOF
					{

						// depth of field
						vec3 focalPoint = rayOrigin + normalize( rayDirection ) * physicalCamera.focusDistance;

						// get the aperture sample
						// if blades === 0 then we assume a circle
						vec3 shapeUVW= sobol3( 1 );
						int blades = physicalCamera.apertureBlades;
						float anamorphicRatio = physicalCamera.anamorphicRatio;
						vec2 apertureSample = blades == 0 ? sampleCircle( shapeUVW.xy ) : sampleRegularNGon( blades, shapeUVW );
						apertureSample *= physicalCamera.bokehSize * 0.5 * 1e-3;

						// rotate the aperture shape
						apertureSample =
							rotateVector( apertureSample, physicalCamera.apertureRotation ) *
							saturate( vec2( anamorphicRatio, 1.0 / anamorphicRatio ) );

						// create the new ray
						rayOrigin += ( cameraWorldMatrix * vec4( apertureSample, 0.0, 0.0 ) ).xyz;
						rayDirection = focalPoint - rayOrigin;

					}
					#endif

					rayDirection = normalize( rayDirection );

				}

				void main() {

					rng_initialize( gl_FragCoord.xy, seed );
					sobolPixelIndex = ( uint( gl_FragCoord.x ) << 16 ) | ( uint( gl_FragCoord.y ) );
					sobolPathIndex = uint( seed );

					vec3 rayDirection;
					vec3 rayOrigin;

					getCameraRay( rayDirection, rayOrigin );

					// inverse environment rotation
					mat3 envRotation3x3 = mat3( environmentRotation );
					mat3 invEnvRotation3x3 = inverse( envRotation3x3 );

					// final color
					gl_FragColor = vec4( 0.0 );
					gl_FragColor.a = 1.0;

					// hit results
					uvec4 faceIndices = uvec4( 0u );
					vec3 faceNormal = vec3( 0.0, 0.0, 1.0 );
					vec3 barycoord = vec3( 0.0 );
					float side = 1.0;
					float dist = 0.0;

					// path tracing state
					float accumulatedRoughness = 0.0;
					float accumulatedClearcoatRoughness = 0.0;
					bool transmissiveRay = true;
					int transparentTraversals = transmissiveBounces;
					vec3 throughputColor = vec3( 1.0 );
					SampleRec sampleRec;
					int i;
					bool isShadowRay = false;

					for ( i = 0; i < bounces; i ++ ) {

						sobolBounceIndex ++;

						bool hit = bvhIntersectFirstHit( bvh, rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist );
						bool firstRay = i == 0 && transparentTraversals == transmissiveBounces;
						LightSampleRec lightHit = lightsClosestHit( lights.tex, lights.count, rayOrigin, rayDirection );

						if ( lightHit.hit && ( lightHit.dist < dist || ! hit ) ) {

							if ( firstRay || transmissiveRay ) {

								gl_FragColor.rgb += lightHit.emission * throughputColor;

							} else {

								#if FEATURE_MIS

								// NOTE: we skip MIS for punctual lights since they are not supported in forward PT case
								if ( lightHit.type == SPOT_LIGHT_TYPE || lightHit.type == DIR_LIGHT_TYPE || lightHit.type == POINT_LIGHT_TYPE ) {

									gl_FragColor.rgb += lightHit.emission * throughputColor;

								} else {

									// weight the contribution
									float misWeight = misHeuristic( sampleRec.pdf, lightHit.pdf / float( lights.count + 1u ) );
									gl_FragColor.rgb += lightHit.emission * throughputColor * misWeight;

								}

								#else

								gl_FragColor.rgb += lightHit.emission * throughputColor;

								#endif

							}
							break;

						}

						if ( ! hit ) {

							if ( firstRay || transmissiveRay ) {

								gl_FragColor.rgb += sampleBackground( envRotation3x3 * rayDirection, sobol2( 2 ) ) * throughputColor;
								gl_FragColor.a = backgroundAlpha;

							} else {

								#if FEATURE_MIS

								// get the PDF of the hit envmap point
								vec3 envColor;
								float envPdf = sampleEnvMap( envMapInfo, envRotation3x3 * rayDirection, envColor );
								envPdf /= float( lights.count + 1u );

								// and weight the contribution
								float misWeight = misHeuristic( sampleRec.pdf, envPdf );
								gl_FragColor.rgb += environmentIntensity * envColor * throughputColor * misWeight;

								#else

								gl_FragColor.rgb +=
									environmentIntensity *
									sampleEquirectEnvMapColor( envRotation3x3 * rayDirection, envMapInfo.map ) *
									throughputColor;

								#endif

							}
							break;

						}

						uint materialIndex = uTexelFetch1D( materialIndexAttribute, faceIndices.x ).r;
						Material material = readMaterialInfo( materials, materialIndex );

						if ( material.matte && firstRay ) {

							gl_FragColor = vec4( 0.0 );
							break;

						}

						// if we've determined that this is a shadow ray and we've hit an item with no shadow casting
						// then skip it
						if ( ! material.castShadow && isShadowRay ) {

							rayOrigin = stepRayOrigin( rayOrigin, rayDirection, - faceNormal, dist );
							continue;

						}

						// uv coord for textures
						vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, barycoord, faceIndices.xyz ).xy;
						vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, barycoord, faceIndices.xyz );

						// albedo
						vec4 albedo = vec4( material.color, material.opacity );
						if ( material.map != - 1 ) {

							vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
							albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );
						}

						if ( material.vertexColors ) {

							albedo *= vertexColor;

						}

						// alphaMap
						if ( material.alphaMap != - 1 ) {

							albedo.a *= texture2D( textures, vec3( uv, material.alphaMap ) ).x;

						}

						// possibly skip this sample if it's transparent, alpha test is enabled, or we hit the wrong material side
						// and it's single sided.
						// - alpha test is disabled when it === 0
						// - the material sidedness test is complicated because we want light to pass through the back side but still
						// be able to see the front side. This boolean checks if the side we hit is the front side on the first ray
						// and we're rendering the other then we skip it. Do the opposite on subsequent bounces to get incoming light.
						float alphaTest = material.alphaTest;
						bool useAlphaTest = alphaTest != 0.0;
						if (
							// material sidedness
							material.side != 0.0 && side != material.side

							// alpha test
							|| useAlphaTest && albedo.a < alphaTest

							// opacity
							|| material.transparent && ! useAlphaTest && albedo.a < sobol( 3 )
						) {

							rayOrigin = stepRayOrigin( rayOrigin, rayDirection, - faceNormal, dist );

							// only allow a limited number of transparency discards otherwise we could
							// crash the context with too long a loop.
							i -= sign( transparentTraversals );
							transparentTraversals -= sign( transparentTraversals );
							continue;

						}

						// fetch the interpolated smooth normal
						vec3 normal = normalize( textureSampleBarycoord(
							attributesArray,
							ATTR_NORMAL,
							barycoord,
							faceIndices.xyz
						).xyz );

						// roughness
						float roughness = material.roughness;
						if ( material.roughnessMap != - 1 ) {

							vec3 uvPrime = material.roughnessMapTransform * vec3( uv, 1 );
							roughness *= texture2D( textures, vec3( uvPrime.xy, material.roughnessMap ) ).g;

						}

						// metalness
						float metalness = material.metalness;
						if ( material.metalnessMap != - 1 ) {

							vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
							metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

						}

						// emission
						vec3 emission = material.emissiveIntensity * material.emissive;
						if ( material.emissiveMap != - 1 ) {

							vec3 uvPrime = material.emissiveMapTransform * vec3( uv, 1 );
							emission *= texture2D( textures, vec3( uvPrime.xy, material.emissiveMap ) ).xyz;

						}

						// transmission
						float transmission = material.transmission;
						if ( material.transmissionMap != - 1 ) {

							vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
							transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

						}

						// normal
						if ( material.flatShading ) {

							// if we're rendering a flat shaded object then use the face normals - the face normal
							// is provided based on the side the ray hits the mesh so flip it to align with the
							// interpolated vertex normals.
							normal = faceNormal * side;

						}

						vec3 baseNormal = normal;
						if ( material.normalMap != - 1 ) {

							vec4 tangentSample = textureSampleBarycoord(
								attributesArray,
								ATTR_TANGENT,
								barycoord,
								faceIndices.xyz
							);

							// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
							// resulting in NaNs and slow path tracing.
							if ( length( tangentSample.xyz ) > 0.0 ) {

								vec3 tangent = normalize( tangentSample.xyz );
								vec3 bitangent = normalize( cross( normal, tangent ) * tangentSample.w );
								mat3 vTBN = mat3( tangent, bitangent, normal );

								vec3 uvPrime = material.normalMapTransform * vec3( uv, 1 );
								vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.normalMap ) ).xyz * 2.0 - 1.0;
								texNormal.xy *= material.normalScale;
								normal = vTBN * texNormal;

							}

						}

						normal *= side;

						// clearcoat
						float clearcoat = material.clearcoat;
						if ( material.clearcoatMap != - 1 ) {

							vec3 uvPrime = material.clearcoatMapTransform * vec3( uv, 1 );
							clearcoat *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatMap ) ).r;

						}

						// clearcoatRoughness
						float clearcoatRoughness = material.clearcoatRoughness;
						if ( material.clearcoatRoughnessMap != - 1 ) {

							vec3 uvPrime = material.clearcoatRoughnessMapTransform * vec3( uv, 1 );
							clearcoatRoughness *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatRoughnessMap ) ).g;

						}

						// clearcoatNormal
						vec3 clearcoatNormal = baseNormal;
						if ( material.clearcoatNormalMap != - 1 ) {

							vec4 tangentSample = textureSampleBarycoord(
								attributesArray,
								ATTR_TANGENT,
								barycoord,
								faceIndices.xyz
							);

							// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
							// resulting in NaNs and slow path tracing.
							if ( length( tangentSample.xyz ) > 0.0 ) {

								vec3 tangent = normalize( tangentSample.xyz );
								vec3 bitangent = normalize( cross( clearcoatNormal, tangent ) * tangentSample.w );
								mat3 vTBN = mat3( tangent, bitangent, clearcoatNormal );

								vec3 uvPrime = material.clearcoatNormalMapTransform * vec3( uv, 1 );
								vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.clearcoatNormalMap ) ).xyz * 2.0 - 1.0;
								texNormal.xy *= material.clearcoatNormalScale;
								clearcoatNormal = vTBN * texNormal;

							}

						}

						clearcoatNormal *= side;

						// sheenColor
						vec3 sheenColor = material.sheenColor;
						if ( material.sheenColorMap != - 1 ) {

							vec3 uvPrime = material.sheenColorMapTransform * vec3( uv, 1 );
							sheenColor *= texture2D( textures, vec3( uvPrime.xy, material.sheenColorMap ) ).rgb;

						}

						// sheenRoughness
						float sheenRoughness = material.sheenRoughness;
						if ( material.sheenRoughnessMap != - 1 ) {

							vec3 uvPrime = material.sheenRoughnessMapTransform * vec3( uv, 1 );
							sheenRoughness *= texture2D( textures, vec3( uvPrime.xy, material.sheenRoughnessMap ) ).a;

						}

						// iridescence
						float iridescence = material.iridescence;
						if ( material.iridescenceMap != - 1 ) {

							vec3 uvPrime = material.iridescenceMapTransform * vec3( uv, 1 );
							iridescence *= texture2D( textures, vec3( uvPrime.xy, material.iridescenceMap ) ).r;

						}

						// iridescence thickness
						float iridescenceThickness = material.iridescenceThicknessMaximum;
						if ( material.iridescenceThicknessMap != - 1 ) {

							vec3 uvPrime = material.iridescenceThicknessMapTransform * vec3( uv, 1 );
							float iridescenceThicknessSampled = texture2D( textures, vec3( uvPrime.xy, material.iridescenceThicknessMap ) ).g;
							iridescenceThickness = mix( material.iridescenceThicknessMinimum, material.iridescenceThicknessMaximum, iridescenceThicknessSampled );

						}

						iridescence = iridescenceThickness == 0.0 ? 0.0 : iridescence;

						// specular color
						vec3 specularColor = material.specularColor;
						if ( material.specularColorMap != - 1 ) {

							vec3 uvPrime = material.specularColorMapTransform * vec3( uv, 1 );
							specularColor *= texture2D( textures, vec3( uvPrime.xy, material.specularColorMap ) ).rgb;

						}

						// specular intensity
						float specularIntensity = material.specularIntensity;
						if ( material.specularIntensityMap != - 1 ) {

							vec3 uvPrime = material.specularIntensityMapTransform * vec3( uv, 1 );
							specularIntensity *= texture2D( textures, vec3( uvPrime.xy, material.specularIntensityMap ) ).a;

						}

						SurfaceRec surfaceRec;
						surfaceRec.normal = normal;
						surfaceRec.faceNormal = faceNormal;
						surfaceRec.transmission = transmission;
						surfaceRec.ior = material.ior;
						surfaceRec.emission = emission;
						surfaceRec.metalness = metalness;
						surfaceRec.color = albedo.rgb;
						surfaceRec.clearcoat = clearcoat;
						surfaceRec.sheen = material.sheen;
						surfaceRec.sheenColor = sheenColor;
						surfaceRec.iridescence = iridescence;
						surfaceRec.iridescenceIor = material.iridescenceIor;
						surfaceRec.iridescenceThickness = iridescenceThickness;
						surfaceRec.specularColor = specularColor;
						surfaceRec.specularIntensity = specularIntensity;
						surfaceRec.attenuationColor = material.attenuationColor;
						surfaceRec.attenuationDistance = material.attenuationDistance;

						// apply perceptual roughness factor from gltf. sheen perceptual roughness is
						// applied by its brdf function
						// https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#microfacet-surfaces
						surfaceRec.roughness = roughness * roughness;
						surfaceRec.clearcoatRoughness = clearcoatRoughness * clearcoatRoughness;
						surfaceRec.sheenRoughness = sheenRoughness;

						// frontFace is used to determine transmissive properties and PDF. If no transmission is used
						// then we can just always assume this is a front face.
						surfaceRec.frontFace = side == 1.0 || transmission == 0.0;
						surfaceRec.eta = material.thinFilm || surfaceRec.frontFace ? 1.0 / material.ior : material.ior;
						surfaceRec.f0 = iorRatioToF0( surfaceRec.eta );
						surfaceRec.thinFilm = material.thinFilm;

						// Compute the filtered roughness value to use during specular reflection computations.
						// The accumulated roughness value is scaled by a user setting and a "magic value" of 5.0.
						// If we're exiting something transmissive then scale the factor down significantly so we can retain
						// sharp internal reflections
						surfaceRec.filteredRoughness = applyFilteredGlossy( surfaceRec.roughness, accumulatedRoughness );
						surfaceRec.filteredClearcoatRoughness = applyFilteredGlossy( surfaceRec.clearcoatRoughness, accumulatedClearcoatRoughness );

						mat3 normalBasis = getBasisFromNormal( surfaceRec.normal );
						mat3 invBasis = inverse( normalBasis );

						mat3 clearcoatNormalBasis = getBasisFromNormal( clearcoatNormal );
						mat3 clearcoatInvBasis = inverse( clearcoatNormalBasis );

						vec3 outgoing = - normalize( invBasis * rayDirection );
						vec3 clearcoatOutgoing = - normalize( clearcoatInvBasis * rayDirection );
						sampleRec = bsdfSample( outgoing, clearcoatOutgoing, normalBasis, invBasis, clearcoatNormalBasis, clearcoatInvBasis, surfaceRec );

						bool wasBelowSurface = dot( rayDirection, faceNormal ) > 0.0;
						isShadowRay = sampleRec.specularPdf < sobol( 4 );

						vec3 prevRayDirection = rayDirection;
						rayDirection = normalize( normalBasis * sampleRec.direction );

						bool isBelowSurface = dot( rayDirection, faceNormal ) < 0.0;
						rayOrigin = stepRayOrigin( rayOrigin, prevRayDirection, isBelowSurface ? - faceNormal : faceNormal, dist );

						// direct env map sampling
						#if FEATURE_MIS

						// uniformly pick a light or environment map
						if( sobol( 5 ) > 1.0 / float( lights.count + 1u ) ) {

							// sample a light or environment
							LightSampleRec lightSampleRec = randomLightSample( lights.tex, iesProfiles, lights.count, rayOrigin, sobol3( 6 ) );

							bool isSampleBelowSurface = dot( faceNormal, lightSampleRec.direction ) < 0.0;
							if ( isSampleBelowSurface ) {

								lightSampleRec.pdf = 0.0;

							}

							// check if a ray could even reach the light area
							vec3 attenuatedColor;
							if (
								lightSampleRec.pdf > 0.0 &&
								isDirectionValid( lightSampleRec.direction, normal, faceNormal ) &&
								! attenuateHit( bvh, rayOrigin, lightSampleRec.direction, lightSampleRec.dist, bounces - i, transparentTraversals, isShadowRay, attenuatedColor )
							) {

								// get the material pdf
								vec3 sampleColor;
								float lightMaterialPdf = bsdfResult( outgoing, clearcoatOutgoing, normalize( invBasis * lightSampleRec.direction ), normalize( clearcoatInvBasis * lightSampleRec.direction ), surfaceRec, sampleColor );
								bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
								if ( lightMaterialPdf > 0.0 && isValidSampleColor ) {

									// weight the direct light contribution
									float lightPdf = lightSampleRec.pdf / float( lights.count + 1u );
									float misWeight = lightSampleRec.type == SPOT_LIGHT_TYPE || lightSampleRec.type == DIR_LIGHT_TYPE || lightSampleRec.type == POINT_LIGHT_TYPE ? 1.0 : misHeuristic( lightPdf, lightMaterialPdf );
									gl_FragColor.rgb += attenuatedColor * lightSampleRec.emission * throughputColor * sampleColor * misWeight / lightPdf;

								}

							}

						} else {

							// find a sample in the environment map to include in the contribution
							vec3 envColor, envDirection;
							float envPdf = sampleEnvMapProbability( envMapInfo, sobol2( 7 ), envColor, envDirection );
							envDirection = invEnvRotation3x3 * envDirection;

							// this env sampling is not set up for transmissive sampling and yields overly bright
							// results so we ignore the sample in this case.
							// TODO: this should be improved but how? The env samples could traverse a few layers?
							bool isSampleBelowSurface = dot( faceNormal, envDirection ) < 0.0;
							if ( isSampleBelowSurface ) {

								envPdf = 0.0;

							}

							// check if a ray could even reach the surface
							vec3 attenuatedColor;
							if (
								envPdf > 0.0 &&
								isDirectionValid( envDirection, normal, faceNormal ) &&
								! attenuateHit( bvh, rayOrigin, envDirection, INFINITY, bounces - i, transparentTraversals, isShadowRay, attenuatedColor )
							) {

								// get the material pdf
								vec3 sampleColor;
								float envMaterialPdf = bsdfResult( outgoing, clearcoatOutgoing, normalize( invBasis * envDirection ), normalize( clearcoatInvBasis * envDirection ), surfaceRec, sampleColor );
								bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
								if ( envMaterialPdf > 0.0 && isValidSampleColor ) {

									// weight the direct light contribution
									envPdf /= float( lights.count + 1u );
									float misWeight = misHeuristic( envPdf, envMaterialPdf );
									gl_FragColor.rgb += attenuatedColor * environmentIntensity * envColor * throughputColor * sampleColor * misWeight / envPdf;

								}

							}

						}
						#endif

						// accumulate a roughness value to offset diffuse, specular, diffuse rays that have high contribution
						// to a single pixel resulting in fireflies
						if ( ! isBelowSurface ) {

							// determine if this is a rough normal or not by checking how far off straight up it is
							vec3 halfVector = normalize( outgoing + sampleRec.direction );
							accumulatedRoughness += sin( acosApprox( halfVector.z ) );

							vec3 clearcoatHalfVector = normalize( clearcoatOutgoing + sampleRec.clearcoatDirection );
							accumulatedClearcoatRoughness += sin( acosApprox( clearcoatHalfVector.z ) );

							transmissiveRay = false;

						}

						// if we're bouncing around the inside a transmissive material then decrement
						// perform this separate from a bounce
						bool isTransmissiveRay = dot( rayDirection, faceNormal * side ) < 0.0;
						if ( ( isTransmissiveRay || isBelowSurface ) && transparentTraversals > 0 ) {

							transparentTraversals --;
							i --;

						}

						// accumulate color
						gl_FragColor.rgb += ( emission * throughputColor );

						// skip the sample if our PDF or ray is impossible
						if ( sampleRec.pdf <= 0.0 || ! isDirectionValid( rayDirection, normal, faceNormal) ) {

							break;

						}

						#if FEATURE_RUSSIAN_ROULETTE

						// russian roulette path termination
						// https://www.arnoldrenderer.com/research/physically_based_shader_design_in_arnold.pdf
						uint minBounces = 3u;
						float depthProb = float( sobolBounceIndex < minBounces );

						float rrProb = luminance( throughputColor * sampleRec.color / sampleRec.pdf );
						rrProb /= luminance( throughputColor );
						rrProb = sqrt( rrProb );
						rrProb = max( rrProb, depthProb );
						rrProb = min( rrProb, 1.0 );
						if ( sobol( 8 ) > rrProb ) {

							break;

						}

						// perform sample clamping here to avoid bright pixels
						throughputColor *= min( 1.0 / rrProb, 20.0 );

						#endif

						throughputColor *= sampleRec.color / sampleRec.pdf;

						// attenuate the throughput color by the medium color
						if ( side == - 1.0 ) {

							throughputColor *= transmissionAttenuation( dist, surfaceRec.attenuationColor, surfaceRec.attenuationDistance );

						}

						// discard the sample if there are any NaNs
						if ( any( isnan( throughputColor ) ) || any( isinf( throughputColor ) ) ) {

							break;

						}


					}

					gl_FragColor.a *= opacity;

				}

			`}),this.setValues(e)}}export{cr as DenoiseMaterial,za as EquirectHdrInfoUniform,nr as GradientEquirectTexture,Ua as IESLoader,Ha as IESProfilesTexture,Va as LightsInfoUniformStruct,tt as MaterialBase,Ca as MaterialsTexture,sr as PathTracingRenderer,or as PathTracingSceneGenerator,Pa as PhysicalCamera,Ba as PhysicalCameraUniform,lr as PhysicalPathTracingMaterial,Da as ProceduralEquirectTexture,Fa as RenderTarget2DArray,Ia as getGroupMaterialIndicesAttribute,Ma as mergeMeshes,Aa as setCommonAttributes,Ya as shaderLightStruct,Qa as shaderMaterialSampling,Ga as shaderMaterialStructs,qa as shaderUtils,Ra as trimToAttributes};
