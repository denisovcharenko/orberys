(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,10604,a=>{var b=a.i(43476),c=a.i(22016),d=a.i(18566),e=a.i(71645),f=a.i(84069),g=a.i(30747),h=a.i(53906),i=a.i(79219),j=a.i(57109);let k=`
attribute vec2 a;
uniform vec2 uRes, uPos, uHalf;
varying vec2 v;
void main() {
  v = a;
  vec2 p = (uPos + a * uHalf) / uRes * 2.0 - 1.0;
  gl_Position = vec4(p.x, -p.y, 0.0, 1.0);
}`,l=`
precision highp float;
varying vec2 v;
uniform sampler2D uCover, uHero;
uniform vec4 uCrop;
uniform vec3 uColor;
uniform vec2 uHalf;
uniform float uCorner, uBend, uYaw, uTilt, uBlend, uDpr, uSpan;
${j.f}
void main() {
  vec2 halfPx = uHalf * uDpr;
  float corner = uCorner * uDpr;
  vec2 q = abs(v) * halfPx - (halfPx - corner);
  float edge = corner - length(max(q, 0.0)) - min(max(q.x, q.y), 0.0);
  edge = uBend < 0.001 ? 1.0 : clamp(edge, 0.0, 1.0);
  if (edge <= 0.0) discard;

  float bend = max(uBend, 0.001);
  vec2 b = v * bend;
  float len = length(b);
  if (len > 0.999) b *= 0.999 / len;
  vec3 n = vec3(b, sqrt(max(0.0, 1.0 - dot(b, b))));
  vec2 t = turn(n.xy, uTilt);
  // Angles across the patch, stretched so its edges always meet the edges of the picture.
  vec2 uv = vec2(atan(t.x, n.z), asin(clamp(t.y, -1.0, 1.0))) / (2.0 * asin(min(bend, 1.0))) + 0.5;

  vec2 fit = uHalf / max(uHalf.x, uHalf.y);
  vec2 coverUv = (uv - 0.5) * fit + 0.5;
  coverUv.x = (coverUv.x - 0.5 + uYaw / 3.14159265) / uSpan + 0.5;
  vec3 pic = texture2D(uCover, coverUv).rgb;
  pic = mix(pic, uColor, seam(coverUv.x, t.y) * smoothstep(0.6, 1.0, uBend));
  vec3 hero = texture2D(uHero, uCrop.xy + clamp(uv, 0.0, 1.0) * uCrop.zw).rgb;
  vec3 c = light(mix(pic, hero, uBlend), n, v, uColor, uBend);
  gl_FragColor = vec4(c, 1.0) * edge;
}`,m=a=>Math.min(1,Math.max(0,a)),n=(a,b,c)=>a+(b-a)*c,o=-13*Math.PI/180,p=a=>Math.min(1,Math.max(0,a)),q=(a,b,c)=>{let d=p((c-a)/(b-a));return d*d*(3-2*d)},r=(a,b,c)=>a+(b-a)*c;a.s(["OrbitScene",0,function({items:a}){let j=(0,g.c)(),s=(0,e.useRef)(null),t=(0,e.useRef)(null),u=(0,e.useRef)(null),v=(0,e.useRef)(null),w=(0,e.useRef)([]),x=(0,e.useRef)(-1),y=(0,e.useRef)(!1),z=(0,e.useRef)(()=>!1),A=(0,d.useRouter)(),[B,C]=(0,e.useState)(0),[D,E]=(0,e.useState)(0);(0,e.useEffect)(()=>{var b,c;let d,e,f=s.current,g=t.current,B=u.current,D=v.current;if(!f||!g||!B||!D)return;let F=(0,h.E)(B,a,{size:window.innerWidth<810?512:1024,trim:!0}),G=(d=Math.round(.2*(b=a.length)),[d,e=Math.round(b/3),b-d-e].flatMap((a,b)=>Array.from({length:a},(c,d)=>({orbit:b,angle:d/a*Math.PI*2+.9*b})))),H=Array.from({length:c=a.length},(a,b)=>{let d=2.39996*b,e=.75*Math.sqrt((b+.5)/c),f=Math.cos(d)*e,g=Math.sin(d)*e-.05;return{x:f,y:g,px:f,py:g}}),I=a.map(()=>0),J=a.map((a,b)=>1.3*b),K=[],L=-1,M=0,N=0,O=0,P=0,Q=0,R=0,S=window.scrollY,T=null,U=null,V=0,W=a=>{let b,c,d=(b=M<.9*N,c=Math.min(M,N),{cx:M/2,cy:N*(b?.43:.46),rx:b?[.18,.265,.345].map(a=>a*M):[.16,.28,.41].map(a=>a*Math.min(M,1.9*N)),ry:b?[.1,.19,.28].map(a=>a*N):[.1,.185,.265].map(a=>a*N),size:b?[.065,.08,.095].map(a=>a*c):[.058,.074,.092].map(a=>a*c),big:(b?.4*M:.34*N)/h.O.half,small:c*(b?.12:.085)/h.O.half}),e=f.offsetHeight-N,g=j||e<=0?1:p(-f.getBoundingClientRect().top/e),i=q(.14,.62,g),k=r(d.big,d.small,i),l=window.scrollY-S;if(S=window.scrollY,!j){R=Math.max(-.05,Math.min(.05,R=(R+12e-5*l)*Math.pow(.94,60*a)));let b=x.current>=0&&!U?0:1;Q+=(.0016*b+R*b)*a*60}if(g<.6&&!j){let b=h.O.hole*k,c=T&&{x:(T.x-d.cx)/b,y:(T.y-d.cy)/b};for(V=Math.min(V+60*a,4);V>=1;V--)!function(a,b,c){for(let b of a){let a=(b.x-b.px)*.985,d=(b.y-b.py)*.985;b.px=b.x,b.py=b.y,b.x+=a,b.y+=d+.0011-c}for(let c=0;c<6;c++)for(let c=0;c<a.length;c++){let d=a[c];for(let b=c+1;b<a.length;b++){let c=a[b],e=c.x-d.x,f=c.y-d.y,g=Math.hypot(e,f)||.001,h=(.4-g)/g*.25;h<=0||(d.x-=e*h,d.y-=f*h,c.x+=e*h,c.y+=f*h)}if(b){let a=d.x-b.x,c=d.y-b.y,e=Math.hypot(a,c)||.001;e<.36&&(d.x+=a/e*(.36-e)*.12,d.y+=c/e*(.36-e)*.12)}let e=Math.hypot(d.x,d.y);e>.8&&(d.x*=.8/e,d.y*=.8/e)}}(H,c,Math.max(-.004,Math.min(.004,12e-5*l)))}let m=G.map((b,c)=>{let e=p((g-.13-.015*c)/.36),f=e*e*(3-2*e),i=b.angle+1.6*Q/(1+.6*b.orbit)-(1-f)*2.4,k=Math.cos(i)*d.rx[b.orbit],l=Math.sin(i)*d.ry[b.orbit],m=Math.sin(i)*f,n=x.current===c&&g>.74;I[c]+=(!!n-I[c])*(j?1:1-Math.pow(.86,60*a));let s=Math.PI*(F?.look(c).span??1),t=Math.round(J[c]/s)*s;j?J[c]=0:n?J[c]+=(t-J[c])*(1-Math.pow(.9,60*a)):J[c]+=(.55*(c%2?1:.8)+25*R)*a;let u=H[c],v=h.O.hole*d.big;return{index:c,x:d.cx+r(u.x*v,k*Math.cos(o)-l*Math.sin(o),f),y:d.cy+r(u.y*v,k*Math.sin(o)+l*Math.cos(o),f),r:r(.2*v,d.size[b.orbit]*(1+.3*m),1+2.4*(e-1)**3+1.4*(e-1)**2)*(1+.55*I[c]),mix:q(.5,.95,e),yaw:J[c],tilt:j?0:o*(1-I[c]),far:.16*Math.max(0,-m)*(1-I[c]),z:m+2*I[c]+.5*(e<.25)}});m.sort((a,b)=>a.z-b.z),K=m;let n=m.filter(a=>a.index!==L),s=n.filter(a=>a.z<0);F?.draw(s,{x:d.cx,y:d.cy,scale:k},n.slice(s.length));let t=g>.74;m.forEach((a,b)=>{let c=w.current[a.index];c&&(c.style.transform=`translate(${a.x-a.r}px, ${a.y-a.r}px)`,c.style.width=c.style.height=`${2*a.r}px`,c.style.zIndex=String(b+1),c.style.pointerEvents=t?"auto":"none")}),D.style.opacity=String(q(.3,.74,g)),D.querySelectorAll("ellipse").forEach((a,b)=>{a.setAttribute("rx",String(d.rx[b])),a.setAttribute("ry",String(d.ry[b])),a.setAttribute("transform",`translate(${d.cx} ${d.cy}) rotate(${180*o/Math.PI})`)}),C(g<.2?0:g<.64?1:2);let u=m.filter(a=>2===G[a.index].orbit).at(-1);E(x.current>=0?x.current:u?.index??0)},X=a=>{W(Math.min(.05,P?(a-P)/1e3:.016)),P=a,O=requestAnimationFrame(X)},Y=()=>{O||W(.016)};z.current=(a,b)=>{let c=K.find(b=>b.index===a);if(!F||!c||j)return!1;if(L>=0)return!0;let d=g.getBoundingClientRect();return function(a){let b=document.createElement("canvas"),c=b.getContext("webgl",{alpha:!0,antialias:!1});if(!c)return!1;let d=c.createProgram();for(let[a,b]of[[c.VERTEX_SHADER,k],[c.FRAGMENT_SHADER,l]]){let e=c.createShader(a);if(!e)return!1;c.shaderSource(e,b),c.compileShader(e),c.attachShader(d,e)}if(c.linkProgram(d),!c.getProgramParameter(d,c.LINK_STATUS))return!1;c.useProgram(d),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),c.STATIC_DRAW);let e=c.getAttribLocation(d,"a");c.enableVertexAttribArray(e),c.vertexAttribPointer(e,2,c.FLOAT,!1,0,0),c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA);let f={res:c.getUniformLocation(d,"uRes"),pos:c.getUniformLocation(d,"uPos"),half:c.getUniformLocation(d,"uHalf"),corner:c.getUniformLocation(d,"uCorner"),bend:c.getUniformLocation(d,"uBend"),yaw:c.getUniformLocation(d,"uYaw"),tilt:c.getUniformLocation(d,"uTilt"),blend:c.getUniformLocation(d,"uBlend"),crop:c.getUniformLocation(d,"uCrop"),dpr:c.getUniformLocation(d,"uDpr")};c.uniform3f(c.getUniformLocation(d,"uColor"),...a.color),c.uniform1f(c.getUniformLocation(d,"uSpan"),a.span),c.uniform1i(c.getUniformLocation(d,"uCover"),0),c.uniform1i(c.getUniformLocation(d,"uHero"),1);let g=(a,b,d)=>{c.activeTexture(c.TEXTURE0+a),c.bindTexture(c.TEXTURE_2D,c.createTexture()),c.texImage2D(c.TEXTURE_2D,0,c.RGB,c.RGB,c.UNSIGNED_BYTE,b),d&&c.generateMipmap(c.TEXTURE_2D),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,d?c.LINEAR_MIPMAP_LINEAR:c.LINEAR),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,d?c.REPEAT:c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE)};g(0,a.cover,!0),g(1,a.cover,!1),b.setAttribute("aria-hidden","true"),b.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:45;touch-action:none";let h=a=>a.preventDefault();b.addEventListener("wheel",h,{passive:!1}),b.addEventListener("touchmove",h,{passive:!1}),document.body.append(b),(0,i.K)(!0);let j=c.getParameter(c.MAX_TEXTURE_SIZE),o=performance.now(),p=o,q=!1,r=Math.PI*a.span,s=a.yaw%r,t=a.tilt,u=0,v=null,w=0,x=!1,y=()=>{if(x)return;x=!0,cancelAnimationFrame(w),window.removeEventListener("popstate",y),(0,i.K)(!1),b.style.pointerEvents="none";let a=()=>{b.remove(),c.getExtension("WEBGL_lose_context")?.loseContext()},d=b.animate({opacity:[1,0]},{duration:260,fill:"forwards"});d.onfinish=a,d.oncancel=a};window.addEventListener("popstate",y);let z=d=>{let e=Math.min(.05,(d-p)/1e3);p=d;let h=window.innerWidth,i=window.innerHeight,k=Math.min(window.devicePixelRatio||1,2),l=Math.round(b.clientWidth*k),x=Math.round(b.clientHeight*k);(b.width!==l||b.height!==x)&&(b.width=l,b.height=x,c.viewport(0,0,l,x));let A=d-o,B=1-(1-m(A/620))**4,C=m(A/320);1!==C||q||(q=!0,a.navigate());let D=window.location.pathname===a.href?document.querySelector("[data-case-hero]"):null;if(D&&!u&&A>496){let a=D.querySelector("img");(!a||a.complete&&a.naturalWidth>0)&&(a&&Math.max(a.naturalWidth,a.naturalHeight)<=j&&(g(1,a,!1),v=a),u=performance.now())}if(!u&&A>8e3)return y();!u&&A>992?s+=1.4*e:s+=(Math.round(s/r)*r-s)*(1-Math.pow(.86,60*e)),t*=Math.pow(.88,60*e);let E=u?m((d-u)/1050):0,F=E<.5?8*E**4:1-(-2*E+2)**4/2,G=.3*Math.min(h,i),H=n(a.r,G,B),I=D?.getBoundingClientRect(),J=n(H,(I?.width??h)/2,F),K=n(H,(I?.height??i)/2,F),L=n(n(a.x,h/2,B),I?I.left+I.width/2:h/2,F),M=n(n(a.y,i/2,B),I?I.top+I.height/2:i/2,F),N=[0,0,1,1];if(v){let a=J/K/(v.naturalWidth/v.naturalHeight),b=Math.min(1,a),c=Math.min(1,1/a),[d,e]=getComputedStyle(v).objectPosition.split(" ").map(a=>parseFloat(a)/100);N=[(1-b)*(d||0),(1-c)*(e||0),b,c]}c.clearColor(C,C,C,C),c.clear(c.COLOR_BUFFER_BIT),c.uniform2f(f.res,b.clientWidth,b.clientHeight),c.uniform2f(f.pos,L,M),c.uniform2f(f.half,J,K),c.uniform1f(f.corner,Math.min(J,K)*(1-F)),c.uniform1f(f.bend,1===E?0:1-F),c.uniform1f(f.yaw,s),c.uniform1f(f.tilt,t);let O=m((E-.12)/.42);c.uniform1f(f.blend,v?O*O*(3-2*O):0),c.uniform4f(f.crop,N[0],N[1],N[2],N[3]),c.uniform1f(f.dpr,k),c.drawArrays(c.TRIANGLE_STRIP,0,4),1===E?y():w=requestAnimationFrame(z)};return z(o),a.onStart(),!0}({...F.look(a),x:d.left+c.x,y:d.top+c.y,r:c.r,yaw:J[a],tilt:c.tilt??0,href:b,navigate:()=>A.push(b),onStart:()=>{L=a}})};let Z=new ResizeObserver(()=>{M=g.clientWidth,N=g.clientHeight,F?.resize(M,N),W(0)});Z.observe(g),F&&(F.onLoad=Y,g.dataset.gl="on");let $=new IntersectionObserver(([a])=>{cancelAnimationFrame(O),O=0,P=0,a.isIntersecting&&!j&&(O=requestAnimationFrame(X))});$.observe(f);let _=a=>{let b=g.getBoundingClientRect();T={x:a.clientX-b.left,y:a.clientY-b.top},U&&(R+=(U.x-a.clientX)*22e-5,U.x=a.clientX,Math.abs(a.clientX-U.from)>6&&(y.current=!0)),Y()},aa=a=>{U={x:a.clientX,from:a.clientX},y.current=!1},ab=()=>{U=null},ac=()=>{T=null};return g.addEventListener("pointermove",_),g.addEventListener("pointerdown",aa),g.addEventListener("pointerleave",ac),window.addEventListener("pointerup",ab),window.addEventListener("pointercancel",ab),()=>{cancelAnimationFrame(O),Z.disconnect(),$.disconnect(),g.removeEventListener("pointermove",_),g.removeEventListener("pointerdown",aa),g.removeEventListener("pointerleave",ac),window.removeEventListener("pointerup",ab),window.removeEventListener("pointercancel",ab),F?.dispose()}},[a,j,A]);let F=a[D];return(0,b.jsxs)("section",{ref:s,className:j?"relative":"relative h-[460svh]",children:[(0,b.jsx)("h1",{className:"sr-only",children:f.v.title}),(0,b.jsxs)("div",{ref:t,className:"group/stage sticky top-0 h-svh touch-pan-y overflow-hidden bg-paper select-none",children:[(0,b.jsx)("svg",{ref:v,"aria-hidden":!0,className:"absolute inset-0 size-full opacity-0",children:[0,1,2].map(a=>(0,b.jsx)("ellipse",{fill:"none",className:"stroke-silver",strokeWidth:1},a))}),(0,b.jsx)("canvas",{ref:u,"aria-hidden":!0,className:"pointer-events-none absolute inset-0 size-full"}),(0,b.jsx)("ul",{"aria-label":f.v.listLabel,children:a.map((a,d)=>(0,b.jsx)("li",{children:(0,b.jsx)(c.default,{ref:a=>{w.current[d]=a},href:`/works/${a.slug}`,"aria-label":`${a.title}, ${a.category}`,draggable:!1,onPointerEnter:a=>{"mouse"===a.pointerType&&(x.current=d)},onPointerLeave:()=>{x.current=-1},onFocus:()=>{let a;x.current=d,E(d),(a=s.current)&&!j&&a.getBoundingClientRect().top>-(.74*(a.offsetHeight-window.innerHeight))&&window.scrollTo({top:a.offsetTop+(a.offsetHeight-window.innerHeight)*.9,behavior:"instant"})},onBlur:()=>{x.current=-1},onClick:b=>{y.current?b.preventDefault():b.metaKey||b.ctrlKey||b.shiftKey||b.altKey||z.current(d,`/works/${a.slug}`)&&b.preventDefault()},className:"absolute top-0 left-0 rounded-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-ink",children:(0,b.jsx)("span",{className:"block size-full rounded-full group-data-[gl=on]/stage:hidden",style:{background:a.color}})})},a.slug))}),(0,b.jsxs)("div",{className:"pointer-events-none absolute inset-x-5 bottom-5 z-40 flex flex-col gap-5 tablet:flex-row tablet:items-end tablet:justify-between",children:[(0,b.jsx)("div",{className:"grid",children:f.v.beats.map((a,c)=>(0,b.jsx)("p",{"aria-hidden":B!==c,className:`col-start-1 row-start-1 max-w-[11ch] self-end font-display text-[32px] leading-[0.95] font-semibold tracking-compact uppercase transition-[opacity,translate] duration-500 ease-out-expo motion-reduce:transition-none tablet:text-[clamp(28px,5svh,48px)] ${B===c?"opacity-100":c<B?"-translate-y-4 opacity-0":"translate-y-4 opacity-0"}`,children:a},a))}),(0,b.jsxs)("div",{"aria-hidden":!0,className:`transition-opacity duration-500 tablet:text-right ${2===B?"opacity-100":"opacity-0"}`,children:[(0,b.jsx)("p",{className:"font-mono text-xs text-ink/60 uppercase",children:F.category}),(0,b.jsx)("p",{className:"mt-1 font-display text-xl font-semibold tracking-compact uppercase",children:F.title})]})]})]})]})}],10604)},84069,57109,53906,a=>{let b=a=>`/media/od/${a}.webp`;b("roar-hero"),b("malevich"),b("oyvdoma-filters"),b("bonavive"),b("gallery"),b("sauced-product"),b("lotos-laptop"),b("xmaquina"),b("lyudy-laptop"),b("phd"),b("barber-laptop"),b("404"),b("funcity-hero"),a.s(["G",0,{metaTitle:"Slider",title:"Archive slider",hint:"Scroll or drag",listLabel:"Works",close:"Close"},"v",0,{metaTitle:"Orbit",title:"Ideas that grew into projects",beats:["It starts as a small idea","We give it room to grow","Then it finds its own orbit"],listLabel:"Projects in orbit"}],84069);var c=a.i(38036),d=a.i(19013);let e=`
vec2 turn(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c * p.x + s * p.y, c * p.y - s * p.x);
}
// The picture goes around the ball twice; the joints and the poles melt into the brand colour.
float seam(float u, float y) {
  float joint = smoothstep(0.93, 0.995, abs(fract(u) - 0.5) * 2.0);
  return max(joint, smoothstep(0.86, 0.99, abs(y)));
}
// n: surface normal (y down), v: -1..1 across the shape, k: 1 = ball, 0 = flat and unlit.
vec3 light(vec3 c, vec3 n, vec2 v, vec3 color, float k) {
  float rim = pow(1.0 - n.z, 2.2) * k;
  c *= mix(1.0, 0.8 + 0.28 * max(0.0, dot(n, normalize(vec3(-0.45, -0.6, 0.75)))), k);
  c = mix(c, mix(color, vec3(1.0), 0.15), rim * 0.65);
  vec2 h = (v - vec2(-0.36, -0.5)) * mat2(0.83, -0.56, 0.56, 0.83);
  float spec = smoothstep(1.0, 0.1, length(h / vec2(0.34, 0.17)));
  float r = length(v);
  float bounce = smoothstep(0.8, 0.93, r) * smoothstep(1.0, 0.95, r) * smoothstep(0.35, 1.0, dot(normalize(v + 0.0001), vec2(0.6, 0.8)));
  return mix(c, vec3(1.0), (spec * 0.5 + bounce * 0.4) * k);
}`;a.s(["f",0,e],57109);let f=`
attribute vec2 a;
uniform vec2 uRes, uPos, uSize;
varying vec2 v;
void main() {
  v = a;
  vec2 p = (uPos + a * uSize) / uRes * 2.0 - 1.0;
  gl_Position = vec4(p.x, -p.y, 0.0, 1.0);
}`,g=`
precision highp float;
varying vec2 v;
uniform sampler2D uTex;
uniform vec3 uColor;
uniform float uMix, uFar, uFlat, uCorner, uBall, uTexA;
uniform vec2 uHalf;
uniform float uTurns, uYaw, uTilt, uSpan;
${e}
void main() {
  if (uFlat > 0.5) { gl_FragColor = texture2D(uTex, v * 0.5 + 0.5); return; }
  // Rounded box in device pixels; a square box with corner = half is the ball.
  vec2 q = abs(v) * uHalf - (uHalf - uCorner);
  float edge = clamp(uCorner - length(max(q, 0.0)) - min(max(q.x, q.y), 0.0), 0.0, 1.0);
  if (edge <= 0.0) discard;
  float r = min(length(v), 1.0);
  float z = sqrt(max(0.0, 1.0 - r * r));
  vec3 n = vec3(v, z);
  float rim = pow(1.0 - z, 2.2) * uBall;

  // Gel: saturated at the rim, clear in the middle, light gathering opposite the lamp.
  float caustic = smoothstep(0.75, 0.0, distance(v, vec2(0.28, 0.42)));
  vec3 gel = mix(uColor, vec3(1.0), 0.18 + 0.5 * caustic);
  gel = mix(gel, uColor * 0.62, rim * 0.75);
  float gelA = mix(0.7, 0.96, smoothstep(0.1, 0.95, r));

  // Project: the cover wrapped around the front of the ball.
  float wrap = mix(1.0, asin(r) / max(r, 0.001) / 1.5708, uBall);
  vec2 uv = v * wrap * vec2(uHalf.x / uHalf.y / uTexA, 1.0) * 0.5 + 0.5;
  vec2 t = turn(v, uTilt);
  // uTurns: the cover is wrapped all the way around and the ball turns about its own axis.
  if (uTurns > 0.5) uv = vec2(atan(t.x, z) + uYaw, asin(clamp(t.y, -1.0, 1.0))) / (3.14159265 * vec2(uSpan, 1.0)) + 0.5;
  vec3 pic = texture2D(uTex, uv).rgb;
  if (uTurns > 0.5) pic = mix(pic, uColor, seam(uv.x, t.y));
  pic = light(pic, n, v, uColor, uBall);
  // Window-like highlight and a thin bounce light of the gel (light() adds its own to the picture).
  vec2 h = (v - vec2(-0.36, -0.5)) * mat2(0.83, -0.56, 0.56, 0.83);
  float spec = smoothstep(1.0, 0.1, length(h / vec2(0.34, 0.17)));
  float bounce = smoothstep(0.8, 0.93, r) * smoothstep(1.0, 0.95, r) * smoothstep(0.35, 1.0, dot(normalize(v + 0.0001), vec2(0.6, 0.8)));
  gel = mix(gel, vec3(1.0), (spec * 0.85 + bounce * 0.4) * uBall);

  vec3 c = mix(gel, pic, uMix);
  float alpha = max(mix(gelA, 1.0, uMix), spec);

  c = mix(c, vec3(1.0), uFar);
  if (uBall < 0.001) alpha = 1.0;
  gl_FragColor = vec4(c, 1.0) * alpha * edge;
}`,h={cx:101.17,cy:93.6,hole:53,half:104},i=d.m.slice(0,d.m.indexOf("m121.359")).replace("c0 25.476-4.481 32.609-13.442 46.876","q0 25.476-13.442 46.876");a.s(["E",0,function(a,b,{aspect:d=1,size:e=512,trim:j=!1}={}){let k=a.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!k)return null;let l=k.createProgram();for(let[a,b]of[[k.VERTEX_SHADER,f],[k.FRAGMENT_SHADER,g]]){let c=k.createShader(a);if(!c)return null;k.shaderSource(c,b),k.compileShader(c),k.attachShader(l,c)}if(k.linkProgram(l),!k.getProgramParameter(l,k.LINK_STATUS))return null;k.useProgram(l);let m=k.createBuffer();k.bindBuffer(k.ARRAY_BUFFER,m),k.bufferData(k.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),k.STATIC_DRAW);let n=k.getAttribLocation(l,"a");k.enableVertexAttribArray(n),k.vertexAttribPointer(n,2,k.FLOAT,!1,0,0),k.enable(k.BLEND),k.blendFunc(k.ONE,k.ONE_MINUS_SRC_ALPHA),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let o={res:k.getUniformLocation(l,"uRes"),pos:k.getUniformLocation(l,"uPos"),size:k.getUniformLocation(l,"uSize"),color:k.getUniformLocation(l,"uColor"),mix:k.getUniformLocation(l,"uMix"),far:k.getUniformLocation(l,"uFar"),flat:k.getUniformLocation(l,"uFlat"),half:k.getUniformLocation(l,"uHalf"),corner:k.getUniformLocation(l,"uCorner"),ball:k.getUniformLocation(l,"uBall"),texA:k.getUniformLocation(l,"uTexA"),turns:k.getUniformLocation(l,"uTurns"),yaw:k.getUniformLocation(l,"uYaw"),tilt:k.getUniformLocation(l,"uTilt"),span:k.getUniformLocation(l,"uSpan")},p=(a,b)=>{k.bindTexture(k.TEXTURE_2D,a),k.texImage2D(k.TEXTURE_2D,0,k.RGBA,k.RGBA,k.UNSIGNED_BYTE,b),k.generateMipmap(k.TEXTURE_2D),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_MIN_FILTER,k.LINEAR_MIPMAP_LINEAR),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_S,k.REPEAT),k.texParameteri(k.TEXTURE_2D,k.TEXTURE_WRAP_T,k.CLAMP_TO_EDGE)},q=a=>{let b=document.createElement("canvas");return b.width=b.height=a,b},r=!0,s=()=>{},t=k.createTexture(),u=q(1024),v=u.getContext("2d");if(v){let a=512/h.half;v.setTransform(a,0,0,a,512-h.cx*a,512-h.cy*a),v.fill(new Path2D(`${i}z`))}p(t,u);let w=b.map(a=>{let b=k.createTexture(),f=function(a){let b=document.createElement("canvas").getContext("2d");if(!b)return[0,0,0];b.fillStyle=a,b.fillRect(0,0,1,1);let[c,d,e]=b.getImageData(0,0,1,1).data;return[c/255,d/255,e/255]}(a.color),g=q(e),h=g.getContext("2d");h&&(h.fillStyle=a.color,h.fillRect(0,0,e,e)),p(b,g);let i=new Image,l={texture:b,color:f,canvas:g,image:i,span:1};i.onload=()=>{if(!r||!h)return;let a=Math.min(i.naturalWidth,i.naturalHeight*d),c=a/d;if(h.drawImage(i,(i.naturalWidth-a)/2,(i.naturalHeight-c)/2,a,c,0,0,e,e),j){l.span=function(a){let b=document.createElement("canvas");b.width=b.height=64;let c=b.getContext("2d",{willReadFrequently:!0});if(!c)return 1;c.drawImage(a,0,0,64,64);let{data:d}=c.getImageData(0,0,64,64),e=(a,b)=>{for(let c=4;c<60;c++)for(let e=0;e<3;e++)if(Math.abs(d[(64*c+a)*4+e]-d[(2048+b)*4+e])>26)return!1;return!0},f=0;for(;f<16&&e(f,0)&&e(63-f,63);)f++;return 1-2*Math.max(0,f-3)/64}(g);let b=a*l.span;h.drawImage(i,(i.naturalWidth-b)/2,(i.naturalHeight-c)/2,b,c,0,0,e,e)}p(b,g),s()};let m=0,n=()=>{i.src=m<2?(0,c.default)({src:a.src,width:e>512?1080:640})+(m?"?retry":""):a.src};return i.onerror=()=>{m+=1,r&&m<3&&window.setTimeout(n,400*m)},n(),l});return{set onLoad(a){s=a},look(a){let{canvas:b,color:c,span:d}=w[a];return{cover:b,color:c,span:d}},resize(b,c){let d=Math.min(window.devicePixelRatio||1,2);a.width=Math.round(b*d),a.height=Math.round(c*d),k.viewport(0,0,a.width,a.height),k.uniform2f(o.res,b,c)},draw(a,b,c){let e=Math.min(window.devicePixelRatio||1,2),f=a=>{let{texture:b,color:c,span:f}=w[a.index];k.bindTexture(k.TEXTURE_2D,b),k.uniform1f(o.flat,0),k.uniform2f(o.pos,a.x,a.y);let{w:g,h,corner:i,ball:j}=a.card??{w:a.r,h:a.r,corner:a.r,ball:1};k.uniform2f(o.size,g,h),k.uniform2f(o.half,g*e,h*e),k.uniform1f(o.corner,i*e),k.uniform1f(o.ball,j),k.uniform1f(o.texA,d),k.uniform1f(o.turns,+(void 0!==a.yaw)),k.uniform1f(o.yaw,(a.yaw??0)%(Math.PI*f)),k.uniform1f(o.span,f),k.uniform1f(o.tilt,a.tilt??0),k.uniform3f(o.color,...c),k.uniform1f(o.mix,a.mix),k.uniform1f(o.far,a.far),k.drawArrays(k.TRIANGLE_STRIP,0,4)};k.clearColor(0,0,0,0),k.clear(k.COLOR_BUFFER_BIT),a.forEach(f),b&&(k.bindTexture(k.TEXTURE_2D,t),k.uniform1f(o.flat,1),k.uniform2f(o.pos,b.x,b.y),k.uniform2f(o.size,h.half*b.scale,h.half*b.scale),k.drawArrays(k.TRIANGLE_STRIP,0,4)),c.forEach(f)},dispose(){r=!1,w.forEach(a=>k.deleteTexture(a.texture)),k.deleteTexture(t),k.deleteBuffer(m),k.deleteProgram(l)}}},"O",0,h],53906)},79219,a=>{let b="orberys:case-opened";a.s(["K",0,function(a){if(a){document.documentElement.dataset.caseOpening="";return}delete document.documentElement.dataset.caseOpening,window.dispatchEvent(new Event(b))},"U",0,function(a){return"caseOpening"in document.documentElement.dataset?(window.addEventListener(b,a,{once:!0}),()=>window.removeEventListener(b,a)):(a(),()=>{})}])},38036,a=>{a.s(["default",0,function({src:a,width:b}){return a.endsWith(".svg")?a:`/i${a}-${b}.webp`}])}]);})()