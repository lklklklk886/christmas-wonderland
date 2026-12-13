import{g as tt}from"./gsap-DdEiTQuA.js";import{I as Et,M as $,P as st,L as as,S as Rs,T as Ls,W as Hs,a as Pe,A as os,b as ze,C as I,F as Ie,D as Be,H as zs,c as le,d as Is,e as Mt,f as nt,g as Nt,h as Te,V as R,i as Bs,O as Gs,B as Z,j as St,k as q,U as te,l as X,m as $t,n as qt,N as Fs,o as Os,p as Y,R as Ds,q as _s,r as Ws,s as $s,t as qs,u as Us,v as Vs,w as Ns,x as Ys,G as J,y as z,z as bt,E as Tt,J as js,K as ee,Q as Xs,X as Rt,Y as se,Z as rs,_ as Zs,$ as Qs,a0 as ns,a1 as Ft,a2 as ls,a3 as yt,a4 as Ht,a5 as oe,a6 as Ks,a7 as Js,a8 as ti,a9 as ei,aa as Ut,ab as hs,ac as si,ad as ii,ae as cs,af as ai,ag as oi,ah as ri,ai as us,aj as ni,ak as li,al as hi}from"./three-no_Sobdz.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();const ut={treeHeight:11.4,treeRadius:3.95,canopyLayers:10,particleCount:82e3,particleSize:1,particleBrightness:1,particleSpeed:1,treeRotationSpeed:.14,ribbonCount:3,ribbonWidth:1,ribbonSpeed:1,bloomStrength:.38,bloomThreshold:.8,bloomRadius:.56,exposure:1,snowCount:2200,snowSpeed:1,starfieldDensity:1,fireworkFrequency:.6,cameraParallax:.7,audioReactivity:.85},mt={ultra:{particleCount:13e4,ribbonParticleCount:6e3,snowCount:3200,stardustCount:1800,starfieldCount:4500,maxPixelRatio:2,maxPixels:42e5,samples:4,bloomScale:1,decorationDensity:1},high:{particleCount:82e3,ribbonParticleCount:4200,snowCount:2200,stardustCount:1200,starfieldCount:3200,maxPixelRatio:1.75,maxPixels:26e5,samples:0,bloomScale:.8,decorationDensity:1},standard:{particleCount:4e4,ribbonParticleCount:2600,snowCount:1400,stardustCount:800,starfieldCount:2200,maxPixelRatio:1.35,maxPixels:16e5,samples:0,bloomScale:.6,decorationDensity:.78},performance:{particleCount:16e3,ribbonParticleCount:1400,snowCount:700,stardustCount:450,starfieldCount:1200,maxPixelRatio:1,maxPixels:88e4,samples:0,bloomScale:.4,decorationDensity:.55}},xt=-5.1,F={distance:24.6,azimuth:0,polar:1.495,targetY:.25,fov:40},Vt=[{id:"cinematic",nameZh:"电影经典",nameEn:"Cinematic",taglineZh:"均衡璀璨 · 经典比例",taglineEn:"Balanced glow & classic silhouette",swatch:"linear-gradient(135deg, #f3d792, #2ea879)",config:{...ut}},{id:"dreamy",nameZh:"梦幻柔光",nameEn:"Dreamy Glow",taglineZh:"柔和光晕 · 漫天飞雪",taglineEn:"Soft halo & lush snowfall",swatch:"linear-gradient(135deg, #ffe9b8, #7fd4ff)",config:{particleSize:1.15,particleBrightness:1.08,particleSpeed:.78,treeRotationSpeed:.1,ribbonCount:3,ribbonWidth:1.25,ribbonSpeed:.85,bloomStrength:.54,bloomThreshold:.72,bloomRadius:.68,exposure:1.04,snowCount:3e3,snowSpeed:.75,starfieldDensity:1,fireworkFrequency:.4}},{id:"gala",nameZh:"盛典烟火",nameEn:"Festive Gala",taglineZh:"高大繁星 · 烟花盛放",taglineEn:"Grand tree & vibrant fireworks",swatch:"linear-gradient(135deg, #ffce6b, #ff6b7a)",config:{treeHeight:12.4,treeRadius:4.35,canopyLayers:12,particleCount:106e3,particleSize:1.08,particleBrightness:1.14,particleSpeed:1.28,treeRotationSpeed:.22,ribbonCount:3,ribbonWidth:1.2,ribbonSpeed:1.45,bloomStrength:.48,bloomThreshold:.75,bloomRadius:.6,exposure:1.06,snowCount:2400,snowSpeed:1.25,fireworkFrequency:1.3,audioReactivity:1.15}},{id:"zen",nameZh:"静谧极简",nameEn:"Quiet Zen",taglineZh:"克制微光 · 舒缓静观",taglineEn:"Crisp calm light & slow drift",swatch:"linear-gradient(135deg, #d8e7e1, #27594c)",config:{treeHeight:11.2,treeRadius:3.7,canopyLayers:9,particleSize:.9,particleBrightness:.92,particleSpeed:.55,treeRotationSpeed:.06,ribbonCount:1,ribbonWidth:.75,ribbonSpeed:.55,bloomStrength:.24,bloomThreshold:.88,bloomRadius:.48,exposure:.94,snowCount:900,snowSpeed:.55,starfieldDensity:.75,fireworkFrequency:0,cameraParallax:.55}},{id:"eco",nameZh:"轻盈流畅",nameEn:"Mobile Eco",taglineZh:"低耗高帧 · 手机推荐",taglineEn:"Battery-friendly smooth FPS",swatch:"linear-gradient(135deg, #8ef0c0, #23745b)",config:{particleCount:36e3,particleSize:1.12,particleBrightness:1.04,particleSpeed:.9,treeRotationSpeed:.12,ribbonCount:2,ribbonWidth:.95,ribbonSpeed:.95,bloomStrength:.28,bloomThreshold:.85,bloomRadius:.5,exposure:1,snowCount:1e3,snowSpeed:.85,starfieldDensity:.65,fireworkFrequency:.3,cameraParallax:.65}}];function ds(h){return Vt.some(t=>t.id===h)}function ps(h){return Vt.find(t=>t.id===h)??Vt[0]}function ci(h){const t=ps(h);return{...ut,...t.config}}const vt={emerald:{id:"emerald",nameZh:"翡翠圣诞",nameEn:"Emerald Christmas",accentHex:"#e6c57f",accentSecondaryHex:"#2ea879",bgInnerHex:"#041612",bgOuterHex:"#010505",nebulaPrimaryHex:"#0a3329",nebulaSecondaryHex:"#0d2236",nebulaGoldHex:"#3b2e16",treeCoreHex:"#062c1e",treeMidHex:"#12704d",treeOuterHex:"#21976b",treeTipHex:"#ebd197",treeSparkleHex:"#fff3cf",ribbonPrimaryHex:"#ffc157",ribbonSecondaryHex:"#ffe8ac",ornamentGoldHex:"#ffb747",ornamentSilverHex:"#dfe7ee",ornamentAccentHex:"#c50b26",fairyLightHex:"#ffb960",starColorHex:"#ffbe45",starGlowHex:"#ffd880",magicCirclePrimaryHex:"#e8c474",magicCircleSecondaryHex:"#3cb88a",snowTintHex:"#eef7ff",stardustHex:"#f3d48c",fireworkColors:["#f6d383","#3fd69f","#fff2cf","#e87f6f","#89d6ff"],keyLightHex:"#ffebc2",rimLightHex:"#5ee3b8",bloomStrength:.38,bloomThreshold:.8,bloomRadius:.56},frozen:{id:"frozen",nameZh:"冰雪奇境",nameEn:"Frozen Wonderland",accentHex:"#a5e1ff",accentSecondaryHex:"#dceeff",bgInnerHex:"#051526",bgOuterHex:"#01050c",nebulaPrimaryHex:"#0c3052",nebulaSecondaryHex:"#15234a",nebulaGoldHex:"#254c6b",treeCoreHex:"#0d3152",treeMidHex:"#3b7eb0",treeOuterHex:"#9cd6f7",treeTipHex:"#eef8ff",treeSparkleHex:"#ffffff",ribbonPrimaryHex:"#a8e2ff",ribbonSecondaryHex:"#f0faff",ornamentGoldHex:"#d5eeff",ornamentSilverHex:"#f2f9ff",ornamentAccentHex:"#4f9be0",fairyLightHex:"#d6f1ff",starColorHex:"#e0f5ff",starGlowHex:"#9edbff",magicCirclePrimaryHex:"#9bdcff",magicCircleSecondaryHex:"#e3f4ff",snowTintHex:"#f2f9ff",stardustHex:"#bde6ff",fireworkColors:["#a6e1ff","#ffffff","#75b8ff","#c9d7ff","#9ff5ee"],keyLightHex:"#dcf2ff",rimLightHex:"#7ccaff",bloomStrength:.42,bloomThreshold:.78,bloomRadius:.6},romantic:{id:"romantic",nameZh:"浪漫星愿",nameEn:"Romantic Wish",accentHex:"#f4b5c6",accentSecondaryHex:"#f5cfa0",bgInnerHex:"#1a0715",bgOuterHex:"#070208",nebulaPrimaryHex:"#421231",nebulaSecondaryHex:"#261038",nebulaGoldHex:"#4f2a2a",treeCoreHex:"#3b1128",treeMidHex:"#9c3a65",treeOuterHex:"#e88fb0",treeTipHex:"#fce0c5",treeSparkleHex:"#fff0f5",ribbonPrimaryHex:"#f4c09e",ribbonSecondaryHex:"#ffdbe8",ornamentGoldHex:"#ebb89b",ornamentSilverHex:"#f7e4ec",ornamentAccentHex:"#d4487b",fairyLightHex:"#ffe0c7",starColorHex:"#ffd1dc",starGlowHex:"#ffdfbe",magicCirclePrimaryHex:"#f2b0c2",magicCircleSecondaryHex:"#f7d5a8",snowTintHex:"#fff2f7",stardustHex:"#f7c5b8",fireworkColors:["#ffadc7","#ffd6a8","#fff0f7","#e87fb1","#ffe8be"],keyLightHex:"#ffe0d4",rimLightHex:"#f29bc0",bloomStrength:.4,bloomThreshold:.78,bloomRadius:.6},galactic:{id:"galactic",nameZh:"银河幻境",nameEn:"Galactic Fantasy",accentHex:"#b39eff",accentSecondaryHex:"#f5cf86",bgInnerHex:"#0a0b24",bgOuterHex:"#02020a",nebulaPrimaryHex:"#251a5e",nebulaSecondaryHex:"#0d3659",nebulaGoldHex:"#3b2b1d",treeCoreHex:"#19144a",treeMidHex:"#4b3ea8",treeOuterHex:"#8d7ef0",treeTipHex:"#f5d693",treeSparkleHex:"#e8f0ff",ribbonPrimaryHex:"#f2cb7e",ribbonSecondaryHex:"#b8a8ff",ornamentGoldHex:"#ebc77f",ornamentSilverHex:"#d4dcff",ornamentAccentHex:"#6654d9",fairyLightHex:"#d4d8ff",starColorHex:"#f5d896",starGlowHex:"#b29eff",magicCirclePrimaryHex:"#a490ff",magicCircleSecondaryHex:"#f2cd82",snowTintHex:"#e5e9ff",stardustHex:"#f0cf88",fireworkColors:["#a796ff","#f5d082","#64d2ff","#eb94ff","#ffffff"],keyLightHex:"#e6dcff",rimLightHex:"#6bc4ff",bloomStrength:.44,bloomThreshold:.76,bloomRadius:.6},golden:{id:"golden",nameZh:"璀璨金辉",nameEn:"Golden Luxury",accentHex:"#f0cc7c",accentSecondaryHex:"#fff1d1",bgInnerHex:"#100c05",bgOuterHex:"#020202",nebulaPrimaryHex:"#291f0c",nebulaSecondaryHex:"#171208",nebulaGoldHex:"#473414",treeCoreHex:"#3b290e",treeMidHex:"#9c7530",treeOuterHex:"#e3bc6b",treeTipHex:"#fff0c7",treeSparkleHex:"#ffffff",ribbonPrimaryHex:"#f7d582",ribbonSecondaryHex:"#fff5d9",ornamentGoldHex:"#f0c769",ornamentSilverHex:"#f5ead3",ornamentAccentHex:"#b8832c",fairyLightHex:"#ffe9b0",starColorHex:"#fae096",starGlowHex:"#ffefb8",magicCirclePrimaryHex:"#f2ca70",magicCircleSecondaryHex:"#ffeac0",snowTintHex:"#fff8e8",stardustHex:"#f5d280",fireworkColors:["#f7d37c","#fff3cf","#e8a84a","#ffffff","#ffd994"],keyLightHex:"#ffefc7",rimLightHex:"#f0c670",bloomStrength:.4,bloomThreshold:.82,bloomRadius:.55},classic:{id:"classic",nameZh:"经典圣诞",nameEn:"Classic Christmas",accentHex:"#f0c66c",accentSecondaryHex:"#d43342",bgInnerHex:"#0a140d",bgOuterHex:"#030504",nebulaPrimaryHex:"#122e1b",nebulaSecondaryHex:"#2b0e12",nebulaGoldHex:"#3d2c12",treeCoreHex:"#0a3318",treeMidHex:"#176b33",treeOuterHex:"#2c964d",treeTipHex:"#f0ce7f",treeSparkleHex:"#ffe7a8",ribbonPrimaryHex:"#f2c86b",ribbonSecondaryHex:"#ffebb3",ornamentGoldHex:"#ebb954",ornamentSilverHex:"#ebe6dc",ornamentAccentHex:"#c41d2e",fairyLightHex:"#ffd87a",starColorHex:"#f7d174",starGlowHex:"#ffe59c",magicCirclePrimaryHex:"#edb95c",magicCircleSecondaryHex:"#d13646",snowTintHex:"#fffbf0",stardustHex:"#f5cf78",fireworkColors:["#f5c967","#e63946","#46b868","#fff0c2","#ffaa5e"],keyLightHex:"#ffe6b8",rimLightHex:"#f2bc6b",bloomStrength:.38,bloomThreshold:.8,bloomRadius:.55}},he=Object.values(vt);class ui{state={mode:"Loading",shape:"tree",uiHidden:!1,isScattered:!1,autoCycleShapes:!1};listeners=new Set;exitHooks=new Map;get snapshot(){return this.state}get mode(){return this.state.mode}get shape(){return this.state.shape}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}onExitMode(t,e){let s=this.exitHooks.get(t);return s||(s=new Set,this.exitHooks.set(t,s)),s.add(e),()=>s?.delete(e)}transitionTo(t,e){const s={...this.state};if(s.mode!==t){const i=this.exitHooks.get(s.mode);if(i)for(const a of i)a()}this.state={...this.state,...e,mode:t};for(const i of this.listeners)i(this.state,s)}update(t){const e={...this.state};this.state={...this.state,...t};for(const s of this.listeners)s(this.state,e)}}class di{items=new Set;track(t){return this.items.add(t),t}trackObject3D(t){t.traverse(e=>{if(e instanceof Et&&this.track(e),e instanceof $||e instanceof st||e instanceof as||e instanceof Rs){e.geometry&&this.items.add(e.geometry);const s=Array.isArray(e.material)?e.material:[e.material];for(const i of s)i&&(this.items.add(i),this.trackMaterialTextures(i))}})}trackMaterialTextures(t){const e=t;for(const s of Object.values(e))s instanceof Ls&&this.items.add(s)}disposeOne(t){t&&(t.dispose(),this.items.delete(t))}disposeAll(){for(const t of this.items)try{t.dispose()}catch{}this.items.clear()}get count(){return this.items.size}}const pi={tree:0,stardust:0,heart:9.2,snowflake:10.6,gift:8.6,galaxy:15.8,sphere:13.7,text:11.7};function ce(h,t=0,e=0){const s=h==="heart"||h==="snowflake"||h==="galaxy",i=t-e;return{span:pi[h],tree:+(h==="tree"),lettering:+(h==="text"),heartbeat:+(h==="heart"),yaw:s?Math.atan2(Math.sin(i),Math.cos(i)):0,sway:s?1:0,spin:h==="snowflake"?1:0}}function mi(h,t){if(h<=0||t<=0)return 1;const e=2*F.distance/t;return Math.min(1,e*.88/h)}const B=Math.PI*2,gt=Math.PI*(3-Math.sqrt(5));function V(h){let t=h>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function K(h,t,e){return h<t?t:h>e?e:h}function rt(h,t,e){return h+(t-h)*e}function gi(h,t,e){const s=K((e-h)/(t-h),0,1);return s*s*(3-2*s)}function Q(h,t,e,s){return rt(h,t,1-Math.exp(-e*s))}function _(h){const t=Math.max(1e-7,h()),e=h();return Math.sqrt(-2*Math.log(t))*Math.cos(B*e)}function ue(h){return h<=.04045?h/12.92:Math.pow((h+.055)/1.055,2.4)}function ms(h){const t=h.replace("#",""),e=parseInt(t,16),s=(e>>16&255)/255,i=(e>>8&255)/255,a=(e&255)/255;return[s,i,a]}function O(h){const[t,e,s]=ms(h);return[ue(t),ue(e),ue(s)]}function W(h,t,e){return[rt(h[0],t[0],e),rt(h[1],t[1],e),rt(h[2],t[2],e)]}function gs(h,t){return t*Math.pow(1-K(h,0,1),.93)*(1.035+.025*Math.sin(h*B))}function fi(h,t,e,s=0){const i=K((h-.065)/.935,0,1),a=Math.floor(i*e),r=a*gt,o=Math.round(rt(18,7,a/e)),l=.93+.045*Math.cos((s-r)*o);return Math.max(.06,gs(i,t)*l*(1-.1*(i*e-a)))}function Bt(h,t,e,s=.95){const i=K(h,.03,.96),a=fi(i,e.baseRadius,e.layers,t)*s;return{x:Math.cos(t)*a,y:e.baseY+i*e.height,z:Math.sin(t)*a,radius:a}}function fs(h,t,e){const s=V(241212),i=[],a=(h-1.02)/e;for(let r=0;r<e;r++){const o=r/e,l=Math.round(rt(18,7,o));for(let c=0;c<l;c++){const n=B*(c+s()*.24)/l+r*gt,u=gs(o,t)*(.92+s()*.15);i.push({x:Math.cos(n),z:Math.sin(n),length:u,width:u*Math.PI/l*1.28,tipY:xt+1.05+a*(r+(s()-.5)*.34),drop:a*(1.02+s()*.36),bend:(s()-.5)*.34})}}return i}function vs(h,t){return h.tipY+h.drop*(1-t)*(1-1.27*t)}function ys(h){const{count:t,height:e,baseRadius:s,layers:i,theme:a,seed:r=20261225}=h,o=V(r),l=new Float32Array(t*3),c=new Float32Array(t*3),n=new Float32Array(t),u=new Float32Array(t),d=O(a.treeCoreHex),p=O(a.treeMidHex),m=O(a.treeOuterHex),g=O(a.treeTipHex),v=O(a.treeSparkleHex),f=fs(e,s,i),b=Math.ceil(t*.003);for(let y=0;y<t;y++){const M=y*3;if(y<b){const G=y/b;l[M]=Math.cos(y*gt)*G*.14,l[M+1]=xt+e-G*.92,l[M+2]=Math.sin(y*gt)*G*.14,c.set(W(g,m,G),M),n[y]=.72+G*.4,u[y]=.68;continue}const A=f[Math.floor(o()*f.length)],T=o(),C=T>.972,w=T>.89,x=w?.62+o()*.41:Math.pow(o(),.44),S=(o()-.5)*2,k=A.width*S*(.24+.85*Math.sin(x*Math.PI))+A.bend*x*(1-x),E=A.length*x,P=vs(A,x)+(.13+.055*A.width)*_(o)+Math.abs(S)*.12+(w?.135:.025);l[M]=E*A.x-k*A.z,l[M+1]=Math.min(xt+e,P),l[M+2]=E*A.z+k*A.x;let H=x<.68?W(d,p,x/.68):W(p,m,(x-.68)/.32);w&&(H=W(m,g,.08+o()**2*.8)),C&&(H=W(g,v,o()));const L=(C?2.1:w?.96:.68)*(.66+.5*o());c[M]=H[0]*L,c[M+1]=H[1]*L,c[M+2]=H[2]*L,n[y]=C?1.1+o()*1.65:.62+o()*.74,u[y]=C?.99:w?.83:.14+x*.54}return{positions:l,colors:c,sizes:n,layers:u}}function vi(h,t,e=14022026){const s=V(e),i=new Float32Array(h*3),a=new Float32Array(h*3),r=new Float32Array(h),o=new Float32Array(h),l=O("#7a1238"),c=O("#e85d8a"),n=O(t.accentHex),u=O("#fff0f5"),d=.255,p=.75;for(let m=0;m<h;m++){const g=s()*B,v=Math.sin(g),f=16*v*v*v,b=13*Math.cos(g)-5*Math.cos(2*g)-2*Math.cos(3*g)-Math.cos(4*g),y=s()<.74,M=y?.82+Math.pow(s(),.45)*.2:Math.pow(s(),.65)*.84,A=Math.sqrt(Math.max(0,1-M*M*.92)),T=s()<.5?1:-1,C=(6.8*A+.45)*(y?.85+s()*.22:s()),w=f*M*d+_(s)*.045,x=b*M*d+p+_(s)*.045,S=T*C*d+_(s)*.045,k=s()<.045;let E,P,H;k?(E=W(n,u,s()*.7),P=1.25+s()*.55,H=.98,r[m]=1.25+s()*1.15):M>.88?(E=W(c,n,(M-.88)/.12*.65),P=.72+s()*.3,H=.78+s()*.12,r[m]=.78+s()*.68):(E=W(l,c,M*.95),P=.58+M*.42,H=.24+M*.48,r[m]=.68+s()*.65),i[m*3]=w,i[m*3+1]=x,i[m*3+2]=S,a[m*3]=E[0]*P,a[m*3+1]=E[1]*P,a[m*3+2]=E[2]*P,o[m]=H}return{positions:i,colors:a,sizes:r,layers:o}}function yi(h,t,e=42001225){const s=V(e),i=new Float32Array(h*3),a=new Float32Array(h*3),r=new Float32Array(h),o=new Float32Array(h),l=O("#ffe9b8"),c=O(t.accentHex),n=O("#6b8cff"),u=O("#6d45c7"),d=O(t.treeOuterHex),p=4,m=7.4,g=.72,v=-.22,f=Math.cos(g),b=Math.sin(g),y=Math.cos(v),M=Math.sin(v),A=Math.floor(h*.16);for(let T=0;T<h;T++){let C,w,x,S,k,E;if(T<A){const D=Math.pow(s(),1.8)*1.65,U=s()*B,j=Math.acos(2*s()-1);C=D*Math.sin(j)*Math.cos(U),w=D*Math.cos(j)*.42,x=D*Math.sin(j)*Math.sin(U),S=W(l,c,Math.min(1,D/1.5)),k=.85+(1-D/1.65)*.55,E=D<.7?.65:.45,r[T]=.72+s()*.75}else{const D=T%p,U=Math.pow(s(),.78),j=.65+U*(m-.65),et=j*.86,lt=D/p*B+et,it=_(s)*(.16+U*.28),at=_(s)*(.18+U*.42),Le=lt+it,He=Math.max(.25,j+at);if(C=Math.cos(Le)*He,x=Math.sin(Le)*He,w=_(s)*(.34*Math.exp(-U*1.45)+.08),s()<.04)S=W(l,n,s()*.55),k=1.2+s()*.6,E=.98,r[T]=1.25+s()*1.2;else{const Es=W(c,n,Math.min(1,U*1.25));S=W(Es,s()<.35?d:u,Math.max(0,(U-.45)/.55)),k=.55+(1-U*.45)*.5,E=.32+(1-U)*.45,r[T]=.65+s()*.78}}const P=w*f-x*b,H=w*b+x*f,L=C*y-P*M,G=C*M+P*y;i[T*3]=L,i[T*3+1]=G+.5,i[T*3+2]=H,a[T*3]=S[0]*k,a[T*3+1]=S[1]*k,a[T*3+2]=S[2]*k,o[T]=E}return{positions:i,colors:a,sizes:r,layers:o}}function wi(h,t,e=77771225){const s=V(e),i=new Float32Array(h*3),a=new Float32Array(h*3),r=new Float32Array(h),o=new Float32Array(h),l=O(t.treeOuterHex),c=O(t.nebulaSecondaryHex),n=O(t.accentHex),u=O(t.treeSparkleHex);for(let d=0;d<h;d++){const p=s();let m,g,v;if(p<.55){const M=d%5,A=(s()-.5)*18,T=M*1.25,C=A,w=Math.sin(A*.34+T)*3.6+Math.cos(M*2.1)*1.8,x=Math.cos(A*.28+T*1.4)*5.2;m=C+_(s)*1.15,g=w+_(s)*.95,v=x+_(s)*1.25}else{const M=2.2+Math.pow(s(),.58)*11.5,A=s()*B,T=s()*2-1,C=Math.sqrt(Math.max(0,1-T*T));m=M*C*Math.cos(A),g=M*T*.72+.4,v=M*C*Math.sin(A)}const f=s()<.06;let b,y;f?(b=W(n,u,s()*.65),y=1.15+s()*.6,r[d]=1.25+s()*1.25,o[d]=.98):(b=s()<.45?W(l,n,s()*.55):W(c,n,.35+s()*.5),y=.55+s()*.48,r[d]=.65+s()*.85,o[d]=.32+s()*.48),i[d*3]=m,i[d*3+1]=g,i[d*3+2]=v,a[d*3]=b[0]*y,a[d*3+1]=b[1]*y,a[d*3+2]=b[2]*y}return{positions:i,colors:a,sizes:r,layers:o}}function bi(h,t,e=66601225){const s=V(e),i=new Float32Array(h*3),a=new Float32Array(h*3),r=new Float32Array(h),o=new Float32Array(h),l=O("#2c6fa8"),c=O("#9fdcff"),n=O("#eef8ff"),u=O(t.accentHex),d=5.4,p=.55;for(let m=0;m<h;m++){const g=m%6,v=g/6*B+Math.PI/6,f=Math.cos(v),b=Math.sin(v),y=s();let M=0,A=0,T=0,C=!1;if(y<.16){const P=s(),H=(g+1)/6*B+Math.PI/6,L=s()<.65?1.35:.72,G=f*L,D=b*L,U=Math.cos(H)*L,j=Math.sin(H)*L,et=G+(U-G)*P+_(s)*.05,lt=D+(j-D)*P+_(s)*.05;T=(s()-.5)*.42,i[m*3]=et,i[m*3+1]=lt+p,i[m*3+2]=T;const it=W(c,n,.5+s()*.5),at=.75+s()*.35;a[m*3]=it[0]*at,a[m*3+1]=it[1]*at,a[m*3+2]=it[2]*at,r[m]=.78+s()*.62,o[m]=.72;continue}else if(y<.44){M=.35+s()*(d-.35);const P=.15*(1-M/(d*1.25));A=_(s)*P,T=_(s)*(.28*(1-M/(d*1.15))+.06),C=M>d*.85}else if(y<.82){const P=[1.85,3.05,4.15],H=[1.85,1.48,.92],L=Math.floor(s()*P.length),G=s()<.5?1:-1,D=s()*H[L];M=P[L]+D*.5,A=G*D*.8660254+_(s)*.055,T=_(s)*.16,C=D>H[L]*.78}else{const P=s()<.5?1:-1,H=2+s()*1.2,L=.55*s(),G=s()<.5?1:-1;M=H+.65+L*(G>0?1:.5),A=P*(.9+L*(G>0?0:.866))+_(s)*.04,T=_(s)*.12,C=!0}const w=M*f-A*b,x=M*b+A*f,S=s()<.04;let k,E;if(S)k=W(n,u,s()*.35),E=1.25+s()*.55,r[m]=1.2+s()*1.1,o[m]=.98;else if(C)k=W(c,n,.55+s()*.45),E=.82+s()*.28,r[m]=.78+s()*.62,o[m]=.82;else{const P=Math.min(1,Math.hypot(w,x)/d);k=W(l,c,.35+P*.65),E=.64+s()*.3,r[m]=.7+s()*.6,o[m]=.45+P*.3}i[m*3]=w,i[m*3+1]=x+p,i[m*3+2]=T,a[m*3]=k[0]*E,a[m*3+1]=k[1]*E,a[m*3+2]=k[2]*E}return{positions:i,colors:a,sizes:r,layers:o}}function Si(h,t,e=25122026){const s=V(e),i=new Float32Array(h*3),a=new Float32Array(h*3),r=new Float32Array(h),o=new Float32Array(h),l=O(t.ornamentAccentHex),c=O(t.treeOuterHex),n=O(t.ribbonPrimaryHex),u=O(t.ribbonSecondaryHex),d=2.75,p=2.45,m=0,g=.56,v=Math.floor(h*.68),f=Math.floor(h*.14),b=h-v-f;let y=0;for(let w=0;w<v;w++,y++){const x=w%6,S=(s()*2-1)*d,k=(s()*2-1)*p,E=(s()*2-1)*d;let P=0,H=0,L=0,G=!1,D=!1;x===0?(P=S,H=k,L=d,G=Math.abs(P)<g,D=Math.abs(P)>d-.14||Math.abs(H)>p-.14):x===1?(P=S,H=k,L=-d,G=Math.abs(P)<g,D=Math.abs(P)>d-.14||Math.abs(H)>p-.14):x===2?(P=d,H=k,L=S,G=Math.abs(L)<g,D=Math.abs(L)>d-.14||Math.abs(H)>p-.14):x===3?(P=-d,H=k,L=S,G=Math.abs(L)<g,D=Math.abs(L)>d-.14||Math.abs(H)>p-.14):x===4?(P=S,H=p,L=E,G=Math.abs(P)<g||Math.abs(L)<g,D=Math.abs(P)>d-.14||Math.abs(L)>d-.14):(P=S,H=-p,L=E,G=Math.abs(P)<g||Math.abs(L)<g,D=Math.abs(P)>d-.14||Math.abs(L)>d-.14);const U=.04;if(i[y*3]=P+_(s)*U,i[y*3+1]=H+m+_(s)*U,i[y*3+2]=L+_(s)*U,G){const j=W(n,u,s()*.55),et=.92+s()*.45;a[y*3]=j[0]*et,a[y*3+1]=j[1]*et,a[y*3+2]=j[2]*et,r[y]=.86+s()*.72,o[y]=s()<.1?.98:.85}else{const j=D?W(c,n,.48):W(l,c,.35+s()*.35),et=D?.85:.58+s()*.32;a[y*3]=j[0]*et,a[y*3+1]=j[1]*et,a[y*3+2]=j[2]*et,r[y]=.72+s()*.62,o[y]=D?.72:.42}}const M=d+.22,A=p-.48,T=p+.18;for(let w=0;w<f;w++,y++){const x=w%4,S=(s()*2-1)*M,k=A+s()*(T-A);let E=0,P=0;x===0?(E=S,P=M):x===1?(E=S,P=-M):x===2?(E=M,P=S):(E=-M,P=S);const H=Math.abs(S)<g,L=H?W(n,u,.45):W(l,n,.25),G=H?1.05:.68;i[y*3]=E+_(s)*.03,i[y*3+1]=k+m,i[y*3+2]=P+_(s)*.03,a[y*3]=L[0]*G,a[y*3+1]=L[1]*G,a[y*3+2]=L[2]*G,r[y]=.8+s()*.6,o[y]=H?.88:.55}const C=T+.05;for(let w=0;w<b;w++,y++){const S=w%4/4*B+Math.PI/4,k=s()*B,E=1.42*Math.pow(Math.sin(k*.5),.72),P=Math.sin(k)*E,H=Math.abs(Math.sin(k))*1.15+Math.cos(k)*.22,L=(s()-.5)*.42,G=Math.cos(S),D=Math.sin(S),U=G*P-D*L,j=D*P+G*L,et=C+Math.max(0,H),lt=s()<.08,it=W(n,u,lt?.85:.35+s()*.45),at=lt?1.35+s()*.5:.95+s()*.35;i[y*3]=U+_(s)*.03,i[y*3+1]=et+m+_(s)*.03,i[y*3+2]=j+_(s)*.03,a[y*3]=it[0]*at,a[y*3+1]=it[1]*at,a[y*3+2]=it[2]*at,r[y]=lt?1.25+s()*1:.85+s()*.65,o[y]=lt?.98:.86}return{positions:i,colors:a,sizes:r,layers:o}}const xi=["Merry Christmas","Happy New Year","圣诞快乐","愿你所愿皆如愿"];function Mi(h,t,e,s=20260101){const i=V(s),a=new Float32Array(h*3),r=new Float32Array(h*3),o=new Float32Array(h),l=new Float32Array(h),c=O(e.ribbonPrimaryHex),n=O(e.treeSparkleHex),u=O(e.treeOuterHex),d=t.trim()||"Merry Christmas",p=Ci(d),m=.65,g=Math.floor(h*.08),v=h-g;if(p.length===0){for(let f=0;f<h;f++){const b=f/h*Math.PI*2;a[f*3]=Math.cos(b)*4.5,a[f*3+1]=Math.sin(b)*1.4+m,a[f*3+2]=_(i)*.25,r[f*3]=c[0],r[f*3+1]=c[1],r[f*3+2]=c[2],o[f]=.85,l[f]=.78}return{positions:a,colors:r,sizes:o,layers:l}}for(let f=0;f<v;f++){const b=p[Math.floor(i()*p.length)],y=b.x+_(i)*.012,M=b.y+m+_(i)*.012,A=_(i)*.105,T=i()<.045,C=Math.min(1,Math.max(0,(b.y+2.2)/4.4)),w=T?W(c,n,.75):W(c,n,.25+C*.55),x=T?1.32+i()*.48:.76+b.alpha*.32;a[f*3]=y,a[f*3+1]=M,a[f*3+2]=A,r[f*3]=w[0]*x,r[f*3+1]=w[1]*x,r[f*3+2]=w[2]*x,o[f]=T?1.2+i()*1:.74+i()*.52,l[f]=T?.98:.76}for(let f=v;f<h;f++){const b=i()*Math.PI*2,y=5.4+i()*3.8,M=2.4+i()*2.4;a[f*3]=Math.cos(b)*y,a[f*3+1]=Math.sin(b)*M+m,a[f*3+2]=_(i)*2.2;const A=W(u,c,.5+i()*.5),T=.65+i()*.45;r[f*3]=A[0]*T,r[f*3+1]=A[1]*T,r[f*3+2]=A[2]*T,o[f]=.7+i()*.85,l[f]=i()<.15?.97:.58}return{positions:a,colors:r,sizes:o,layers:l}}function Ci(h){if(typeof document>"u")return[];const t=document.createElement("canvas"),e=1024,s=420;t.width=e,t.height=s;const i=t.getContext("2d");if(!i)return[];i.clearRect(0,0,e,s),i.fillStyle="#ffffff",i.textAlign="center",i.textBaseline="middle";const a=Ti(h),r=Math.max(...a.map(w=>Pi(w))),o=Math.max(48,Math.min(132,Math.floor(820/Math.max(4,r*.82)))),c=/[\u4e00-\u9fff]/.test(h)?'"Songti SC", "Noto Serif SC", "PingFang SC", "Microsoft YaHei", serif':'"Cinzel", "Playfair Display", Georgia, serif';i.font=`600 ${o}px ${c}`;const n=o*1.24,u=s/2-(a.length-1)*n/2;a.forEach((w,x)=>{i.fillText(w,e/2,u+x*n,e-80)});const d=i.getImageData(0,0,e,s).data,p=[];let m=e,g=0,v=s,f=0;const b=2;for(let w=0;w<s;w+=b)for(let x=0;x<e;x+=b){const S=d[(w*e+x)*4+3]/255;S>.28&&(x<m&&(m=x),x>g&&(g=x),w<v&&(v=w),w>f&&(f=w),p.push({x,y:w,alpha:S}))}if(p.length===0)return p;const y=Math.max(1,g-m),M=Math.max(1,f-v),A=(m+g)*.5,T=(v+f)*.5,C=Math.min(11.4/y,4.8/M);return p.map(w=>({x:(w.x-A)*C,y:-(w.y-T)*C,alpha:w.alpha}))}function Pi(h){let t=0;for(const e of h)t+=/[\u4e00-\u9fff]/.test(e)?1.65:1;return t}function Ti(h){if(h.includes(`
`))return h.split(`
`).map(a=>a.trim()).filter(Boolean).slice(0,3);const t=h.split(/(?<=[，。！？、])/).filter(Boolean);if(t.length>1&&t.length<=3&&t.every(a=>a.length<=9))return t;const e=h.split(/\s+/).filter(Boolean);if(e.length>=2&&h.length>10){const a=Math.ceil(e.length/2);return[e.slice(0,a).join(" "),e.slice(a).join(" ")]}const s=Array.from(h),i=/[\u4e00-\u9fff]/.test(h)?7:12;if(s.length>i){const a=Math.min(3,Math.ceil(s.length/i)),r=Math.ceil(s.length/a);return Array.from({length:a},(o,l)=>s.slice(l*r,(l+1)*r).join(""))}return[h]}function Ai(h,t,e=36001225){const s=V(e),i=new Float32Array(h*3),a=new Float32Array(h*3),r=new Float32Array(h),o=new Float32Array(h),l=O(t.treeMidHex),c=O(t.treeOuterHex),n=O(t.ribbonPrimaryHex),u=O(t.ribbonSecondaryHex),d=4.25,p=.55,m=Math.floor(h*.56),g=Math.floor(h*.24),v=h-m-g;let f=0;const b=11,y=16;for(let C=0;C<m;C++,f++){let w,x;C%2===0?(w=(Math.floor(C/2)%b+1)/(b+1)*Math.PI+_(s)*.015,x=s()*B):(x=Math.floor(C/2)%y/y*B+_(s)*.015,w=Math.acos(2*s()-1));const S=d+_(s)*.04,k=S*Math.sin(w)*Math.cos(x),E=S*Math.cos(w)+p,P=S*Math.sin(w)*Math.sin(x),H=Math.abs(w-Math.PI*.5)<.16,L=s()<.045,G=H||L?W(n,u,s()*.65):W(c,n,.32),D=L?1.3:H?.98:.72+s()*.25;i[f*3]=k,i[f*3+1]=E,i[f*3+2]=P,a[f*3]=G[0]*D,a[f*3+1]=G[1]*D,a[f*3+2]=G[2]*D,r[f]=L?1.2+s()*1:.78+s()*.58,o[f]=L?.98:H?.86:.66}for(let C=0;C<g;C++,f++){const w=d*(.68+Math.pow(s(),.45)*.3),x=s()*B,S=s()*2-1,k=Math.sqrt(Math.max(0,1-S*S));i[f*3]=w*k*Math.cos(x),i[f*3+1]=w*S+p,i[f*3+2]=w*k*Math.sin(x);const E=W(l,c,s()),P=.5+s()*.34;a[f*3]=E[0]*P,a[f*3+1]=E[1]*P,a[f*3+2]=E[2]*P,r[f]=.68+s()*.55,o[f]=.38}const M=.42,A=Math.cos(M),T=Math.sin(M);for(let C=0;C<v;C++,f++){const w=C%2,x=(w===0?5.65:6.45)+_(s)*(w===0?.24:.14),S=s()*B,k=Math.cos(S)*x,E=Math.sin(S)*x,P=_(s)*.08,H=P*A-E*T,L=P*T+E*A,G=s()<.06,D=W(n,u,G?.8:s()*.55),U=G?1.32:.88+s()*.32;i[f*3]=k,i[f*3+1]=H+p,i[f*3+2]=L,a[f*3]=D[0]*U,a[f*3+1]=D[1]*U,a[f*3+2]=D[2]*U,r[f]=G?1.25+s()*1:.76+s()*.62,o[f]=G?.98:.84}return{positions:i,colors:a,sizes:r,layers:o}}const zt=["tree","heart","galaxy","stardust","snowflake","gift","text","sphere"],Yt={tree:{zh:"圣诞树",en:"Tree"},heart:{zh:"浪漫爱心",en:"Heart"},galaxy:{zh:"银河星系",en:"Galaxy"},stardust:{zh:"星尘宇宙",en:"Stardust"},snowflake:{zh:"冰晶雪花",en:"Snowflake"},gift:{zh:"圣诞礼物",en:"Gift Box"},text:{zh:"祝福文字",en:"Blessing"},sphere:{zh:"星辰球体",en:"Sphere"}},ki={tree:"spiral",heart:"wave",galaxy:"spiral",stardust:"explode",snowflake:"wave",gift:"drift",text:"drift",sphere:"spiral"};class Ei{constructor(t,e,s,i){this.viewYaw=i,this.treeScene=t,this.theme=e,this.metrics={...s}}treeScene;theme;metrics;blessingText="Merry Christmas";currentShape="tree";isScattered=!1;morphTween=null;accessoryTween=null;scatterTween=null;expandTween=null;framingTween=null;framing=ce("tree");swayTime=0;projectionX=1;restingBrightness=null;autoCycleEnabled=!1;autoCycleElapsed=0;autoCycleInterval=7.5;cache=new Map;accessoryState={factor:1};onShapeChanged;onGiftBurst;get shape(){return this.currentShape}get scattered(){return this.isScattered}get autoCycling(){return this.autoCycleEnabled}get currentText(){return this.blessingText}setTheme(t,e=!0){if(this.theme=t,this.cache.clear(),e){const s=this.getOrGenerateShape(this.currentShape);this.treeScene.particleSystem.updateColorsOnly(s.colors)}}updateTreeMetrics(t){if(this.metrics={...t},this.cache.delete("tree"),this.treeScene.branches.grow(this.metrics),this.currentShape==="tree"){const e=this.getOrGenerateShape("tree");this.treeScene.particleSystem.replaceImmediate(e)}}setBlessingText(t,e=!0){this.blessingText=t.trim()||"Merry Christmas",this.cache.delete("text"),e&&this.morphTo("text","drift",1.65)}setAutoCycle(t){this.autoCycleEnabled=t,this.autoCycleElapsed=0}getOrGenerateShape(t){const e=t,s=this.cache.get(e);if(s&&s.sizes.length===this.treeScene.particleSystem.count)return s;const i=this.treeScene.particleSystem.count;let a;switch(t){case"tree":a=ys({count:i,height:this.metrics.height,baseRadius:this.metrics.baseRadius,layers:this.metrics.layers,theme:this.theme});break;case"heart":a=vi(i,this.theme);break;case"galaxy":a=yi(i,this.theme);break;case"stardust":a=wi(i,this.theme);break;case"snowflake":a=bi(i,this.theme);break;case"gift":a=Si(i,this.theme);break;case"text":a=Mi(i,this.blessingText,this.theme);break;case"sphere":a=Ai(i,this.theme);break}return this.cache.set(e,a),a}morphTo(t,e=ki[t],s=2.15,i){this.morphTween?.kill(),this.framingTween?.kill(),this.restoreExpansion(),this.isScattered&&this.setScattered(!1,1.35),this.accessoryTween?.kill();const a=this.getOrGenerateShape(t),r=this.treeScene.particleSystem;r.setTargetShape(a,e),this.currentShape=t,this.onShapeChanged?.(t),this.framingTween=tt.to(this.framing,{...ce(t,this.viewYaw(),this.treeScene.treeRoot.rotation.y),duration:s*.92,ease:"power2.inOut",onUpdate:()=>this.updateFraming()});const o=t==="tree"?1:0;this.accessoryTween=tt.to(this.accessoryState,{factor:o,duration:t==="tree"?s*.72:s*.42,delay:t==="tree"?s*.35:0,ease:"power2.inOut",onUpdate:()=>this.applyAccessoryVisibility(this.accessoryState.factor)}),this.morphTween=tt.to(r.material.uniforms.uMorphProgress,{value:1,duration:s,ease:"power2.inOut",onComplete:()=>{r.bakeCurrentIntoStart(),t==="gift"&&this.onGiftBurst?.(),i?.()}})}snapTo(t){this.morphTween?.kill(),this.accessoryTween?.kill(),this.scatterTween?.kill(),this.framingTween?.kill(),this.restoreExpansion(),Object.assign(this.framing,ce(t,this.viewYaw(),this.treeScene.treeRoot.rotation.y)),this.updateFraming();const e=this.getOrGenerateShape(t),s=this.treeScene.particleSystem;s.replaceImmediate(e),s.material.uniforms.uScatter.value=0,s.material.uniforms.uExpand.value=1,this.currentShape=t,this.isScattered=!1,this.syncTreeAccessoryState(t==="tree"?1:0),this.onShapeChanged?.(t)}updateFraming(t=this.projectionX){this.projectionX=t;const{span:e,tree:s,lettering:i,heartbeat:a}=this.framing,r=mi(e,t),{particleSystem:o,treeRoot:l}=this.treeScene,c=s+(1-s)*r/l.scale.x,n=s+(1-s)*r/l.scale.y;o.points.scale.set(c,n,c),o.material.uniforms.uHeartbeat.value=a,o.material.uniforms.uText.value=i,o.material.uniforms.uTextScale.value=r}restoreExpansion(){this.expandTween?.kill();const{uniforms:t}=this.treeScene.particleSystem.material;t.uExpand.value=1,this.restingBrightness!==null&&(t.uBrightness.value=this.restingBrightness,this.restingBrightness=null)}triggerGiftOpenBurst(){if(this.currentShape!=="gift")return;const t=this.treeScene.particleSystem;this.restoreExpansion();const e=tt.timeline();this.expandTween=e,e.to(t.material.uniforms.uExpand,{value:1.38,duration:.45,ease:"power3.out"}).to(t.material.uniforms.uExpand,{value:1,duration:1.15,ease:"elastic.out(1, 0.5)"}),this.onGiftBurst?.()}setScattered(t,e=1.65){this.isScattered=t,this.scatterTween?.kill();const s=this.treeScene.particleSystem;this.scatterTween=tt.to(s.material.uniforms.uScatter,{value:t?1:0,duration:e,ease:t?"power2.out":"power3.inOut"}),this.currentShape==="tree"&&(this.accessoryTween?.kill(),this.accessoryTween=tt.to(this.accessoryState,{factor:t?0:1,duration:t?.65:1.1,delay:t?0:.35,ease:"power2.inOut",onUpdate:()=>this.applyAccessoryVisibility(this.accessoryState.factor)}))}setExpandFactor(t,e=.25){this.restingBrightness!==null&&this.restoreExpansion(),this.expandTween?.kill(),this.expandTween=tt.to(this.treeScene.particleSystem.material.uniforms.uExpand,{value:Math.max(.35,Math.min(2.4,t)),duration:e,ease:"power2.out"})}triggerCompressAndRestore(){const t=this.treeScene.particleSystem;this.restoreExpansion();const e=tt.timeline();this.expandTween=e;const s=t.material.uniforms.uBrightness.value;this.restingBrightness=s,e.to(t.material.uniforms.uExpand,{value:.22,duration:.72,ease:"power3.in"}).to(t.material.uniforms.uBrightness,{value:1.85,duration:.35},"<0.3").to(t.material.uniforms.uExpand,{value:1,duration:1.1,ease:"elastic.out(1, 0.6)"}).to(t.material.uniforms.uBrightness,{value:s,duration:.9},"<").call(()=>{this.restingBrightness=null})}applyAccessoryVisibility(t){this.treeScene.spiralRibbon.setOpacity(t),this.treeScene.decorations.setVisibility(t),this.treeScene.starTopper.setVisibility(t),this.treeScene.setShadowCoreVisibility(t),this.treeScene.magicCircle.setIntensity(.35+t*.65)}syncTreeAccessoryState(t){this.accessoryState.factor=t,this.applyAccessoryVisibility(t)}update(t,e=!1){const{yaw:s,sway:i,spin:a}=this.framing,r=e?0:this.treeScene.autoRotateSpeed;this.swayTime+=t,this.treeScene.autoRotateEnabled=!e&&this.currentShape!=="text"&&i===0;const{rotation:o}=this.treeScene.particleSystem.points;if(i||o.y||o.z){const l=i*Math.sin(this.swayTime*.52)*Math.min(.32,r*1.3),c=a*Math.sin(this.swayTime*.38)*Math.min(.44,r*2.3);o.set(0,s+l,c,"YXZ")}if(this.autoCycleEnabled&&(this.autoCycleElapsed+=t,this.autoCycleElapsed>=this.autoCycleInterval)){this.autoCycleElapsed=0;const l=zt.indexOf(this.currentShape),c=zt[(l+1)%zt.length];this.morphTo(c)}}dispose(){this.morphTween?.kill(),this.accessoryTween?.kill(),this.scatterTween?.kill(),this.framingTween?.kill(),this.expandTween?.kill(),this.cache.clear()}}const ws=new Set(Object.keys(vt)),bs=new Set(zt);function Ri(h){let t="";for(let e=0;e<h.length;e++)t+=String.fromCharCode(h[e]);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function Li(h){const t=h.replace(/-/g,"+").replace(/_/g,"/"),e=(4-t.length%4)%4,s=atob(t+"=".repeat(e)),i=new Uint8Array(s.length);for(let a=0;a<s.length;a++)i[a]=s.charCodeAt(a);return i}function Ct(h,t,e=!1){return typeof h!="string"?"":(e?h.replace(/\r\n?/g,`
`).replace(/[\u0000-\u0009\u000b-\u001f]+/g," "):h.replace(/[\u0000-\u001f]+/g," ")).trim().slice(0,t).replace(/[\uD800-\uDBFF]$/,"")}function Hi(h){const t={t:Ct(h.to,24),f:Ct(h.from,24),m:Ct(h.msg,120,!0),th:ws.has(h.theme)?h.theme:"emerald",s:bs.has(h.shape)?h.shape:"tree",p:Ct(h.particleText??"",24),w:h.winter,u:h.photoUrl,pd:h.photoData,pr:h.photoRefs&&h.photoRefs.length?h.photoRefs:void 0},e=JSON.stringify(t),s=new TextEncoder().encode(e);return Ri(s)}function zi(h){if(!h||h.length>4e5)return null;try{const t=Li(h),e=new TextDecoder().decode(t),s=JSON.parse(e);if(!s||typeof s!="object")return null;const i=Ct(s.m,120,!0);if(!i)return null;const a=typeof s.th=="string"&&ws.has(s.th)?s.th:"emerald",r=typeof s.s=="string"&&bs.has(s.s)?s.s:"tree",o=Ct(s.p,24);return{to:Ct(s.t,24)||"Dear Friend",from:Ct(s.f,24)||"Someone Special",msg:i,theme:a,shape:r,particleText:o||void 0,winter:s.w===!0,photoUrl:typeof s.u=="string"?s.u:void 0,photoData:typeof s.pd=="string"?s.pd:void 0,photoRefs:Array.isArray(s.pr)?s.pr.filter(l=>typeof l=="string").slice(0,20):void 0}}catch{return null}}function Ii(h,t){const e=new URL(h);return e.search="",e.hash=`card=${Hi(t)}`,e.toString()}function Bi(h){const t=h.toLowerCase().replace(/\.$/,"");return t==="localhost"||t.endsWith(".localhost")||t==="[::1]"||t==="0.0.0.0"||/^127(?:\.\d{1,3}){3}$/.test(t)}function Ce(h){if(!h)return null;const t=h.startsWith("#")?h.slice(1):h,e=new URLSearchParams(t).get("card");return e?zi(e):null}function Ge(h,t){const e=t==="zh";document.documentElement.lang=e?"zh-CN":"en",h.innerHTML=`
    <main class="webgl-fallback">
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcset="./winter-portrait.webp">
        <img src="./winter.webp" alt="${e?"极光下的圣诞树":"A Christmas tree under the northern lights"}">
      </picture>
      <article>
        <h1 lang="en">Merry Christmas</h1>
        <div id="static-letter" class="hidden">
          <strong></strong><p></p><footer></footer>
        </div>
        <small>${e?"当前为静态画面。使用支持 WebGL 2 的浏览器并开启硬件加速可体验 3D 场景。":"Still image. Enable hardware acceleration or use a WebGL 2 browser to explore in 3D."}</small>
      </article>
    </main>`;const s=Ce(window.location.hash);if(!s)return;const i=h.querySelector("#static-letter");i.querySelector("strong").textContent=(e?"致  ":"For  ")+s.to,i.querySelector("p").textContent=s.msg,i.querySelector("footer").textContent="— "+s.from,i.classList.remove("hidden")}function Gi(h,t,e,s){const i=Math.sqrt(s.maxPixels/Math.max(1,h*t));return Math.min(e||1,s.maxPixelRatio,i)}function Fi(h,t){return{particles:Math.min(h.particleCount,t.particleCount),snow:Math.min(h.snowCount,t.snowCount),stars:Math.round(h.starfieldDensity*t.starfieldCount),stardust:t.stardustCount,ribbon:t.ribbonParticleCount}}class Ae{renderer;canvas;quality;handleContextLost;handleContextRestored;static create(t,e,s={}){let i;try{i=t.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch{return null}return i?new Ae(t,i,e,s):null}constructor(t,e,s,i){this.quality=s,this.canvas=t,this.renderer=new Hs({canvas:t,context:e}),this.renderer.outputColorSpace=Pe,this.renderer.toneMapping=os,this.renderer.toneMappingExposure=1.08,this.renderer.setClearColor(133127,1),this.handleContextLost=a=>{a.preventDefault(),i.onContextLost?.()},this.handleContextRestored=()=>{i.onContextRestored?.()},t.addEventListener("webglcontextlost",this.handleContextLost,!1),t.addEventListener("webglcontextrestored",this.handleContextRestored,!1),this.setSize(window.innerWidth,window.innerHeight)}setQuality(t){this.quality=t}setExposure(t){this.renderer.toneMappingExposure=t}setSize(t,e){const s=Gi(t,e,window.devicePixelRatio,this.quality);this.getPixelRatio()===s&&this.canvas.width===Math.floor(t*s)&&this.canvas.height===Math.floor(e*s)||this.renderer.setDrawingBufferSize(t,e,s)}getPixelRatio(){return this.renderer.getPixelRatio()}getMaxTextureSize(){return this.renderer.capabilities.maxTextureSize}dispose(){this.canvas.removeEventListener("webglcontextlost",this.handleContextLost),this.canvas.removeEventListener("webglcontextrestored",this.handleContextRestored),this.renderer.dispose()}}class Oi{scene;keyLight;rimLight;fillLight;coreGlowLight;topperLight;groundBounceLight;envRenderTarget=null;constructor(t,e,s){this.scene=new ze,this.scene.background=new I(e.bgOuterHex),this.scene.fog=new Ie(e.bgOuterHex,.014),this.envRenderTarget=this.createProceduralStudioEnv(t),s.track(this.envRenderTarget),this.scene.environment=this.envRenderTarget.texture,this.scene.environmentIntensity=1.25,this.keyLight=new Be(e.keyLightHex,2.6),this.keyLight.position.set(8.5,11.5,9.5),this.scene.add(this.keyLight),this.rimLight=new Be(e.rimLightHex,1.85),this.rimLight.position.set(-9.5,6.5,-8.5),this.scene.add(this.rimLight),this.fillLight=new zs(10410437,594446,.72),this.scene.add(this.fillLight),this.coreGlowLight=new le(16767116,3.2,16,1.6),this.coreGlowLight.position.set(0,.4,0),this.scene.add(this.coreGlowLight),this.topperLight=new le(e.starGlowHex,3.6,13,1.8),this.topperLight.position.set(0,6.85,0),this.scene.add(this.topperLight),this.groundBounceLight=new le(e.magicCirclePrimaryHex,2.1,14,1.7),this.groundBounceLight.position.set(0,-4.6,1.2),this.scene.add(this.groundBounceLight)}createProceduralStudioEnv(t){const e=new Is(t);e.compileEquirectangularShader();const s=new ze;s.background=new I(397326);const i=[{pos:[12,10,12],scale:[10,14,1],color:16773324},{pos:[-14,7,6],scale:[9,12,1],color:11464920},{pos:[0,16,-6],scale:[16,6,1],color:16770211},{pos:[8,-6,-12],scale:[12,8,1],color:5683348},{pos:[-8,12,-12],scale:[10,10,1],color:16775398}],a=new Mt(1,1),r=[];for(const u of i){const d=new nt({color:u.color,side:Nt});r.push(d);const p=new $(a,d);p.position.set(...u.pos),p.scale.set(...u.scale),p.lookAt(0,0,0),s.add(p)}const o=new Te(13,.45,8,48),l=new nt({color:16241798}),c=new $(o,l);c.rotation.x=Math.PI*.42,s.add(c);const n=e.fromScene(s,.04);a.dispose(),o.dispose(),l.dispose();for(const u of r)u.dispose();return e.dispose(),n}applyThemeColors(t,e,s,i,a){this.scene.background=t.clone(),this.scene.fog instanceof Ie&&this.scene.fog.color.copy(t),this.keyLight.color.copy(e),this.rimLight.color.copy(s),this.topperLight.color.copy(i),this.groundBounceLight.color.copy(a)}}const ct=[{id:"hero",labelZh:"全景经典",labelEn:"Hero",azimuth:F.azimuth,polar:F.polar,distance:F.distance,lookY:F.targetY},{id:"topper",labelZh:"星辰特写",labelEn:"Star Macro",azimuth:.22,polar:1.42,distance:9.8,lookY:5.75},{id:"canopy",labelZh:"枝冠微距",labelEn:"Ornaments",azimuth:.55,polar:1.48,distance:12.6,lookY:.35},{id:"aerial",labelZh:"星穹俯瞰",labelEn:"Aerial",azimuth:-.58,polar:1.02,distance:25.6,lookY:.3},{id:"monumental",labelZh:"仰望极光",labelEn:"Low Aurora",azimuth:-.24,polar:1.68,distance:18.4,lookY:2.35}];class Di{camera;targetDistance=F.distance;targetAzimuth=F.azimuth;targetPolar=F.polar;targetLookY=F.targetY;currentDistance=F.distance;currentAzimuth=F.azimuth;currentPolar=F.polar;currentLookY=F.targetY;parallaxInputX=0;parallaxInputY=0;parallaxSmoothedX=0;parallaxSmoothedY=0;parallaxStrength=.7;cinematicOverride=!1;driftEnabled=!0;lookAtVec=new R(0,F.targetY,0);minDistance=8.5;maxDistance=36;minPolar=.42;maxPolar=1.92;constructor(t){this.camera=new Bs(F.fov,t,.1,240),this.applyImmediate()}resize(t,e){const s=t/Math.max(1,e);if(this.camera.aspect=s,s<.78){const i=(.78-s)*28;this.camera.fov=Math.min(58,F.fov+i)}else{const i=K((710-e)/360,0,1);this.camera.fov=F.fov+5.5*i}this.camera.updateProjectionMatrix()}orbitBy(t,e){this.targetAzimuth+=t,this.targetPolar=K(this.targetPolar+e,this.minPolar,this.maxPolar)}zoomBy(t){this.targetDistance=K(this.targetDistance+t,this.minDistance,this.maxDistance)}setParallaxInput(t,e){this.parallaxInputX=K(t,-1,1),this.parallaxInputY=K(e,-1,1)}setTargetView(t,e,s,i=F.targetY){this.targetAzimuth=t,this.targetPolar=K(e,this.minPolar,this.maxPolar),this.targetDistance=K(s,this.minDistance,this.maxDistance),this.targetLookY=i}resetView(){this.targetAzimuth=F.azimuth,this.targetPolar=F.polar,this.targetDistance=F.distance,this.targetLookY=F.targetY}applyPreset(t){const e=ct.find(s=>s.id===t);return e?(this.setTargetView(e.azimuth,e.polar,e.distance,e.lookY),e):null}syncSphericalFromCamera(){const t=this.camera.position.clone().sub(this.lookAtVec),e=Math.max(this.minDistance,t.length());this.currentDistance=e,this.targetDistance=e,this.currentPolar=K(Math.acos(K(t.y/e,-1,1)),this.minPolar,this.maxPolar),this.targetPolar=this.currentPolar,this.currentAzimuth=Math.atan2(t.x,t.z),this.targetAzimuth=this.currentAzimuth}applyImmediate(){this.currentDistance=this.targetDistance,this.currentAzimuth=this.targetAzimuth,this.currentPolar=this.targetPolar,this.currentLookY=this.targetLookY,this.updateCameraTransform(0)}update(t,e){this.cinematicOverride||(this.currentDistance=Q(this.currentDistance,this.targetDistance,6,t),this.currentAzimuth=Q(this.currentAzimuth,this.targetAzimuth,6.5,t),this.currentPolar=Q(this.currentPolar,this.targetPolar,6.5,t),this.currentLookY=Q(this.currentLookY,this.targetLookY,5.5,t),this.parallaxSmoothedX=Q(this.parallaxSmoothedX,this.parallaxInputX,3.8,t),this.parallaxSmoothedY=Q(this.parallaxSmoothedY,this.parallaxInputY,3.8,t),this.updateCameraTransform(e))}updateCameraTransform(t){const e=this.driftEnabled?Math.sin(t*.22)*.045:0,s=this.driftEnabled?Math.cos(t*.17)*.018:0,i=this.currentAzimuth+e+this.parallaxSmoothedX*.12*this.parallaxStrength,a=K(this.currentPolar+s-this.parallaxSmoothedY*.075*this.parallaxStrength,this.minPolar,this.maxPolar),r=Math.sin(a),o=this.currentDistance*r*Math.sin(i),l=this.currentLookY+this.currentDistance*Math.cos(a),c=this.currentDistance*r*Math.cos(i);this.camera.position.set(o,l,c),this.lookAtVec.set(this.parallaxSmoothedX*.22*this.parallaxStrength,this.currentLookY+this.parallaxSmoothedY*.14*this.parallaxStrength,0),this.camera.lookAt(this.lookAtVec)}}class _i{rafId=null;running=!1;lastTimestamp=0;elapsed=0;callback;onFpsSample;handleVisibilityChange;frameCount=0;fpsAccumTime=0;currentFps=60;motionQuery;get reducedMotion(){return!!this.motionQuery?.matches}constructor(t,e){this.callback=t,this.onFpsSample=e,this.motionQuery=window.matchMedia?.("(prefers-reduced-motion: reduce)"),this.handleVisibilityChange=()=>{this.running&&(document.hidden?this.suspend():this.rafId===null&&this.resume())},document.addEventListener("visibilitychange",this.handleVisibilityChange)}start(){this.running||(this.running=!0,document.hidden||this.resume())}resume(){this.lastTimestamp=performance.now(),this.tick(this.lastTimestamp)}stop(){this.running=!1,this.suspend()}suspend(){this.frameCount=this.fpsAccumTime=0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}tick=t=>{if(!this.running)return;this.rafId=requestAnimationFrame(this.tick);const e=(t-this.lastTimestamp)/1e3;this.lastTimestamp=t;const s=Math.min(Math.max(e,1e-4),.05),i=this.reducedMotion?s*.35:s;this.elapsed+=i,e>0&&this.frameCount++,this.fpsAccumTime+=e,this.fpsAccumTime>=.5&&(this.currentFps=this.frameCount/this.fpsAccumTime,this.onFpsSample?.(this.currentFps),this.frameCount=0,this.fpsAccumTime=0),this.callback(i,this.elapsed)};dispose(){this.stop(),document.removeEventListener("visibilitychange",this.handleVisibilityChange)}}const Ss={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Dt{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Wi=new Gs(-1,1,1,-1,0,1);class $i extends Z{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}}const qi=new $i;class ke{constructor(t){this._mesh=new $(qi,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Wi)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Ui extends Dt{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof q?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=te.clone(t.uniforms),this.material=new q({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ke(this.material)}render(t,e,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Fe extends Dt{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,s){const i=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}}class Vi extends Dt{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Ni{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const s=t.getSize(new X);this._width=s.width,this._height=s.height,e=new $t(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qt}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ui(Ss),this.copyPass.material.blending=Fs,this.clock=new Os}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let s=!1;for(let i=0,a=this.passes.length;i<a;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),r.needsSwap){if(s){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Fe!==void 0&&(r instanceof Fe?s=!0:r instanceof Vi&&(s=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new X);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Yi extends Dt{constructor(t,e,s=null,i=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new I}render(t,e,s){const i=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const ji={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ot extends Dt{constructor(t,e,s,i){super(),this.strength=e!==void 0?e:1,this.radius=s,this.threshold=i,this.resolution=t!==void 0?new X(t.x,t.y):new X(256,256),this.clearColor=new I(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new $t(a,r,{type:qt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new $t(a,r,{type:qt});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new $t(a,r,{type:qt});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),r=Math.round(r/2)}const o=ji;this.highPassUniforms=te.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new q({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new X(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const n=Ss;this.copyUniforms=te.clone(n.uniforms),this.blendMaterial=new q({uniforms:this.copyUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,blending:Y,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new I,this.oldClearAlpha=1,this.basic=new nt,this.fsQuad=new ke(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let s=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(s,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,i),this.renderTargetsVertical[a].setSize(s,i),this.separableBlurMaterials[a].uniforms.invSize.value=new X(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(t,e,s,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ot.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ot.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(s),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const e=[];for(let s=0;s<t;s++)e.push(.39894*Math.exp(-.5*s*s/(t*t))/t);return new q({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new X(.5,.5)},direction:{value:new X(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new q({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ot.BlurDirectionX=new X(1,0);Ot.BlurDirectionY=new X(0,1);const Xi={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Zi extends Dt{constructor(){super();const t=Xi;this.uniforms=te.clone(t.uniforms),this.material=new Ds({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ke(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},_s.getTransfer(this._outputColorSpace)===Ws&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$s?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===qs?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Us?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===os?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ns?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ys&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Qi extends Ot{scale=1;setSize(t,e){const s=Math.max(1,Math.round(t*this.scale)),i=Math.max(1,Math.round(e*this.scale));this.resolution.x===s&&this.resolution.y===i||(this.resolution.set(s,i),super.setSize(s,i))}}class Ki{composer;bloomPass;outputPass=new Zi;maxSamples;samples;constructor(t,e,s,i,a){this.maxSamples=a?0:t.capabilities.maxSamples;const{width:r,height:o}=t.domElement;this.samples=Math.min(this.maxSamples,i.samples);const l=new $t(r,o,{type:qt,samples:this.samples});this.composer=new Ni(t,l),this.composer.setPixelRatio(1),this.bloomPass=new Qi(new X(r,o),0,0,0),this.bloomPass.scale=i.bloomScale;for(const c of[this.bloomPass.renderTargetBright,...this.bloomPass.renderTargetsHorizontal,...this.bloomPass.renderTargetsVertical])c.depthBuffer=!1;this.outputPass.needsSwap=!1,this.composer.addPass(new Yi(e,s)),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass)}setParams(t,e,s){this.bloomPass.enabled=t>0,this.bloomPass.strength=t,this.bloomPass.threshold=e,this.bloomPass.radius=s}setQuality(t){this.bloomPass.scale=t.bloomScale,this.samples=Math.min(this.maxSamples,t.samples)}resize(t,e,s){const i=this.composer.readBuffer,a=t*e*s**2>42e5?0:this.samples;i.samples!==a&&(i.dispose(),i.samples=a),this.composer.setSize(Math.max(1,Math.floor(t*s)),Math.max(1,Math.floor(e*s)))}render(){this.composer.render()}dispose(){this.bloomPass.materialHighPassFilter.dispose(),this.bloomPass.dispose(),this.outputPass.dispose(),this.composer.dispose()}}const Oe=4,jt=24,Ji=`
attribute float aAlpha;
varying float vAlpha;
void main() {
  vAlpha = aAlpha;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ta=`
uniform vec3 uColor;
varying float vAlpha;
void main() {
  if (vAlpha <= 0.002) discard;
  gl_FragColor = vec4(uColor * (1.25 + vAlpha * 0.95), vAlpha);
}
`;class ea{group=new J;meteors=[];lines=[];rng=V(91225);nextSpawnIn=4.5;constructor(t,e){const s=new I(t);for(let i=0;i<Oe;i++){const a=new Z,r=new Float32Array(jt*3),o=new Float32Array(jt),l=new z(r,3),c=new z(o,1);a.setAttribute("position",l),a.setAttribute("aAlpha",c);const n=new q({vertexShader:Ji,fragmentShader:ta,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uColor:{value:s.clone()}}}),u=new as(a,n);u.visible=!1,u.frustumCulled=!1,u.renderOrder=-2,this.group.add(u),e.track(a),e.track(n),this.lines.push({line:u,posAttr:l,alphaAttr:c}),this.meteors.push({active:!1,age:0,duration:1.4,start:new R,velocity:new R,length:6})}}setColor(t){for(const e of this.lines)e.line.material.uniforms.uColor.value.copy(t)}spawn(t=!1){const e=this.meteors.findIndex(u=>!u.active);if(e===-1)return;const s=this.meteors[e];s.active=!0,s.age=0,s.duration=1.15+this.rng()*.65,s.length=6.5+this.rng()*5;const i=this.rng()<.5,a=t?i?-22:22:i?-36-this.rng()*14:36+this.rng()*14,r=13+this.rng()*12,o=-24-this.rng()*24;s.start.set(a,r,o);const l=(i?1:-1)*(24+this.rng()*12),c=-(7+this.rng()*6),n=(this.rng()-.5)*6;s.velocity.set(l,c,n),this.lines[e].line.visible=!0}update(t){this.nextSpawnIn-=t,this.nextSpawnIn<=0&&(this.spawn(),this.nextSpawnIn=6.5+this.rng()*9.5);for(let e=0;e<Oe;e++){const s=this.meteors[e];if(!s.active)continue;if(s.age+=t,s.age>=s.duration){s.active=!1,this.lines[e].line.visible=!1;continue}const i=s.age/s.duration,a=Math.sin(i*Math.PI),r=s.start.x+s.velocity.x*s.age,o=s.start.y+s.velocity.y*s.age,l=s.start.z+s.velocity.z*s.age,c=s.velocity.length()||1,n=s.velocity.x/c,u=s.velocity.y/c,d=s.velocity.z/c,p=this.lines[e].posAttr.array,m=this.lines[e].alphaAttr.array;for(let g=0;g<jt;g++){const v=g/(jt-1),f=v*s.length;p[g*3]=r-n*f,p[g*3+1]=o-u*f,p[g*3+2]=l-d*f,m[g]=Math.pow(1-v,2.2)*a*.92}this.lines[e].posAttr.needsUpdate=!0,this.lines[e].alphaAttr.needsUpdate=!0}}}const sa=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ia=`
uniform vec3 uColor;
uniform float uProgress;
uniform float uOpacity;
varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float targetR = uProgress * 0.95;
  float ring = exp(-pow((r - targetR) * 14.0, 2.0));
  float inner = exp(-pow((r - targetR * 0.78) * 18.0, 2.0)) * 0.42;
  float alpha = (ring + inner) * (1.0 - uProgress) * uOpacity;
  if (alpha < 0.004) discard;

  gl_FragColor = vec4(uColor * 1.35, alpha);
}
`;class aa{group=new J;ringMesh;center=new R;active=!1;age=0;duration=1.25;maxRadius=7.2;constructor(t,e){const s=new Mt(1,1),i=new q({vertexShader:sa,fragmentShader:ia,transparent:!0,depthWrite:!1,side:Nt,blending:Y,uniforms:{uColor:{value:new I(t)},uProgress:{value:0},uOpacity:{value:.75}}});this.ringMesh=new $(s,i),this.ringMesh.visible=!1,this.ringMesh.renderOrder=6,this.group.add(this.ringMesh),e.track(s),e.track(i)}setColor(t){this.ringMesh.material.uniforms.uColor.value.copy(t)}trigger(t,e=7.2,s=1.25){this.center.copy(t),this.maxRadius=e,this.duration=s,this.age=0,this.active=!0,this.ringMesh.position.copy(t),this.ringMesh.scale.setScalar(e*2),this.ringMesh.visible=!0}update(t,e,s){if(!this.active){s.setShockwave(this.center,0,0);return}this.age+=t;const i=this.age/this.duration;if(i>=1){this.active=!1,this.ringMesh.visible=!1,s.setShockwave(this.center,0,0);return}const a=1-Math.pow(1-i,2.4),r=a*this.maxRadius,o=(1-i)*Math.sin(Math.min(1,i*6)*Math.PI*.5);this.ringMesh.quaternion.copy(e.quaternion),this.ringMesh.material.uniforms.uProgress.value=a,s.setShockwave(this.center,r,o)}}class xs{constructor(t,e,s,i){this.points=t,this.capacity=e,this.dynamicAttributes=s,this.spawnAttributes=i,this.points.visible=!1,this.points.geometry.setDrawRange(0,0)}cursor=0;spawned=!1;limit=0;allocate(){const t=this.cursor;return this.cursor=(t+1)%this.capacity,this.limit=Math.max(this.limit,t+1),this.spawned=!0,t}get end(){return this.limit}commit(t,e){if(this.points.visible=e>=t,!this.points.visible)this.cursor=this.limit=0,this.points.geometry.setDrawRange(0,0);else{const s=e-t+1;this.points.geometry.setDrawRange(t,s),this.upload(this.dynamicAttributes,t,s),this.spawned&&this.upload(this.spawnAttributes,t,s),this.limit=e+1}this.spawned=!1}upload(t,e,s){for(const i of t)i.clearUpdateRanges(),i.addUpdateRange(e*i.itemSize,s*i.itemSize),i.needsUpdate=!0}}const De=["sphere","heart","star","snowflake","ring","waterfall","multiGold","spiral"],ot=6400,oa=320,ra=22,de=O("#ffd88a"),na=`
uniform float uPixelRatio;

attribute vec3 aColor;
attribute float aSize;
attribute float aAlpha;

varying vec3 vColor;
varying float vAlpha;

void main() {
  vColor = aColor;
  vAlpha = aAlpha;
  if (aAlpha <= 0.002) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float depth = max(1.0, -mvPos.z);
  gl_PointSize = clamp(aSize * (105.0 / depth) * uPixelRatio, 1.2, 16.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;
}
`,la=`
varying vec3 vColor;
varying float vAlpha;

void main() {
  if (vAlpha <= 0.002) discard;
  vec2 uv = gl_PointCoord - 0.5;
  float r = length(uv);
  if (r > 0.5) discard;
  float core = exp(-r * r * 30.0);
  float halo = exp(-r * r * 7.5) * 0.45;
  float shape = (core + halo) * smoothstep(0.5, 0.14, r);
  gl_FragColor = vec4(vColor, shape * vAlpha);
}
`;class ha{points;geometry;material;posArr=new Float32Array(ot*3);velArr=new Float32Array(ot*3);colArr=new Float32Array(ot*3);baseColArr=new Float32Array(ot*3);sizeArr=new Float32Array(ot);alphaArr=new Float32Array(ot);ageArr=new Float32Array(ot);lifeArr=new Float32Array(ot);dragArr=new Float32Array(ot);gravArr=new Float32Array(ot);twinkleArr=new Float32Array(ot);posAttr;colAttr;sizeAttr;alphaAttr;shells=[];pool;palette;rng=V(12312026);elapsed=0;constructor(t,e,s){this.palette=[...t],this.geometry=new Z,this.posAttr=new z(this.posArr,3),this.colAttr=new z(this.colArr,3),this.sizeAttr=new z(this.sizeArr,1),this.alphaAttr=new z(this.alphaArr,1),this.posAttr.setUsage(bt),this.colAttr.setUsage(bt),this.sizeAttr.setUsage(bt),this.alphaAttr.setUsage(bt),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("aColor",this.colAttr),this.geometry.setAttribute("aSize",this.sizeAttr),this.geometry.setAttribute("aAlpha",this.alphaAttr),this.geometry.boundingSphere=new Tt(new R(0,4,0),48),this.material=new q({vertexShader:na,fragmentShader:la,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uPixelRatio:{value:e}}}),this.points=new st(this.geometry,this.material),this.pool=new xs(this.points,ot,[this.posAttr,this.colAttr,this.alphaAttr],[this.sizeAttr]),this.points.frustumCulled=!1,this.points.renderOrder=7,s.track(this.geometry),s.track(this.material);for(let i=0;i<12;i++)this.shells.push({active:!1,target:new R,pos:new R,vel:new R,age:0,flightDuration:.75,type:"sphere",colorHex:t[0]??"#f6d383",secondaryHex:t[1]??"#fff2cf",trailTimer:0})}setPalette(t){this.palette=[...t]}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}launch(t,e){const s=this.shells.find(l=>!l.active);if(!s)return;const i=e??De[Math.floor(this.rng()*De.length)],a=t?t.x:(this.rng()<.5?-1:1)*(4.5+this.rng()*8.5),r=t?t.y:2.5+this.rng()*6.5,o=t?t.z:-8-this.rng()*12;s.target.set(a,r,o),s.pos.set(a*.72,-5.2,o),s.age=0,s.flightDuration=.52+this.rng()*.28,s.vel.copy(s.target).sub(s.pos).divideScalar(s.flightDuration),s.type=i,s.colorHex=this.palette[Math.floor(this.rng()*this.palette.length)]??"#f6d383",s.secondaryHex=this.palette[Math.floor(this.rng()*this.palette.length)]??"#fff2cf",s.trailTimer=0,s.active=!0}burstAt(t,e="sphere",s){const i=s??this.palette[Math.floor(this.rng()*this.palette.length)]??"#f6d383",a=this.palette[Math.floor(this.rng()*this.palette.length)]??"#fff2cf";this.emitBurst(t,e,i,a)}allocParticle(t,e,s,i,a,r,o,l,c,n,u,d){const p=this.pool.allocate();this.posArr[p*3]=t,this.posArr[p*3+1]=e,this.posArr[p*3+2]=s,this.velArr[p*3]=i,this.velArr[p*3+1]=a,this.velArr[p*3+2]=r,this.baseColArr[p*3]=o[0],this.baseColArr[p*3+1]=o[1],this.baseColArr[p*3+2]=o[2],this.colArr[p*3]=o[0],this.colArr[p*3+1]=o[1],this.colArr[p*3+2]=o[2],this.sizeArr[p]=l,this.alphaArr[p]=1,this.ageArr[p]=.001,this.lifeArr[p]=c,this.dragArr[p]=n,this.gravArr[p]=u,this.twinkleArr[p]=d}emitBurst(t,e,s,i){const a=O(s),r=O(i),o=O("#ffdf94"),l=[1.4,1.32,1.15],c=e==="multiGold"?400:oa,n=(this.rng()-.5)*.7,u=Math.cos(n),d=Math.sin(n);for(let p=0;p<c;p++){let m=0,g=0,v=0,f=1.7+this.rng()*.9,b=1.55,y=1.75,M=1.15+this.rng()*1.1,A=p%3===0?r:a;const T=1.35+this.rng()*.55;switch(e){case"sphere":{const C=this.rng()*B,w=this.rng()*2-1,x=Math.sqrt(Math.max(0,1-w*w)),S=4.2+this.rng()*2.2;m=x*Math.cos(C)*S,g=w*S,v=x*Math.sin(C)*S;break}case"heart":{const C=p/c*B,w=Math.sin(C),x=16*w*w*w*.28,S=(13*Math.cos(C)-5*Math.cos(2*C)-2*Math.cos(3*C)-Math.cos(4*C))*.28,k=(this.rng()-.5)*.7;m=(x*u-k*d)*(.9+this.rng()*.22),g=S*(.9+this.rng()*.22)+.8,v=x*d+k*u,A=p%4===0?o:O("#ff8eb3"),b=1.35,y=1.1;break}case"star":{const w=p%10,x=this.rng(),S=w/10*B+Math.PI/2,k=(w+1)/10*B+Math.PI/2,E=w%2===0?5.6:2.35,P=(w+1)%2===0?5.6:2.35,H=Math.cos(S)*E*(1-x)+Math.cos(k)*P*x,L=Math.sin(S)*E*(1-x)+Math.sin(k)*P*x,G=(this.rng()-.5)*.8;m=H*u-G*d,g=L+.6,v=H*d+G*u,A=p%3===0?l:o,b=1.45,y=1.2;break}case"snowflake":{const w=p%6/6*B,x=.8+this.rng()*5,S=this.rng()<.45,k=w+(this.rng()<.5?1:-1)*(Math.PI/3),E=S?this.rng()*1.6:0,P=Math.cos(w)*x+Math.cos(k)*E,H=Math.sin(w)*x+Math.sin(k)*E,L=(this.rng()-.5)*.7;m=P*u-L*d,g=H+.5,v=P*d+L*u,A=p%3===0?l:O("#9ee2ff"),b=1.48,y=1.15;break}case"ring":{const C=p/c*B,w=5.4+(this.rng()-.5)*.55,x=Math.cos(C)*w,S=Math.sin(C)*w,k=.55;m=x,g=-S*Math.sin(k)+.6,v=S*Math.cos(k),b=1.4,y=1.3;break}case"waterfall":{const C=this.rng()*B,w=1.4+this.rng()*3.8;m=Math.cos(C)*w,g=2+this.rng()*2.8,v=Math.sin(C)*w,A=p%5===0?l:o,f=2.5+this.rng()*1.1,b=.88,y=2.6,M=1.05+this.rng()*1;break}case"multiGold":{const C=p%3,w=this.rng()*B,x=this.rng()*2-1,S=Math.sqrt(Math.max(0,1-x*x)),k=(C===0?2.4:C===1?4.4:6.4)+(this.rng()-.5)*.5;m=S*Math.cos(w)*k,g=x*k,v=S*Math.sin(w)*k,A=C===0?l:o,f=1.85+C*.35+this.rng()*.5,b=1.35,y=1.55;break}case"spiral":{const C=p%4,x=p/c*4*B+C/4*B,S=1.8+p/c*4.8;m=Math.cos(x)*S,g=(this.rng()-.45)*3.6,v=Math.sin(x)*S,b=1.25,y=1.35;break}}this.allocParticle(t.x,t.y,t.z,m,g,v,[A[0]*T,A[1]*T,A[2]*T],M,f,b,y,this.rng()*B)}}update(t){this.elapsed+=t;for(const a of this.shells)if(a.active){if(a.age+=t,a.pos.addScaledVector(a.vel,t),a.trailTimer+=t,a.trailTimer>=.018){a.trailTimer=0;for(let r=0;r<Math.max(1,Math.floor(ra/10));r++)this.allocParticle(a.pos.x+(this.rng()-.5)*.08,a.pos.y+(this.rng()-.5)*.08,a.pos.z+(this.rng()-.5)*.08,(this.rng()-.5)*.5,-1.2-this.rng()*.8,(this.rng()-.5)*.5,[de[0]*1.4,de[1]*1.4,de[2]*1.4],1+this.rng()*.7,.35+this.rng()*.25,2.4,1.4,this.rng()*B)}a.age>=a.flightDuration&&(a.active=!1,this.emitBurst(a.target,a.type,a.colorHex,a.secondaryHex))}const e=this.pool.end;if(e===0)return;let s=e,i=-1;for(let a=0;a<e;a++){const r=this.lifeArr[a];if(r<=0)continue;const o=this.ageArr[a]+t;if(o>=r){this.lifeArr[a]=0,this.alphaArr[a]=0;continue}a<s&&(s=a),i=a,this.ageArr[a]=o;const l=o/r,c=Math.exp(-this.dragArr[a]*t),n=a*3;this.velArr[n]*=c,this.velArr[n+1]=this.velArr[n+1]*c-this.gravArr[a]*t,this.velArr[n+2]*=c,this.posArr[n]+=this.velArr[n]*t,this.posArr[n+1]+=this.velArr[n+1]*t,this.posArr[n+2]+=this.velArr[n+2]*t;const u=Math.pow(1-l,1.55),d=l>.45?.55+.45*Math.sin(this.elapsed*22+this.twinkleArr[a]*8):1;this.alphaArr[a]=u*d;const p=1-l*.38;this.colArr[n]=this.baseColArr[n]*(.85+.15*p),this.colArr[n+1]=this.baseColArr[n+1]*p,this.colArr[n+2]=this.baseColArr[n+2]*p*.92}this.pool.commit(s,i)}}const wt=1800,ca=`
uniform float uPixelRatio;
uniform float uTime;

attribute float aSize;
attribute float aAlpha;
attribute float aMix;
attribute float aPhase;

varying float vAlpha;
varying float vMix;
varying float vTwinkle;

void main() {
  vAlpha = aAlpha;
  vMix = aMix;
  vTwinkle = 0.55 + 0.45 * sin(uTime * 11.0 + aPhase);
  if (aAlpha <= 0.002) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float depth = max(1.0, -mvPos.z);
  gl_PointSize = clamp(aSize * (115.0 / depth) * uPixelRatio, 1.3, 18.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;
}
`,ua=`
uniform vec3 uColorA;
uniform vec3 uColorB;

varying float vAlpha;
varying float vMix;
varying float vTwinkle;

void main() {
  if (vAlpha <= 0.002) discard;
  vec2 uv = gl_PointCoord - 0.5;
  float r = length(uv);
  if (r > 0.5) discard;

  float core = exp(-r * r * 30.0);
  float halo = exp(-r * r * 7.5) * 0.48;
  float soft = smoothstep(0.5, 0.14, r);
  float rays = (exp(-abs(uv.y) * 26.0) * exp(-abs(uv.x) * 6.5) +
                exp(-abs(uv.x) * 26.0) * exp(-abs(uv.y) * 6.5)) * 0.45 * vTwinkle * soft;

  vec3 col = mix(uColorA, uColorB, vMix) * (1.2 + vTwinkle * 0.45);
  gl_FragColor = vec4(col, (core + halo + rays) * soft * vAlpha);
}
`;class da{points;material;posArr=new Float32Array(wt*3);velArr=new Float32Array(wt*3);sizeArr=new Float32Array(wt);alphaArr=new Float32Array(wt);mixArr=new Float32Array(wt);phaseArr=new Float32Array(wt);ageArr=new Float32Array(wt);lifeArr=new Float32Array(wt);posAttr;sizeAttr;alphaAttr;mixAttr;phaseAttr;pool;hasLastPoint=!1;lastPoint=new R;rng=V(331225);constructor(t,e,s){const i=new Z;this.posAttr=new z(this.posArr,3),this.sizeAttr=new z(this.sizeArr,1),this.alphaAttr=new z(this.alphaArr,1),this.mixAttr=new z(this.mixArr,1),this.phaseAttr=new z(this.phaseArr,1),this.posAttr.setUsage(bt),this.sizeAttr.setUsage(bt),this.alphaAttr.setUsage(bt),this.mixAttr.setUsage(bt),this.phaseAttr.setUsage(bt),i.setAttribute("position",this.posAttr),i.setAttribute("aSize",this.sizeAttr),i.setAttribute("aAlpha",this.alphaAttr),i.setAttribute("aMix",this.mixAttr),i.setAttribute("aPhase",this.phaseAttr),i.boundingSphere=new Tt(new R(0,1,0),30),this.material=new q({vertexShader:ca,fragmentShader:ua,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uPixelRatio:{value:e},uTime:{value:0},uColorA:{value:new I(t.ribbonPrimaryHex)},uColorB:{value:new I(t.rimLightHex)}}}),this.points=new st(i,this.material),this.pool=new xs(this.points,wt,[this.posAttr,this.alphaAttr],[this.sizeAttr,this.mixAttr,this.phaseAttr]),this.points.frustumCulled=!1,this.points.renderOrder=8,s.track(i),s.track(this.material)}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}setColors(t,e){this.material.uniforms.uColorA.value.copy(t),this.material.uniforms.uColorB.value.copy(e)}endStroke(){this.hasLastPoint=!1}emitAlong(t){if(!this.hasLastPoint){this.lastPoint.copy(t),this.hasLastPoint=!0,this.spawnCluster(t.x,t.y,t.z,5);return}const e=this.lastPoint.distanceTo(t),s=Math.max(1,Math.min(18,Math.ceil(e/.16)));for(let i=1;i<=s;i++){const a=i/s,r=this.lastPoint.x+(t.x-this.lastPoint.x)*a,o=this.lastPoint.y+(t.y-this.lastPoint.y)*a,l=this.lastPoint.z+(t.z-this.lastPoint.z)*a;this.spawnCluster(r,o,l,3)}this.lastPoint.copy(t)}spawnCluster(t,e,s,i){for(let a=0;a<i;a++){const r=this.pool.allocate(),o=r*3;this.posArr[o]=t+(this.rng()-.5)*.22,this.posArr[o+1]=e+(this.rng()-.5)*.22,this.posArr[o+2]=s+(this.rng()-.5)*.22,this.velArr[o]=(this.rng()-.5)*.65,this.velArr[o+1]=.25+this.rng()*.65,this.velArr[o+2]=(this.rng()-.5)*.65,this.sizeArr[r]=.75+this.rng()*1.45,this.alphaArr[r]=.92,this.mixArr[r]=this.rng(),this.phaseArr[r]=this.rng()*Math.PI*2,this.ageArr[r]=.001,this.lifeArr[r]=1.6+this.rng()*1.25}}update(t,e){this.material.uniforms.uTime.value=e;const s=this.pool.end;if(s===0)return;let i=s,a=-1;const r=Math.exp(-1.35*t);for(let o=0;o<s;o++){const l=this.lifeArr[o];if(l<=0)continue;const c=this.ageArr[o]+t;if(c>=l){this.lifeArr[o]=0,this.alphaArr[o]=0;continue}o<i&&(i=o),a=o,this.ageArr[o]=c;const n=c/l,u=o*3,d=Math.sin(e*2.4+this.phaseArr[o])*.35;this.velArr[u]=this.velArr[u]*r+d*t,this.velArr[u+1]=this.velArr[u+1]*r+.14*t,this.velArr[u+2]=this.velArr[u+2]*r+Math.cos(e*2.1+this.phaseArr[o])*.28*t,this.posArr[u]+=this.velArr[u]*t,this.posArr[u+1]+=this.velArr[u+1]*t,this.posArr[u+2]+=this.velArr[u+2]*t,this.alphaArr[o]=Math.pow(1-n,1.65)*.92}this.pool.commit(i,a)}}const pa=`uniform float uTime;
uniform float uPixelRatio;
uniform float uSizeScale;
uniform float uBrightness;
uniform float uSpeed;
uniform float uMorphProgress;
uniform float uMorphStyle;
uniform float uExpand;
uniform float uScatter;
uniform float uBuildProgress;
uniform float uIntroVortex;
uniform float uAudioBass;
uniform float uAudioMid;
uniform float uAudioHigh;
uniform vec3 uHoverPoint;
uniform float uHoverStrength;
uniform vec3 uShockwaveCenter;
uniform float uShockwaveRadius;
uniform float uShockwaveStrength;
uniform float uHeartbeat;
uniform float uText;
uniform float uTextScale;
uniform float uTextAlpha;
uniform float uOpacity;

attribute vec3 aTargetPos;
attribute vec3 aColor;
attribute vec3 aTargetColor;
attribute float aSize;
attribute float aTargetSize;
attribute float aPhase;
attribute float aLayer;
attribute vec3 aSeed;

varying vec3 vColor;
varying float vLayer;
varying float vTwinkle;
varying float vAlpha;
varying float vDepth;

float easeInOutCubic(float t) {
  return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) * 0.5;
}

mat2 rot2d(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  float t = uTime * uSpeed;

  // Staggered per-particle morph timing so transitions look organic & fluid
  float stagger = fract(aPhase * 0.15915494 + aSeed.y * 0.35) * 0.24;
  float localMorph = clamp((uMorphProgress * 1.24 - stagger), 0.0, 1.0);
  float m = easeInOutCubic(localMorph);
  float arc = sin(m * 3.14159265);

  vec3 pos = mix(position, aTargetPos, m);

  // Morph trajectory styling during transition arc
  if (arc > 0.001) {
    if (uMorphStyle < 0.5) {
      // Spiral convergence
      float swirlAngle = arc * (1.8 + aLayer * 1.4) * (aSeed.x > 0.0 ? 1.0 : -1.0);
      pos.xz = rot2d(swirlAngle) * pos.xz;
      pos.y += arc * aSeed.y * 0.85;
    } else if (uMorphStyle < 1.5) {
      // Explosive stardust scatter
      pos += normalize(aSeed + vec3(0.0001)) * arc * (2.6 + fract(aPhase) * 2.2);
    } else if (uMorphStyle < 2.5) {
      // Harmonic wave sweep
      float wave = sin(pos.y * 0.9 + aPhase + t * 3.0);
      pos.x += wave * arc * 1.65;
      pos.z += cos(pos.y * 0.9 + aPhase) * arc * 1.65;
    } else {
      // Stardust drift
      pos += aSeed * arc * 1.45;
      pos.y += sin(aPhase + m * 6.28318) * arc * 0.7;
    }
  }

  // Intro Act 2 galaxy vortex swirl
  if (uIntroVortex > 0.001) {
    float r = length(pos.xz) + 0.6;
    float vortexAngle = uIntroVortex * (5.5 / (0.65 + r * 0.28) + aSeed.z * 1.6);
    vec3 swirled = pos;
    swirled.xz = rot2d(vortexAngle) * (pos.xz * (1.0 + uIntroVortex * 2.15));
    swirled.y = mix(pos.y, pos.y * 0.25 + sin(r * 0.7 + aPhase) * 1.8, uIntroVortex);
    swirled += aSeed * uIntroVortex * 2.4;
    pos = swirled;
  }

  // Expand / compress & scatter controls
  pos *= uExpand;
  if (uScatter > 0.001) {
    vec3 driftDir = normalize(aSeed + vec3(0.0001));
    vec3 scattered = pos * (1.0 + uScatter * 0.65) + driftDir * (uScatter * (4.2 + fract(aPhase * 3.7) * 5.8));
    scattered.xz = rot2d(uScatter * 0.85 + sin(t * 0.35 + aPhase) * 0.25 * uScatter) * scattered.xz;
    scattered.y += sin(t * 0.55 + aPhase) * 0.45 * uScatter;
    pos = scattered;
  }

  // Gentle organic breathing + micro-breeze sway (stronger on outer fronds, subtle in core)
  float breathWave = sin(t * 1.15 + pos.y * 0.42 + aPhase * 0.35);
  float radialBreath = (0.012 + uAudioBass * 0.048) * (0.35 + aLayer * 0.65);
  pos.xz *= 1.0 + breathWave * radialBreath * (1.0 - uText);

  // Fine organic micro-motion per particle
  float microAmp = (0.022 + aLayer * 0.036) * (1.0 + uAudioMid * 0.75);
  microAmp *= 1.0 - 0.84 * uText;
  pos.x += sin(t * 0.85 + aPhase + aSeed.x * 4.0) * microAmp;
  pos.y += cos(t * 0.72 + aPhase * 1.3 + aSeed.y * 4.0) * microAmp * 0.75;
  pos.z += sin(t * 0.78 + aPhase * 0.9 + aSeed.z * 4.0) * microAmp;

  // Optional romantic heartbeat pulse when in heart shape
  if (uHeartbeat > 0.001) {
    float beatPhase = fract(t * 0.82);
    float beat1 = exp(-pow((beatPhase - 0.12) * 14.0, 2.0));
    float beat2 = exp(-pow((beatPhase - 0.28) * 16.0, 2.0)) * 0.65;
    pos *= 1.0 + (beat1 + beat2) * 0.075 * uHeartbeat;
  }

  // Pointer hover local disturbance
  if (uHoverStrength > 0.001) {
    vec3 toParticle = pos - uHoverPoint;
    float dist = length(toParticle);
    float influence = exp(-dist * dist * 0.28) * uHoverStrength * (1.0 - uText);
    pos += normalize(toParticle + vec3(0.0001)) * influence * 0.62;
    pos.y += influence * 0.18;
  }

  // Radial click shockwave ripple
  float shockGlow = 0.0;
  if (uShockwaveStrength > 0.001) {
    vec3 fromShock = pos - uShockwaveCenter;
    float d = length(fromShock);
    float ring = exp(-pow((d - uShockwaveRadius) * 1.15, 2.0)) * uShockwaveStrength;
    pos += normalize(fromShock + vec3(0.0001)) * ring * 0.55;
    shockGlow = ring;
  }

  // Bottom-up condensation visibility for Intro Act 3
  float heightNorm = clamp((pos.y + 5.4) / 12.2, 0.0, 1.0);
  float buildMask = smoothstep(heightNorm - 0.14, heightNorm + 0.04, uBuildProgress * 1.16 - 0.06);
  float buildEdgeGlow = smoothstep(0.0, 0.45, buildMask) * (1.0 - smoothstep(0.45, 1.0, buildMask));
  pos.y -= (1.0 - buildMask) * 0.9;

  // Color blending + gentle twinkle & build edge luminescence
  vec3 baseCol = mix(aColor, aTargetColor, m);
  float twinkleSpeed = 1.6 + aLayer * 2.2;
  float twinkleRaw = 0.5 + 0.5 * sin(t * twinkleSpeed + aPhase * 3.17);
  float sparkleFlash = pow(twinkleRaw, 5.0) * smoothstep(0.65, 1.0, aLayer);
  float audioSparkle = sparkleFlash * (1.0 + uAudioHigh * 1.45);

  vec3 col = baseCol * uBrightness;
  // Subtle twinkle modulation — only hero sparkles push into HDR bloom territory
  col *= (0.82 + 0.28 * twinkleRaw * (0.2 + aLayer * 0.8));
  col += vec3(1.0, 0.88, 0.62) * (audioSparkle * 0.42 + shockGlow * 0.55 + buildEdgeGlow * 0.68);

  vColor = col;
  vLayer = aLayer;
  vTwinkle = twinkleRaw;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  // Keep lettering readable around the entire orbit, even when the camera
  // was focused on the star. Preserve depth, sparkle and the 3D transition.
  if (uText > 0.0) {
    float distanceToTree = length(modelViewMatrix[3].xyz);
    float fit = min(uTextScale, 1.76 * distanceToTree / (11.7 * projectionMatrix[0].x));
    vec3 textPosition = pos * fit - vec3(0.0, 0.0, distanceToTree);
    mvPosition.xyz = mix(mvPosition.xyz, textPosition, uText);
  }
  float depth = max(1.0, -mvPosition.z);
  vDepth = depth;

  float baseSize = mix(aSize, aTargetSize, m);
  float dynamicSize = (1.0 - 0.18 * uText) * baseSize * uSizeScale * (1.0 + audioSparkle * 0.32 + shockGlow * 0.22);

  // Jewel-crisp optical point scaling so tens of thousands of particles stay defined & sculptural
  float pointSize = dynamicSize * (62.0 / depth) * uPixelRatio;
  gl_PointSize = clamp(pointSize, 1.15 * uPixelRatio, 15.0 * uPixelRatio);

  // Graceful near-camera & build fade
  float nearFade = smoothstep(1.3, 4.2, depth);
  vAlpha = buildMask * nearFade * uOpacity * mix(1.0, uTextAlpha, uText);

  gl_Position = projectionMatrix * mvPosition;
}
`,ma=`varying vec3 vColor;
varying float vLayer;
varying float vTwinkle;
varying float vAlpha;
varying float vDepth;

void main() {
  if (vAlpha <= 0.002) discard;

  vec2 uv = gl_PointCoord - vec2(0.5);
  float r = length(uv);
  if (r > 0.5) discard;

  // Crisp luminous pin-core + restrained velvety halo
  float core = exp(-r * r * 34.0);
  float halo = exp(-r * r * 9.5) * 0.36;
  float softEdge = smoothstep(0.5, 0.16, r);

  float shape = (core * 0.9 + halo) * softEdge;

  // Delicate 4-point optical diffraction glint exclusively on outer hero sparkle gems
  float starMask = smoothstep(0.92, 1.0, vLayer);
  if (starMask > 0.01) {
    float spikeH = exp(-abs(uv.y) * 28.0) * exp(-abs(uv.x) * 7.5);
    float spikeV = exp(-abs(uv.x) * 28.0) * exp(-abs(uv.y) * 7.5);
    float rays = (spikeH + spikeV) * (0.45 + 0.55 * vTwinkle) * softEdge;
    shape += rays * 0.58 * starMask;
  }

  // Strictly calibrated per-layer alpha for true linear-space HDR rendering:
  // deep emerald interior glows richly while outer gold tips & diamond sparkles stay crisp
  float layerAlpha = mix(0.24, 0.78, smoothstep(0.0, 1.0, vLayer));
  float alpha = shape * layerAlpha * vAlpha;

  // Warm starlight pinpoint center only on hero sparkle gems
  vec3 finalColor = vColor + vec3(0.26, 0.21, 0.11) * core * starMask * (0.4 + 0.6 * vTwinkle);

  gl_FragColor = vec4(finalColor, alpha);
}
`,ga={spiral:0,explode:1,wave:2,drift:3};class fa{points;geometry;material;count;startPosAttr;targetPosAttr;startColorAttr;targetColorAttr;startSizeAttr;targetSizeAttr;layerAttr;permutation;activeCount;constructor(t,e,s){this.count=t.sizes.length,this.activeCount=this.count,this.geometry=new Z,this.permutation=new Uint32Array(this.count);for(let g=0;g<this.count;g++)this.permutation[g]=g;const i=V(135792468);for(let g=this.count-1;g>0;g--){const v=Math.floor(i()*(g+1)),f=this.permutation[g];this.permutation[g]=this.permutation[v],this.permutation[v]=f}const a=new Float32Array(this.count*3),r=new Float32Array(this.count*3),o=new Float32Array(this.count*3),l=new Float32Array(this.count*3),c=new Float32Array(this.count),n=new Float32Array(this.count),u=new Float32Array(this.count);this.writePermuted(t,a,o,c,u),r.set(a),l.set(o),n.set(c);const d=V(987654321),p=new Float32Array(this.count),m=new Float32Array(this.count*3);for(let g=0;g<this.count;g++){p[g]=d()*B;const v=d()*B,f=d()*2-1,b=Math.sqrt(Math.max(0,1-f*f));m[g*3]=b*Math.cos(v),m[g*3+1]=f,m[g*3+2]=b*Math.sin(v)}this.startPosAttr=new z(a,3),this.targetPosAttr=new z(r,3),this.startColorAttr=new z(o,3),this.targetColorAttr=new z(l,3),this.startSizeAttr=new z(c,1),this.targetSizeAttr=new z(n,1),this.layerAttr=new z(u,1),this.geometry.setAttribute("position",this.startPosAttr),this.geometry.setAttribute("aTargetPos",this.targetPosAttr),this.geometry.setAttribute("aColor",this.startColorAttr),this.geometry.setAttribute("aTargetColor",this.targetColorAttr),this.geometry.setAttribute("aSize",this.startSizeAttr),this.geometry.setAttribute("aTargetSize",this.targetSizeAttr),this.geometry.setAttribute("aLayer",this.layerAttr),this.geometry.setAttribute("aPhase",new z(p,1)),this.geometry.setAttribute("aSeed",new z(m,3)),this.geometry.boundingSphere=new Tt(new R(0,.5,0),30),this.material=new q({vertexShader:pa,fragmentShader:ma,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uTime:{value:0},uPixelRatio:{value:e},uSizeScale:{value:1},uBrightness:{value:1},uSpeed:{value:1},uMorphProgress:{value:0},uMorphStyle:{value:0},uExpand:{value:1},uScatter:{value:0},uBuildProgress:{value:1},uIntroVortex:{value:0},uAudioBass:{value:0},uAudioMid:{value:0},uAudioHigh:{value:0},uHoverPoint:{value:new R(999,999,999)},uHoverStrength:{value:0},uShockwaveCenter:{value:new R(0,0,0)},uShockwaveRadius:{value:0},uShockwaveStrength:{value:0},uHeartbeat:{value:0},uText:{value:0},uTextScale:{value:1},uTextAlpha:{value:1},uOpacity:{value:1}}}),this.points=new st(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=2,s.track(this.geometry),s.track(this.material)}bakeCurrentIntoStart(){const t=this.material.uniforms.uMorphProgress.value;if(t<=1e-4)return;const e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)*.5,s=this.startPosAttr.array,i=this.targetPosAttr.array,a=this.startColorAttr.array,r=this.targetColorAttr.array,o=this.startSizeAttr.array,l=this.targetSizeAttr.array;if(t>=.9999)s.set(i),a.set(r),o.set(l);else{for(let c=0;c<s.length;c++)s[c]=s[c]+(i[c]-s[c])*e,a[c]=a[c]+(r[c]-a[c])*e;for(let c=0;c<o.length;c++)o[c]=o[c]+(l[c]-o[c])*e}this.startPosAttr.needsUpdate=!0,this.startColorAttr.needsUpdate=!0,this.startSizeAttr.needsUpdate=!0,this.material.uniforms.uMorphProgress.value=0}writePermuted(t,e,s,i,a){const r=this.permutation;for(let o=0;o<this.count;o++){const l=r[o],c=o*3,n=l*3;e[c]=t.positions[n],e[c+1]=t.positions[n+1],e[c+2]=t.positions[n+2],s[c]=t.colors[n],s[c+1]=t.colors[n+1],s[c+2]=t.colors[n+2],i[o]=t.sizes[l],a[o]=t.layers[l]}}setActiveCount(t){this.activeCount=Math.max(4e3,Math.min(this.count,Math.round(t))),this.geometry.setDrawRange(0,this.activeCount),this.material.uniforms.uTextAlpha.value=Math.min(1.15,(23e3/this.activeCount)**.84)}get currentActiveCount(){return this.activeCount}setTargetShape(t,e="spiral"){this.bakeCurrentIntoStart(),this.writePermuted(t,this.targetPosAttr.array,this.targetColorAttr.array,this.targetSizeAttr.array,this.layerAttr.array),this.targetPosAttr.needsUpdate=!0,this.targetColorAttr.needsUpdate=!0,this.targetSizeAttr.needsUpdate=!0,this.layerAttr.needsUpdate=!0,this.material.uniforms.uMorphStyle.value=ga[e],this.material.uniforms.uMorphProgress.value=0}replaceImmediate(t){const e=this.startPosAttr.array,s=this.startColorAttr.array,i=this.startSizeAttr.array,a=this.layerAttr.array;this.writePermuted(t,e,s,i,a),this.targetPosAttr.array.set(e),this.targetColorAttr.array.set(s),this.targetSizeAttr.array.set(i),this.startPosAttr.needsUpdate=!0,this.targetPosAttr.needsUpdate=!0,this.startColorAttr.needsUpdate=!0,this.targetColorAttr.needsUpdate=!0,this.startSizeAttr.needsUpdate=!0,this.targetSizeAttr.needsUpdate=!0,this.layerAttr.needsUpdate=!0,this.material.uniforms.uMorphProgress.value=0}updateColorsOnly(t){const e=this.startColorAttr.array,s=this.targetColorAttr.array,i=this.permutation;for(let a=0;a<this.count;a++){const r=i[a]*3,o=a*3;e[o]=t[r],e[o+1]=t[r+1],e[o+2]=t[r+2]}s.set(e),this.startColorAttr.needsUpdate=!0,this.targetColorAttr.needsUpdate=!0}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}setVisualParams(t,e,s){this.material.uniforms.uSizeScale.value=t,this.material.uniforms.uBrightness.value=e,this.material.uniforms.uSpeed.value=s}setHover(t,e){this.material.uniforms.uHoverPoint.value.copy(t),this.material.uniforms.uHoverStrength.value=e}setShockwave(t,e,s){this.material.uniforms.uShockwaveCenter.value.copy(t),this.material.uniforms.uShockwaveRadius.value=e,this.material.uniforms.uShockwaveStrength.value=s}update(t,e){this.material.uniforms.uTime.value=t,this.material.uniforms.uAudioBass.value=e.bass,this.material.uniforms.uAudioMid.value=e.mid,this.material.uniforms.uAudioHigh.value=e.high}}const va=`uniform float uStrand;
varying vec2 vUv;
varying float vReveal;

void main() {
  vUv = uv;
  float halfWidth = uStrand < 0.5 ? 0.108 : 0.06;
  float offset = (uv.y * 2.0 - 1.0) * halfWidth;
  vec3 p = ribbonPoint(uv.x, uStrand, offset, -0.3 * offset);
  vReveal = reveal(uv.x);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,ya=`uniform float uStrand;
uniform float uFlow;
uniform float uOpacity;
uniform float uAudioMid;
uniform vec3 uPrimaryColor;
uniform vec3 uSecondaryColor;
varying vec2 vUv;
varying float vReveal;

void main() {
  float distance = abs(vUv.y * 2.0 - 1.0);
  float filament = exp(-distance * distance * 13.0);
  float veil = exp(-distance * distance * 3.5);
  float wave = 0.5 + 0.5 * sin(vUv.x * 43.0 - uFlow * 3.0 + uStrand * 2.1);
  float power = 0.9 + pow(wave, 4.0) * 1.18 + uAudioMid * 0.42;
  vec3 light = mix(uPrimaryColor, uSecondaryColor, filament * 0.56) * power;
  float alpha = (filament * 0.92 + veil * 0.36) * vReveal * uOpacity;
  gl_FragColor = vec4(light, alpha * (uStrand < 0.5 ? 1.0 : 0.7));
}
`,_e=`
uniform float uTime;
uniform float uFlow;
uniform float uBuildProgress;
uniform float uWidth;
uniform float uHeight;
uniform float uBaseY;
uniform float uBaseRadius;

vec3 ribbonPoint(float t, float strand, float offset, float spread) {
  float taper = 1.0 - 0.7 * t;
  float phase = 27.6 * t + 0.6 + uFlow * 0.11;
  float braid = sin(phase * 1.45 - 0.22 * uFlow);
  float side = strand < 0.5 ? 0.0 : (strand < 1.5 ? -1.0 : 1.0);
  float lift = side * (0.22 + 0.18 * braid);
  float radius = uBaseRadius * pow(1.0 - t, 0.93) * (1.083 + 0.025 * sin(t * 6.28318));
  radius += 0.13 + (side * (0.12 - 0.08 * braid) + spread) * taper;
  float y = uBaseY + 1.16 + t * (uHeight - 1.25);
  y += ((lift + offset) * uWidth - 0.14 * cos(phase * 2.0 + 0.45)) * taper;
  return vec3(cos(phase) * radius, y, sin(phase) * radius);
}

float reveal(float t) {
  float progress = smoothstep(t - 0.08, t + 0.015, uBuildProgress * 1.08 - 0.02);
  return progress * smoothstep(0.0, 0.045, t) * (1.0 - smoothstep(0.92, 1.0, t));
}
`,wa=`
uniform float uPixelRatio;
uniform float uOpacity;
uniform float uAudioMid;
uniform float uStrands;
attribute vec3 aSeed;
varying float vGlow;
varying float vAlpha;

void main() {
  float strand = position.x;
  float t = fract(position.y + uFlow * 0.035 * position.z);
  float drift = 0.035 * sin(aSeed.x * 123.0 + uTime * 1.6);
  vec3 p = ribbonPoint(t, strand, aSeed.x + drift, aSeed.y + drift);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float pulse = 0.5 + 0.5 * sin(19.0 * t - uFlow * 2.5 + aSeed.y * 8.0);
  vGlow = 0.7 + pulse * pulse + uAudioMid * 0.3;
  vAlpha = reveal(t) * uOpacity * step(strand + 0.5, uStrands);
  float size = aSeed.z * (0.76 + 0.28 * pulse) * (1.0 - 0.24 * t);
  gl_PointSize = clamp(size * 68.0 / max(1.0, -mv.z), 1.0, 12.0) * uPixelRatio;
  gl_Position = projectionMatrix * mv;
}
`,ba=`
uniform vec3 uPrimaryColor;
uniform vec3 uSecondaryColor;
varying float vGlow;
varying float vAlpha;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float r2 = dot(p, p);
  if (vAlpha <= 0.002 || r2 > 0.25) discard;
  float core = exp(-r2 * 34.0);
  vec3 color = mix(uPrimaryColor, uSecondaryColor, core * 0.54);
  float shape = core + 0.28 * exp(-r2 * 12.0);
  gl_FragColor = vec4(color * vGlow, shape * vAlpha * 0.65);
}
`;class Sa{group=new J;strands=[];points;uniforms;flowSpeed=1;lastElapsed=0;constructor(t,e,s,i,a){this.uniforms={uTime:{value:0},uFlow:{value:0},uStrands:{value:3},uBuildProgress:{value:1},uOpacity:{value:1},uAudioMid:{value:0},uWidth:{value:1},uPixelRatio:{value:i},uBaseY:{value:t.baseY},uHeight:{value:t.height},uBaseRadius:{value:t.baseRadius},uPrimaryColor:{value:new I(e.ribbonPrimaryHex)},uSecondaryColor:{value:new I(e.ribbonSecondaryHex)}};const r=new Mt(1,1,320,1);for(let u=0;u<3;u++){const d=new q({vertexShader:_e+va,fragmentShader:ya,transparent:!0,depthWrite:!1,side:Nt,forceSinglePass:!0,blending:Y,uniforms:{...this.uniforms,uStrand:{value:u}}}),p=new $(r,d);p.frustumCulled=!1,p.renderOrder=3,this.group.add(p),this.strands.push(p)}const o=V(771225),l=new Z,c=new Float32Array(s*3),n=new Float32Array(s*3);for(let u=0;u<s;u++){const d=u*3;c[d]=u%3,c[d+1]=o(),c[d+2]=.84+.32*o();const p=.12+.63*o()**3;n[d]=(o()-.5)*p,n[d+1]=(o()-.5)*p,n[d+2]=.68+o()**3*1.9}l.setAttribute("position",new z(c,3)),l.setAttribute("aSeed",new z(n,3)),this.points=new st(l,new q({vertexShader:_e+wa,fragmentShader:ba,transparent:!0,depthWrite:!1,blending:Y,uniforms:this.uniforms})),this.points.frustumCulled=!1,this.points.renderOrder=4,this.group.add(this.points),a.trackObject3D(this.group)}setParticleCount(t){const e=this.points.geometry;e.setDrawRange(0,Math.min(t,e.getAttribute("position").count))}setConfig(t,e,s){this.uniforms.uStrands.value=Math.round(t),this.uniforms.uWidth.value=e,this.flowSpeed=s,this.points.visible=t>0,this.strands.forEach((i,a)=>{i.visible=a<t})}setBuildProgress(t){this.uniforms.uBuildProgress.value=t}setOpacity(t){this.uniforms.uOpacity.value=t,this.group.visible=t>.005}setPixelRatio(t){this.uniforms.uPixelRatio.value=t}setColors(t,e){this.uniforms.uPrimaryColor.value.copy(t),this.uniforms.uSecondaryColor.value.copy(e)}update(t,e){this.uniforms.uTime.value=t,this.uniforms.uFlow.value+=(t-this.lastElapsed)*this.flowSpeed*(1+e.mid*.35),this.lastElapsed=t,this.uniforms.uAudioMid.value=e.mid}}const xa=`
attribute float aLight;
uniform vec3 uCore;
uniform vec3 uOuter;
uniform vec3 uTip;
uniform float uTime;
varying vec3 vColor;
void main() {
  vec3 p = position;
  // Wind pushes an entire spray together, with slightly more travel at the tips.
  p.y += sin(p.x * 2.0 + p.z + uTime * 1.3) * 0.028 * aLight;
  vec4 viewPos = modelViewMatrix * vec4(p, 1.0);
  vec3 n = normalize(normalMatrix * vec3(p.x, 1.6, p.z));
  float key = max(0.0, dot(n, vec3(-0.55, 0.7, 0.45)));
  float rim = pow(1.0 - abs(n.z), 2.0);
  vColor = mix(uCore, uOuter, aLight * aLight * 0.46) * (0.48 + key * 0.8 + rim * 0.6);
  vColor += uTip * max(0.0, aLight - 0.85) * (0.5 + rim);
  gl_Position = projectionMatrix * viewPos;
}
`,Ma=`
varying vec3 vColor;
uniform float uOpacity;
void main() {
  gl_FragColor = vec4(vColor, uOpacity);
}
`;class Ca{mesh;material;constructor(t,e,s){this.material=s.track(new q({uniforms:{uCore:{value:new I(e.treeCoreHex)},uOuter:{value:new I(e.treeOuterHex)},uTip:{value:new I(e.treeTipHex)},uOpacity:{value:1},uTime:{value:0}},vertexShader:xa,fragmentShader:Ma,side:Nt,transparent:!0,forceSinglePass:!0,depthWrite:!0})),this.mesh=new $(s.track(new Z),this.material),this.mesh.renderOrder=1,this.grow(t)}grow(t){const e=V(251226),s=fs(t.height,t.baseRadius,t.layers),i=[],a=[];for(const o of s){const l=(c,n,u,d)=>{const p=n*o.width+o.bend*c*(1-c);i.push(o.x*c*o.length-o.z*p,vs(o,c)+u,o.z*c*o.length+o.x*p),a.push(d)};for(let c=0;c<9;c++){const n=.1+c*.088,u=.18+.84*Math.sin(n*Math.PI);for(const d of[-1,1]){const p=(.76+.35*e())*d*u,m=.04+.21*e(),g=(.43+.53*n)*(.72+e()*.6);l(n-.1,0,-.05,.08),l(n+.09,p*.84,m*.4,g*.38),l(n+.18,0,-.08,g*.24);for(let v=0;v<7;v++){const f=v/7,b=.045+.08*e(),y=n+.105*f,M=p*f*.8,A=m*f+(e()-.5)*.21;l(y-.018,M,A-.04,g*.16),l(y+.016,M+p*.045,A-.089,g*.38),l(y+b,M+p*.34,A+.015+e()*.21,g)}}}}const r=this.mesh.geometry;r.hasAttribute("position")&&r.dispose(),r.setAttribute("position",new St(i,3)),r.setAttribute("aLight",new St(a,1)),r.computeBoundingSphere()}setColors(t,e,s){this.material.uniforms.uCore.value.copy(t),this.material.uniforms.uOuter.value.copy(e),this.material.uniforms.uTip.value.copy(s)}setOpacity(t){this.mesh.visible=t>.01,this.material.uniforms.uOpacity.value=t,this.material.depthWrite=t>=.8}update(t){this.material.uniforms.uTime.value=t}}class Pa{clock=new js(1,0,1,0);spin=new X(1,0);dummy=new ee;animate(t,e=!1){t.customProgramCacheKey=()=>e?"ornament-spin":"ornament-sway",t.onBeforeCompile=s=>{s.uniforms.uOrnamentClock={value:this.clock},e&&(s.uniforms.uFlakeSpin={value:this.spin}),s.vertexShader=`
        attribute vec4 aMotion;
        uniform vec4 uOrnamentClock;
        ${e?"uniform vec2 uFlakeSpin;":""}
        vec3 ornamentRotation(vec3 p, mat2 sway) {
          p.xy = sway * p.xy;
          ${e?"p.xz = mat2(uFlakeSpin.x, -uFlakeSpin.y, uFlakeSpin.y, uFlakeSpin.x) * p.xz;":""}
          return p;
        }
      `+s.vertexShader.replace("#include <beginnormal_vertex>",`
          #include <beginnormal_vertex>
          // The largest swing is 0.12 radians. Avoid per-vertex trigonometry.
          float s = dot(aMotion.xy, uOrnamentClock.xy);
          float c = 1.0 - 0.5 * s * s;
          mat2 sway = mat2(c, s, -s, c);
          objectNormal = ornamentRotation(objectNormal, sway);
        `).replace("#include <begin_vertex>",`
          #include <begin_vertex>
          transformed = ornamentRotation(transformed, sway);
          transformed.y += dot(aMotion.zw, uOrnamentClock.zw);
        `)}}place(t,e){let s=t.geometry.getAttribute("aMotion");s||(s=new Xs(new Float32Array(t.instanceMatrix.count*4),4),t.geometry.setAttribute("aMotion",s)),t.count=e.length;for(let i=0;i<t.count;i++){const{basePos:a,baseRot:r,scale:o,phase:l,swayAmp:c}=e[i];this.dummy.position.copy(a),this.dummy.rotation.copy(r),this.dummy.scale.setScalar(o),this.dummy.updateMatrix(),t.setMatrixAt(i,this.dummy.matrix);const n=.025/o;s.setXYZW(i,Math.sin(l)*c,Math.cos(l)*c,Math.cos(l*1.3)*n,-Math.sin(l*1.3)*n)}t.boundingSphere=null,t.instanceMatrix.needsUpdate=!0,s.needsUpdate=!0}update(t){this.clock.set(Math.cos(t*1.1),Math.sin(t*1.1),Math.cos(t*.9),Math.sin(t*.9)),this.spin.set(Math.cos(t*.35),Math.sin(t*.35))}}const Ta=`
attribute float aPhase;
uniform float uTime;
uniform float uPixelRatio;
uniform float uEnergy;
varying float vGlow;

void main() {
  float pulse = 0.5 + 0.5 * sin(uTime * 2.6 + aPhase);
  vGlow = 0.65 + pulse * 0.7 + uEnergy;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = clamp((280.0 + 90.0 * vGlow) / max(1.0, -mv.z), 3.0, 58.0) * uPixelRatio;
  gl_Position = projectionMatrix * mv;
}
`,Aa=`
uniform vec3 uColor;
varying float vGlow;

void main() {
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(uv, uv);
  if (rr > 1.0) discard;
  float bulb = 2.9 * exp(-rr * 66.0);
  float halo = 0.46 * exp(-rr * 7.0);
  float rays = exp(-38.0 * min(abs(uv.x), abs(uv.y))) * exp(-rr * 3.4);
  gl_FragColor = vec4(uColor * (bulb + halo + rays * 0.68) * vGlow, 1.0);
}
`;class ka extends st{constructor(t,e,s,i){const a=new Float32Array(s*3),r=new Float32Array(s);for(let c=0;c<s;c++){const n=c/Math.max(1,s-1),u=.06+n*.87,d=n*B*6.2,p=Math.abs(Math.sin(d*3.5))*.14*(1-u*.55),m=Bt(u,d,t,1.105);a.set([m.x,m.y-p,m.z],c*3),r[c]=i()*B}const o=new Z;o.setAttribute("position",new z(a,3)),o.setAttribute("aPhase",new z(r,1));const l=new q({vertexShader:Ta,fragmentShader:Aa,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uColor:{value:new I(e.fairyLightHex)},uEnergy:{value:0}},transparent:!0,depthWrite:!1,blending:Y});super(o,l),this.renderOrder=4}update(t,e){this.material.uniforms.uTime.value=t,this.material.uniforms.uEnergy.value=e.mid*.65+e.high*.35}}class Ea{group=new J;goldMat;silverMat;accentMat;crystalMat;bellMat;motion=new Pa;batches;baubleCaps;fairyLights;giftGroup=new J;density=-1;constructor(t,e,s,i){const a=V(12252026),r=S=>Math.max(4,Math.round(S*s));this.goldMat=new Rt({color:new I(e.ornamentGoldHex),metalness:.92,roughness:.16,envMapIntensity:1.6,emissive:new I(e.ornamentGoldHex),emissiveIntensity:.14}),this.silverMat=new Rt({color:new I(e.ornamentSilverHex),metalness:.94,roughness:.14,envMapIntensity:1.75,emissive:new I(e.ornamentSilverHex),emissiveIntensity:.1}),this.accentMat=new se({color:new I(e.ornamentAccentHex),metalness:.35,roughness:.12,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.65,emissive:new I(e.ornamentAccentHex),emissiveIntensity:.22}),this.crystalMat=new se({color:15661311,metalness:.15,roughness:.08,clearcoat:1,emissive:new I(e.snowTintHex),emissiveIntensity:.45,envMapIntensity:1.8}),this.bellMat=new Rt({color:new I(e.ornamentGoldHex),metalness:.9,roughness:.22,envMapIntensity:1.5,emissive:new I(e.ornamentGoldHex),emissiveIntensity:.16});for(const S of[this.goldMat,this.silverMat,this.accentMat,this.bellMat])this.motion.animate(S);this.motion.animate(this.crystalMat,!0);const o=r(38),l=r(26),c=r(24),n=o+l+c,u=r(24),d=r(28),p=r(18),m=r(220),g=[],v=(S,k)=>{const E=[];for(let P=0;P<S;P++){const H=(P+.5)/S,L=.115+(1-Math.pow(1-H*.99,.69))*.79;let G=(P+k)*gt+(a()-.5)*.24;const D=1.033+a()*.07,U=rt(1.27,.7,L)*(.82+a()*.34),j=new R;for(let lt=0;lt<10;lt++){const it=Bt(L,G,t,D);if(j.set(it.x,it.y-.08,it.z),!g.some(at=>j.distanceTo(at.basePos)<(U+at.scale)*.22))break;G+=gt}const et=new Ht(0,G,0);E.push({basePos:j,baseRot:et,scale:U,phase:a()*B,swayAmp:.04+a()*.035}),g.push(E[P])}return E},f=v(o,0),b=v(l,41),y=v(c,83),M=[];for(let S=0;S<u;S++){const k=.12+(S+.5)/u*.78,E=(S+17)*gt*1.3,P=Bt(k,E,t,1.03),H=rt(1.05,.58,k)*(.85+a()*.3),L=new R(P.x,P.y,P.z),G=new Ht((a()-.5)*.28,-E+Math.PI/2,a()*Math.PI);M.push({basePos:L,baseRot:G,scale:H,phase:a()*B,swayAmp:.06})}const A=[];for(let S=0;S<d;S++){const k=.14+(S+.35)/d*.8,E=(S+61)*gt,P=Bt(k,E,t,1.01),H=rt(1,.58,k)*(.82+a()*.35),L=new R(P.x,P.y,P.z),G=new Ht(.12,-E+Math.PI/2,(a()-.5)*.4);A.push({basePos:L,baseRot:G,scale:H,phase:a()*B,swayAmp:.05})}const T=[];for(let S=0;S<p;S++){const k=.1+(S+.5)/p*.65,E=(S+29)*gt*1.15,P=Bt(k,E,t,.99),H=rt(1.05,.72,k),L=new R(P.x,P.y-.14,P.z),G=new Ht((a()-.5)*.18,E,(a()-.5)*.18);T.push({basePos:L,baseRot:G,scale:H,phase:a()*B,swayAmp:.12})}this.fairyLights=new ka(t,e,m,a),this.buildGiftBoxes(t.baseY,a);const C=(S,k,E,P=!1)=>({mesh:new Et(S,k,E.length),data:E,capped:P}),w=()=>new oe(.16,14,10);this.batches=[C(w(),this.goldMat,f,!0),C(w(),this.silverMat,b,!0),C(w(),this.accentMat,y,!0),C(this.createCrystalSnowflakeGeometry(),this.crystalMat,M),C(this.createFacetedStarGeometry(.13,.055,.045),this.goldMat,A),C(this.createBellGeometry(),this.bellMat,T)];const x=new rs(.04,.055,.055,10).translate(0,.165,0);this.baubleCaps=new Et(x,this.goldMat,n),this.setDensity(1),this.group.add(...this.batches.map(({mesh:S})=>S),this.baubleCaps,this.fairyLights,this.giftGroup),i.trackObject3D(this.group)}createCrystalSnowflakeGeometry(){const t=new Zs,e=6,s=.16,i=.042,a=.11;for(let o=0;o<e;o++){const l=o/e*B,c=l-.12,n=l+.12,u=(o+.5)/e*B,d=Math.cos(c)*i,p=Math.sin(c)*i;o===0?t.moveTo(d,p):t.lineTo(d,p),t.lineTo(Math.cos(l-.07)*a,Math.sin(l-.07)*a),t.lineTo(Math.cos(l)*s,Math.sin(l)*s),t.lineTo(Math.cos(l+.07)*a,Math.sin(l+.07)*a),t.lineTo(Math.cos(n)*i,Math.sin(n)*i),t.lineTo(Math.cos(u)*(i*.8),Math.sin(u)*(i*.8))}t.closePath();const r=new Qs(t,{depth:.018,bevelEnabled:!0,bevelThickness:.008,bevelSize:.006,bevelSegments:1});return r.center(),r}createFacetedStarGeometry(t,e,s){const a=[],r=[];for(let l=0;l<10;l++){const c=l/10*B+Math.PI/2,n=l%2===0?t:e;r.push([Math.cos(c)*n,Math.sin(c)*n])}for(let l=0;l<r.length;l++){const c=r[l],n=r[(l+1)%r.length];a.push(0,0,s,c[0],c[1],0,n[0],n[1],0),a.push(0,0,-s,n[0],n[1],0,c[0],c[1],0)}const o=new Z;return o.setAttribute("position",new St(a,3)),o.computeVertexNormals(),o}createBellGeometry(){const t=[new X(0,.14),new X(.035,.135),new X(.06,.095),new X(.075,.02),new X(.108,-.055),new X(.118,-.08),new X(.096,-.085)];return new ns(t,16)}buildGiftBoxes(t,e){const s=[481088,1187e4,1336155,13052229,680033,9376051],i=new Rt({color:15780986,metalness:.88,roughness:.2,emissive:13738821,emissiveIntensity:.18}),a=[{angle:.34,radius:3.23,w:.82,h:.65,d:.72},{angle:.66,radius:3.78,w:.67,h:.52,d:.54},{angle:.92,radius:3.27,w:.9,h:.85,d:.84},{angle:1.53,radius:3.3,w:.84,h:.62,d:.72},{angle:1.78,radius:3.82,w:.56,h:.49,d:.5},{angle:2.27,radius:3.37,w:1.02,h:.88,d:.88},{angle:2.56,radius:3.96,w:.6,h:.44,d:.58},{angle:2.85,radius:3.65,w:.76,h:.56,d:.66},{angle:3.9,radius:3.76,w:.82,h:.64,d:.62},{angle:4.2,radius:3.42,w:.56,h:.44,d:.52},{angle:4.72,radius:3.33,w:.92,h:.75,d:.76},{angle:5.48,radius:3.63,w:.66,h:.54,d:.59},{angle:5.72,radius:3.02,w:.54,h:.72,d:.6}],r=new Rt({metalness:.15,roughness:.36,envMapIntensity:1.4}),o=new Ft,l=a.length*2,c=new Et(o,r,l),n=new Et(o,i,l),u=new Et(new Te(.105,.024,7,14),i,l),d=new ee,p=new ee,m=new ls,g=(v,f)=>{p.updateMatrix(),v.setMatrixAt(f,m.multiplyMatrices(d.matrix,p.matrix))};a.forEach(({angle:v,radius:f,w:b,h:y,d:M},A)=>{const T=A*2;d.position.set(Math.cos(v)*f,t+y*.5-.04,Math.sin(v)*f),d.rotation.y=v+(e()-.5)*.65,d.updateMatrix();const C=new I(s[A%s.length]);c.setColorAt(T,C),c.setColorAt(T+1,C),p.rotation.set(0,0,0),p.position.set(0,0,0),p.scale.set(b,y,M),g(c,T),p.position.y=y*.5-.025,p.scale.set(b+.04,.09,M+.04),g(c,T+1),p.position.y=0,p.scale.set(b+.055,y+.055,.085),g(n,T),p.scale.set(.085,y+.055,M+.055),g(n,T+1),p.scale.setScalar(1),p.position.set(-.075,y*.5+.09,0),p.rotation.set(.35,.3,.45),g(u,T),p.position.x=.075,p.rotation.set(-.35,-.3,-.45),g(u,T+1)}),this.giftGroup.add(c,n,u)}setPixelRatio(t){this.fairyLights.material.uniforms.uPixelRatio.value=t}setDensity(t){const e=yt.clamp(t,0,1);if(e===this.density)return;this.density=e;const s=[];for(const{mesh:i,data:a,capped:r}of this.batches){const o=Math.round(a.length*e),l=Array.from({length:o},(c,n)=>a[Math.floor((n+.5)*a.length/o)]);this.motion.place(i,l),r&&s.push(...l)}this.motion.place(this.baubleCaps,s)}setVisibility(t){this.group.visible=t>.01,this.group.scale.setScalar(yt.clamp(t,.001,1))}setThemeColors(t,e,s,i,a){this.goldMat.color.copy(t),this.goldMat.emissive.copy(t),this.silverMat.color.copy(e),this.silverMat.emissive.copy(e),this.accentMat.color.copy(s),this.accentMat.emissive.copy(s),this.bellMat.color.copy(t),this.bellMat.emissive.copy(t),this.fairyLights.material.uniforms.uColor.value.copy(i),this.crystalMat.emissive.copy(a)}update(t,e){this.group.visible&&(this.motion.update(t),this.fairyLights.update(t,e))}}const We=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ra=`
uniform float uTime;
uniform float uIntensity;
uniform vec3 uGlowColor;

varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float angle = atan(p.y, p.x);
  // Soft radial light + refined 6-ray starlight glint
  float radial = exp(-r * r * 5.2) * 0.72 + exp(-r * 3.4) * 0.34;
  float rayMain = pow(abs(cos(angle * 2.0 + uTime * 0.18)), 16.0) * exp(-r * 2.5);
  float rayDiag = pow(abs(cos(angle * 5.0 - uTime * 0.25)), 24.0) * exp(-r * 3.2) * 0.55;

  float edgeFade = smoothstep(1.0, 0.15, r);
  float glow = (radial + rayMain * 0.52 + rayDiag) * edgeFade * uIntensity;

  vec3 col = mix(uGlowColor, vec3(1.0, 0.98, 0.92), exp(-r * r * 14.0));
  gl_FragColor = vec4(col * (0.78 + glow * 0.32), clamp(glow * 0.56, 0.0, 0.72));
}
`,La=`
uniform float uIntensity;
uniform vec3 uGlowColor;
uniform vec3 uTintColor;

varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  // Crisp cinematic anamorphic horizontal optical streak with warm center & subtle tinted wings
  float horiz = exp(-abs(p.x) * 3.1) * smoothstep(1.0, 0.05, abs(p.x));
  float vertCore = exp(-abs(p.y) * 18.0);
  float vertHalo = exp(-abs(p.y) * 6.5) * 0.25;
  float streak = horiz * (vertCore + vertHalo) * uIntensity;

  if (streak <= 0.004) discard;
  vec3 col = mix(uGlowColor, uTintColor, smoothstep(0.12, 0.78, abs(p.x)) * 0.52);
  gl_FragColor = vec4(col * 1.15, clamp(streak * 0.58, 0.0, 0.78));
}
`,Ha=`
uniform float uTime;
uniform float uPixelRatio;
uniform float uBurst;
uniform float uOpacity;

attribute float aOffset;
attribute vec3 aDir;
attribute float aSize;

varying float vAlpha;

void main() {
  float life = fract(aOffset + uTime * 0.28);
  float easeOut = 1.0 - pow(1.0 - life, 2.2);

  // Gentle spiral rising shimmer around star topper + extra flare on click burst
  float angle = life * 3.8 + aOffset * 6.28318;
  vec3 pos = aDir * (0.35 + easeOut * (1.85 + uBurst * 2.8));
  pos.x += cos(angle) * 0.18 * life;
  pos.z += sin(angle) * 0.18 * life;
  pos.y += easeOut * 0.65;

  vAlpha = sin(life * 3.14159265) * uOpacity;

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float depth = max(1.0, -mvPos.z);
  gl_PointSize = clamp(aSize * (74.0 / depth) * uPixelRatio * (1.0 + uBurst * 0.45), 1.2, 13.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;
}
`,za=`
uniform vec3 uColor;
varying float vAlpha;

void main() {
  if (vAlpha <= 0.004) discard;
  vec2 uv = gl_PointCoord - 0.5;
  float r = length(uv);
  if (r > 0.5) discard;
  float shape = (exp(-r * r * 26.0) + exp(-r * r * 7.0) * 0.5) * smoothstep(0.5, 0.12, r);
  gl_FragColor = vec4(uColor * 1.45, shape * vAlpha * 0.85);
}
`;class Ia{group=new J;hitMesh;starAssembly=new J;primaryMat;filigreeMat;haloSprite;flareSprite;emitterMaterial;viewRotation=new Ks;burstEnergy=0;visibilityFactor=1;constructor(t,e,s,i){this.group.position.set(0,t+.42,0);const a=this.createFacetedStar(.81,.33,.25);this.primaryMat=new se({color:new I(e.starColorHex),metalness:.85,roughness:.12,clearcoat:1,clearcoatRoughness:.06,emissive:new I(e.starGlowHex),emissiveIntensity:.95,envMapIntensity:2});const r=new $(a,this.primaryMat);this.starAssembly.add(r);const o=this.createFacetedStar(.4,.14,.11);this.filigreeMat=new Rt({color:16774358,metalness:.92,roughness:.1,emissive:new I(e.starGlowHex),emissiveIntensity:1.25,wireframe:!1});const l=new $(o,this.filigreeMat);l.rotation.z=Math.PI/5,l.scale.setScalar(.88),this.starAssembly.add(l);const c=new Js(.06,.42,8),n=new $(c,this.primaryMat);n.position.y=-.45,n.rotation.x=Math.PI,this.starAssembly.add(n),this.group.add(this.starAssembly);const u=new oe(1.05,12,12),d=new nt({visible:!1});this.hitMesh=new $(u,d),this.hitMesh.name="star-topper-hit",this.group.add(this.hitMesh);const p=new Mt(3.2,3.2),m=new q({vertexShader:We,fragmentShader:Ra,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uTime:{value:0},uIntensity:{value:.82},uGlowColor:{value:new I(e.starGlowHex)}}});this.haloSprite=new $(p,m),this.haloSprite.renderOrder=5,this.group.add(this.haloSprite);const g=new Mt(6.2,.56),v=new q({vertexShader:We,fragmentShader:La,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uIntensity:{value:.72},uGlowColor:{value:new I(e.starGlowHex)},uTintColor:{value:new I(e.rimLightHex)}}});this.flareSprite=new $(g,v),this.flareSprite.renderOrder=6,this.group.add(this.flareSprite);const f=110,b=V(5551225),y=new Z,M=new Float32Array(f*3),A=new Float32Array(f),T=new Float32Array(f*3),C=new Float32Array(f);for(let x=0;x<f;x++){A[x]=b();const S=b()*B,k=Math.acos(2*b()-1);T[x*3]=Math.sin(k)*Math.cos(S),T[x*3+1]=Math.cos(k)*.85+.15,T[x*3+2]=Math.sin(k)*Math.sin(S),C[x]=.65+b()*1.35}y.setAttribute("position",new z(M,3)),y.setAttribute("aOffset",new z(A,1)),y.setAttribute("aDir",new z(T,3)),y.setAttribute("aSize",new z(C,1)),y.boundingSphere=new Tt(new R,6),this.emitterMaterial=new q({vertexShader:Ha,fragmentShader:za,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uTime:{value:0},uPixelRatio:{value:s},uBurst:{value:0},uOpacity:{value:.88},uColor:{value:new I(e.starGlowHex)}}});const w=new st(y,this.emitterMaterial);w.frustumCulled=!1,w.renderOrder=5,this.group.add(w),i.trackObject3D(this.group)}createFacetedStar(t,e,s){const a=[],r=[];for(let l=0;l<10;l++){const c=l/10*B+Math.PI/2,n=l%2===0?t:e;r.push([Math.cos(c)*n,Math.sin(c)*n])}for(let l=0;l<r.length;l++){const c=r[l],n=r[(l+1)%r.length];a.push(0,0,s,c[0],c[1],0,n[0],n[1],0),a.push(0,0,-s,n[0],n[1],0,c[0],c[1],0)}const o=new Z;return o.setAttribute("position",new St(a,3)),o.computeVertexNormals(),o}triggerBurst(t=1){this.burstEnergy=Math.min(2.2,this.burstEnergy+t)}setVisibility(t){this.visibilityFactor=yt.clamp(t,0,1),this.group.visible=this.hitMesh.visible=this.visibilityFactor>.01,this.starAssembly.scale.setScalar(Math.max(.001,this.visibilityFactor)),this.emitterMaterial.uniforms.uOpacity.value=.88*this.visibilityFactor}setPixelRatio(t){this.emitterMaterial.uniforms.uPixelRatio.value=t}setThemeColors(t,e,s){this.primaryMat.color.copy(t),this.primaryMat.emissive.copy(e),this.filigreeMat.emissive.copy(e),this.haloSprite.material.uniforms.uGlowColor.value.copy(e),this.flareSprite.material.uniforms.uGlowColor.value.copy(e),s&&this.flareSprite.material.uniforms.uTintColor.value.copy(s),this.emitterMaterial.uniforms.uColor.value.copy(e)}update(t,e,s,i){if(!this.group.visible)return;this.burstEnergy=Math.max(0,this.burstEnergy-t*1.45);const a=i.climax?.55:0,r=this.burstEnergy+i.high*.45+a;this.group.getWorldQuaternion(this.viewRotation).invert().multiply(s.quaternion),this.starAssembly.quaternion.copy(this.viewRotation),this.starAssembly.rotateY(Math.sin(e*.56)*.32),this.starAssembly.position.y=Math.sin(e*1.35)*.055,this.primaryMat.emissiveIntensity=.48+Math.sin(e*2.1)*.1+r*.72,this.filigreeMat.emissiveIntensity=.72+r*.85,this.haloSprite.quaternion.copy(this.viewRotation),this.haloSprite.material.uniforms.uTime.value=e,this.haloSprite.material.uniforms.uIntensity.value=(.76+Math.sin(e*1.9)*.08+r*.48)*this.visibilityFactor,this.flareSprite.quaternion.copy(this.viewRotation),this.flareSprite.material.uniforms.uIntensity.value=(.55+Math.sin(e*1.4)*.1+r*.55)*this.visibilityFactor,this.emitterMaterial.uniforms.uTime.value=e,this.emitterMaterial.uniforms.uBurst.value=this.burstEnergy}}const Ba=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ga=`
uniform float uTime;
uniform float uIntensity;
uniform float uAudioBass;
uniform float uPulseWave;
uniform vec3 uPrimaryColor;
uniform vec3 uSecondaryColor;

varying vec2 vUv;

const float PI = 3.14159265359;
const float TAU = 6.28318530718;

float ringLine(float r, float radius, float width) {
  return smoothstep(width, 0.0, abs(r - radius));
}

float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

mat2 rot(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0) discard;

  float radialMask = smoothstep(1.0, 0.78, r);

  // Layer 1: Soft obsidian-ice reflective pool under the tree
  float floorReflection = exp(-r * r * 4.2) * 0.24 + exp(-r * r * 14.0) * 0.16;
  float caustic = 0.82 + 0.18 * sin(r * 18.0 - uTime * 0.8 + atan(p.y, p.x) * 6.0);

  // Layer 2: Multi-speed counter-rotating sacred geometric rings
  vec2 pOuter = rot(uTime * 0.08) * p;
  float aOuter = atan(pOuter.y, pOuter.x);

  vec2 pMid = rot(-uTime * 0.13) * p;
  float aMid = atan(pMid.y, pMid.x);

  vec2 pInner = rot(uTime * 0.19) * p;
  float aInner = atan(pInner.y, pInner.x);

  float lines = 0.0;
  // Crisp concentric hairline circles
  lines += ringLine(r, 0.86, 0.0085) * 0.82;
  lines += ringLine(r, 0.825, 0.0045) * 0.48;
  lines += ringLine(r, 0.65, 0.0075) * 0.72;
  lines += ringLine(r, 0.46, 0.0065) * 0.58;
  lines += ringLine(r, 0.28, 0.0055) * 0.44;

  // Delicate outer rune tick ring (36 ticks with accented 12-hour star marks)
  float tickBand = smoothstep(0.024, 0.005, abs(r - 0.842));
  float tick36 = smoothstep(0.92, 0.99, cos(aOuter * 36.0));
  float tick12 = smoothstep(0.95, 0.998, cos(aOuter * 12.0));
  lines += tickBand * (tick36 * 0.42 + tick12 * 0.55);

  // 12-fold geometric starlight lattice between mid & outer rings
  float petalWave = 0.65 + 0.14 * cos(aMid * 6.0);
  float petalWave2 = 0.65 + 0.14 * cos(aMid * 6.0 + PI);
  lines += ringLine(r, petalWave, 0.0065) * 0.55;
  lines += ringLine(r, petalWave2, 0.0065) * 0.55;

  // Subtle 6-pointed inscribed snowflake crystal in inner ring
  float hexRadius = 0.46 * (0.76 + 0.24 * abs(cos(aInner * 3.0)));
  lines += ringLine(r, hexRadius, 0.006) * 0.45;

  // Fine radial snowflake spokes
  float spokeAngle = abs(sin(aInner * 3.0));
  float spokeLine = smoothstep(0.014 / max(r, 0.12), 0.0, spokeAngle) * smoothstep(0.46, 0.42, r) * smoothstep(0.14, 0.2, r);
  lines += spokeLine * 0.36;

  // 6 orbiting miniature star nodes along the 0.65 ring
  for (int i = 0; i < 6; i++) {
    float nodeAngle = float(i) * (TAU / 6.0);
    vec2 nodePos = vec2(cos(nodeAngle), sin(nodeAngle)) * 0.65;
    float dNode = length(pMid - nodePos);
    lines += exp(-dNode * dNode * 1400.0) * 0.85;
  }

  // Layer 3: Periodic expanding golden energy wave (+ audio bass pulse)
  float waveCycle = fract(uTime * 0.16);
  float waveRadius = waveCycle * 0.96;
  float waveFade = (1.0 - waveCycle) * smoothstep(0.0, 0.12, waveCycle);
  float energyWave = exp(-pow((r - waveRadius) * 20.0, 2.0)) * waveFade * (0.58 + uAudioBass * 0.75);

  // Additional manual/climax wave trigger
  float burstWave = exp(-pow((r - uPulseWave) * 16.0, 2.0)) * (1.0 - uPulseWave) * step(0.001, uPulseWave) * 0.95;

  vec3 reflectionCol = mix(uSecondaryColor, uPrimaryColor, 0.45) * floorReflection * caustic;
  vec3 runeCol = mix(uPrimaryColor, vec3(1.0, 0.95, 0.8), clamp(lines * 0.5, 0.0, 1.0)) * lines * 0.82;
  vec3 waveCol = uPrimaryColor * (energyWave + burstWave) * 1.15;

  vec3 totalCol = (reflectionCol + runeCol + waveCol) * uIntensity;
  float alpha = clamp((floorReflection * 0.9 + lines * 0.78 + (energyWave + burstWave) * 0.85) * radialMask * uIntensity, 0.0, 0.9);

  if (alpha <= 0.003) discard;
  gl_FragColor = vec4(totalCol, alpha);
}
`,Fa=`
uniform float uTime;
uniform float uPixelRatio;
uniform float uIntensity;
uniform float uAudioBass;

attribute float aRadius;
attribute float aAngle;
attribute float aSpeed;
attribute float aSize;
attribute float aPhase;

varying float vAlpha;

void main() {
  float angle = aAngle + uTime * aSpeed;
  float r = aRadius + sin(uTime * 0.9 + aPhase) * 0.14 + uAudioBass * 0.22;
  float y = 0.08 + sin(uTime * 1.4 + aPhase * 2.0) * 0.16 + fract(aPhase) * 0.25;

  vec3 pos = vec3(cos(angle) * r, y, sin(angle) * r);
  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float depth = max(1.0, -mvPos.z);

  vAlpha = (0.45 + 0.55 * sin(uTime * 2.1 + aPhase * 3.0)) * uIntensity;
  gl_PointSize = clamp(aSize * (92.0 / depth) * uPixelRatio, 1.1, 10.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;
}
`,Oa=`
uniform vec3 uColor;
varying float vAlpha;

void main() {
  if (vAlpha <= 0.005) discard;
  vec2 uv = gl_PointCoord - 0.5;
  float r = length(uv);
  if (r > 0.5) discard;
  float shape = exp(-r * r * 22.0) * smoothstep(0.5, 0.1, r);
  gl_FragColor = vec4(uColor * 1.15, shape * 0.72 * vAlpha);
}
`;class Da{group=new J;planeMat;dustMat;pulseWave=0;constructor(t,e,s,i){this.group.position.set(0,t-.08,0);const a=new Mt(12.2,12.2,1,1);this.planeMat=new q({vertexShader:Ba,fragmentShader:Ga,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uTime:{value:0},uIntensity:{value:.72},uAudioBass:{value:0},uPulseWave:{value:0},uPrimaryColor:{value:new I(e.magicCirclePrimaryHex)},uSecondaryColor:{value:new I(e.magicCircleSecondaryHex)}}});const r=new $(a,this.planeMat);r.rotation.x=-Math.PI/2,r.renderOrder=1,this.group.add(r);const o=720,l=V(991225),c=new Z,n=new Float32Array(o*3),u=new Float32Array(o),d=new Float32Array(o),p=new Float32Array(o),m=new Float32Array(o),g=new Float32Array(o);for(let f=0;f<o;f++){const b=f%3,y=b===0?5.1:b===1?3.9:2.75;u[f]=y+(l()-.5)*.72,d[f]=l()*B,p[f]=(.09+l()*.12)*(b%2===0?1:-.8),m[f]=.55+l()*1.15,g[f]=l()*B}c.setAttribute("position",new z(n,3)),c.setAttribute("aRadius",new z(u,1)),c.setAttribute("aAngle",new z(d,1)),c.setAttribute("aSpeed",new z(p,1)),c.setAttribute("aSize",new z(m,1)),c.setAttribute("aPhase",new z(g,1)),c.boundingSphere=new Tt(new R,8),this.dustMat=new q({vertexShader:Fa,fragmentShader:Oa,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uTime:{value:0},uPixelRatio:{value:s},uIntensity:{value:.72},uAudioBass:{value:0},uColor:{value:new I(e.magicCirclePrimaryHex)}}});const v=new st(c,this.dustMat);v.frustumCulled=!1,v.renderOrder=2,this.group.add(v),i.trackObject3D(this.group)}triggerPulse(){this.pulseWave=.02}setIntensity(t){const e=yt.clamp(t,0,1.4);this.planeMat.uniforms.uIntensity.value=.72*e,this.dustMat.uniforms.uIntensity.value=.72*e,this.group.visible=e>.005}setPixelRatio(t){this.dustMat.uniforms.uPixelRatio.value=t}setThemeColors(t,e){this.planeMat.uniforms.uPrimaryColor.value.copy(t),this.planeMat.uniforms.uSecondaryColor.value.copy(e),this.dustMat.uniforms.uColor.value.copy(t)}update(t,e,s){this.group.visible&&(this.pulseWave>0&&(this.pulseWave+=t*.72,this.pulseWave>=1&&(this.pulseWave=0)),this.planeMat.uniforms.uTime.value=e,this.planeMat.uniforms.uAudioBass.value=s.bass,this.planeMat.uniforms.uPulseWave.value=this.pulseWave,this.dustMat.uniforms.uTime.value=e,this.dustMat.uniforms.uAudioBass.value=s.bass)}}const _a=`uniform float uTime;
uniform sampler2D uLightMap;
uniform float uValleySpan;
uniform vec3 uTint;
uniform vec3 uGold;
uniform float uTree;
uniform float uOpacity;
varying vec2 vLake;

// Coordinate-stable grain across the ice. Stretch the ripples along the
// local horizontal axis so the reflection follows the viewer during orbit.
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float iceNoise(vec2 p) {
  vec2 cell = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(cell), hash(cell + vec2(1.0, 0.0)), f.x),
             mix(hash(cell + vec2(0.0, 1.0)), hash(cell + 1.0), f.x), f.y);
}
void main() {
  vec2 dir = normalize(cameraPosition.xz + vec2(0.0001));
  vec2 p = vec2(dot(vLake, vec2(dir.y, -dir.x)), dot(vLake, dir));
  float r = length(vLake);
  float grain = hash(floor(vLake * 92.0));
  float snow = iceNoise(vLake * 0.84) + iceNoise(vLake * 3.25) * 0.24;
  float ripple = iceNoise(p * vec2(1.7, 21.0) + vec2(0.0, uTime * 0.32));
  float distant = smoothstep(2.0, 36.0, r);
  vec3 water = mix(vec3(0.006, 0.019, 0.043), vec3(0.039, 0.079, 0.134), distant);
  water += uTint * (0.015 + 0.04 * distant) * (snow * 0.5 + ripple);
  water *= 0.68 + 0.32 * ripple + 0.2 * grain;

  // Snow settles on the irregular shore and the island beneath the tree.
  float shore = smoothstep(25.0, 31.0, r + snow * 4.0 + sin(vLake.x * 0.33));
  float island = uTree * (1.0 - smoothstep(4.5, 5.7, r + snow * 0.88));
  vec3 frost = vec3(0.083, 0.143, 0.204) * (0.65 + 0.6 * snow + 0.26 * grain);
  vec2 light = texture2D(uLightMap, vLake / uValleySpan + 0.5).rg;
  frost *= 1.0 - light.r * 0.82;
  frost += vec3(0.59, 0.27, 0.065) * light.g;
  vec3 col = mix(water, frost, max(shore, island));
  col *= 1.0 - 0.78 * uTree * (1.0 - smoothstep(2.7, 5.5, r));

  // Broken warm reflections beneath the garlands and light on the snow.
  float beam = max(0.0, 1.0 - abs(p.x + (ripple - 0.5) * 1.3) / 4.4);
  float streaks = pow(ripple, 5.0) * (0.55 + grain * 0.55);
  float glow = beam * beam * (streaks * 1.12 + 0.085) * smoothstep(3.0, 5.8, p.y);
  glow *= 1.0 - smoothstep(10.0, 23.0, p.y);
  float tree = 1.0 - smoothstep(1.1, 3.9, abs(p.x) + 0.17 * p.y + (ripple - 0.55));
  col *= 1.0 - 0.5 * tree * uTree * smoothstep(4.0, 5.0, p.y);
  col += uTint * streaks * 0.069 * smoothstep(5.0, 10.0, abs(p.x));
  glow += 0.038 * island + 0.025 * exp(-abs(r - 4.65) * 2.0);
  col += uGold * glow * uTree;
  col += vec3(0.14, 0.21, 0.25) * smoothstep(0.993, 1.0, grain) * snow;
  gl_FragColor = vec4(col, uOpacity);
}
`,dt=512,pe=32,Ms=120,Wa=24122026,me=[.056,.11,.18],_t=[.005,.014,.033],ge=[2.6,1.05,.24];function It(h,t){return[h[0]*t,h[1]*t,h[2]*t]}function fe(h,t,e,s=0){const i=Math.sin(h)*t,a=-Math.cos(h)*t,r=Math.cos(h+s),o=Math.sin(h+s);return(l,c,n=0)=>[i+l*r-n*o,e+c,a+l*o+n*r]}class $a{rng=V(Wa);positions=[];colors=[];lamps=[];sectors=Array.from({length:pe},()=>({bounds:new hs,indices:[]}));vertexIndices=new WeakMap;point=new R;lightMap=new Uint8Array(dt*dt*2);pool([t,,e],s,i,a=1){const r=dt/Ms,o=t*r+(dt-1)*.5,l=e*r+(dt-1)*.5,c=s*r;for(let n=Math.max(0,Math.ceil(l-c));n<=Math.min(dt-1,l+c);n++)for(let u=Math.max(0,Math.ceil(o-c));u<=Math.min(dt-1,o+c);u++){const d=((u-o)**2+(n-l)**2)/(c*c);if(d>1)continue;const p=(n*dt+u)*2+i;this.lightMap[p]=Math.min(255,this.lightMap[p]+(1-d)**2*a*255)}}vertex(t,e,s){s.expandByPoint(this.point.fromArray(t));const i=this.vertexIndices.get(t);if(i!==void 0){const r=i*3;if(this.colors[r]===e[0]&&this.colors[r+1]===e[1]&&this.colors[r+2]===e[2])return i}const a=this.positions.length/3;return this.positions.push(...t),this.colors.push(...e),this.vertexIndices.set(t,a),a}tri(t,e,s,i,a=i,r=i){const o=Math.atan2(t[0],-t[2])/B+.5,{bounds:l,indices:c}=this.sectors[Math.floor(o*pe)%pe];c.push(this.vertex(t,i,l),this.vertex(e,a,l),this.vertex(s,r,l))}quad(t,e,s,i,a,r=a){this.tri(t,e,s,a,a,r),this.tri(t,s,i,a,r,r)}ridge(t,e,s,i,a){const r=a?1024:512,o=a?32:16,l=new Float32Array(r+1);for(let d=0;d<r;d+=o)l[d]=e+this.rng()*s;l[r]=l[0];for(let d=o;d>1;d/=2)for(let p=0;p<r;p+=d){const m=(this.rng()-.5)*s*(d/(o*1.4))**.82;l[p+d/2]=(l[p]+l[p+d])*.5+m}const c=a?6:2;let n=[],u=[];for(let d=0;d<=c;d++){const p=[],m=[],g=d/c;for(let v=0;v<r;v++){const f=B*v/r,b=l[v],y=l[(v+4)%r]-l[(v+r-4)%r],M=Math.sin(45*f)*.8+Math.cos(13*f)+this.rng()-.5,A=rt(b,-1.5,g)+M*1.6*Math.sin(Math.PI*g),T=-(b*.7+2.8)*g+Math.sin(22*f)*1.2*g,C=g*((6.2+M*1.8)*Math.sin(f*11+.56)+3.2);p.push(fe(f,t+T,A)(C,0));const w=.77+.19*Math.tanh(y)+.08*M,S=a&&(d===0||A+y*.45+this.rng()>9.8+4.2*g)?It(me,1.35*w):It(i,(1-g*.45)*w);m.push(S)}if(d>0)for(let v=0;v<r;v++){const f=(v+1)%r;this.tri(n[v],n[f],p[v],u[v],u[f],m[v]),this.tri(p[v],n[f],p[f],m[v],u[f],m[f])}n=p,u=m}}pine(t,e,s,i){const a=fe(t,e,-.14),r=s*(.103+this.rng()*.082),o=i?5:12,l=i?It(_t,1.45):It(_t,.46+this.rng()*.46),c=It(me,i?.38:.32+this.rng()*.62);this.pool(a(0,0),r*2.25+.45,0),this.pool(a(-r,0,-r),r*3.5,0,.52),this.tri(a(-.06,0),a(.06,0),a(0,s),l);for(let n=0;n<o;n++){const u=n/o,d=(1-u)*s,p=s/o*1.9,m=r*(.14+u)*(.67+this.rng()*.59),g=a(0,d,-.06*m),v=a(0,d-p*.85,m*.42);for(const f of[-1,1]){const b=a(f*m*(.82+.39*this.rng()),d-p*(.85+this.rng()*.32));if(this.tri(g,v,b,c,l,l),!i){const y=a(f*m*(.67+this.rng()*.52),d-p*(.55+this.rng()*.4),m*.48);this.tri(a(0,d-p*.24,m*.26),y,v,c,c,l),this.tri(v,y,a(f*m*.58,d-p*1.08,m*.45),l,c,l)}}}}cabin(t,e,s){const i=fe(t,e,.05,this.rng()*1.1-.55),a=(l,c,n=1)=>i(l*s,c*s,n*s);this.pool(a(0,0,0),s*2.65,0),this.pool(a(0,0,1.35),s*2.2,1);const r=[.073,.047,.042],o=[.16,.27,.37];this.quad(a(-1,1),a(1,1),a(1,0),a(-1,0),r,_t),this.tri(a(-1,1),a(1,1),a(0,1.8),r);for(const l of[-1,1]){this.quad(a(l,1),a(l,1,-1),a(l,0,-1),a(l,0),_t),this.quad(a(0,1.88,-1.16),a(0,1.88,1.16),a(l*1.24,.9,1.16),a(l*1.24,.9,-1.16),o,It(me,l<0?1.5:.62));const c=l*.56;this.quad(a(c-.18,.72,1.02),a(c+.18,.72,1.02),a(c+.18,.32,1.02),a(c-.18,.32,1.02),ge),this.quad(a(l*1.02,.69,.52),a(l*1.02,.69,.25),a(l*1.02,.38,.25),a(l*1.02,.38,.52),ge),this.lamps.push(...a(c,.5,1.1)),this.quad(a(c-.022,.72,1.03),a(c+.022,.72,1.03),a(c+.022,.32,1.03),a(c-.022,.32,1.03),r)}this.quad(a(.55,1.85,.55),a(.78,1.85,.55),a(.78,1.04,.55),a(.55,1.04,.55),_t),this.quad(a(-.09,1.38,1.01),a(.09,1.38,1.01),a(.09,1.16,1.01),a(-.09,1.16,1.01),ge)}}function qa(h,t){const e=t.reduce((c,n)=>c+n.indices.length,0),s=h.getAttribute("position").count<65535?Uint16Array:Uint32Array,i=new s(e*2);let a=0;const r=t.map(({bounds:c,indices:n})=>{const u=a;return i.set(n,u),a+=n.length,{bounds:c.expandByScalar(.001),start:u,end:a}});i.copyWithin(e,0,e),h.setIndex(new z(i,1)),h.setDrawRange(0,e);const o=new ls,l=new si;return(c,n)=>{o.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(n),l.setFromProjectionMatrix(o);let u=e,d=0,p=0,m=0;for(const{bounds:g,start:v,end:f}of r)l.intersectsBox(g)&&(v-d>p&&(p=v-d,m=v),u=Math.min(u,v),d=f);e-d+u>=p?h.setDrawRange(u,Math.max(0,d-u)):h.setDrawRange(m,e-p)}}function Ua(){const h=new $a;h.ridge(92,5.4,10.4,[.028,.059,.116],!0),h.ridge(69,3.5,6,[.017,.044,.081],!1),h.ridge(56,1.5,4.5,[.01,.029,.063],!1);for(let a=0;a<380;a++){const r=B*(a+h.rng())/380;h.pine(r,47+h.rng()*7,2.6+3.5*h.rng(),!0)}for(let a=0;a<214;a++){const r=B*(a+h.rng())/214;h.pine(r,34+h.rng()*12,rt(2.1,7.6,h.rng()**1.8),!1)}for(const a of[-.8,.39,1.72,2.7,3.6,4.68])for(let r=0;r<8;r++)h.cabin(a+r*.052,33+h.rng()*6,.34+.43*h.rng()),h.pine(a+r*.052-.02,30+h.rng()*5,.9+h.rng()*2.7,!1);const t=new Z;t.setAttribute("position",new St(h.positions,3)),t.setAttribute("color",new St(h.colors,3));const e=qa(t,h.sectors),s=new Z;s.setAttribute("position",new St(h.lamps,3));const i=new ti(h.lightMap,dt,dt,ei);return i.magFilter=i.minFilter=Ut,i.needsUpdate=!0,{land:t,lamps:s,lightMap:i,selectTerrain:e}}const Va=`
uniform vec3 uTint;
varying vec3 vColor;
void main() {
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  vec3 haze = vec3(0.041, 0.081, 0.15) + uTint * 0.029;
  float distanceFog = smoothstep(40.0, 124.0, -view.z);
  float lowFog = 1.0 - smoothstep(0.0, 9.0, position.y);
  vColor = mix(color * (0.9 + uTint * 0.4), haze, distanceFog * (0.10 + 0.48 * lowFog));
  gl_Position = projectionMatrix * view;
}
`,Na=`
varying vec3 vColor;
uniform float uOpacity;
void main() {
  gl_FragColor = vec4(vColor, uOpacity);
}
`,Ya=`
varying vec2 vLake;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vLake = world.xz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,ja=`
uniform float uPixelRatio;
void main() {
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = clamp(1340.0 / max(1.0, -view.z), 3.0, 75.0) * uPixelRatio;
  gl_Position = projectionMatrix * view;
}
`,Xa=`
uniform float uOpacity;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float r2 = dot(p, p);
  float intensity = exp(-r2 * 26.0) * 0.18 + exp(-r2 * 125.0) * 0.7;
  gl_FragColor = vec4(1.0, 0.41, 0.092, intensity * uOpacity);
}
`;class Za{group=new J;uniforms;land;lake;enabled=!0;visibility=1;constructor(t,e){const{land:s,lamps:i,lightMap:a,selectTerrain:r}=Ua();this.uniforms={uLightMap:{value:e.track(a)},uValleySpan:{value:Ms},uTime:{value:0},uOpacity:{value:1},uTree:{value:1},uPixelRatio:{value:1},uTint:{value:new I(t.rimLightHex)},uGold:{value:new I(t.ribbonPrimaryHex)}},this.land=new q({uniforms:this.uniforms,vertexShader:Va,fragmentShader:Na,vertexColors:!0,transparent:!0,side:Nt,forceSinglePass:!0}),this.lake=new q({uniforms:this.uniforms,vertexShader:Ya,fragmentShader:_a,transparent:!0});const o=new q({uniforms:this.uniforms,vertexShader:ja,fragmentShader:Xa,blending:Y,transparent:!0,depthWrite:!1}),l=new $(s,this.land);l.onBeforeRender=(u,d,p)=>r(p,l.matrixWorld);const c=new $(new ii(85,80),this.lake);c.rotation.x=-Math.PI/2;const n=new st(i,o);c.renderOrder=-4,l.renderOrder=-3,n.renderOrder=-2,this.group.add(c,l,n),this.group.position.y=xt-.12,e.trackObject3D(this.group)}get isEnabled(){return this.enabled}setEnabled(t){this.enabled=t,this.group.visible=t}setVisibility(t){this.visibility=yt.clamp(t,0,1)}setColors(t,e){this.uniforms.uTint.value.copy(t),this.uniforms.uGold.value.copy(e)}setPixelRatio(t){this.uniforms.uPixelRatio.value=t}setTreeVisibility(t){this.uniforms.uTree.value=t}update(t,e){if(!this.enabled)return;const s=this.visibility*gi(.15,2.8,e.position.y-this.group.position.y);this.group.visible=s>.01,this.uniforms.uOpacity.value=s,this.uniforms.uTime.value=t,this.lake.depthWrite=this.land.depthWrite=s>.85}}const Qa=`
uniform float uWinter;
uniform float uTime;
uniform float uIntensity;
uniform vec3 uBgInner;
uniform vec3 uBgOuter;
uniform vec3 uNebulaPrimary;
uniform vec3 uNebulaSecondary;
uniform vec3 uNebulaGold;

varying vec3 vSky;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise3d(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
        mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
        mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise3d(p);
    p = p * 2.04 + vec3(11.3, 7.1, 4.7);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 dir = normalize(position);
  float t = uTime * 0.018;

  // Vertical cosmic horizon gradient + subtle radial atmospheric depth behind the tree
  float horizon = smoothstep(-0.55, 0.28, dir.y) * (1.0 - smoothstep(-0.1, 0.92, dir.y));
  vec3 bg = mix(uBgOuter, uBgInner, horizon * 1.15);

  // Slow drifting cosmic nebula clouds
  vec3 sampleP = dir * 2.4 + vec3(t, t * 0.45, -t * 0.65);
  float n1 = fbm(sampleP);
  float n2 = fbm(dir * 3.8 - vec3(t * 0.7, -t * 0.4, t * 0.5) + n1 * 0.85);

  // Diagonal Milky-Way dust band sweeping softly behind the tree
  float slope = dir.y * 1.35 - dir.x * 0.48 + 0.06;
  float band = exp(-slope * slope * 2.6);
  float wisp1 = smoothstep(0.38, 0.8, n1) * (0.55 + 0.65 * band);
  float wisp2 = smoothstep(0.44, 0.84, n2) * band;

  vec3 nebula = uNebulaPrimary * wisp1 * 1.15;
  nebula += uNebulaSecondary * wisp2 * 0.92;
  nebula += uNebulaGold * smoothstep(0.54, 0.88, n1 * n2 * 1.75) * band * 0.78;

  vec3 col = bg + nebula * uIntensity;

  float dusk = 1.0 - smoothstep(-0.12, 0.29, dir.y);
  vec3 zenith = vec3(0.006, 0.013, 0.038) + uBgInner * 0.64;
  vec3 horizonLight = vec3(0.069, 0.178, 0.255) + uNebulaPrimary * 0.86;
  vec3 winter = mix(zenith, horizonLight, dusk * dusk) + nebula * 0.81;
  vSky = mix(col, winter, uWinter * uIntensity);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ka=`
varying vec3 vSky;
void main() {
  float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584)))) - 0.5;
  gl_FragColor = vec4(max(vec3(0.0), vSky + grain / 410.0), 1.0);
}
`,Ja=`
uniform float uTime;
uniform float uPixelRatio;
uniform float uOpacity;
uniform float uAudioHigh;

attribute float aSize;
attribute float aPhase;
attribute vec3 aColor;

varying vec3 vColor;
varying float vAlpha;

void main() {
  float twinkle = 0.55 + 0.45 * sin(uTime * (1.2 + fract(aPhase) * 2.2) + aPhase * 6.28318);
  vColor = aColor * (0.85 + twinkle * 0.4 + uAudioHigh * 0.25);
  vAlpha = (0.35 + twinkle * 0.65) * uOpacity;

  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float depth = max(1.0, -mvPos.z);
  gl_PointSize = clamp(aSize * (240.0 / depth) * uPixelRatio, 1.0, 8.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;
}
`,to=`
varying vec3 vColor;
varying float vAlpha;

void main() {
  if (vAlpha <= 0.004) discard;
  vec2 uv = gl_PointCoord - 0.5;
  float r = length(uv);
  if (r > 0.5) discard;
  float core = exp(-r * r * 30.0);
  float halo = exp(-r * r * 9.0) * 0.35;
  gl_FragColor = vec4(vColor, (core + halo) * smoothstep(0.5, 0.1, r) * vAlpha);
}
`;class eo{group=new J;nebulaMat;starMat;starPoints;maxStarCount;constructor(t,e,s,i){this.maxStarCount=t;const a=new oe(135,112,64);this.nebulaMat=new q({vertexShader:Qa,fragmentShader:Ka,side:cs,depthWrite:!1,uniforms:{uTime:{value:0},uWinter:{value:1},uIntensity:{value:.92},uBgInner:{value:new I(e.bgInnerHex)},uBgOuter:{value:new I(e.bgOuterHex)},uNebulaPrimary:{value:new I(e.nebulaPrimaryHex)},uNebulaSecondary:{value:new I(e.nebulaSecondaryHex)},uNebulaGold:{value:new I(e.nebulaGoldHex)}}});const r=new $(a,this.nebulaMat);r.renderOrder=-10,this.group.add(r);const o=V(31415926),l=new Z,c=new Float32Array(t*3),n=new Float32Array(t),u=new Float32Array(t),d=new Float32Array(t*3),p=[[1,.97,.9],[.98,.88,.68],[.82,.92,1],[.86,.98,.93]];for(let m=0;m<t;m++){const g=42+o()*68,v=o()*B,f=o()*2-1,b=Math.sqrt(Math.max(0,1-f*f));c[m*3]=g*b*Math.cos(v),c[m*3+1]=g*f,c[m*3+2]=g*b*Math.sin(v),n[m]=.38+Math.pow(o(),3.6)*1.75,u[m]=o();const y=p[Math.floor(o()*p.length)],M=.55+o()*.55;d[m*3]=y[0]*M,d[m*3+1]=y[1]*M,d[m*3+2]=y[2]*M}l.setAttribute("position",new z(c,3)),l.setAttribute("aSize",new z(n,1)),l.setAttribute("aPhase",new z(u,1)),l.setAttribute("aColor",new z(d,3)),this.starMat=new q({vertexShader:Ja,fragmentShader:to,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uTime:{value:0},uPixelRatio:{value:s},uOpacity:{value:.9},uAudioHigh:{value:0}}}),this.starPoints=new st(l,this.starMat),this.starPoints.renderOrder=-5,this.group.add(this.starPoints),i.trackObject3D(this.group)}setWinter(t){this.nebulaMat.uniforms.uWinter.value=t?1:0}setStarCount(t){const e=Math.max(200,Math.min(this.maxStarCount,t));this.starPoints.geometry.setDrawRange(0,e)}setVisibility(t,e){this.nebulaMat.uniforms.uIntensity.value=t,this.starMat.uniforms.uOpacity.value=e}setPixelRatio(t){this.starMat.uniforms.uPixelRatio.value=t}setThemeColors(t,e,s,i,a){this.nebulaMat.uniforms.uBgInner.value.copy(t),this.nebulaMat.uniforms.uBgOuter.value.copy(e),this.nebulaMat.uniforms.uNebulaPrimary.value.copy(s),this.nebulaMat.uniforms.uNebulaSecondary.value.copy(i),this.nebulaMat.uniforms.uNebulaGold.value.copy(a)}update(t,e){this.nebulaMat.uniforms.uTime.value=t,this.starMat.uniforms.uTime.value=t,this.starMat.uniforms.uAudioHigh.value=e.high,this.starPoints.rotation.y=t*.008}}const so=`
uniform float uTime;
uniform float uPixelRatio;
uniform float uFallSpeed;
uniform float uOpacity;
uniform float uAudioHigh;

attribute float aSize;
attribute float aSpeed;
attribute float aPhase;
attribute float aDepthLayer; // 0 = far crisp, 0.5 = mid crystal, 1.0 = foreground soft bokeh

varying float vDepthLayer;
varying float vRotation;
varying float vAlpha;

void main() {
  float t = uTime * uFallSpeed;
  float spanY = 26.0;

  // Seamless vertical wrap around the scene volume
  float y = mod(position.y - t * aSpeed + 13.0, spanY) - 13.0;

  // Gentle wind drift with multi-frequency sway
  float swayX = sin(t * 0.55 + aPhase * 6.28318 + y * 0.25) * (0.45 + aDepthLayer * 0.4);
  float swayZ = cos(t * 0.45 + aPhase * 4.71239 + y * 0.2) * (0.35 + aDepthLayer * 0.3);

  vec3 pos = vec3(position.x + swayX, y, position.z + swayZ);

  // Fade gently near top/bottom wrap boundaries so flakes never pop in/out
  float verticalFade = smoothstep(-13.0, -9.8, y) * smoothstep(13.0, 9.8, y);

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float depth = max(1.0, -mvPos.z);

  // Foreground near-camera bokeh softness
  float nearSoft = smoothstep(1.2, 4.2, depth);
  vDepthLayer = aDepthLayer;
  vRotation = aPhase * 6.28318 + uTime * (0.45 + aDepthLayer * 0.35);

  float shimmer = 0.8 + 0.2 * sin(uTime * 2.4 + aPhase * 12.0) + uAudioHigh * 0.22;
  float baseOpacity = mix(0.26, 0.095, step(0.8, aDepthLayer));
  vAlpha = verticalFade * nearSoft * baseOpacity * shimmer * uOpacity;

  float sizeBoost = mix(1.0, 2.0, step(0.8, aDepthLayer));
  gl_PointSize = clamp(aSize * sizeBoost * (94.0 / depth) * uPixelRatio, 1.1, 30.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;
}
`,io=`
uniform vec3 uTint;

varying float vDepthLayer;
varying float vRotation;
varying float vAlpha;

void main() {
  if (vAlpha <= 0.003) discard;

  vec2 uv = gl_PointCoord - 0.5;
  float r = length(uv);
  if (r > 0.5) discard;

  float c = cos(vRotation);
  float s = sin(vRotation);
  vec2 ruv = mat2(c, -s, s, c) * uv;

  float shape = 0.0;
  if (vDepthLayer > 0.8) {
    // Foreground out-of-focus cinematic bokeh disc
    float disc = smoothstep(0.5, 0.16, r);
    float ring = exp(-pow((r - 0.28) * 6.5, 2.0)) * 0.24;
    shape = disc * 0.72 + ring;
  } else if (vDepthLayer > 0.35) {
    // Mid-ground crisp 6-fold crystalline snowflake
    float angle = atan(ruv.y, ruv.x);
    float arms = pow(abs(cos(angle * 3.0)), 6.0);
    float core = exp(-r * r * 26.0);
    float crystal = smoothstep(0.46, 0.12, r) * (0.38 + 0.62 * arms) * exp(-r * 3.2);
    shape = clamp(core * 0.85 + crystal, 0.0, 1.0);
  } else {
    // Far delicate snow pinpoint
    shape = exp(-r * r * 18.0) * smoothstep(0.5, 0.12, r);
  }

  gl_FragColor = vec4(uTint * 0.96, shape * vAlpha);
}
`;class ao{points;material;maxCount;speedScale=1;constructor(t,e,s,i){this.maxCount=t;const a=V(20261224),r=new Z,o=new Float32Array(t*3),l=new Float32Array(t),c=new Float32Array(t),n=new Float32Array(t),u=new Float32Array(t);for(let d=0;d<t;d++){const p=a();let m=0,g=28,v=28,f=0;p<.46?(m=0,g=34,v=18,f=-10,l[d]=.55+a()*.65,c[d]=.55+a()*.45):p<.976?(m=.55,g=24,v=22,f=0,l[d]=.85+a()*.85,c[d]=.7+a()*.62):(m=1,g=18,v=8,f=12,l[d]=1.05+a()*1.05,c[d]=.9+a()*.6),o[d*3]=(a()-.5)*g,o[d*3+1]=(a()-.5)*26,o[d*3+2]=(a()-.5)*v+f,n[d]=a()*B,u[d]=m}r.setAttribute("position",new z(o,3)),r.setAttribute("aSize",new z(l,1)),r.setAttribute("aSpeed",new z(c,1)),r.setAttribute("aPhase",new z(n,1)),r.setAttribute("aDepthLayer",new z(u,1)),r.boundingSphere=new Tt(new R,36),this.material=new q({vertexShader:so,fragmentShader:io,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uTime:{value:0},uPixelRatio:{value:s},uFallSpeed:{value:1},uOpacity:{value:.92},uAudioHigh:{value:0},uTint:{value:new I(e.snowTintHex)}}}),this.points=new st(r,this.material),this.points.frustumCulled=!1,this.points.renderOrder=6,i.track(r),i.track(this.material)}setCountAndSpeed(t,e){const s=Math.max(0,Math.min(this.maxCount,Math.round(t)));this.points.geometry.setDrawRange(0,s),this.speedScale=e}setOpacity(t){this.material.uniforms.uOpacity.value=t,this.points.visible=t>.005}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}setTint(t){this.material.uniforms.uTint.value.copy(t)}update(t,e){this.points.visible&&(this.material.uniforms.uTime.value=t,this.material.uniforms.uFallSpeed.value=this.speedScale,this.material.uniforms.uAudioHigh.value=e.high)}}const oo=`
uniform float uTime;
uniform float uPixelRatio;
uniform float uOpacity;
uniform float uAudioMid;

attribute float aRadius;
attribute float aAngle;
attribute float aHeight;
attribute float aSpeed;
attribute float aSize;
attribute float aPhase;

varying float vAlpha;

void main() {
  float angle = aAngle + uTime * aSpeed * (1.0 + uAudioMid * 0.45);
  float r = aRadius + sin(uTime * 0.55 + aPhase) * (0.45 + uAudioMid * 0.35);
  float y = aHeight + cos(uTime * 0.48 + aPhase * 1.7) * 0.65;

  vec3 pos = vec3(cos(angle) * r, y, sin(angle) * r);
  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float depth = max(1.0, -mvPos.z);

  float twinkle = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(uTime * 1.9 + aPhase * 5.0), 1.8);
  vAlpha = twinkle * smoothstep(2.0, 5.5, depth) * uOpacity;

  gl_PointSize = clamp(aSize * (72.0 / depth) * uPixelRatio, 1.1, 11.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;
}
`,ro=`
uniform vec3 uColor;
varying float vAlpha;

void main() {
  if (vAlpha <= 0.004) discard;
  vec2 uv = gl_PointCoord - 0.5;
  float r = length(uv);
  if (r > 0.5) discard;
  float core = exp(-r * r * 24.0);
  float halo = exp(-r * r * 6.5) * 0.48;
  gl_FragColor = vec4(uColor * 1.15, (core + halo) * smoothstep(0.5, 0.14, r) * 0.46 * vAlpha);
}
`;class no{points;material;constructor(t,e,s,i){const a=V(8881225),r=new Z,o=new Float32Array(t*3),l=new Float32Array(t),c=new Float32Array(t),n=new Float32Array(t),u=new Float32Array(t),d=new Float32Array(t),p=new Float32Array(t);for(let m=0;m<t;m++)l[m]=3.6+Math.pow(a(),.78)*12.5,c[m]=a()*B,n[m]=-5.2+a()*14.5,u[m]=(.025+a()*.065)*(a()<.75?1:-.7),d[m]=.48+Math.pow(a(),1.8)*1.35,p[m]=a()*B;r.setAttribute("position",new z(o,3)),r.setAttribute("aRadius",new z(l,1)),r.setAttribute("aAngle",new z(c,1)),r.setAttribute("aHeight",new z(n,1)),r.setAttribute("aSpeed",new z(u,1)),r.setAttribute("aSize",new z(d,1)),r.setAttribute("aPhase",new z(p,1)),r.boundingSphere=new Tt(new R,22),this.material=new q({vertexShader:oo,fragmentShader:ro,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uTime:{value:0},uPixelRatio:{value:s},uOpacity:{value:.78},uAudioMid:{value:0},uColor:{value:new I(e.stardustHex)}}}),this.points=new st(r,this.material),this.points.frustumCulled=!1,this.points.renderOrder=3,i.track(r),i.track(this.material)}setOpacity(t){this.material.uniforms.uOpacity.value=.78*t}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}setColor(t){this.material.uniforms.uColor.value.copy(t)}update(t,e){this.material.uniforms.uTime.value=t,this.material.uniforms.uAudioMid.value=e.mid}}const lo=`
uniform float uTime;
uniform float uPhase;

varying vec3 vCurtain;

void main() {
  float x = uv.x;
  float drift = uTime * 0.11 + uPhase;
  float wave = sin(x * 10.0 + drift) + 0.48 * sin(x * 24.0 - drift);
  float fold = sin(x * 31.0 + 1.9 * wave + drift) * 0.035;
  float rim = 0.30 + wave * 0.14 + fold;
  vCurtain = vec3(uv, rim);
  vec3 pos = position;
  pos.z += wave * (0.85 + uv.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,ho=`
uniform float uTime;
uniform float uIntensity;
uniform float uPhase;
uniform float uAudioEnergy;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
varying vec3 vCurtain;

float hash(float n) {
  float p = fract(n * 0.1031);
  p *= p + 33.33;
  return fract(p * (p + p));
}

float noise(float x) {
  float i = floor(x);
  return mix(hash(i), hash(i + 1.0), smoothstep(0.0, 1.0, fract(x)));
}

void main() {
  float x = vCurtain.x;
  float y = vCurtain.y;
  float h = y - vCurtain.z;
  float drift = uTime * 0.062 + uPhase;
  float s = x + h * (x - 0.5) * 0.13;
  float flutes = noise(s * 61.0 + drift);
  float rays = noise(s * 460.0 + drift * 2.1) * 0.48 + noise(s * 1120.0 - drift) * 0.22;
  float waves = noise(s * 9.0 - drift) * 0.53 + 0.47;
  float height = h + 0.016 * flutes;
  float veil = smoothstep(-0.055, 0.073, height) * exp(-max(height, 0.0) * 5.3);
  float falloff = smoothstep(0.0, 0.18, min(x, 1.0 - x)) * smoothstep(0.0, 0.24, 1.0 - y);
  float shine = (0.25 + flutes * 0.64 + rays) * waves * falloff;
  float intensity = uIntensity * (1.0 + 0.46 * uAudioEnergy) * (1.0 - 0.21 * uPhase);
  vec3 cyan = mix(uColorPrimary, vec3(0.047, 0.71, 0.68), 0.33);
  vec3 violet = mix(uColorSecondary, vec3(0.26, 0.15, 0.73), 0.7);
  vec3 color = mix(cyan, violet, smoothstep(0.01, 0.5, h));
  gl_FragColor = vec4(color, intensity * veil * shine * 0.30);
}
`;class co{group=new J;materials=[];constructor(t,e){const s=new I(t.rimLightHex),i=new I(t.nebulaSecondaryHex).lerp(new I(t.treeOuterHex),.45),a=[{radius:46,height:23,arc:Math.PI*.72,y:12,rotY:Math.PI-.1,phase:0},{radius:55,height:26,arc:Math.PI*.86,y:15.1,rotY:Math.PI+.14,phase:2.4}];for(const r of a){const o=new rs(r.radius,r.radius*.92,r.height,160,3,!0,-r.arc*.5,r.arc),l=new q({vertexShader:lo,fragmentShader:ho,transparent:!0,depthWrite:!1,side:cs,blending:Y,uniforms:{uTime:{value:0},uIntensity:{value:.92},uPhase:{value:r.phase},uAudioEnergy:{value:0},uColorPrimary:{value:s.clone()},uColorSecondary:{value:i.clone()}}}),c=new $(o,l);c.position.set(0,r.y,4),c.rotation.y=r.rotY,c.renderOrder=-6,this.group.add(c),this.materials.push(l),e.track(o),e.track(l)}}setIntensity(t){const e=yt.clamp(t,0,1.4);for(const s of this.materials)s.uniforms.uIntensity.value=.92*e;this.group.visible=e>.005}setThemeColors(t,e){for(const s of this.materials)s.uniforms.uColorPrimary.value.copy(t),s.uniforms.uColorSecondary.value.copy(e)}update(t,e){if(this.group.visible)for(const s of this.materials)s.uniforms.uTime.value=t,s.uniforms.uAudioEnergy.value=e.energy}}const ft=64;class uo{bands=new Float32Array(ft);analyser=null;freqData=new Uint8Array(new ArrayBuffer(256));sampleRate=48e3;smoothBass=0;smoothMid=0;smoothHigh=0;smoothEnergy=0;rollingEnergy=.15;climaxCooldown=0;attach(t,e){this.analyser=t,this.analyser.fftSize=1024,this.analyser.smoothingTimeConstant=.78,this.sampleRate=e,this.freqData=new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount))}sample(t,e,s=1){if(this.climaxCooldown=Math.max(0,this.climaxCooldown-t),!this.analyser||!e){this.smoothBass=Q(this.smoothBass,0,5,t),this.smoothMid=Q(this.smoothMid,0,5,t),this.smoothHigh=Q(this.smoothHigh,0,5,t),this.smoothEnergy=Q(this.smoothEnergy,0,5,t);for(let g=0;g<ft;g++)this.bands[g]=Q(this.bands[g],0,6.5,t);return{bass:this.smoothBass,mid:this.smoothMid,high:this.smoothHigh,energy:this.smoothEnergy,climax:!1,active:!1}}this.analyser.getByteFrequencyData(this.freqData);const i=Math.max(8,Math.min(this.freqData.length-1,Math.floor(11e3/(this.sampleRate/this.analyser.fftSize))));for(let g=0;g<ft;g++){const v=g/ft,f=(g+1)/ft,b=Math.floor(Math.pow(i,v)),y=Math.max(b+1,Math.floor(Math.pow(i,f))),M=this.averageRange(b,Math.min(i,y)),A=K(Math.pow(M,.88)*s*1.25,0,1);this.bands[g]=Q(this.bands[g],A,A>this.bands[g]?14:6,t)}const a=this.sampleRate/this.analyser.fftSize,r=this.averageRange(Math.floor(25/a),Math.ceil(180/a)),o=this.averageRange(Math.floor(180/a),Math.ceil(2200/a)),l=this.averageRange(Math.floor(2200/a),Math.ceil(11e3/a)),c=g=>K(Math.pow(g,.92)*s,0,1.15),n=c(r*1.18),u=c(o*1.25),d=c(l*1.38),p=n*.45+u*.38+d*.17;this.smoothBass=Q(this.smoothBass,n,n>this.smoothBass?11:4.5,t),this.smoothMid=Q(this.smoothMid,u,u>this.smoothMid?10:4.2,t),this.smoothHigh=Q(this.smoothHigh,d,d>this.smoothHigh?13:5.2,t),this.smoothEnergy=Q(this.smoothEnergy,p,6.5,t),this.rollingEnergy=Q(this.rollingEnergy,Math.max(.08,this.smoothEnergy),.45,t);let m=!1;return this.climaxCooldown<=0&&this.smoothEnergy>.34&&this.smoothEnergy>this.rollingEnergy*1.38&&this.smoothBass>.3&&(m=!0,this.climaxCooldown=4.6),{bass:this.smoothBass,mid:this.smoothMid,high:this.smoothHigh,energy:this.smoothEnergy,climax:m,active:!0}}averageRange(t,e){const s=Math.max(0,t),i=Math.min(this.freqData.length-1,Math.max(s+1,e));let a=0;for(let r=s;r<=i;r++)a+=this.freqData[r];return a/((i-s+1)*255)}}class po{mesh;material;dummy=new ee;baseY;ringRadius=5.45;fadeOpacity=0;constructor(t,e,s){this.baseY=t-.04;const i=new Ft(.055,1,.055);i.translate(0,.5,0),this.material=new nt({color:new I(e.ribbonPrimaryHex),transparent:!0,opacity:0,blending:Y,depthWrite:!1}),this.mesh=new Et(i,this.material,ft),this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,s.track(this.mesh),s.track(i),s.track(this.material)}setColor(t){this.material.color.copy(t)}update(t,e,s,i){const a=i?.72:0;if(this.fadeOpacity=Q(this.fadeOpacity,a,4.2,t),this.fadeOpacity<.008){this.mesh.visible=!1;return}this.mesh.visible=!0,this.material.opacity=this.fadeOpacity;const r=ft/2,o=e*.1;for(let l=0;l<ft;l++){const c=l<r?l*2:(ft-1-l)*2,n=s[Math.min(s.length-1,c)]??0,u=l/ft*B+o,d=.08+n*1.65;this.dummy.position.set(Math.cos(u)*this.ringRadius,this.baseY,Math.sin(u)*this.ringRadius),this.dummy.rotation.set(0,-u,0),this.dummy.scale.set(1,d,1),this.dummy.updateMatrix(),this.mesh.setMatrixAt(l,this.dummy.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}}class mo{treeRoot=new J;metrics;particleSystem;spiralRibbon;branches;decorations;starTopper;magicCircle;spectrumRing;landscape;environment;aurora;snow;stardust;innerShadowCore;autoRotateSpeed;autoRotateEnabled=!0;constructor(t,e,s,i,a,r){this.autoRotateSpeed=e.treeRotationSpeed,this.metrics={baseY:xt,topY:xt+ut.treeHeight,height:ut.treeHeight,baseRadius:ut.treeRadius,layers:e.canopyLayers},this.environment=new eo(s.starfieldCount,i,a,r),t.add(this.environment.group),this.landscape=new Za(i,r),t.add(this.landscape.group),this.aurora=new co(i,r),t.add(this.aurora.group);const o=[],l=32;for(let d=0;d<=l;d++){const p=d/l,m=Math.max(.05,this.metrics.baseRadius*.54*Math.pow(1-p,1.12)),g=this.metrics.baseY+.45+p*(this.metrics.height-.9);o.push(new X(m,g))}const c=new ns(o,24),n=new nt({color:new I(i.bgInnerHex).lerp(new I(i.treeCoreHex),.35),depthWrite:!0,colorWrite:!0,transparent:!0,opacity:.88});this.innerShadowCore=new $(c,n),this.innerShadowCore.renderOrder=0,this.treeRoot.add(this.innerShadowCore),r.track(c),r.track(n),this.branches=new Ca(this.metrics,i,r),this.treeRoot.add(this.branches.mesh);const u=ys({count:s.particleCount,height:this.metrics.height,baseRadius:this.metrics.baseRadius,layers:this.metrics.layers,theme:i});this.particleSystem=new fa(u,a,r),this.treeRoot.add(this.particleSystem.points),this.spiralRibbon=new Sa(this.metrics,i,s.ribbonParticleCount,a,r),this.treeRoot.add(this.spiralRibbon.group),this.decorations=new Ea(this.metrics,i,s.decorationDensity,r),this.decorations.setPixelRatio(a),this.treeRoot.add(this.decorations.group),this.starTopper=new Ia(this.metrics.topY,i,a,r),this.treeRoot.add(this.starTopper.group),this.magicCircle=new Da(this.metrics.baseY,i,a,r),this.treeRoot.add(this.magicCircle.group),this.spectrumRing=new po(this.metrics.baseY,i,r),t.add(this.spectrumRing.mesh),t.add(this.treeRoot),this.snow=new ao(s.snowCount,i,a,r),t.add(this.snow.points),this.stardust=new no(s.stardustCount,i,a,r),t.add(this.stardust.points)}applyQuality(t,e){const s=Fi(t,e);this.particleSystem.setActiveCount(s.particles),this.snow.setCountAndSpeed(s.snow,t.snowSpeed),this.environment.setStarCount(s.stars),this.stardust.points.geometry.setDrawRange(0,Math.min(s.stardust,this.stardust.points.geometry.getAttribute("position").count)),this.spiralRibbon.setParticleCount(s.ribbon),this.decorations.setDensity(e.decorationDensity)}setWinter(t){this.environment.setWinter(t),this.landscape.setEnabled(t)}setTreeScale(t,e){this.treeRoot.scale.set(e,t,e),this.landscape.group.position.y=(this.metrics.baseY-.12)*t,this.spectrumRing.mesh.scale.set(e,t,e)}setShadowCoreVisibility(t){const e=yt.clamp(t,0,1);this.branches.setOpacity(e),this.landscape.setTreeVisibility(e),this.innerShadowCore.material.opacity=.88*e,this.innerShadowCore.visible=e>.02}setShadowCoreColor(t,e){this.innerShadowCore.material.color.copy(t).lerp(e,.35)}setPixelRatio(t){this.particleSystem.setPixelRatio(t),this.spiralRibbon.setPixelRatio(t),this.decorations.setPixelRatio(t),this.starTopper.setPixelRatio(t),this.magicCircle.setPixelRatio(t),this.environment.setPixelRatio(t),this.landscape.setPixelRatio(t),this.snow.setPixelRatio(t),this.stardust.setPixelRatio(t)}update(t,e,s,i){this.autoRotateEnabled&&(this.treeRoot.rotation.y+=t*this.autoRotateSpeed),this.branches.update(e),this.particleSystem.update(e,i),this.spiralRibbon.update(e,i),this.decorations.update(e,i),this.starTopper.update(t,e,s,i),this.magicCircle.update(t,e,i),this.environment.update(e,i),this.landscape.update(e,s),this.aurora.update(e,i),this.snow.update(e,i),this.stardust.update(e,i)}}class go{treeScene;cameraManager;morpher;fireworks;shockwave;shootingStars;callbacks;timeline=null;playing=!1;camState={azimuth:-.95,polar:1.56,distance:33.5,lookY:.4};stageState={nebula:0,stars:0,stardust:0,ribbonBuild:0,ribbonOpacity:0,decorations:0,shadowCore:0,magicCircle:0,snow:0,starScale:0,starYOffset:10.5};starRestY;constructor(t,e,s,i,a,r,o={}){this.treeScene=t,this.cameraManager=e,this.morpher=s,this.fireworks=i,this.shockwave=a,this.shootingStars=r,this.callbacks=o,this.starRestY=t.starTopper.group.position.y}get isPlaying(){return this.playing}play(){this.stop(),this.playing=!0,this.callbacks.onTitleReveal?.(!1),this.morpher.snapTo("tree");const t=this.treeScene.particleSystem;t.material.uniforms.uOpacity.value=0,t.material.uniforms.uIntroVortex.value=1,t.material.uniforms.uExpand.value=2.35,t.material.uniforms.uBuildProgress.value=0,this.camState.azimuth=-.95,this.camState.polar=1.55,this.camState.distance=33,this.camState.lookY=.3,this.stageState.nebula=0,this.stageState.stars=0,this.stageState.stardust=0,this.stageState.ribbonBuild=0,this.stageState.ribbonOpacity=0,this.stageState.decorations=0,this.stageState.shadowCore=0,this.stageState.magicCircle=0,this.stageState.snow=0,this.stageState.starScale=0,this.stageState.starYOffset=10.5,this.cameraManager.cinematicOverride=!0,this.applyStageToScene();const e=tt.timeline({onUpdate:()=>this.applyStageToScene(),onComplete:()=>this.finishCleanly()});e.to(this.stageState,{stars:.9,nebula:.92,duration:2.2,ease:"power2.out"},0).to(this.stageState,{stardust:.8,duration:1.8,ease:"sine.out"},.6).to(this.camState,{distance:26.8,azimuth:-.58,duration:2.4,ease:"sine.inOut"},0).call(()=>this.shootingStars.spawn(!0),void 0,1),e.to(t.material.uniforms.uOpacity,{value:1,duration:1.3,ease:"power2.out"},2.1).to(t.material.uniforms.uBuildProgress,{value:.35,duration:1.6,ease:"power1.inOut"},2.2).to(t.material.uniforms.uIntroVortex,{value:0,duration:3.1,ease:"power3.inOut"},2.4).to(t.material.uniforms.uExpand,{value:1,duration:2.8,ease:"power3.out"},2.5).to(this.camState,{distance:24.4,azimuth:-.18,polar:1.36,duration:2.9,ease:"sine.inOut"},2.3),e.to(t.material.uniforms.uBuildProgress,{value:1,duration:2.9,ease:"power2.inOut"},4.8).to(this.stageState,{shadowCore:1,duration:1.8,ease:"power2.out"},5.4).to(this.stageState,{ribbonOpacity:1,duration:.6,ease:"power1.out"},5.6).to(this.stageState,{ribbonBuild:1,duration:2.4,ease:"power2.inOut"},5.6).to(this.stageState,{decorations:1,duration:1.9,ease:"back.out(1.25)"},6.3).to(this.camState,{distance:23,azimuth:.36,polar:1.46,lookY:.85,duration:3.2,ease:"sine.inOut"},5),e.to(this.stageState,{starScale:1,starYOffset:0,duration:1.85,ease:"power3.out"},8).call(()=>{this.treeScene.starTopper.triggerBurst(1.6),this.treeScene.magicCircle.triggerPulse(),this.shockwave.trigger(new R(0,this.starRestY,0),8.2,1.35)},void 0,9.65).to(this.stageState,{magicCircle:1,duration:1.4,ease:"power2.out"},9.35),e.to(this.stageState,{snow:1,duration:1.8,ease:"power2.out"},10.2).call(()=>{this.fireworks.launch(new R(-6.2,5.4,-10),"multiGold"),this.fireworks.launch(new R(6.6,6.2,-12),"star")},void 0,10.5).call(()=>{this.fireworks.launch(new R(-4.8,7,-14),"snowflake"),this.fireworks.launch(new R(5.2,4.8,-11),"sphere")},void 0,11.6).to(this.camState,{azimuth:F.azimuth,polar:F.polar,distance:F.distance,lookY:F.targetY,duration:3,ease:"power2.inOut"},10.3).call(()=>this.callbacks.onTitleReveal?.(!0),void 0,11.4),this.timeline=e}skip(){!this.playing&&!this.timeline||(this.stop(),this.snapToFullScene(),this.finishCleanly())}stop(){this.timeline&&(this.timeline.kill(),this.timeline=null),this.playing=!1}snapToFullScene(){const t=this.treeScene.particleSystem;t.material.uniforms.uOpacity.value=1,t.material.uniforms.uIntroVortex.value=0,t.material.uniforms.uExpand.value=1,t.material.uniforms.uBuildProgress.value=1,this.stageState.nebula=.92,this.stageState.stars=.9,this.stageState.stardust=1,this.stageState.ribbonBuild=1,this.stageState.ribbonOpacity=1,this.stageState.decorations=1,this.stageState.shadowCore=1,this.stageState.magicCircle=1,this.stageState.snow=1,this.stageState.starScale=1,this.stageState.starYOffset=0,this.camState.azimuth=F.azimuth,this.camState.polar=F.polar,this.camState.distance=F.distance,this.camState.lookY=F.targetY,this.applyStageToScene(),this.callbacks.onTitleReveal?.(!1)}finishCleanly(){this.playing=!1,this.timeline=null,this.morpher.syncTreeAccessoryState(1),this.cameraManager.cinematicOverride=!1,this.cameraManager.resetView(),this.cameraManager.applyImmediate(),this.callbacks.onComplete?.()}applyStageToScene(){this.treeScene.environment.setVisibility(this.stageState.nebula,this.stageState.stars),this.treeScene.landscape.setVisibility(this.stageState.nebula/.92),this.treeScene.aurora.setIntensity(this.stageState.nebula),this.treeScene.stardust.setOpacity(this.stageState.stardust),this.treeScene.spiralRibbon.setBuildProgress(this.stageState.ribbonBuild),this.treeScene.spiralRibbon.setOpacity(this.stageState.ribbonOpacity),this.treeScene.decorations.setVisibility(this.stageState.decorations),this.treeScene.setShadowCoreVisibility(this.stageState.shadowCore),this.treeScene.magicCircle.setIntensity(this.stageState.magicCircle),this.treeScene.snow.setOpacity(this.stageState.snow),this.treeScene.starTopper.setVisibility(this.stageState.starScale),this.treeScene.starTopper.group.position.y=this.starRestY+this.stageState.starYOffset;const t=Math.sin(this.camState.polar),e=this.camState.distance*t*Math.sin(this.camState.azimuth),s=this.camState.lookY+this.camState.distance*Math.cos(this.camState.polar),i=this.camState.distance*t*Math.cos(this.camState.azimuth);this.cameraManager.camera.position.set(e,s,i),this.cameraManager.camera.lookAt(0,this.camState.lookY,0)}dispose(){this.stop()}}class fo{cameraManager;morpher;fireworks;photoGallery;shootingStars;timeline=null;active=!1;cam={azimuth:F.azimuth,polar:F.polar,distance:F.distance,lookY:F.targetY};constructor(t){this.cameraManager=t.cameraManager,this.morpher=t.morpher,this.fireworks=t.fireworks,this.photoGallery=t.photoGallery,this.shootingStars=t.shootingStars}get isActive(){return this.active}start(){this.stop(),this.active=!0,this.cameraManager.cinematicOverride=!0,this.morpher.setAutoCycle(!1),this.morpher.shape!=="tree"&&this.morpher.morphTo("tree","spiral",1.5),this.cam.azimuth=F.azimuth,this.cam.polar=F.polar,this.cam.distance=F.distance,this.cam.lookY=F.targetY,this.applyCamera();const t=tt.timeline({repeat:-1,onUpdate:()=>this.applyCamera()});t.to(this.cam,{azimuth:Math.PI*.55,polar:1.38,distance:21.8,lookY:.7,duration:7,ease:"sine.inOut"},0).call(()=>this.fireworks.launch(new R(-6.2,5.8,-10),"multiGold"),void 0,2.2).call(()=>this.shootingStars.spawn(!0),void 0,4.5),t.to(this.cam,{azimuth:Math.PI*.92,polar:1.48,distance:12.2,lookY:4.1,duration:6,ease:"sine.inOut"},7),t.call(()=>this.morpher.morphTo("galaxy","spiral",2.4),void 0,13).to(this.cam,{azimuth:Math.PI*1.35,polar:1.15,distance:22.8,lookY:.6,duration:7,ease:"sine.inOut"},13).call(()=>this.fireworks.launch(new R(6.4,5.2,-12),"star"),void 0,16.5),t.call(()=>{this.morpher.morphTo("heart","wave",2.2),this.photoGallery.photoCount>0&&this.photoGallery.setGalaxyMode(!0)},void 0,20).to(this.cam,{azimuth:Math.PI*1.72,polar:1.42,distance:21.2,lookY:.8,duration:6,ease:"sine.inOut"},20).call(()=>this.fireworks.launch(new R(-5.5,5.6,-11),"heart"),void 0,22.4),t.call(()=>{this.photoGallery.setGalaxyMode(!1),this.morpher.morphTo("snowflake","drift",2.2)},void 0,26).to(this.cam,{azimuth:Math.PI*1.92,polar:1.48,distance:22,lookY:.55,duration:5,ease:"sine.inOut"},26).call(()=>this.fireworks.launch(new R(5.8,6.2,-12),"snowflake"),void 0,28),t.call(()=>this.morpher.morphTo("tree","spiral",2.4),void 0,31).to(this.cam,{azimuth:Math.PI*2,polar:F.polar,distance:F.distance,lookY:F.targetY,duration:6,ease:"sine.inOut"},31).call(()=>{this.cam.azimuth=0}),this.timeline=t}stop(){this.timeline&&(this.timeline.kill(),this.timeline=null),this.active&&(this.active=!1,this.photoGallery.setGalaxyMode(!1),this.cameraManager.cinematicOverride=!1,this.cameraManager.syncSphericalFromCamera())}applyCamera(){const t=Math.sin(this.cam.polar),e=this.cam.distance*t*Math.sin(this.cam.azimuth),s=this.cam.lookY+this.cam.distance*Math.cos(this.cam.polar),i=this.cam.distance*t*Math.cos(this.cam.azimuth);this.cameraManager.camera.position.set(e,s,i),this.cameraManager.camera.lookAt(0,this.cam.lookY,0)}dispose(){this.stop()}}class vo{treeScene;morpher;fireworks;shockwave;shootingStars;timeline=null;playing=!1;onComplete;onBanner;constructor(t){this.treeScene=t.treeScene,this.morpher=t.morpher,this.fireworks=t.fireworks,this.shockwave=t.shockwave,this.shootingStars=t.shootingStars}get isPlaying(){return this.playing}play(){this.stop(),this.playing=!0;const t=this.treeScene.particleSystem,e=t.material.uniforms.uBrightness.value,s=tt.timeline({onComplete:()=>{this.playing=!1,this.timeline=null,this.onBanner?.(!1),this.onComplete?.()}});s.to(t.material.uniforms.uBrightness,{value:e*1.38,duration:1.3,ease:"power2.out"},0).call(()=>{this.treeScene.starTopper.triggerBurst(2.2),this.treeScene.magicCircle.triggerPulse(),this.shockwave.trigger(new R(0,.8,0),9.5,1.5),this.shootingStars.spawn(!0)},void 0,.4);const i=[{time:.7,pos:[-6.5,5.5,-10],type:"multiGold"},{time:1,pos:[6.8,6.2,-11],type:"star"},{time:1.8,pos:[-4.2,7.2,-13],type:"heart"},{time:2.2,pos:[5.4,5,-9],type:"snowflake"},{time:3.1,pos:[0,7.6,-12],type:"waterfall"},{time:3.6,pos:[-7.2,4.8,-11],type:"spiral"},{time:4,pos:[7.2,5.4,-12],type:"ring"},{time:6.2,pos:[-5.8,6.4,-10],type:"multiGold"},{time:6.5,pos:[5.8,6.4,-10],type:"multiGold"}];for(const a of i)s.call(()=>this.fireworks.launch(new R(...a.pos),a.type),void 0,a.time);s.call(()=>{this.morpher.setBlessingText("Merry Christmas",!0),this.onBanner?.(!0,"Merry Christmas","Wishing you warmth, wonder & starlight.")},void 0,3),s.to(t.material.uniforms.uBrightness,{value:e,duration:1.6,ease:"sine.inOut"},6.8).call(()=>{this.morpher.morphTo("tree","spiral",2.2)},void 0,7.2).call(()=>this.onBanner?.(!1),void 0,9.2).to({},{duration:1},9.2),this.timeline=s}stop(){this.timeline&&(this.timeline.kill(),this.timeline=null),this.playing=!1}dispose(){this.stop()}}class yo{canvas;cameraManager;callbacks;raycaster=new ai;ndc=new X;hoverPlane=new oi(new R(0,0,1),0);tempPoint=new R;rayHitPoint=new R;scratchCamDir=new R;hoverAnchor=new R(0,.5,0);isDown=!1;movedDistance=0;lastX=0;lastY=0;enabled=!0;onDownBound;onMoveBound;onUpBound;onLeaveBound;onWheelBound;onDblClickBound;constructor(t,e,s){this.canvas=t,this.cameraManager=e,this.callbacks=s,this.onDownBound=this.handleMouseDown.bind(this),this.onMoveBound=this.handleMouseMove.bind(this),this.onUpBound=this.handleMouseUp.bind(this),this.onLeaveBound=()=>this.callbacks.onHoverTreePoint(this.tempPoint,!1),this.onWheelBound=this.handleWheel.bind(this),this.onDblClickBound=this.handleDblClick.bind(this),this.canvas.addEventListener("mousedown",this.onDownBound),window.addEventListener("mousemove",this.onMoveBound),window.addEventListener("mouseup",this.onUpBound),this.canvas.addEventListener("mouseleave",this.onLeaveBound),this.canvas.addEventListener("wheel",this.onWheelBound,{passive:!1}),this.canvas.addEventListener("dblclick",this.onDblClickBound)}updateNdc(t,e){const s=this.canvas.getBoundingClientRect();this.ndc.x=(t-s.left)/Math.max(1,s.width)*2-1,this.ndc.y=-((e-s.top)/Math.max(1,s.height))*2+1}isWandActive(){return!!this.callbacks.isWandMode?.()}paintAtScreen(t,e){this.callbacks.onPaintTrail&&(this.updateNdc(t,e),this.raycaster.setFromCamera(this.ndc,this.cameraManager.camera),this.cameraManager.camera.getWorldDirection(this.scratchCamDir),this.hoverPlane.setFromNormalAndCoplanarPoint(this.scratchCamDir.negate(),this.hoverAnchor),this.raycaster.ray.intersectPlane(this.hoverPlane,this.tempPoint)&&this.callbacks.onPaintTrail(this.tempPoint))}endPaintStroke(){this.callbacks.onEndPaintTrail?.()}triggerResetView(){this.callbacks.onDoubleClickEmpty()}handleMouseDown(t){!this.enabled||t.button!==0||(this.isDown=!0,this.movedDistance=0,this.lastX=t.clientX,this.lastY=t.clientY,(this.callbacks.isWandMode?.()||t.shiftKey)&&this.paintAtScreen(t.clientX,t.clientY))}handleMouseMove(t){const e=t.clientX/Math.max(1,window.innerWidth)*2-1,s=t.clientY/Math.max(1,window.innerHeight)*2-1;if(this.cameraManager.setParallaxInput(e,s),!!this.enabled){if(this.isDown){const i=t.clientX-this.lastX,a=t.clientY-this.lastY;if(this.movedDistance+=Math.hypot(i,a),this.lastX=t.clientX,this.lastY=t.clientY,!!(this.callbacks.isWandMode?.()||t.shiftKey)&&this.callbacks.onPaintTrail){this.updateNdc(t.clientX,t.clientY),this.raycaster.setFromCamera(this.ndc,this.cameraManager.camera),this.cameraManager.camera.getWorldDirection(this.scratchCamDir),this.hoverPlane.setFromNormalAndCoplanarPoint(this.scratchCamDir.negate(),this.hoverAnchor),this.raycaster.ray.intersectPlane(this.hoverPlane,this.tempPoint)&&this.callbacks.onPaintTrail(this.tempPoint);return}this.cameraManager.orbitBy(-i*.0052,-a*.0044),this.callbacks.onHoverTreePoint(this.tempPoint,!1);return}if(this.updateNdc(t.clientX,t.clientY),this.raycaster.setFromCamera(this.ndc,this.cameraManager.camera),this.cameraManager.camera.getWorldDirection(this.scratchCamDir),this.hoverPlane.setFromNormalAndCoplanarPoint(this.scratchCamDir.negate(),this.hoverAnchor),this.raycaster.ray.intersectPlane(this.hoverPlane,this.tempPoint)){const i=this.tempPoint.length()<8;this.callbacks.onHoverTreePoint(this.tempPoint,i)}}}handleMouseUp(t){this.isDown&&(this.isDown=!1,this.callbacks.onEndPaintTrail?.(),!(!this.enabled||this.movedDistance>6)&&this.dispatchSceneClick(t.clientX,t.clientY))}handleWheel(t){this.enabled&&(t.preventDefault(),this.cameraManager.zoomBy(t.deltaY*.012))}handleDblClick(t){if(!this.enabled)return;this.updateNdc(t.clientX,t.clientY),this.raycaster.setFromCamera(this.ndc,this.cameraManager.camera);const e=this.callbacks.getInteractiveObjects();this.raycaster.intersectObjects([e.starHit,...e.photoMeshes],!0).length===0&&this.callbacks.onDoubleClickEmpty()}dispatchSceneClick(t,e){if(this.callbacks.onBeforeSceneClick?.())return!0;this.updateNdc(t,e),this.raycaster.setFromCamera(this.ndc,this.cameraManager.camera);const s=this.callbacks.getInteractiveObjects();if(s.photoMeshes.length>0&&this.callbacks.onClickPhoto){const a=this.raycaster.intersectObjects(s.photoMeshes,!0);if(a.length>0){const r=$e(a[0].object,"photoId");if(r)return this.callbacks.onClickPhoto(r),!1}}if(s.wishMeshes.length>0&&this.callbacks.onClickWishStar){const a=this.raycaster.intersectObjects(s.wishMeshes,!0);if(a.length>0){const r=$e(a[0].object,"wishId");if(r)return this.callbacks.onClickWishStar(r),!1}}if(s.starHit.visible&&this.raycaster.intersectObject(s.starHit,!0).length>0)return this.callbacks.onClickStar(),!1;const i=new R;if(this.cameraManager.camera.getWorldDirection(i),this.hoverPlane.setFromNormalAndCoplanarPoint(i.clone().negate(),s.treeBoundsCenter),this.raycaster.ray.intersectPlane(this.hoverPlane,this.rayHitPoint)){const r=(this.rayHitPoint.y-(s.treeBoundsCenter.y-s.treeHeight*.5))/s.treeHeight,o=Math.hypot(this.rayHitPoint.x,this.rayHitPoint.z),l=s.treeRadius*Math.max(.18,1-r*.92);if(r>=-.04&&r<=1.02&&o<=l*1.12)return this.callbacks.onClickTree(this.rayHitPoint.clone()),!1;const c=this.raycaster.ray.origin.clone().addScaledVector(this.raycaster.ray.direction,26);c.y=Math.max(-1,Math.min(10.5,c.y)),this.callbacks.onClickSky(c)}return!1}dispose(){this.canvas.removeEventListener("mousedown",this.onDownBound),window.removeEventListener("mousemove",this.onMoveBound),window.removeEventListener("mouseup",this.onUpBound),this.canvas.removeEventListener("mouseleave",this.onLeaveBound),this.canvas.removeEventListener("wheel",this.onWheelBound),this.canvas.removeEventListener("dblclick",this.onDblClickBound)}}function $e(h,t){let e=h;for(;e;){if(typeof e.userData?.[t]=="string")return e.userData[t];e=e.parent}return null}class wo{canvas;cameraManager;mouseController;lastTouchX=0;lastTouchY=0;lastPinchDist=0;movedDist=0;lastTapTime=0;singleTouchActive=!1;enabled=!0;onStartBound;onMoveBound;onEndBound;constructor(t,e,s){this.canvas=t,this.cameraManager=e,this.mouseController=s,this.onStartBound=this.handleStart.bind(this),this.onMoveBound=this.handleMove.bind(this),this.onEndBound=this.handleEnd.bind(this),t.addEventListener("touchstart",this.onStartBound,{passive:!1}),t.addEventListener("touchmove",this.onMoveBound,{passive:!1}),t.addEventListener("touchend",this.onEndBound,{passive:!1})}handleStart(t){this.enabled&&(t.preventDefault(),t.touches.length===1?(this.singleTouchActive=!0,this.movedDist=0,this.lastTouchX=t.touches[0].clientX,this.lastTouchY=t.touches[0].clientY):t.touches.length===2&&(this.singleTouchActive=!1,this.lastPinchDist=this.getTouchDistance(t.touches[0],t.touches[1])))}handleMove(t){if(this.enabled){if(t.preventDefault(),t.touches.length===1&&this.singleTouchActive){const e=t.touches[0].clientX,s=t.touches[0].clientY,i=e-this.lastTouchX,a=s-this.lastTouchY;this.movedDist+=Math.hypot(i,a),this.lastTouchX=e,this.lastTouchY=s,this.mouseController.isWandActive()?this.mouseController.paintAtScreen(e,s):this.cameraManager.orbitBy(-i*.0068,-a*.0055)}else if(t.touches.length===2){const e=this.getTouchDistance(t.touches[0],t.touches[1]),s=this.lastPinchDist-e;this.lastPinchDist=e,this.cameraManager.zoomBy(s*.045)}}}handleEnd(t){if(this.enabled){if(this.mouseController.endPaintStroke(),this.singleTouchActive&&t.touches.length===0&&this.movedDist<10){const e=performance.now();if(e-this.lastTapTime<310)this.mouseController.triggerResetView(),this.lastTapTime=0;else{const s=t.changedTouches[0],i=s?this.mouseController.dispatchSceneClick(s.clientX,s.clientY):!1;this.lastTapTime=i?0:e}}this.singleTouchActive=!1}}getTouchDistance(t,e){return Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY)}dispose(){this.canvas.removeEventListener("touchstart",this.onStartBound),this.canvas.removeEventListener("touchmove",this.onMoveBound),this.canvas.removeEventListener("touchend",this.onEndBound)}}class bo{actions;handleKeyDownBound;constructor(t){this.actions=t,this.handleKeyDownBound=this.handleKeyDown.bind(this),window.addEventListener("keydown",this.handleKeyDownBound)}isTypingTarget(t){if(!(t instanceof HTMLElement))return!1;const e=t.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||t.isContentEditable}handleKeyDown(t){if(!(t.metaKey||t.ctrlKey||t.altKey||t.defaultPrevented||t.isComposing||t.repeat)){if(t.key==="Escape"){this.actions.onEscape();return}if(!this.isTypingTarget(t.target)&&!(t.target instanceof Element&&t.target.closest('[role="dialog"]'))){if(t.code==="Space"){if(t.target instanceof Element&&t.target.closest('button, a, [role="button"]'))return;t.preventDefault(),this.actions.onToggleScatter();return}if(t.key>="1"&&t.key<="8"){const e=Number(t.key)-1,s=zt[e];s&&this.actions.onSelectShape(s);return}switch(t.key.toLowerCase()){case"f":this.actions.onToggleFullscreen();break;case"h":this.actions.onToggleUi();break;case"m":this.actions.onToggleMusic();break;case"r":this.actions.onReplayIntro();break;case"c":this.actions.onToggleCamera();break;case"w":this.actions.onToggleWand?.();break;case"[":this.actions.onStepCameraPreset?.(-1);break;case"]":this.actions.onStepCameraPreset?.(1);break}}}}dispose(){window.removeEventListener("keydown",this.handleKeyDownBound)}}function So(h,t,e,s){const i=h-e,a=t-s;return{nx:K(i/28,-1,1),ny:K(a/28,-1,1)}}class Gt{cameraManager;active=!1;calibrated=!1;baseGamma=0;baseBeta=45;onOrientationBound;armedGestureHandler=null;constructor(t){this.cameraManager=t,this.onOrientationBound=this.handleOrientation.bind(this)}static isMobileDevice(){return typeof navigator>"u"?!1:/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)}static requiresExplicitPermission(){return typeof window>"u"||!("DeviceOrientationEvent"in window)?!1:typeof DeviceOrientationEvent.requestPermission=="function"}get isSupported(){return typeof window<"u"&&"DeviceOrientationEvent"in window}get isActive(){return this.active}recalibrate(){this.calibrated=!1}async enableOrArmAuto(t){if(!this.isSupported||!Gt.isMobileDevice())return t?.(!1),!1;if(!Gt.requiresExplicitPermission()){const s=await this.enable();return t?.(s),s}this.disarmGestureAutoEnable();const e=()=>{this.disarmGestureAutoEnable(),this.enable().then(s=>t?.(s))};return this.armedGestureHandler=e,window.addEventListener("touchend",e,{once:!0,passive:!0}),window.addEventListener("click",e,{once:!0,passive:!0}),!1}disarmGestureAutoEnable(){this.armedGestureHandler&&(window.removeEventListener("touchend",this.armedGestureHandler),window.removeEventListener("click",this.armedGestureHandler),this.armedGestureHandler=null)}async enable(){if(this.disarmGestureAutoEnable(),!this.isSupported)return!1;if(this.active)return!0;try{const t=DeviceOrientationEvent;return typeof t.requestPermission=="function"&&await t.requestPermission()!=="granted"?!1:(this.calibrated=!1,window.addEventListener("deviceorientation",this.onOrientationBound,{passive:!0}),this.active=!0,!0)}catch{return!1}}disable(){this.disarmGestureAutoEnable(),this.active&&(window.removeEventListener("deviceorientation",this.onOrientationBound),this.active=!1,this.calibrated=!1,this.cameraManager.setParallaxInput(0,0))}handleOrientation(t){if(t.gamma===null||t.beta===null)return;this.calibrated?Math.abs(t.gamma-this.baseGamma)>75?(this.baseGamma=t.gamma,this.baseBeta=t.beta):(this.baseGamma+=(t.gamma-this.baseGamma)*.008,this.baseBeta+=(t.beta-this.baseBeta)*.008):(this.baseGamma=t.gamma,this.baseBeta=t.beta,this.calibrated=!0);const{nx:e,ny:s}=So(t.gamma,t.beta,this.baseGamma,this.baseBeta);this.cameraManager.setParallaxInput(e,s)}dispose(){this.disable()}}const xo="modulepreload",Mo=function(h,t){return new URL(h,t).href},qe={},Co=function(t,e,s){let i=Promise.resolve();if(e&&e.length>0){let r=function(n){return Promise.all(n.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");i=r(e.map(n=>{if(n=Mo(n,s),n in qe)return;qe[n]=!0;const u=n.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!s)for(let g=o.length-1;g>=0;g--){const v=o[g];if(v.href===n&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${n}"]${d}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":xo,u||(m.as="script"),m.crossOrigin="",m.href=n,c&&m.setAttribute("nonce",c),document.head.appendChild(m),u)return new Promise((g,v)=>{m.addEventListener("load",g),m.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${n}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return i.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})},Po={smoothingAlpha:.34,holdDurationMs:360,cooldownMs:1550,pinchThreshold:.058};class To{cfg;smoothedHands=[];candidateGesture="none";candidateSinceMs=0;lastTriggerByGesture=new Map;lastTriggeredGesture="none";prevPalmX=null;smoothedRotateDelta=0;smoothedExpand=null;pinching=!1;constructor(t={}){this.cfg={...Po,...t}}reset(){this.smoothedHands=[],this.candidateGesture="none",this.candidateSinceMs=0,this.prevPalmX=null,this.smoothedRotateDelta=0,this.smoothedExpand=null,this.pinching=!1}process(t,e){const s=t.length;if(s===0)return this.smoothedHands=[],this.candidateGesture="none",this.prevPalmX=null,this.smoothedRotateDelta*=.7,this.smoothedExpand=null,this.pinching=!1,this.lastTriggeredGesture="none",{handsDetected:0,rawGesture:"none",confirmedGesture:null,palmRotateDelta:0,twoHandExpand:null,isPinching:!1,smoothedHands:[]};const i=this.cfg.smoothingAlpha,a=t.map((n,u)=>{const d=this.smoothedHands[u];return!d||d.length!==n.length?n.map(p=>({x:p.x,y:p.y,z:p.z})):n.map((p,m)=>({x:d[m].x+(p.x-d[m].x)*i,y:d[m].y+(p.y-d[m].y)*i,z:d[m].z+(p.z-d[m].z)*i}))});this.smoothedHands=a;let r="none",o=null,l=0;if(s>=2){this.prevPalmX=null;const n=a[0],u=a[1],d=ve(n),p=ve(u),m=Pt(d,p),g=Pt(n[8],u[8]),v=Pt(n[4],u[4]),f=(n[4].y+u[4].y)*.5>(n[8].y+u[8].y)*.5+.03;if(g<.09&&v<.1&&f&&m>.11)r="two_hand_heart";else if(m<.14)r="two_hand_close";else if(m>.28){const b=1+Math.min(1.1,Math.max(0,(m-.28)*1.95));this.smoothedExpand=this.smoothedExpand===null?b:this.smoothedExpand+(b-this.smoothedExpand)*.25,o=this.smoothedExpand}this.pinching=!1}else{this.smoothedExpand=null;const n=a[0],u=ve(n);if(this.prevPalmX!==null){const m=u.x-this.prevPalmX,g=Math.abs(m)>.004?Math.max(-.08,Math.min(.08,m)):0;this.smoothedRotateDelta=this.smoothedRotateDelta*.68+g*.32,l=this.smoothedRotateDelta}this.prevPalmX=u.x;const d=Pt(n[4],n[8]),p=Ao(n);p===0?(this.pinching=!1,r="fist"):d<this.cfg.pinchThreshold?(r="pinch",this.pinching=!0):(this.pinching=!1,p>=4&&(r="open_palm"))}let c=null;if(r==="none")this.candidateGesture="none",this.candidateSinceMs=e,this.lastTriggeredGesture="none";else if(r!==this.candidateGesture)this.candidateGesture=r,this.candidateSinceMs=e;else{const n=e-this.candidateSinceMs,u=this.lastTriggerByGesture.get(r)??-1/0,d=e-u>=this.cfg.cooldownMs;n>=this.cfg.holdDurationMs&&d&&this.lastTriggeredGesture!==r&&(c=r,this.lastTriggerByGesture.set(r,e),this.lastTriggeredGesture=r)}return{handsDetected:s,rawGesture:r,confirmedGesture:c,palmRotateDelta:l,twoHandExpand:o,isPinching:this.pinching,smoothedHands:a}}}function Pt(h,t){return Math.hypot(h.x-t.x,h.y-t.y)}function ve(h){const t=[0,5,9,13,17];let e=0,s=0,i=0;for(const a of t){const r=h[a]??h[0];e+=r.x,s+=r.y,i+=r.z}return{x:e/t.length,y:s/t.length,z:i/t.length}}function Ao(h){if(h.length<21)return 0;const t=h[0];let e=0;const s=[[8,6],[12,10],[16,14],[20,18]];for(const[a,r]of s)Pt(h[a],t)>Pt(h[r],t)*1.15&&e++;const i=h[17];return Pt(h[4],i)>Pt(h[3],i)*1.12&&e++,e}const ye={none:{zh:"手势待机中",en:"Waiting for hand"},fist:{zh:"握拳 · 汇聚圣诞树",en:"Fist · Converge Tree"},open_palm:{zh:"张开手掌 · 星尘解体",en:"Open Palm · Scatter"},pinch:{zh:"捏合 · 抓取/关闭照片",en:"Pinch · Select Photo"},two_hand_close:{zh:"双手靠拢 · 能量汇聚",en:"Hands Close · Core Pulse"},two_hand_heart:{zh:"双手比心 · 浪漫爱心",en:"Heart · Romantic Heart"}},ko="./mediapipe/wasm",Ue="./mediapipe/hand_landmarker.task",Ve="https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",Eo=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class Ro{callbacks;recognizer=new To;status="off";issue;requestId=0;landmarker=null;stream=null;videoEl=null;previewCanvas=null;timerId=null;inferenceIntervalMs=55;lastExpandActive=!1;constructor(t){this.callbacks=t}get currentStatus(){return this.status}get currentIssue(){return this.issue}attachPreviewElements(t,e){this.videoEl=t,this.previewCanvas=e,this.videoEl&&this.stream&&(this.videoEl.srcObject=this.stream,this.videoEl.play().catch(()=>{}))}setAdaptiveFrequency(t){t<35?this.inferenceIntervalMs=95:t<50?this.inferenceIntervalMs=70:this.inferenceIntervalMs=52}async enable(){if(this.status==="active"||this.status==="loading")return!0;if(!navigator.mediaDevices?.getUserMedia)return this.setStatus("error","unsupported"),!1;const t=++this.requestId;this.setStatus("loading");try{const e=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:480},height:{ideal:360}},audio:!1});if(t!==this.requestId)return e.getTracks().forEach(s=>s.stop()),!1;this.stream=e;for(const s of e.getVideoTracks())s.onended=()=>{t===this.requestId&&this.disable()}}catch(e){if(t!==this.requestId)return!1;const s=e instanceof Error?e.name:"";return s==="NotAllowedError"||s==="PermissionDeniedError"?this.setStatus("denied","denied"):this.setStatus("error","camera"),!1}this.videoEl||(this.videoEl=document.createElement("video"),this.videoEl.playsInline=!0,this.videoEl.muted=!0),this.videoEl.srcObject=this.stream;try{await this.videoEl.play()}catch{return t!==this.requestId||(this.releaseMediaStream(),this.setStatus("error","camera")),!1}if(t!==this.requestId)return!1;try{const e=await this.loadLandmarker(t);if(t!==this.requestId)return e.close(),!1;this.landmarker=e}catch{return t!==this.requestId||(this.releaseMediaStream(),this.setStatus("error","model")),!1}return this.recognizer.reset(),this.setStatus("active"),this.scheduleNextTick(),!0}disable(){this.requestId++,this.timerId!==null&&(window.clearTimeout(this.timerId),this.timerId=null),this.releaseMediaStream(),this.landmarker?.close(),this.landmarker=null,this.recognizer.reset(),this.lastExpandActive&&(this.lastExpandActive=!1,this.callbacks.onTwoHandExpand(null)),this.clearPreviewCanvas(),this.setStatus("off"),this.callbacks.onGestureLabel(ye.none.zh,ye.none.en,!1)}async loadLandmarker(t){const e=await Co(()=>import("./vision_bundle-Bk4VIwNi.js"),[],import.meta.url);if(t!==this.requestId)throw new Error("Cancelled");const s=await e.FilesetResolver.forVisionTasks(ko);let i=Ue;try{const r=await fetch(Ue,{method:"HEAD"});(!r.ok||r.headers.get("content-type")?.includes("text/html"))&&(i=Ve)}catch{i=Ve}if(t!==this.requestId)throw new Error("Cancelled");return await e.HandLandmarker.createFromOptions(s,{baseOptions:{modelAssetPath:i,delegate:"GPU"},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.65,minHandPresenceConfidence:.6,minTrackingConfidence:.6})}scheduleNextTick(){this.status==="active"&&(this.timerId=window.setTimeout(()=>{this.runInferenceFrame(),this.scheduleNextTick()},this.inferenceIntervalMs))}runInferenceFrame(){if(this.status!=="active"||!this.landmarker||!this.videoEl||this.videoEl.readyState<2||document.hidden)return;const t=performance.now();try{const s=this.landmarker.detectForVideo(this.videoEl,t).landmarks??[],i=this.recognizer.process(s,t);this.drawSkeletonPreview(i.smoothedHands);const a=ye[i.rawGesture];switch(i.twoHandExpand!==null?this.callbacks.onGestureLabel("双手拉伸 · 粒子扩散","Two Hands · Expand",!0):this.callbacks.onGestureLabel(a.zh,a.en,i.handsDetected>0),Math.abs(i.palmRotateDelta)>5e-4&&i.handsDetected===1&&this.callbacks.onPalmRotate(-i.palmRotateDelta*4.2),i.twoHandExpand!==null?(this.lastExpandActive=!0,this.callbacks.onTwoHandExpand(i.twoHandExpand)):this.lastExpandActive&&(this.lastExpandActive=!1,this.callbacks.onTwoHandExpand(null)),i.confirmedGesture){case"fist":this.callbacks.onFist();break;case"open_palm":this.callbacks.onOpenPalm();break;case"pinch":this.callbacks.onPinchToggle();break;case"two_hand_close":this.callbacks.onTwoHandClose();break;case"two_hand_heart":this.callbacks.onTwoHandHeart();break}}catch{}}drawSkeletonPreview(t){const e=this.previewCanvas;if(!e)return;const s=e.getContext("2d");if(!s)return;const i=e.width,a=e.height;if(s.clearRect(0,0,i,a),t.length!==0){s.strokeStyle="rgba(230, 197, 127, 0.85)",s.lineWidth=2,s.fillStyle="#fff3cf";for(const r of t){for(const[o,l]of Eo){const c=r[o],n=r[l];!c||!n||(s.beginPath(),s.moveTo((1-c.x)*i,c.y*a),s.lineTo((1-n.x)*i,n.y*a),s.stroke())}for(const o of r)s.beginPath(),s.arc((1-o.x)*i,o.y*a,2.8,0,Math.PI*2),s.fill()}}}clearPreviewCanvas(){const t=this.previewCanvas?.getContext("2d");t&&this.previewCanvas&&t.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height)}releaseMediaStream(){if(this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.videoEl&&(this.videoEl.srcObject=null)}setStatus(t,e){this.status=t,this.issue=e,this.callbacks.onStatusChange(t,e)}dispose(){this.disable()}}const Lo="christmas-wonderland-db",Ho=1,we=["photos","tracks","wishes"];class zo{dbPromise=null;memory=null;get temporary(){return this.memory!==null}open(){return this.dbPromise?this.dbPromise:(this.dbPromise=new Promise((t,e)=>{const s=indexedDB.open(Lo,Ho);s.onupgradeneeded=()=>{for(const i of we)s.result.objectStoreNames.contains(i)||s.result.createObjectStore(i,{keyPath:"id"})},s.onsuccess=()=>{if(this.temporary){s.result.close();return}s.result.onversionchange=()=>s.result.close(),t(s.result)},s.onblocked=()=>e(new Error("Database upgrade blocked")),s.onerror=()=>e(s.error)}).catch(()=>(this.memory=new Map(we.map(t=>[t,new Map])),null)),this.dbPromise)}async getAll(t){const e=await this.open();return e?new Promise((s,i)=>{const a=e.transaction(t,"readonly"),r=a.objectStore(t).getAll();a.oncomplete=()=>s(r.result),a.onabort=()=>i(a.error??new Error("Read aborted"))}):structuredClone(Array.from(this.memory.get(t).values()))}async write(t,e,s){const i=await this.open();if(!i){for(const a of t)s(this.memory.get(a));return}return new Promise((a,r)=>{const o=i.transaction([...t],"readwrite");o.oncomplete=()=>a(),o.onabort=()=>r(o.error??new Error("Write aborted"));try{for(const l of t)e(o.objectStore(l))}catch(l){o.abort(),r(l)}})}put(t,...e){return this.write([t],s=>{for(const i of e)s.put(i)},s=>{for(const i of e)s.set(i.id,structuredClone(i))})}remove(t,e){return this.write([t],s=>s.delete(e),s=>s.delete(e))}clearStore(...t){return this.write(t,e=>e.clear(),e=>e.clear())}async getAllPhotos(){return(await this.getAll("photos")).sort((e,s)=>e.order-s.order)}putPhoto(...t){return this.put("photos",...t)}deletePhoto(t){return this.remove("photos",t)}clearPhotos(){return this.clearStore("photos")}async getAllTracks(){return(await this.getAll("tracks")).sort((e,s)=>e.createdAt-s.createdAt)}putTrack(t){return this.put("tracks",t)}deleteTrack(t){return this.remove("tracks",t)}clearTracks(){return this.clearStore("tracks")}async getAllWishes(){return(await this.getAll("wishes")).sort((e,s)=>e.createdAt-s.createdAt)}putWish(t){return this.put("wishes",t)}deleteWish(t){return this.remove("wishes",t)}clearWishes(){return this.clearStore("wishes")}async clearAll(){await this.clearStore(...we)}}const Kt=[{key:"particleSize",labelZh:"粒子尺寸",labelEn:"Particle Size",min:.5,max:1.8,step:.05,tab:"basic"},{key:"particleBrightness",labelZh:"粒子亮度",labelEn:"Brightness",min:.5,max:1.6,step:.05,tab:"basic"},{key:"particleSpeed",labelZh:"动画速度",labelEn:"Motion Speed",min:.2,max:2.2,step:.05,tab:"basic"},{key:"bloomStrength",labelZh:"Bloom 强度",labelEn:"Bloom Strength",min:0,max:1.1,step:.02,tab:"basic"},{key:"snowCount",labelZh:"雪花密度",labelEn:"Snow Density",min:0,max:3200,step:100,tab:"basic"},{key:"fireworkFrequency",labelZh:"烟花频率",labelEn:"Auto Fireworks",min:0,max:1.5,step:.1,tab:"basic"},{key:"particleCount",labelZh:"主体粒子数量",labelEn:"Particle Count",min:8e3,max:13e4,step:4e3,tab:"advanced"},{key:"treeHeight",labelZh:"圣诞树高度",labelEn:"Tree Height",min:8.5,max:14,step:.2,tab:"advanced"},{key:"treeRadius",labelZh:"圣诞树宽度",labelEn:"Tree Width",min:2.8,max:5.2,step:.1,tab:"advanced"},{key:"canopyLayers",labelZh:"树冠层数",labelEn:"Canopy Layers",min:6,max:14,step:1,tab:"advanced"},{key:"treeRotationSpeed",labelZh:"自转速度",labelEn:"Spin Speed",min:0,max:.6,step:.02,tab:"advanced"},{key:"ribbonCount",labelZh:"光带数量",labelEn:"Ribbon Strands",min:0,max:3,step:1,tab:"advanced"},{key:"ribbonWidth",labelZh:"光带宽度",labelEn:"Ribbon Width",min:.4,max:1.8,step:.05,tab:"advanced"},{key:"ribbonSpeed",labelZh:"光带流速",labelEn:"Ribbon Flow",min:.2,max:2.4,step:.05,tab:"advanced"},{key:"bloomThreshold",labelZh:"Bloom 阈值",labelEn:"Bloom Threshold",min:.35,max:1.1,step:.02,tab:"advanced"},{key:"exposure",labelZh:"画面曝光度",labelEn:"Exposure",min:.65,max:1.45,step:.02,tab:"advanced"},{key:"snowSpeed",labelZh:"雪花速度",labelEn:"Snow Speed",min:.2,max:2.4,step:.05,tab:"advanced"},{key:"starfieldDensity",labelZh:"星空密度",labelEn:"Starfield Density",min:.2,max:1,step:.05,tab:"advanced"},{key:"cameraParallax",labelZh:"视差强度",labelEn:"Camera Parallax",min:0,max:1.5,step:.05,tab:"advanced"},{key:"audioReactivity",labelZh:"音乐响应强度",labelEn:"Audio Reactivity",min:0,max:1.5,step:.05,tab:"advanced"}],be="christmas-wonderland-settings-v1";function Io(){return typeof navigator>"u"?!1:/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)}function Ee(){return{theme:"emerald",winter:!0,quality:"auto",locale:"zh",showCountdown:!0,countdownTargetIso:null,sfxEnabled:!0,gyroEnabled:Io(),visualPresetId:"cinematic",visual:{...ut}}}function Bo(h){const t=Ee();if(!h||typeof h!="object")return t;const e=h;typeof e.theme=="string"&&Object.hasOwn(vt,e.theme)&&(t.theme=e.theme),typeof e.quality=="string"&&(e.quality==="auto"||Object.hasOwn(mt,e.quality))&&(t.quality=e.quality),(e.locale==="zh"||e.locale==="en")&&(t.locale=e.locale);for(const i of["winter","showCountdown","sfxEnabled","gyroEnabled"])typeof e[i]=="boolean"&&(t[i]=e[i]);typeof e.countdownTargetIso=="string"&&Number.isFinite(Date.parse(e.countdownTargetIso))&&(t.countdownTargetIso=e.countdownTargetIso),e.visualPresetId&&(ds(e.visualPresetId)||e.visualPresetId==="custom")&&(t.visualPresetId=e.visualPresetId);for(const{key:i,min:a,max:r}of Kt){const o=e.visual?.[i];typeof o=="number"&&o>=a&&o<=r&&(t.visual[i]=o)}const s=e.visual?.bloomRadius;return typeof s=="number"&&s>=0&&s<=1&&(t.visual.bloomRadius=s),t}class Go{load(){const t=Ee();try{const e=window.localStorage.getItem(be);return e?Bo(JSON.parse(e)):t}catch{return t}}save(t){try{window.localStorage.setItem(be,JSON.stringify(t))}catch{}}clear(){try{return window.localStorage.removeItem(be),!0}catch{return!1}}}const Se=[{id:"builtin-starlight-nocturne",name:"Starlight Celesta Nocturne (Original)",kind:"synth",duration:48,synthIndex:0},{id:"builtin-emerald-waltz",name:"Emerald Eve Waltz (Original)",kind:"synth",duration:48,synthIndex:1},{id:"builtin-crystal-snowfall",name:"Silent Crystal Snowfall (Original)",kind:"synth",duration:48,synthIndex:2}],Ne=[{tempoBpm:92,chords:[[174.61,220,261.63,329.63],[196,246.94,293.66,329.63],[164.81,196,246.94,293.66],[220,261.63,329.63,392]],melody:[523.25,659.25,783.99,659.25,880,783.99,659.25,587.33,587.33,659.25,783.99,987.77,880,783.99,659.25,523.25,493.88,587.33,659.25,783.99,739.99,659.25,587.33,493.88,523.25,659.25,783.99,1046.5,987.77,880,783.99,659.25]},{tempoBpm:104,chords:[[130.81,196,246.94,293.66],[110,164.81,220,261.63],[174.61,220,261.63,329.63],[196,246.94,293.66,349.23]],melody:[659.25,783.99,1046.5,987.77,783.99,659.25,523.25,659.25,880,783.99,659.25,523.25,698.46,880,1046.5,987.77,880,698.46,587.33,783.99,987.77,880,783.99,587.33]},{tempoBpm:84,chords:[[146.83,220,277.18,329.63],[123.47,185,220,293.66],[196,246.94,293.66,369.99],[220,277.18,329.63,369.99]],melody:[587.33,739.99,880,1174.66,1108.73,880,739.99,659.25,493.88,587.33,739.99,987.77,880,739.99,587.33,493.88,783.99,987.77,1174.66,1108.73,987.77,880,739.99,659.25,659.25,880,1108.73,1174.66,880,739.99,659.25,587.33]}];function Fo(h){return new Promise((t,e)=>{const s=new Audio,i=URL.createObjectURL(h),a=o=>{window.clearTimeout(r),s.onloadedmetadata=null,s.onerror=null,s.removeAttribute("src"),URL.revokeObjectURL(i),Number.isFinite(o)&&o>0?t(o):e(new Error("Unreadable audio"))},r=window.setTimeout(()=>a(0),15e3);s.preload="metadata",s.onloadedmetadata=()=>a(s.duration),s.onerror=()=>a(0),s.src=i})}class Oo{db;analyzer=new uo;ctx=null;masterGain=null;analyserNode=null;streamDest=null;audioEl=null;mediaSourceNode=null;activeObjectUrl=null;tracks=[...Se];currentIndex=0;playing=!1;volume=.65;loop=!0;synthTimer=null;synthOutput=null;synthStart=0;position=0;playbackRequest=0;softenFactor=1;onStateChange;onPlaybackError;constructor(t){this.db=t}async init(){this.resetSource(),this.currentIndex=0;const t=await this.db.getAllTracks();this.tracks=[...Se,...t.map(e=>({id:e.id,name:e.name,kind:"local",duration:e.duration,blob:e.blob}))],this.onStateChange?.()}get isPlaying(){return this.playing}get currentTrack(){return this.tracks[this.currentIndex]??Se[0]}get allTracks(){return this.tracks}get currentVolume(){return this.volume}get isLooping(){return this.loop}getProgress(){const t=this.currentTrack;return t.kind==="local"&&this.audioEl&&this.activeObjectUrl?{current:this.audioEl.currentTime||0,duration:Number.isFinite(this.audioEl.duration)?this.audioEl.duration:t.duration}:{current:t.kind==="synth"&&this.playing&&this.ctx?Math.min(t.duration,this.ctx.currentTime-this.synthStart):this.position,duration:t.duration}}getRecordingAudioStream(){return this.streamDest?.stream??null}ensureAudioGraph(){if(this.ctx)return this.ctx;const t=window.AudioContext||window.webkitAudioContext;return this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.volume*this.softenFactor,this.analyserNode=this.ctx.createAnalyser(),this.streamDest=this.ctx.createMediaStreamDestination(),this.masterGain.connect(this.analyserNode),this.analyserNode.connect(this.ctx.destination),this.analyserNode.connect(this.streamDest),this.analyzer.attach(this.analyserNode,this.ctx.sampleRate),this.ctx}async play(){if(this.playing)return;const t=++this.playbackRequest;try{const e=this.ensureAudioGraph();if(e.state==="suspended"&&await e.resume(),t!==this.playbackRequest)return;const s=this.currentTrack;if(s.kind==="synth")this.playing=!0,this.startSynthLoop(s.synthIndex??0);else if(s.blob){if(await this.startLocalAudio(s.blob),t!==this.playbackRequest)return;this.playing=!0}}catch{if(t!==this.playbackRequest)return;this.playing=!1,this.onPlaybackError?.()}this.onStateChange?.()}pause(){this.playbackRequest++,this.position=this.getProgress().current,this.playing=!1,this.stopSynthLoop(),this.audioEl?.pause(),this.onStateChange?.()}async toggle(){this.playing?this.pause():await this.play()}async selectTrack(t,e=!0){if(t<0||t>=this.tracks.length)return;const s=e||this.playing;this.resetSource(),this.currentIndex=t,s?await this.play():this.onStateChange?.()}async nextTrack(){await this.selectTrack((this.currentIndex+1)%this.tracks.length,this.playing)}async prevTrack(){await this.selectTrack((this.currentIndex-1+this.tracks.length)%this.tracks.length,this.playing)}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.volume*this.softenFactor,this.ctx.currentTime,.05)}setSoftened(t){this.softenFactor=t?.42:1,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.volume*this.softenFactor,this.ctx.currentTime,.35)}setLoop(t){this.loop=t,this.audioEl&&(this.audioEl.loop=t),this.onStateChange?.()}seekTo(t){if(!Number.isFinite(t))return;const e=this.currentTrack;this.position=Math.max(0,Math.min(this.getProgress().duration,t)),e.kind==="local"?this.audioEl&&this.activeObjectUrl&&(this.audioEl.currentTime=this.position):this.playing&&this.startSynthLoop(e.synthIndex??0)}async uploadTrack(t){const e=await Fo(t).catch(()=>null);if(e===null)return this.onPlaybackError?.(),null;const s=`track-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,i=t.name.replace(/\.[^/.]+$/,""),a={id:s,name:i,duration:e,blob:t,createdAt:Date.now()};await this.db.putTrack(a);const r={id:s,name:i,kind:"local",duration:a.duration,blob:t};return this.tracks.push(r),await this.selectTrack(this.tracks.length-1,!0),r}async deleteLocalTrack(t){const e=this.tracks.findIndex(s=>s.id===t&&s.kind==="local");e!==-1&&(await this.db.deleteTrack(t),this.tracks.splice(e,1),this.currentIndex===e?(this.resetSource(),this.currentIndex=0):e<this.currentIndex&&this.currentIndex--,this.onStateChange?.())}async startLocalAudio(t){const e=this.ensureAudioGraph();this.audioEl||(this.audioEl=new Audio,this.audioEl.crossOrigin="anonymous",this.audioEl.addEventListener("ended",()=>{this.loop||this.nextTrack()}),this.mediaSourceNode=e.createMediaElementSource(this.audioEl),this.mediaSourceNode.connect(this.masterGain)),this.activeObjectUrl||(this.activeObjectUrl=URL.createObjectURL(t),this.audioEl.src=this.activeObjectUrl,this.position&&(this.audioEl.currentTime=this.position)),this.audioEl.loop=this.loop,await this.audioEl.play()}startSynthLoop(t){this.stopSynthLoop();const e=Ne[t%Ne.length];if(!this.ctx||!this.masterGain)return;const s=60/e.tempoBpm/2,i=this.currentTrack.duration;this.synthOutput=this.ctx.createGain(),this.synthOutput.connect(this.masterGain),this.synthStart=this.ctx.currentTime-this.position;const a=()=>{if(!this.playing||!this.ctx||!this.synthOutput)return;const r=this.ctx.currentTime;let o=r-this.synthStart;if(o>=i){if(!this.loop){this.nextTrack();return}o%=i,this.synthStart=r-o}const l=Math.floor(o/s),c=Math.min(i,(l+1)*s);this.synthTimer=window.setTimeout(a,Math.max(8,(c-o)*1e3+6));const n=e.melody[l%e.melody.length];if(this.triggerBellVoice(n,r,.22,1.35),l%4===0&&this.triggerBellVoice(n*2,r+.02,.075,.85),l%8===0){const u=Math.floor(l/8)%e.chords.length,d=e.chords[u];this.triggerWarmPad(d,r,s*7.8),this.triggerWarmBass(d[0]*.5,r,s*3.8)}if(l%8===4){const u=Math.floor(l/8)%e.chords.length;this.triggerWarmBass(e.chords[u][0]*.5,r,s*2.2)}};a()}triggerBellVoice(t,e,s,i){if(!this.ctx||!this.synthOutput)return;const a=this.ctx.createOscillator(),r=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(t,e),r.type="triangle",r.frequency.setValueAtTime(t*3,e);const l=this.ctx.createGain();l.gain.setValueAtTime(.14,e),l.gain.exponentialRampToValueAtTime(.001,e+i*.35),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(s,e+.015),o.gain.exponentialRampToValueAtTime(8e-4,e+i),a.connect(o),r.connect(l),l.connect(o),o.connect(this.synthOutput),a.start(e),r.start(e),a.stop(e+i+.05),r.stop(e+i+.05)}triggerWarmPad(t,e,s){if(!this.ctx||!this.synthOutput)return;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(920,e);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.085,e+.85),a.gain.setValueAtTime(.075,e+Math.max(.9,s-.9)),a.gain.exponentialRampToValueAtTime(6e-4,e+s),i.connect(a),a.connect(this.synthOutput);for(const r of t){const o=this.ctx.createOscillator();o.type="triangle",o.frequency.setValueAtTime(r,e),o.connect(i),o.start(e),o.stop(e+s+.08)}}triggerWarmBass(t,e,s){if(!this.ctx||!this.synthOutput)return;const i=this.ctx.createOscillator(),a=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(t,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(.28,e+.06),a.gain.exponentialRampToValueAtTime(.001,e+s),i.connect(a),a.connect(this.synthOutput),i.start(e),i.stop(e+s+.05)}stopSynthLoop(){this.synthOutput?.disconnect(),this.synthOutput=null,this.synthTimer!==null&&(window.clearTimeout(this.synthTimer),this.synthTimer=null)}resetSource(){this.playbackRequest++,this.playing=!1,this.position=0,this.stopSynthLoop(),this.activeObjectUrl&&(this.audioEl?.pause(),this.audioEl?.removeAttribute("src"),this.audioEl?.load(),URL.revokeObjectURL(this.activeObjectUrl),this.activeObjectUrl=null)}sampleMetrics(t,e){return this.analyzer.sample(t,this.playing,e)}dispose(){this.resetSource(),this.ctx?.close().catch(()=>{})}}class Do{treeScene;fireworks;shockwave;constructor(t,e,s){this.treeScene=t,this.fireworks=e,this.shockwave=s}apply(t,e){t.active&&t.climax&&e&&(this.treeScene.starTopper.triggerBurst(1.1),this.treeScene.magicCircle.triggerPulse(),this.shockwave.trigger(new R(0,1.2,0),6.2,1.05),this.fireworks.launch())}}class _o{ctx=null;noiseBuffer=null;enabled=!0;volume=.45;lastPlayedAt=0;constructor(t=!0){this.enabled=t}get isEnabled(){return this.enabled}setEnabled(t){this.enabled=t}setVolume(t){this.volume=Math.max(0,Math.min(1,t))}ensureContext(){if(!this.enabled||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}canTrigger(t=65){const e=performance.now();return e-this.lastPlayedAt<t?!1:(this.lastPlayedAt=e,!0)}getNoiseBuffer(t){if(this.noiseBuffer&&this.noiseBuffer.sampleRate===t.sampleRate)return this.noiseBuffer;const e=Math.floor(t.sampleRate*.6),s=t.createBuffer(1,e,t.sampleRate),i=s.getChannelData(0);for(let a=0;a<e;a++)i[a]=Math.random()*2-1;return this.noiseBuffer=s,s}triggerBell(t,e,s,i,a){const r=t.createOscillator(),o=t.createOscillator(),l=t.createGain(),c=t.createGain();r.type="sine",r.frequency.setValueAtTime(e,s),o.type="triangle",o.frequency.setValueAtTime(e*2,s),c.gain.setValueAtTime(.18,s),c.gain.exponentialRampToValueAtTime(.001,s+a*.45);const n=Math.max(.001,i*this.volume);l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(n,s+.012),l.gain.exponentialRampToValueAtTime(6e-4,s+a),r.connect(l),o.connect(c),c.connect(l),l.connect(t.destination),r.start(s),o.start(s),r.stop(s+a+.05),o.stop(s+a+.05)}playStarChime(){if(!this.canTrigger(90))return;const t=this.ensureContext();if(!t)return;const e=t.currentTime;[1046.5,1318.5,1568,1975.5,2349.3].forEach((i,a)=>{this.triggerBell(t,i,e+a*.055,.22-a*.02,1.15)})}playTreePulse(){if(!this.canTrigger(75))return;const t=this.ensureContext();if(!t)return;const e=t.currentTime;this.triggerBell(t,523.25,e,.2,.85),this.triggerBell(t,783.99,e+.04,.14,.9)}playFireworkBurst(){if(!this.canTrigger(110))return;const t=this.ensureContext();if(!t)return;const e=t.currentTime,s=t.createOscillator(),i=t.createGain();s.type="sine",s.frequency.setValueAtTime(145,e),s.frequency.exponentialRampToValueAtTime(42,e+.24),i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(.24*this.volume,e+.01),i.gain.exponentialRampToValueAtTime(.001,e+.28),s.connect(i),i.connect(t.destination),s.start(e),s.stop(e+.3);const a=t.createBufferSource();a.buffer=this.getNoiseBuffer(t);const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(3400,e),r.frequency.exponentialRampToValueAtTime(1200,e+.52),r.Q.value=1.6;const o=t.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.14*this.volume,e+.02),o.gain.exponentialRampToValueAtTime(8e-4,e+.55),a.connect(r),r.connect(o),o.connect(t.destination),a.start(e),a.stop(e+.58)}playMorphSweep(){if(!this.canTrigger(140))return;const t=this.ensureContext();if(!t)return;const e=t.currentTime;[587.33,880,1174.66].forEach((i,a)=>{this.triggerBell(t,i,e+a*.065,.14,1)})}playWishAscend(){if(!this.canTrigger(180))return;const t=this.ensureContext();if(!t)return;const e=t.currentTime;[523.25,659.25,783.99,1046.5,1318.5,1568].forEach((i,a)=>{this.triggerBell(t,i,e+a*.09,.18,1.35)})}playPhotoOpen(){if(!this.canTrigger(90))return;const t=this.ensureContext();if(!t)return;const e=t.currentTime;this.triggerBell(t,880,e,.16,.85),this.triggerBell(t,1318.5,e+.05,.1,.9)}dispose(){this.ctx?.close().catch(()=>{}),this.ctx=null,this.noiseBuffer=null}}function Wo(h,t){const e=Math.max(1,h)/Math.max(1,t),s=Math.min(e>=1?.72:.86,1.3/e),i=s*e,a=.035;return{w:i,h:s,frameWidth:i+2*a,frameHeight:s+2*a}}function $o(h,t,e,s,i){const r=9.2*Math.tan(e*Math.PI/360),o=.12,l=Math.min(1,Math.max(.3,i)),c=Math.min(r*s*.8/h,r*l*.84/(t+o));return{scale:c,z:-4.6,y:(r*(1-l)-o*c)/2}}function qo(h,t){const e=h*t,s=Math.max(24.6,Math.min(36,9.5*e+3)),i=Math.min(7.4,Math.max(2.5,(s*.94/e-1.25)/1.1));return{distance:s,radius:i}}function Ye(h,t){const e=URL.createObjectURL(h),s=()=>URL.revokeObjectURL(e),i=new us().load(e,a=>{s(),t?.(a)},void 0,s);return i.colorSpace=Pe,i.minFilter=Ut,i.magFilter=Ut,i.generateMipmaps=!1,i.anisotropy=8,i}class Uo{id;group=new J;hitMesh;slot;frameWidth;frameHeight;phase;photoTexture;photoMaterial;fullBlob;previewTexture=null;motion=null;style;frameMat;sparklePoints;geometries=[];materials=[];isPreviewing=!1;constructor(t,e,s){this.id=t.id,this.style=t.frameStyle,this.slot=e,this.phase=s,this.group.userData.photoId=t.id;const{w:i,h:a,frameWidth:r,frameHeight:o}=Wo(t.width,t.height);this.frameWidth=r,this.frameHeight=o;const l=.042;this.fullBlob=t.fullBlob,this.photoTexture=Ye(t.fullBlob);const c={gold:{color:15254644,emissive:13212738,metalness:.9,roughness:.18},silver:{color:15134453,emissive:10204620,metalness:.92,roughness:.16},crystal:{color:14677503,emissive:9426687,metalness:.35,roughness:.08}}[t.frameStyle];this.frameMat=new se({color:c.color,metalness:c.metalness,roughness:c.roughness,clearcoat:1,clearcoatRoughness:.08,emissive:c.emissive,emissiveIntensity:.32,envMapIntensity:1.5}),this.materials.push(this.frameMat);const n=new Ft(r,o,l);this.geometries.push(n);const u=new $(n,this.frameMat);u.userData.photoId=t.id,this.group.add(u);const d=new Mt(i,a);this.geometries.push(d);const p=new nt({map:this.photoTexture,toneMapped:!1});this.photoMaterial=p,this.materials.push(p);const m=new $(d,p);m.position.z=l*.5+.004,m.userData.photoId=t.id,this.group.add(m);const g=new $(d,p);g.position.z=-.025,g.rotation.y=Math.PI,g.userData.photoId=t.id,this.group.add(g);const v=new Te(.055,.012,8,18);this.geometries.push(v);const f=new $(v,this.frameMat);f.position.y=o*.5+.042,this.group.add(f);const b=new Ft(i+.24,a+.24,.28);this.geometries.push(b);const y=new nt({visible:!1});this.materials.push(y),this.hitMesh=new $(b,y),this.hitMesh.userData.photoId=t.id,this.group.add(this.hitMesh);const M=24,A=new Z,T=new Float32Array(M*3);for(let w=0;w<M;w++){const x=w/M*B,S=(r*.5+.1)*(.9+w%3*.12),k=(o*.5+.1)*(.9+(w+1)%3*.12);T[w*3]=Math.cos(x)*S,T[w*3+1]=Math.sin(x)*k,T[w*3+2]=(w%5-2)*.035}A.setAttribute("position",new z(T,3)),this.geometries.push(A);const C=new ri({color:16770211,size:.055,transparent:!0,opacity:.72,blending:Y,depthWrite:!1});this.materials.push(C),this.sparklePoints=new st(A,C),this.group.add(this.sparklePoints),this.group.position.copy(e.treePos),this.group.rotation.copy(e.treeRot)}matches(t){return this.style===t.frameStyle&&this.fullBlob===t.fullBlob}moveTo(t,e,s,i){if(this.motion?.kill(),this.motion=null,!i){this.group.position.copy(t),this.group.rotation.copy(e),this.group.scale.setScalar(s);return}const a=this.isPreviewing?"power3.out":"power2.inOut";this.motion=tt.timeline({onComplete:()=>{this.motion=null}}).to(this.group.position,{x:t.x,y:t.y,z:t.z,duration:i,ease:a},0).to(this.group.rotation,{x:e.x,y:e.y,z:e.z,duration:i,ease:a},0).to(this.group.scale,{x:s,y:s,z:s,duration:i,ease:a},0)}setFullResolution(t){t&&!this.previewTexture?this.previewTexture=Ye(this.fullBlob,e=>{this.previewTexture===e&&(this.photoMaterial.map=e)}):t||(this.photoMaterial.map=this.photoTexture,this.previewTexture?.dispose(),this.previewTexture=null)}updateAmbient(t,e){if(this.isPreviewing||this.motion){this.sparklePoints.rotation.z=t*.35;return}const s=e?this.slot.galaxyPos:this.slot.treePos,i=e?this.slot.galaxyRot:this.slot.treeRot,a=Math.sin(t*1.15+this.phase)*.045,r=Math.cos(t*.95+this.phase)*.055;this.group.position.y=s.y+a,this.group.rotation.z=i.z+r,this.sparklePoints.rotation.z=t*.25+this.phase}dispose(){this.motion?.kill(),this.group.removeFromParent(),this.setFullResolution(!1),this.photoTexture.dispose();for(const t of this.geometries)t.dispose();for(const t of this.materials)t.dispose()}}class Vo{constructor(t,e){this.metrics=t,this.camera=e,e.add(this.previewMountGroup)}treeMountGroup=new J;previewMountGroup=new J;frames=new Map;orderedIds=[];hits=[];line=null;lineTween=null;galaxyMode=!1;treeVisible=!0;previewingId=null;get isGalaxyMode(){return this.galaxyMode}get activePreviewId(){return this.previewingId}get photoCount(){return this.orderedIds.length}get orbit(){return qo(this.camera.projectionMatrix.elements[0],this.treeMountGroup.parent?.scale.x??1)}getHitMeshes(){return this.treeMountGroup.visible&&!this.previewingId?this.hits:[]}rebuild(t){this.previewingId&&this.restorePhoto(this.previewingId,!0);const e=t.filter(i=>i.visible);e.length||(this.galaxyMode=!1);const s=new Map;e.forEach((i,a)=>{const r=this.computeSlot(a,e.length);let o=this.frames.get(i.id);o?.matches(i)||(o=new Uo(i,r,a*1.37),this.treeMountGroup.add(o.group)),o.slot=r,this.place(o,0),s.set(i.id,o)});for(const[i,a]of this.frames)s.get(i)!==a&&a.dispose();this.frames=s,this.orderedIds=Array.from(s.keys()),this.hits=Array.from(s.values(),i=>i.hitMesh),this.treeMountGroup.visible=this.treeVisible||this.galaxyMode,this.rebuildLine()}computeSlot(t,e){const s=.16+(t+.5)/e*.68,{x:i,z:a}=this.camera.position,o=(this.galaxyMode?Math.PI/2:Math.atan2(a,i))+(this.treeMountGroup.parent?.rotation.y??0)%B,l=o+(e<=3?[.28,-.72,.86][t]:.28+t*gt),c=Bt(s,l,this.metrics,1.16),n=new R(c.x+.4*Math.cos(l),c.y,c.z+.4*Math.sin(l)),u=new Ht(-.08,Math.atan2(c.x,c.z),0,"YXZ"),d=e<=3?(t-(e-1)/2)*.62:B*t/e,p=o+d,m=this.orbit.radius*(t%2?1.08:1),g=new R(Math.cos(p)*m,.65+Math.sin(d*2)*1.45,Math.sin(p)*m),v=new Ht(-.15,Math.atan2(Math.cos(o),Math.sin(o)),0,"YXZ");return{treePos:n,treeRot:u,galaxyPos:g,galaxyRot:v}}place(t,e){const s=t.slot;this.galaxyMode?t.moveTo(s.galaxyPos,s.galaxyRot,1.55,e):t.moveTo(s.treePos,s.treeRot,1,e)}clearLine(){this.lineTween?.kill(),this.lineTween=null,this.line&&(this.line.removeFromParent(),this.line.geometry.dispose(),this.line.material.dispose(),this.line=null)}rebuildLine(){if(this.clearLine(),this.photoCount<2||!this.galaxyMode)return;const t=Array.from(this.frames.values(),i=>i.slot.galaxyPos),e=new Z().setFromPoints(t),s=new ni({color:15254644,transparent:!0,opacity:0,blending:Y,depthWrite:!1});this.line=new li(e,s),this.treeMountGroup.add(this.line),this.lineTween=tt.to(s,{opacity:.36,duration:1.1})}setGalaxyMode(t){this.galaxyMode!==t&&(this.galaxyMode=t,this.treeMountGroup.visible=this.treeVisible||t,this.layoutFrames(1.25))}layoutFrames(t=0){let e=0;for(const s of this.frames.values())s.slot=this.computeSlot(e++,this.photoCount),s.isPreviewing||this.place(s,t);this.rebuildLine()}focusPhoto(t,e){const s=this.frames.get(t);s&&(this.previewingId&&this.restorePhoto(this.previewingId,!0),this.previewingId=t,s.isPreviewing=!0,s.setFullResolution(!0),this.previewMountGroup.attach(s.group),this.layoutPreview(e,.92))}layoutPreview(t,e=0){const s=this.previewingId&&this.frames.get(this.previewingId);if(!s)return;const{y:i,z:a,scale:r}=$o(s.frameWidth,s.frameHeight,this.camera.fov,this.camera.aspect,t);s.moveTo(new R(0,i,a),new Ht,r,e)}restorePhoto(t=this.previewingId,e=!1){const s=t&&this.frames.get(t);s&&(this.previewingId=null,s.isPreviewing=!1,s.setFullResolution(!1),this.treeMountGroup.attach(s.group),this.place(s,e?0:.85))}getAdjacentPhotoId(t,e){if(!this.photoCount)return null;const s=this.orderedIds.indexOf(t);return this.orderedIds[(s+e+this.photoCount)%this.photoCount]}getFirstPhotoId(){return this.orderedIds[0]??null}setVisibility(t){this.treeVisible=t>.05,this.treeMountGroup.visible=this.treeVisible||this.galaxyMode}update(t){if(!(!this.treeMountGroup.visible&&!this.previewingId))for(const e of this.frames.values())e.updateAmbient(t,this.galaxyMode)}dispose(){this.clearLine();for(const t of this.frames.values())t.dispose();this.frames.clear(),this.orderedIds.length=0,this.hits.length=0,this.previewMountGroup.removeFromParent(),this.treeMountGroup.removeFromParent()}}const No=2*1024*1024,Yo=1024,jo=new Set(["image/jpeg","image/png","image/webp","image/gif","image/avif"]);function Xo(h){return h.type&&jo.has(h.type.toLowerCase())?!0:/\.(jpe?g|png|webp|gif|avif)$/i.test(h.name)}const Zo=30*1024*1024;async function Qo(h){if(h.size>Zo)throw new Error(`照片太大了（${(h.size/1024/1024).toFixed(1)}MB），请选择小于 30MB 的照片`);const t=await Ko(h),e=t.width,s=t.height;let i=null,a=t.width,r=t.height;const o=[[2560,.94],[2560,.9],[2400,.88],[2160,.86],[1920,.85],[1700,.84],[1440,.82],[1200,.78],[1024,.74]];for(const[d,p]of o){const m=je(t,d),g=await Xe(m,"image/webp",p);if(i=g,a=m.width,r=m.height,g.size<=No)break}const l=je(t,Yo),c=await Xe(l,"image/webp",.88);"close"in t&&typeof t.close=="function"&&t.close();const n=h.lastModified?new Date(h.lastModified):new Date,u=`${n.getFullYear()}.${String(n.getMonth()+1).padStart(2,"0")}.${String(n.getDate()).padStart(2,"0")}`;return{width:a||e,height:r||s,fullBlob:i??c,thumbBlob:c,date:u}}async function Ko(h){if(typeof createImageBitmap=="function")try{return await createImageBitmap(h,{imageOrientation:"from-image"})}catch{}const t=URL.createObjectURL(h);try{return await new Promise((e,s)=>{const i=new Image;i.onload=()=>e(i),i.onerror=()=>s(new Error("Failed to decode image")),i.src=t})}finally{URL.revokeObjectURL(t)}}function je(h,t){const e=h.width,s=h.height,i=Math.min(1,t/Math.max(1,Math.max(e,s))),a=Math.max(1,Math.round(e*i)),r=Math.max(1,Math.round(s*i)),o=document.createElement("canvas");o.width=a,o.height=r;const l=o.getContext("2d");return l&&(l.imageSmoothingEnabled=!0,l.imageSmoothingQuality="high",l.drawImage(h,0,0,a,r)),o}function Xe(h,t,e){return new Promise((s,i)=>{h.toBlob(a=>{if(a){s(a);return}h.toBlob(r=>{r?s(r):i(new Error("Failed to encode photo blob"))},"image/jpeg",e)},t,e)})}const re="https://dccwsroyffjptztobavq.supabase.co",Ze="sb_publishable_kU8y_fzeXj-ARlT9F_M6_A_h4hKC1FW",Re="__photo__",Jo="__bind__",Qe="cw-guest-id",ne={apikey:Ze,Authorization:`Bearer ${Ze}`};function Cs(){try{let h=localStorage.getItem(Qe);if(!h){const t=Math.random().toString(36).slice(2,6).toUpperCase();h=`G-${Date.now().toString(36).slice(-3).toUpperCase()}${t}`,localStorage.setItem(Qe,h)}return h}catch{return"G-ANON"}}async function Ps(h){try{const t=await ir(h),e=await fetch(`${re}/rest/v1/wishes`,{method:"POST",headers:{...ne,"Content-Type":"application/json",Prefer:"return=representation"},body:JSON.stringify({to_name:Re,from_name:Cs(),message:t,theme:"photo",shape:"photo",winter:!1})});if(!e.ok)return console.warn("savePhoto failed",e.status,await e.text().catch(()=>"")),null;const s=await e.text();if(s)try{const a=JSON.parse(s)?.[0]?.id;if(typeof a=="string")return a}catch{}return await er()}catch(t){return console.warn("savePhoto error",t),null}}async function tr(h){const t=(h||"").trim().slice(0,24);if(t)try{await fetch(`${re}/rest/v1/wishes`,{method:"POST",headers:{...ne,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({to_name:Jo,from_name:Cs(),message:t,theme:"bind",shape:"bind",winter:!1})})}catch(e){console.warn("saveGuestName error",e)}}async function er(){try{const h=await fetch(`${re}/rest/v1/wishes?select=id&to_name=eq.${Re}&order=created_at.desc&limit=1`,{headers:ne});if(!h.ok)return null;const e=(await h.json())?.[0]?.id;return typeof e=="string"?e:null}catch{return null}}async function sr(h){try{const t=await fetch(`${re}/rest/v1/wishes?select=message,to_name&id=eq.${encodeURIComponent(h)}&limit=1`,{headers:ne});if(!t.ok)return null;const s=(await t.json())?.[0];return!s||s.to_name!==Re||typeof s.message!="string"?null:await(await fetch(s.message)).blob()}catch{return null}}function ir(h){return new Promise((t,e)=>{const s=new FileReader;s.onload=()=>t(String(s.result)),s.onerror=()=>e(s.error),s.readAsDataURL(h)})}const Xt=["gold","silver","crystal"];class ar{db;gallery;photos=[];thumbUrls=new Map;importGeneration=0;slideshowTimer=null;onChanged;constructor(t,e){this.db=t,this.gallery=e}async init(){this.cancelImports(),this.photos=await this.db.getAllPhotos(),this.syncThumbUrls(),this.gallery.rebuild(this.photos),this.onChanged?.()}get allPhotos(){return this.photos}getPhotoById(t){return this.photos.find(e=>e.id===t)}getThumbUrl(t){return this.thumbUrls.get(t)??""}cancelImports(){this.importGeneration++}nextOrder(){return(this.photos.at(-1)?.order??-1)+1}async importFiles(t,e,s){const i=Array.from(t).filter(Xo),a=this.importGeneration;let r=0;try{for(const[o,l]of i.entries()){e?.(o,i.length);const c=await Qo(l).catch(u=>(console.warn("processPhotoFile failed",String(u)),this.lastError||(this.lastError=String(u?.message||u)),null));if(a!==this.importGeneration)break;if(!c)continue;const n={...c,originalBlob:l,originalType:l.type||"image/jpeg",id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,title:l.name.replace(/\.[^/.]+$/,"").slice(0,32)||"Winter Memory",blessing:"May this memory glow forever.",order:this.nextOrder(),visible:!0,frameStyle:Xt[this.photos.length%Xt.length],createdAt:Date.now()};if(!s?.skipUpload){const u=await Ps(c.fullBlob);u&&(n.remotePhotoId=u)}try{await this.db.putPhoto(n)}catch(u){throw console.warn("putPhoto failed",String(u)),u}if(a!==this.importGeneration)break;this.photos.push(n),r++}}finally{r>0&&(this.syncThumbUrls(),this.gallery.rebuild(this.photos),this.onChanged?.())}return r}async addSampleMemoryCard(t,e,s="#e6c57f"){const i=document.createElement("canvas");i.width=640,i.height=800;const a=i.getContext("2d");if(a){const l=a.createLinearGradient(0,0,640,800);l.addColorStop(0,"#0a2b20"),l.addColorStop(.55,"#071b16"),l.addColorStop(1,"#1b1409"),a.fillStyle=l,a.fillRect(0,0,640,800),a.strokeStyle=s,a.lineWidth=4,a.strokeRect(28,28,584,744),a.lineWidth=1,a.strokeRect(42,42,556,716),a.fillStyle=s,a.beginPath();for(let c=0;c<10;c++){const n=c*Math.PI/5-Math.PI/2,u=c%2===0?78:32,d=320+Math.cos(n)*u,p=310+Math.sin(n)*u;c===0?a.moveTo(d,p):a.lineTo(d,p)}a.closePath(),a.fill(),a.fillStyle="#fff5df",a.font="600 42px Georgia, serif",a.textAlign="center",a.fillText(t,320,480),a.fillStyle="rgba(246, 232, 200, 0.85)",a.font="24px Georgia, serif",a.fillText(e,320,540)}const r=await new Promise(l=>i.toBlob(c=>l(c??new Blob),"image/png")),o={id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,title:t,blessing:e,date:`${new Date().getFullYear()}.12.25`,order:this.nextOrder(),visible:!0,frameStyle:Xt[this.photos.length%Xt.length],width:640,height:800,fullBlob:r,thumbBlob:r,createdAt:Date.now()};return await this.db.putPhoto(o),this.photos.push(o),this.syncThumbUrls(),this.gallery.rebuild(this.photos),this.onChanged?.(),o}async updatePhotoMeta(t,e){const s=this.photos.find(i=>i.id===t);s&&(await this.db.putPhoto({...s,...e}),Object.assign(s,e),(e.visible!==void 0||e.frameStyle!==void 0)&&this.gallery.rebuild(this.photos),this.onChanged?.())}async movePhoto(t,e){const s=this.photos.findIndex(o=>o.id===t),i=s+e;if(s===-1||i<0||i>=this.photos.length)return;const a=this.photos.slice();[a[s],a[i]]=[a[i],a[s]];const r=a.flatMap((o,l)=>o.order===l?[]:[{...o,order:l}]);await this.db.putPhoto(...r),a.forEach((o,l)=>{o.order=l}),this.photos=a,this.gallery.rebuild(this.photos),this.onChanged?.()}async deletePhoto(t){await this.db.deletePhoto(t),this.photos=this.photos.filter(s=>s.id!==t);const e=this.thumbUrls.get(t);e&&(URL.revokeObjectURL(e),this.thumbUrls.delete(t)),this.gallery.rebuild(this.photos),this.onChanged?.()}async clearAll(){this.cancelImports(),this.stopSlideshow(),await this.db.clearPhotos(),this.photos=[];for(const t of this.thumbUrls.values())URL.revokeObjectURL(t);this.thumbUrls.clear(),this.gallery.rebuild([]),this.onChanged?.()}startSlideshow(t,e=4200){this.stopSlideshow(),this.slideshowTimer=window.setInterval(t,e)}stopSlideshow(){this.slideshowTimer!==null&&(window.clearInterval(this.slideshowTimer),this.slideshowTimer=null)}get isSlideshowRunning(){return this.slideshowTimer!==null}syncThumbUrls(){const t=new Set(this.photos.map(e=>e.id));for(const[e,s]of this.thumbUrls)t.has(e)||(URL.revokeObjectURL(s),this.thumbUrls.delete(e));for(const e of this.photos)this.thumbUrls.has(e.id)||this.thumbUrls.set(e.id,URL.createObjectURL(e.thumbBlob))}dispose(){this.cancelImports(),this.stopSlideshow();for(const t of this.thumbUrls.values())URL.revokeObjectURL(t);this.thumbUrls.clear(),this.gallery.dispose()}}const At=880,or=`
uniform float uPixelRatio;
uniform float uProgress;
uniform vec3 uTargetPos;
uniform float uTime;

attribute vec3 aOrigin;
attribute float aDelay;
attribute float aAngleOffset;
attribute float aSize;

varying float vAlpha;
varying float vWarm;

void main() {
  float localP = clamp((uProgress * 1.35 - aDelay), 0.0, 1.0);
  if (localP <= 0.001 || localP >= 0.999) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    vAlpha = 0.0;
    return;
  }

  float ease = localP * localP * (3.0 - 2.0 * localP);
  vec3 pos = mix(aOrigin, uTargetPos, ease);

  // Spiraling romantic ascent wrapping gracefully toward the star topper
  float arc = sin(ease * 3.14159265);
  float spiralR = arc * (2.6 + fract(aAngleOffset) * 1.4) * (1.0 - ease * 0.55);
  float spiralAngle = ease * 9.5 + aAngleOffset * 6.28318 + uTime * 1.4;
  pos.x += cos(spiralAngle) * spiralR;
  pos.z += sin(spiralAngle) * spiralR;
  pos.y += arc * 0.85;

  vWarm = ease;
  vAlpha = sin(localP * 3.14159265);

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  float depth = max(1.0, -mvPos.z);
  gl_PointSize = clamp(aSize * (105.0 / depth) * uPixelRatio, 1.4, 15.0 * uPixelRatio);
  gl_Position = projectionMatrix * mvPos;
}
`,rr=`
uniform vec3 uColorA;
uniform vec3 uColorB;
varying float vAlpha;
varying float vWarm;

void main() {
  if (vAlpha <= 0.003) discard;
  vec2 uv = gl_PointCoord - 0.5;
  float r = length(uv);
  if (r > 0.5) discard;
  float core = exp(-r * r * 28.0);
  float halo = exp(-r * r * 7.5) * 0.5;
  vec3 col = mix(uColorA, uColorB, vWarm) * 1.45;
  gl_FragColor = vec4(col, (core + halo) * smoothstep(0.5, 0.14, r) * vAlpha);
}
`;class nr{points;originAttr;material;active=!1;elapsed=0;duration=2.65;onArrivedCallback=null;arrivedTriggered=!1;rng=V(1225077);constructor(t,e){const s=new Z,i=new Float32Array(At*3),a=new Float32Array(At*3),r=new Float32Array(At),o=new Float32Array(At),l=new Float32Array(At);for(let u=0;u<At;u++)r[u]=this.rng()*.34,o[u]=this.rng()*B,l[u]=.9+this.rng()*1.25;this.originAttr=new z(a,3),s.setAttribute("position",new z(i,3)),s.setAttribute("aOrigin",this.originAttr),s.setAttribute("aDelay",new z(r,1)),s.setAttribute("aAngleOffset",new z(o,1)),s.setAttribute("aSize",new z(l,1)),s.boundingSphere=new Tt(new R(0,2,0),20);const c=O("#f7c6d4"),n=O("#ffe39e");this.material=new q({vertexShader:or,fragmentShader:rr,transparent:!0,depthWrite:!1,blending:Y,uniforms:{uPixelRatio:{value:t},uProgress:{value:0},uTargetPos:{value:new R(0,6.7,0)},uTime:{value:0},uColorA:{value:new I(c[0],c[1],c[2])},uColorB:{value:new I(n[0],n[1],n[2])}}}),this.points=new st(s,this.material),this.points.visible=!1,this.points.frustumCulled=!1,this.points.renderOrder=8,e.track(s),e.track(this.material)}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}cancelPending(){this.onArrivedCallback=null,!this.arrivedTriggered&&(this.active=!1,this.points.visible=!1)}launch(t,e,s){const i=this.originAttr.array,a=this.sampleWishGlyphs(t);for(let r=0;r<At;r++)if(a.length>0){const o=a[r%a.length];i[r*3]=o.x+(this.rng()-.5)*.12,i[r*3+1]=o.y+(this.rng()-.5)*.12,i[r*3+2]=5.5+(this.rng()-.5)*.4}else i[r*3]=(this.rng()-.5)*5.2,i[r*3+1]=(this.rng()-.5)*1.4,i[r*3+2]=5.5+(this.rng()-.5)*.4;this.originAttr.needsUpdate=!0,this.material.uniforms.uTargetPos.value.copy(e),this.material.uniforms.uProgress.value=0,this.elapsed=0,this.active=!0,this.arrivedTriggered=!1,this.onArrivedCallback=s??null,this.points.visible=!0}sampleWishGlyphs(t){if(typeof document>"u")return[];const e=document.createElement("canvas");e.width=512,e.height=140;const s=e.getContext("2d");if(!s)return[];s.clearRect(0,0,e.width,e.height),s.fillStyle="#ffffff",s.font='600 44px "Songti SC", "PingFang SC", Georgia, serif',s.textAlign="center",s.textBaseline="middle",s.fillText(t.slice(0,28),256,70,460);const i=s.getImageData(0,0,e.width,e.height).data,a=[];for(let r=0;r<e.height;r+=3)for(let o=0;o<e.width;o+=3)i[(r*e.width+o)*4+3]>90&&a.push({x:(o-256)/256*3.8,y:(70-r)/70*1.15-.4});return a}update(t,e){if(!this.active)return;this.elapsed+=t;const s=Math.min(1,this.elapsed/this.duration);this.material.uniforms.uProgress.value=s,this.material.uniforms.uTime.value=e,!this.arrivedTriggered&&s>=.78&&(this.arrivedTriggered=!0,this.onArrivedCallback?.()),s>=1&&(this.active=!1,this.points.visible=!1)}}const Ke=["#ffe5a3","#ffc2d6","#a8e4ff","#ffd59c","#d4beff"];class lr{starGroup=new J;db;visuals=new Map;wishes=[];sharedCoreGeo;sharedHitGeo;rng=V(20261226);onChanged;constructor(t,e){this.db=t,this.sharedCoreGeo=new hi(.24,0),this.sharedHitGeo=new oe(.68,10,10),e.track(this.sharedCoreGeo),e.track(this.sharedHitGeo)}async init(){this.wishes=await this.db.getAllWishes(),this.rebuildStars(),this.onChanged?.()}get allWishes(){return this.wishes}getWishById(t){return this.wishes.find(e=>e.id===t)}getHitMeshes(){const t=[];for(const e of this.visuals.values())t.push(e.hitMesh);return t}async addWish(t){const e=t.trim(),s=`wish-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,a=(this.wishes.length%2===0?-1:1)*(5.2+this.rng()*7.8),r=1.6+this.rng()*7.2,o=-9.5-this.rng()*10.5,l=Ke[this.wishes.length%Ke.length],c={id:s,text:e,createdAt:Date.now(),starPos:[a,r,o],colorHex:l};return await this.db.putWish(c),this.wishes.push(c),this.addStarVisual(c,this.wishes.length*1.13),this.onChanged?.(),c}async editWish(t,e){const s=this.wishes.find(a=>a.id===t);if(!s)return;const i=e.trim();await this.db.putWish({...s,text:i}),s.text=i,this.onChanged?.()}async deleteWish(t){await this.db.deleteWish(t),this.wishes=this.wishes.filter(e=>e.id!==t),this.removeStarVisual(t),this.onChanged?.()}async clearAll(){await this.db.clearWishes(),this.wishes=[],this.clearVisuals(),this.onChanged?.()}rebuildStars(){this.clearVisuals(),this.wishes.forEach((t,e)=>this.addStarVisual(t,e*1.13))}addStarVisual(t,e){const s=new J;s.position.set(t.starPos[0],t.starPos[1],t.starPos[2]),s.userData.wishId=t.id;const i=new I(t.colorHex),a=new Rt({color:i,emissive:i,emissiveIntensity:1.55,metalness:.4,roughness:.15}),r=new $(this.sharedCoreGeo,a);r.userData.wishId=t.id,s.add(r);const o=new nt({color:i,transparent:!0,opacity:.72,blending:Y,depthWrite:!1}),l=new Ft(.95,.032,.032),c=new Ft(.032,.95,.032),n=new $(l,o),u=new $(c,o);s.add(n,u);const d=new nt({visible:!1}),p=new $(this.sharedHitGeo,d);p.userData.wishId=t.id,s.add(p),this.starGroup.add(s),this.visuals.set(t.id,{id:t.id,group:s,hitMesh:p,coreMesh:r,phase:e})}removeStarVisual(t){const e=this.visuals.get(t);e&&(this.disposeVisual(e),this.visuals.delete(t))}disposeVisual(t){this.starGroup.remove(t.group),t.group.traverse(e=>{if(e instanceof $){e.geometry!==this.sharedCoreGeo&&e.geometry!==this.sharedHitGeo&&e.geometry.dispose();const s=Array.isArray(e.material)?e.material:[e.material];for(const i of s)i.dispose()}})}clearVisuals(){for(const t of this.visuals.values())this.disposeVisual(t);this.visuals.clear()}update(t,e){for(const s of this.visuals.values()){const i=.84+.24*Math.sin(t*2.3+s.phase);s.group.scale.setScalar(i),s.group.quaternion.copy(e.quaternion),s.coreMesh.rotation.z=t*.65+s.phase}}dispose(){this.clearVisuals()}}class hr{currentId;tween=null;sceneManager;treeScene;morpher;bloom;fireworks;shootingStars;shockwave;magicTrail;onThemeChanged;constructor(t,e){this.currentId=t,this.sceneManager=e.sceneManager,this.treeScene=e.treeScene,this.morpher=e.morpher,this.bloom=e.bloom,this.fireworks=e.fireworks,this.shootingStars=e.shootingStars,this.shockwave=e.shockwave,this.magicTrail=e.magicTrail,this.applyCssAccent(vt[t])}get activeId(){return this.currentId}get activeTheme(){return vt[this.currentId]}applyTheme(t,e=1.25){const s=vt[this.currentId],i=vt[t];if(!i)return;if(this.currentId=t,this.tween?.kill(),this.applyCssAccent(i),this.fireworks.setPalette(i.fireworkColors),this.morpher.setTheme(i,!0),this.onThemeChanged?.(i),e<=.01){this.applyInterpolated(s,i,1);return}const a={t:0};this.tween=tt.to(a,{t:1,duration:e,ease:"power2.inOut",onUpdate:()=>this.applyInterpolated(s,i,a.t)})}applyInterpolated(t,e,s){const i=(E,P)=>new I(E).lerp(new I(P),s),a=i(t.bgInnerHex,e.bgInnerHex),r=i(t.bgOuterHex,e.bgOuterHex),o=i(t.nebulaPrimaryHex,e.nebulaPrimaryHex),l=i(t.nebulaSecondaryHex,e.nebulaSecondaryHex),c=i(t.nebulaGoldHex,e.nebulaGoldHex),n=i(t.keyLightHex,e.keyLightHex),u=i(t.rimLightHex,e.rimLightHex),d=i(t.starColorHex,e.starColorHex),p=i(t.starGlowHex,e.starGlowHex),m=i(t.magicCirclePrimaryHex,e.magicCirclePrimaryHex),g=i(t.magicCircleSecondaryHex,e.magicCircleSecondaryHex),v=i(t.ribbonPrimaryHex,e.ribbonPrimaryHex),f=i(t.ribbonSecondaryHex,e.ribbonSecondaryHex),b=i(t.ornamentGoldHex,e.ornamentGoldHex),y=i(t.ornamentSilverHex,e.ornamentSilverHex),M=i(t.ornamentAccentHex,e.ornamentAccentHex),A=i(t.fairyLightHex,e.fairyLightHex),T=i(t.snowTintHex,e.snowTintHex),C=i(t.stardustHex,e.stardustHex),w=i(t.treeCoreHex,e.treeCoreHex);this.sceneManager.applyThemeColors(r,n,u,p,m),this.treeScene.environment.setThemeColors(a,r,o,l,c),this.treeScene.setShadowCoreColor(a,w),this.treeScene.branches.setColors(w,i(t.treeOuterHex,e.treeOuterHex),i(t.treeTipHex,e.treeTipHex)),this.treeScene.landscape.setColors(u,v),this.treeScene.spiralRibbon.setColors(v,f),this.treeScene.decorations.setThemeColors(b,y,M,A,T),this.treeScene.starTopper.setThemeColors(d,p,u),this.treeScene.aurora.setThemeColors(u,l.clone().lerp(i(t.treeOuterHex,e.treeOuterHex),.45)),this.treeScene.magicCircle.setThemeColors(m,g),this.treeScene.spectrumRing.setColor(v),this.treeScene.snow.setTint(T),this.treeScene.stardust.setColor(C),this.shootingStars.setColor(p),this.shockwave.setColor(v),this.magicTrail?.setColors(v,u);const x=yt.lerp(t.bloomStrength,e.bloomStrength,s),S=yt.lerp(t.bloomThreshold,e.bloomThreshold,s),k=yt.lerp(t.bloomRadius,e.bloomRadius,s);this.bloom.setParams(x,S,k)}applyCssAccent(t){if(typeof document>"u")return;const e=document.documentElement;e.style.setProperty("--accent",t.accentHex),e.style.setProperty("--accent-secondary",t.accentSecondaryHex);const[s,i,a]=ms(t.accentHex);e.style.setProperty("--accent-rgb",`${Math.round(s*255)}, ${Math.round(i*255)}, ${Math.round(a*255)}`)}dispose(){this.tween?.kill()}}const cr={"1080p":[1920,1080],"2k":[2560,1440],"4k":[3840,2160]};function Ts(h){return new Promise((t,e)=>{h.toBlob(s=>{s?t(s):e(new Error("PNG encoding failed"))},"image/png")})}function As(h,t){const e=URL.createObjectURL(h),s=document.createElement("a");s.href=e,s.download=t,document.body.appendChild(s);try{s.click()}finally{s.remove(),window.setTimeout(()=>URL.revokeObjectURL(e),15e3)}}class ur{constructor(t){this.context=t}setExportSize(t,e){const{rendererManager:s,cameraManager:i,bloomEffect:a,onPixelRatioChange:r}=this.context;if(Math.max(t,e)>s.getMaxTextureSize())throw new RangeError("Export exceeds texture limit");s.renderer.setDrawingBufferSize(t,e,1),i.resize(t,e),a.resize(t,e,1),r(1)}withFrame(t,e){const{rendererManager:s,cameraManager:i,bloomEffect:a,onPixelRatioChange:r}=this.context,{renderer:o}=s,l=window.innerWidth,c=window.innerHeight;if(t&&Math.max(...t)>s.getMaxTextureSize())throw new RangeError("Export exceeds texture limit");try{return t&&this.setExportSize(...t),a.render(),e(o.domElement)}finally{if(t){s.setSize(l,c),i.resize(l,c);const n=s.getPixelRatio();a.resize(l,c,n),r(n),a.render()}}}captureScene(t,e){const s=document.createElement("canvas");s.width=t,s.height=e;const i=s.getContext("2d");if(!i)throw new Error("Canvas unavailable");return this.withFrame([t,e],a=>i.drawImage(a,0,0)),s}async capturePng(t,e){const s=e==="zh";try{const i=t==="current"?null:cr[t],{width:a,height:r,encoded:o}=this.withFrame(i,c=>({width:c.width,height:c.height,encoded:Ts(c)})),l=await o;return As(l,`christmas-${t}-${Date.now()}.png`),`${s?"已生成截图":"Snapshot ready"} · ${a} × ${r} PNG`}catch(i){return i instanceof RangeError?s?"设备不支持此尺寸，请选择较低分辨率":"Choose a smaller resolution for this device.":s?"未能生成截图，请尝试降低分辨率":"Screenshot failed. Try a smaller resolution."}}}const dr={landscape:[1280,720],portrait:[720,1280],fullLandscape:[1920,1080],fullPortrait:[1080,1920]};function pr(h,t,e){return h!=="current"?dr[h]:t%2===0&&e%2===0?null:[Math.max(2,t-t%2),Math.max(2,e-e%2)]}class ie{constructor(t,e){this.canvas=t,this.callbacks=e}recorder=null;videoStream=null;timerId=null;get isRecording(){return this.recorder!==null}static isSupported(){return typeof MediaRecorder<"u"&&typeof HTMLCanvasElement<"u"&&typeof HTMLCanvasElement.prototype.captureStream=="function"}static pickMimeType(){return typeof MediaRecorder>"u"||!MediaRecorder.isTypeSupported?"":["video/mp4;codecs=avc1.42E01E,mp4a.40.2","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm;codecs=vp9","video/webm"].find(e=>MediaRecorder.isTypeSupported(e))??""}start({fps:t,durationSec:e,audioStream:s,locale:i}){if(this.isRecording)return!1;const a=i==="zh";if(!ie.isSupported())return this.callbacks.onStop(!1,a?"当前浏览器不支持本地视频录制。":"Video capture is unavailable in this browser."),!1;const r=()=>{this.dispose(),this.callbacks.onStop(!1,a?"录制失败，请降低分辨率或检查浏览器编码支持。":"Recording failed. Try a lower resolution or a browser with video encoding.")};try{this.videoStream=this.canvas.captureStream(t);const o=new MediaStream([...this.videoStream.getVideoTracks(),...s?.getAudioTracks()??[]]),l=ie.pickMimeType(),c=[],n=new MediaRecorder(o,{...l&&{mimeType:l},videoBitsPerSecond:t===60?8e6:5e6});this.recorder=n,n.ondataavailable=p=>{p.data?.size&&c.push(p.data)},n.onerror=r,n.onstop=()=>{if(this.dispose(),!c.length){this.callbacks.onStop(!1,a?"未捕获到有效视频数据。":"The recording contained no video data.");return}const p=c[0].type||n.mimeType||l||"video/webm",m=p.includes("mp4")?"mp4":"webm",g=URL.createObjectURL(new Blob(c,{type:p})),v=document.createElement("a");v.href=g,v.download=`christmas-wonderland-${Date.now()}.${m}`,document.body.appendChild(v);try{v.click(),this.callbacks.onStop(!0,a?`录制完成 · 正在下载 ${m.toUpperCase()} 视频`:`Recording ready · Downloading ${m.toUpperCase()}`)}finally{v.remove(),window.setTimeout(()=>URL.revokeObjectURL(g),15e3)}};const u=Math.max(3,e),d=performance.now();return n.start(250),this.callbacks.onStart(u),this.timerId=window.setInterval(()=>{const p=(performance.now()-d)/1e3;this.callbacks.onTick(Math.min(p,u),u),p>=u&&this.stop()},200),!0}catch{return r(),!1}}stop(){this.timerId!==null&&window.clearInterval(this.timerId),this.timerId=null,this.recorder&&this.recorder.state!=="inactive"&&this.recorder.stop()}dispose(){this.recorder&&(this.recorder.ondataavailable=null,this.recorder.onstop=null,this.recorder.onerror=null),this.stop(),this.recorder=null;for(const t of this.videoStream?.getVideoTracks()??[])t.stop();this.videoStream=null}}class mr{windowSize;samples=[];constructor(t=10){this.windowSize=Math.max(3,t)}pushSample(t){!Number.isFinite(t)||t<=0||(this.samples.push(t),this.samples.length>this.windowSize&&this.samples.shift())}get hasFullWindow(){return this.samples.length>=this.windowSize}get averageFps(){if(this.samples.length===0)return 60;let t=0;for(const e of this.samples)t+=e;return t/this.samples.length}reset(){this.samples.length=0}}const Zt=["performance","standard","high","ultra"];class ae{requestedTier;resolvedTier;monitor=new mr(10);lastAdjustMs=0;cooldownMs=12e3;onResolvedTierChange;constructor(t="auto"){this.requestedTier=t,this.resolvedTier=t==="auto"?ae.detectInitialTier():t}static detectInitialTier(){if(typeof navigator>"u")return"high";const t=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent),e=navigator.hardwareConcurrency||4;return t?e>=6?"standard":"performance":e>=8?"high":e>=4?"standard":"performance"}get tier(){return this.requestedTier}get resolved(){return this.resolvedTier}get preset(){return mt[this.resolvedTier]}setTier(t){this.requestedTier=t,this.monitor.reset();const e=t==="auto"?ae.detectInitialTier():t;e!==this.resolvedTier&&(this.resolvedTier=e,this.onResolvedTierChange?.(this.resolvedTier,mt[this.resolvedTier]))}reportFps(t,e=performance.now()){if(this.monitor.pushSample(t),this.requestedTier!=="auto"||!this.monitor.hasFullWindow||e-this.lastAdjustMs<this.cooldownMs)return null;const s=this.monitor.averageFps,i=Zt.indexOf(this.resolvedTier);return s<30&&i>0?(this.resolvedTier=Zt[i-1],this.lastAdjustMs=e,this.monitor.reset(),this.onResolvedTierChange?.(this.resolvedTier,mt[this.resolvedTier]),this.resolvedTier):s>56&&i<Zt.length-1?(this.resolvedTier=Zt[i+1],this.lastAdjustMs=e,this.monitor.reset(),this.onResolvedTierChange?.(this.resolvedTier,mt[this.resolvedTier]),this.resolvedTier):null}}const pt=1080,Lt=1920,ks=1270,gr=/^[，。！？、；：：,.!?:;）】》”’]/u;function fr(h,t,e,s){const i=[],a=typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(h),o=>o.segment):Array.from(h);let r=0;for(;r<a.length;){let o=r,l=r;for(;o<a.length;){const n=a[o];if(n===`
`||o>r&&s(a.slice(r,o+1).join(""),t)>e)break;o++;const u=a[o]??"";!gr.test(u)&&(!/[a-zA-Z0-9]/.test(n)||!/[a-zA-Z0-9]/.test(u))&&(l=o)}o<a.length&&a[o]!==`
`&&l>r&&(o=l);const c=a.slice(r,o).join("").trim();for(c&&i.push(c),r=o;/\s/.test(a[r]??"");)r++}return i}function vr(h,t){const i=h.trim().replace(/[ \t]+/g," ").replace(/\n+/g,`
`);for(let a=46;a>=28;a-=2){const r=fr(a===28?i.replace(/\s+/g," "):i,a,876,t),o=Math.min(Math.round(a*1.56),Math.floor(264/Math.max(1,r.length)));if(o>=a*1.24||a===28)return{lines:r,size:a,leading:o}}throw new Error("Unreachable greeting layout")}const Wt='Georgia, "Times New Roman", "Songti SC", "Noto Serif CJK SC", "Microsoft YaHei", serif',ht=pt/2;function Jt(h,t,e,s){h.beginPath();for(let i=0;i<8;i++){const a=i%2===0?s:s*.24,r=Math.PI*i/4;h.lineTo(t+a*Math.cos(r),e+a*Math.sin(r))}h.closePath(),h.fill()}function yr(h,t){h.save(),h.strokeStyle=h.fillStyle=t,h.globalAlpha=.74,h.lineWidth=2,h.strokeRect(38,38,pt-76,Lt-76);for(const e of[0,pt])for(const s of[0,Lt]){h.save(),h.translate(e,s),h.scale(e?-1:1,s?-1:1),Jt(h,74,74,18);for(let i=0;i<2;i++){h.beginPath(),h.moveTo(96,70),h.quadraticCurveTo(135,53,212,54);for(let a=0;a<7;a++){const r=108+12*a,o=54+(194-r)**2*.0014;h.moveTo(r,o),h.lineTo(r+13,o-8),h.moveTo(r,o),h.lineTo(r+18,o+10-a*.72)}h.stroke(),h.transform(0,1,1,0,0,0)}h.restore()}h.restore()}function wr(h,t,e,s){h.width!==pt&&(h.width=pt),h.height!==Lt&&(h.height=Lt);const i=h.getContext("2d");if(!i)throw new Error("2D drawing unavailable");const a=vt[e.theme],r=a.accentHex;i.fillStyle="#061324",i.fillRect(0,0,pt,Lt),i.drawImage(t,0,0,pt,ks);const o=i.createLinearGradient(0,1040,0,Lt);o.addColorStop(0,"#06132400"),o.addColorStop(.18,"#061324b8"),o.addColorStop(.26,"#061324"),o.addColorStop(1,a.bgInnerHex),i.fillStyle=o,i.fillRect(0,1040,pt,Lt-1040);const l=V(2512);i.fillStyle=r;for(let p=0;p<148;p++){const m=l()*pt,g=1130+l()*766,v=Math.abs(m-ht)/ht;i.globalAlpha=(.12+l()*.7)*v**2,Jt(i,m,g,1.7+l()**3*7)}i.globalAlpha=1,yr(i,r),i.textAlign="center",i.textBaseline="middle",i.font="italic 106px "+Wt;const c=i.createLinearGradient(0,1224,0,1340);c.addColorStop(0,"#fffaeb"),c.addColorStop(.92,r),i.fillStyle=c,i.fillText("Merry Christmas",ht,1283,865),i.fillStyle=i.strokeStyle=r,i.lineWidth=1.4;for(const p of[-1,1]){const m=i.createLinearGradient(ht,0,ht+326*p,0);m.addColorStop(0,r),m.addColorStop(1,r+"00"),i.fillStyle=m,i.fillRect(ht+p*48,1374,p*280,1.5),i.fillStyle=r,Jt(i,ht+p*30,1375,5)}Jt(i,ht,1375,16),i.font="500 38px "+Wt,i.fillText((s==="zh"?"致  ":"For  ")+e.to,ht,1448,844);const{lines:n,size:u,leading:d}=vr(e.msg,(p,m)=>(i.font=m+"px "+Wt,i.measureText(p).width));i.fillStyle="#fff9ec",i.font=u+"px "+Wt,n.forEach((p,m)=>{i.fillText(p,ht,1605+(m-(n.length-1)/2)*d,876)}),i.fillStyle=r,i.font="italic 39px "+Wt,i.fillText("—  "+e.from,ht,1796,840)}const N={more:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.4-7 10-7 10 7 10 7-3.4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3.3"/></svg>',shutter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/></svg>',replay:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/><path d="m10 8 6 4-6 4z"/></svg>',alpine:'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m2 19 8-15 8 15H2zM7 10l3 2 3-2m1 2 2-4 6 11h-4"/><circle cx="19" cy="4" r="2"/></svg>',sparkles:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/></svg>',music:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',camera:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',photo:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/></svg>',star:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>',palette:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="9.5" cy="9.5" r="1"/><circle cx="14.5" cy="9" r="1"/><circle cx="16" cy="13" r="1"/><circle cx="9" cy="14" r="1"/></svg>',film:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16M17 4v16M2 9h5M17 9h5M2 15h5M17 15h5"/></svg>',sliders:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="11" cy="18" r="2"/></svg>',expand:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',firework:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg>',play:'<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',pause:'<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',mail:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',wand:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4l5 5L8 21l-5-5L15 4z"/><path d="M13 6l5 5"/><path d="M4 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z"/></svg>',lens:'<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/></svg>',chevronDown:'<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',close:'<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>'},br="https://dccwsroyffjptztobavq.supabase.co",Je="sb_publishable_kU8y_fzeXj-ARlT9F_M6_A_h4hKC1FW";async function Sr(h){try{const t=await fetch(`${br}/rest/v1/wishes`,{method:"POST",headers:{"Content-Type":"application/json",apikey:Je,Authorization:`Bearer ${Je}`,Prefer:"return=minimal"},body:JSON.stringify(h)});return t.ok?{id:h.id??""}:(console.warn("submitWish failed",t.status),null)}catch(t){return console.warn("submitWish error",t),null}}const xr={zh:{title:"制作圣诞贺卡",close:"关闭",to:"收件人",from:"署名",message:"写下祝福",toHint:"亲爱的朋友",fromHint:"你的名字",msgHint:"写一句想对 ta 说的话…",particle:"拆开后显示的粒子文字",optional:"选填，留空保留当前形态",preview:"预览拆卡",save:"保存图片",share:"复制链接",saving:"正在生成…",ok:"已生成竖版贺卡 · 1080 × 1920 PNG",copied:"贺卡链接已复制。",copyManually:"链接已选中，可手动复制。",error:"图片生成失败，仍可分享链接",missing:"请先写下祝福或选择一句模板",zoom:"放大预览",shrink:"返回编辑",link:"分享链接",help:"图片含画面中可见的照片。链接含可读的祝福和场景选项，不含照片、愿望或音乐。",local:"此链接仅供本机预览。可以把图片发给朋友，或在网站上线后再复制链接。",presets:["温暖","心动","好友"],messages:["愿你每个平凡的冬日，都有灯火可亲，有人等你回家。圣诞快乐！","今年的第一场雪，和往后的每一个圣诞，都想和你一起看。","把这一年的好时光挂满圣诞树。明年见面，再一起添上新的回忆！"]},en:{title:"Make a Christmas card",close:"Close",to:"To",from:"From",message:"Your message",toHint:"Dear Friend",fromHint:"Your name",msgHint:"Write a few words…",particle:"Particle lettering on opening",optional:"Optional. Leave blank to keep this shape.",preview:"Preview gift",save:"Save PNG",share:"Copy link",saving:"Saving…",ok:"Card ready · 1080 × 1920 PNG",copied:"Card link copied.",copyManually:"Link selected. Copy it manually.",error:"Image unavailable. You can still share a link.",missing:"Write a greeting or choose one of the suggestions.",zoom:"Enlarge preview",shrink:"Back to editing",link:"Share link",help:"The PNG includes visible photos. The link contains readable text and scene choices, with no photos, wishes or music.",local:"This link only works on this device. Send the PNG to a friend, or copy a new link once the site is online.",presets:["Warm","Romantic","Friends"],messages:["May there always be a light in the window and a warm welcome waiting for you. Merry Christmas!","The first snowfall, the last lights on the tree, and every Christmas in between. I want it all with you.","Here’s to the stories we still laugh about, and the ones we’ll make next year. Merry Christmas!"]}};class Mr{constructor(t,e,s){this.dialogs=e,this.actions=s,this.modal=t.querySelector("#card-composer-modal"),this.modal.innerHTML=`
      <div class="card-studio">
        <button class="print-preview" id="card-zoom" aria-pressed="false">
          <canvas id="card-canvas" width="1" height="1"></canvas>
          <span>${N.expand}</span>
        </button>
        <div class="card-form">
          <div class="popover-head">
            <span id="title-card-composer" data-card-label="title"></span>
            <button id="card-composer-close" class="icon-mini-btn">${N.close}</button>
          </div>
          <div class="card-names">
            <label><span data-card-label="to"></span><input id="card-to" maxlength="24" data-hint="toHint" /></label>
            <label><span data-card-label="from"></span><input id="card-from" maxlength="24" data-hint="fromHint" /></label>
          </div>
          <label>
            <span class="field-heading"><span data-card-label="message"></span><small id="card-counter"></small></span>
            <textarea id="card-msg" rows="3" maxlength="120" data-hint="msgHint"></textarea>
          </label>
          <div class="card-presets">
            ${[0,1,2].map(a=>`<button class="mini-tag" data-message="${a}"></button>`).join("")}
          </div>
          <label><span data-card-label="particle"></span>
            <input id="card-particle-text" maxlength="24" data-hint="optional" />
          </label>
          <div class="card-commands">
            <button class="glass-btn" id="card-preview-btn" data-card-label="preview"></button>
            <button class="glass-btn" id="card-copy-btn" data-card-label="share"></button>
            <button class="glass-btn primary" id="card-save-btn" data-card-label="save"></button>
          </div>
          <input id="card-link-output" class="hidden" aria-describedby="card-link-status" readonly />
          <p id="card-link-status" role="status"></p>
          <p data-card-label="help"></p>
        </div>
      </div>`;const i=a=>this.modal.querySelector("#"+a);this.canvas=i("card-canvas"),this.link=i("card-link-output"),this.linkStatus=i("card-link-status"),this.save=i("card-save-btn"),this.msg=i("card-msg"),this.zoom=i("card-zoom"),i("card-composer-close").addEventListener("click",()=>this.setOpen(!1)),this.modal.addEventListener("input",a=>{a.target===this.msg&&(this.selected=-1),this.changed()}),this.modal.querySelectorAll("[data-message]").forEach((a,r)=>{a.addEventListener("click",()=>{this.selected=r,this.msg.value=this.t.messages[r],this.changed()})}),this.modal.addEventListener("keydown",a=>{a.key==="Escape"&&this.modal.classList.contains("enlarged")&&(a.preventDefault(),this.enlarge(!1))}),this.zoom.addEventListener("click",()=>this.enlarge(!this.modal.classList.contains("enlarged"))),this.save.addEventListener("click",()=>void this.saveImage()),this.link.addEventListener("click",()=>this.link.select()),i("card-copy-btn").addEventListener("click",()=>void this.copyLink()),i("card-preview-btn").addEventListener("click",()=>{if(!this.validate())return;const a=this.readCard();this.setOpen(!1),this.actions.preview(a)})}modal;canvas;link;linkStatus;save;msg;zoom;scene=null;selected=-1;busy=!1;locale="zh";frame=0;get t(){return xr[this.locale]}setLocale(t){this.locale=t,this.modal.querySelectorAll("[data-card-label]").forEach(e=>{e.textContent=String(this.t[e.dataset.cardLabel])}),this.modal.querySelectorAll("[data-hint]").forEach(e=>{e.placeholder=String(this.t[e.dataset.hint])}),this.modal.querySelectorAll("[data-message]").forEach((e,s)=>{e.textContent=this.t.presets[s]}),this.selected>=0&&(this.msg.value=this.t.messages[this.selected]),this.link.setAttribute("aria-label",this.t.link),this.zoom.setAttribute("aria-label",this.t.zoom)}setOpen(t){if(this.enlarge(!1),this.clearLink(),this.dialogs.set("#card-composer-modal",t,"#card-to"),this.frame&&cancelAnimationFrame(this.frame),this.frame=0,!t){this.scene=null,this.canvas.width=this.canvas.height=1;return}this.modal.querySelector(".card-studio")?.scrollTo(0,0),this.selected<0&&this.msg.value===""&&(this.selected=0,this.msg.value=this.t.messages[0]),this.save.disabled=this.busy,this.zoom.classList.remove("hidden");try{this.scene=this.actions.capture(pt,ks),this.paint()}catch{this.zoom.classList.add("hidden"),this.save.disabled=!0,this.actions.notify(this.t.error)}}enlarge(t){this.modal.classList.toggle("enlarged",t),this.zoom.setAttribute("aria-pressed",String(t)),this.zoom.setAttribute("aria-label",t?this.t.shrink:this.t.zoom)}readCard(){const t=e=>this.modal.querySelector("#card-"+e).value.trim();return this.actions.compose({to:t("to"),from:t("from"),msg:this.msg.value.trim(),particleText:t("particle-text")})}clearLink(){this.link.value="",this.link.classList.add("hidden"),this.linkStatus.textContent=""}changed(){this.clearLink(),this.frame||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.paint()}))}paint(){this.modal.querySelector("#card-counter").textContent=this.msg.value.length+" / 120",this.modal.querySelectorAll("[data-message]").forEach((t,e)=>{t.setAttribute("aria-pressed",String(this.selected===e))}),this.scene&&wr(this.canvas,this.scene,this.readCard(),this.locale)}validate(){return this.msg.value.trim()?!0:(this.msg.focus(),this.actions.notify(this.t.missing),!1)}async copyLink(){if(!this.validate()||this.busy)return;this.busy=!0;const t=document.querySelector("#card-copy-btn"),e=t?.textContent??"";t&&(t.disabled=!0,t.textContent=this.locale==="zh"?"正在生成…":"Preparing…");try{const s=this.readCard(),i=await Promise.race([this.attachPhotoData(s),new Promise(a=>setTimeout(()=>a(s),12e3))]);await this.finishCopy(i)}catch(s){console.warn("copyLink failed",s),this.actions.notify(this.locale==="zh"?"生成链接失败，请重试":"Could not build the link. Try again.")}finally{this.busy=!1,t&&(t.disabled=!1,t.textContent=e||this.t.share)}}async finishCopy(t){const e=Ii(window.location.href,t);this.link.value=e,this.storeWish(t),tr(t.from),this.link.classList.remove("hidden");let s=!1;try{await navigator.clipboard.writeText(e),s=!0}catch{}if(this.link.value!==e)return;s||(this.link.focus(),this.link.select());const i=s?this.t.copied:this.t.copyManually;this.linkStatus.textContent=Bi(location.hostname)?i+" "+this.t.local:i,this.linkStatus.scrollIntoView({block:"nearest"})}async attachPhotoData(t){try{const s=(window.__dshPhotos||[]).filter(a=>a.visible!==!1&&(a.originalBlob||a.fullBlob)).slice(0,12);if(!s.length)return t;const i=[];for(const a of s){if(a.remotePhotoId){i.push(a.remotePhotoId);continue}const r=a.originalBlob||a.fullBlob,o=await this.prepareForUpload(r),l=await Ps(o);l&&i.push(l)}return i.length&&(t.photoRefs=i),t}catch(e){return console.warn("attachPhotoData failed",e),t}}async prepareForUpload(t){if(t.size<=2097152)return t;try{let s=null;for(const[i,a]of[[2400,.9],[1920,.86],[1600,.82],[1280,.78]]){const r=await createImageBitmap(t),o=Math.min(1,i/Math.max(r.width,r.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(r.width*o)),l.height=Math.max(1,Math.round(r.height*o));const c=l.getContext("2d");c&&(c.imageSmoothingQuality="high",c.drawImage(r,0,0,l.width,l.height)),r.close?.();const n=await new Promise(u=>l.toBlob(d=>u(d),"image/webp",a));if(n&&(s=n,n.size<=2097152))return n}return s??t}catch{return t}}async storeWish(t){try{await Sr({to_name:t.to||"亲爱的朋友",from_name:t.from||"圣诞幻境",message:t.msg,theme:t.theme,shape:t.shape,particle_text:t.particleText,winter:t.winter??!1})}catch(e){console.warn("storeWish failed",e)}}async saveImage(){if(!(!this.scene||this.busy||!this.validate())){this.save.disabled=this.busy=!0,this.save.textContent=this.t.saving;try{this.paint();const t=await Ts(this.canvas);As(t,`christmas-card-${Date.now()}.png`),this.actions.notify(this.t.ok)}catch{this.actions.notify(this.t.error)}finally{this.busy=this.save.disabled=!1,this.save.textContent=this.t.save}}}}const ts='button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled), select:not(:disabled), [tabindex="0"]';class Cr{constructor(t){this.root=t,t.addEventListener("keydown",e=>{if(e.key!=="Tab")return;const s=t.querySelector('[role="dialog"]:not(.hidden)');if(!s)return;const i=Array.from(s.querySelectorAll(ts)).filter(o=>o.getClientRects().length>0),a=i[0],r=i[i.length-1];!a||!r||(e.shiftKey&&document.activeElement===a?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),a.focus()))})}previous=null;set(t,e,s){const i=this.root.querySelector(t);if(!(!i||i.classList.contains("hidden")!==e)){e&&(this.previous=document.activeElement instanceof HTMLElement?document.activeElement:null),i.classList.toggle("hidden",!e);for(const a of this.root.children)a instanceof HTMLElement&&!a.matches('[role="status"]')&&(a.inert=e&&a!==i);e?i.querySelector(s||ts)?.focus({preventScroll:!0}):(this.previous?.focus({preventScroll:!0}),this.previous=null)}}}function Pr(h){const t=(e,s,i,a="")=>`<button id="dock-${e}" class="dock-btn" data-title="${i}" data-shortcut="${a}">
      ${N[s]}<span data-copy="${i}" id="d-lbl-${e}">${h[i]}</span>
    </button>`;return`
    <section id="panel-more" class="context-popover hidden" aria-labelledby="title-more">
      <div class="popover-head">
        <span id="title-more" data-copy="moreTools">${h.moreTools}</span>
        <button class="icon-mini-btn" data-close-panel>${N.close}</button>
      </div>
      <div class="extra-tools">
        <button class="dock-btn compact-only" data-tool="photos">${N.photo}<span data-copy="dockPhotos">${h.dockPhotos}</span></button>
        <button class="dock-btn compact-only" data-tool="cinema">${N.film}<span data-copy="dockCinema">${h.dockCinema}</span></button>
        ${t("firework","firework","dockFirework")}
        ${t("wand","wand","wand","W")}
        ${t("gesture","camera","dockGesture","C")}
        ${t("replay","replay","replayIntroBtn","R")}
        ${t("fullscreen","expand","fullscreen","F")}
        ${t("hide","eye","cleanView","H")}
      </div>
      <p class="tool-guide" data-copy="guide">${h.guide}</p>
    </section>

    <nav id="main-dock" class="floating-dock">
      ${t("themes","palette","dockThemes")}
      ${t("shapes","sparkles","dockShapes","1–8")}
      ${t("music","music","dockMusic","M")}
      ${t("photos","photo","dockPhotos")}
      <div class="dock-divider"></div>
      ${t("wish","star","dockWish")}
      ${t("card","mail","card")}
      <div class="dock-divider"></div>
      ${t("cinema","film","dockCinema")}
      ${t("settings","sliders","dockSettings")}
      ${t("more","more","more")}
    </nav>`}const Tr={zh:{brandKicker:"圣诞幻境",qualityAuto:"自动",qualityUltra:"极致",qualityHigh:"高",qualityStandard:"标准",qualityEco:"性能",christmas:"圣诞节",screen:"当前屏",recordSource:"录制内容",recordSize:"视频尺寸",currentScene:"当前场景",movieMode:"电影观赏模式",introMode:"开场动画",durationFps:"时长与帧率",previous:"上一张",slideshow:"幻灯片",next:"下一张",backToTree:"返回圣诞树",wishStars:"愿望星空",deleteWish:"删除愿望",saveWish:"保存修改",seek:"播放进度",duration:"时长",frameRate:"帧率",fist:"握拳",fistAction:"汇聚圣诞树",palm:"张开手掌",palmAction:"散开星尘",move:"左右移动",moveAction:"旋转视角",pinch:"双指捏合",pinchAction:"打开或关闭照片",stretch:"双手拉伸",stretchAction:"放大粒子",compress:"双手靠拢",compressAction:"聚拢粒子",heart:"双手比心",heartAction:"变成爱心",idleGesture:"手势待机中",clearAllPrompt:"清除本机保存的照片、愿望、音乐和设置？此操作无法撤销。",clearPhotosPrompt:"清空所有本地照片？",clearWishesPrompt:"清空所有愿望星？",more:"更多",moreTools:"更多玩法",fullscreen:"全屏",cleanView:"隐藏界面",snapshot:"保存当前画面",card:"贺卡",wand:"画笔",close:"关闭",view:"切换机位",controls:"圣诞树工具栏",guide:"拖动旋转，双指或滚轮缩放。点夜空放烟花，点树顶星看星光。",guideHidden:"轻点画面或按 H 恢复界面",countdownLabel:"距离圣诞庆典",countdownDays:"天",countdownHours:"时",countdownMins:"分",countdownSecs:"秒",countdownReached:"圣诞快乐 · 庆典时刻",skipIntro:"跳过开场 · Skip",exitCinema:"退出观赏模式 (ESC)",dockShapes:"形态",dockThemes:"主题",dockMusic:"音乐",dockPhotos:"照片",dockWish:"许愿",dockGesture:"手势",dockCinema:"观赏",dockSettings:"设置",dockFirework:"烟花",panelShapesTitle:"粒子形态",panelThemesTitle:"场景与主题",winter:"极光雪夜",cosmos:"璀璨星河",panelMusicTitle:"音乐与律动",panelPhotosTitle:"照片回忆",panelGestureTitle:"手势控制",panelSettingsTitle:"设置与导出",scatterBtn:"星尘散落",autoCycleBtn:"自动巡礼",replayIntroBtn:"重播开场",applyTextBtn:"凝聚文字",blessingPlaceholder:"输入自定义中英文祝福...",playBtn:"播放",pauseBtn:"暂停",prevBtn:"上一首",nextBtn:"下一首",loopBtn:"循环",volumeLabel:"音量",uploadAudioLabel:"+ 导入本地音乐 (MP3 / WAV / OGG)",photoDropTitle:"拖拽或点击上传照片 (JPG / PNG / WebP)",photoDropSub:"照片仅保存在当前浏览器中",temporaryStorage:"浏览器存储不可用，照片、音乐和愿望仅保留到刷新前。",selectPhotoBtn:"选择照片",sampleCardBtn:"生成纪念卡",photoGalaxyBtn:"回忆星河模式",clearPhotosBtn:"清空照片",wishTitle:"Make a Wish · 许个圣诞愿望",wishHint:"写下你的愿望，它将化作金色星光飞向树顶星辰，并在夜空中点亮一颗专属愿望星。",wishPlaceholder:"愿冬日安暖，所愿皆如愿...",wishSubmitBtn:"点亮星愿",wishCancelBtn:"取消",wishClearAll:"清除全部",gestureEnableBtn:"开启摄像头",gestureDisableBtn:"关闭摄像头",settingsBasicTab:"基础设置",settingsAdvancedTab:"高级参数",settingsExportTab:"截图与录制",visualPresetsLabel:"一键氛围预设",visualPresetCustom:"已微调",visualPresetsHint:"不会调参数？点选预设一键切换，下方滑块随时可微调",qualityLabel:"画质档位",languageLabel:"界面语言",countdownToggleLabel:"显示节日倒计时",countdownTargetLabel:"自定义庆典时间",previewCelebrationBtn:"预览节日庆典动画",gyroToggleLabel:"移动端陀螺仪视差",resetDefaultsBtn:"恢复默认参数",clearAllDataBtn:"清除全部本地数据",screenshotTitle:"高清 PNG 截图（自动隐藏 UI，含完整泛光后处理）",videoTitle:"本地视频录制（不上传服务器，播放音乐时自动合成音轨）",startRecordBtn:"开始录制",stopRecordBtn:"停止并保存"},en:{brandKicker:"CHRISTMAS WONDERLAND",qualityAuto:"Auto",qualityUltra:"Ultra",qualityHigh:"High",qualityStandard:"Standard",qualityEco:"Eco",christmas:"Christmas",screen:"Screen",recordSource:"Record",recordSize:"Video size",currentScene:"Current scene",movieMode:"Cinema",introMode:"Opening sequence",durationFps:"Length and frame rate",previous:"Previous",slideshow:"Slideshow",next:"Next",backToTree:"Back to tree",wishStars:"Wish stars",deleteWish:"Delete wish",saveWish:"Save changes",seek:"Playback position",duration:"Duration",frameRate:"Frame rate",fist:"Fist",fistAction:"Bring the tree together",palm:"Open palm",palmAction:"Scatter the particles",move:"Move sideways",moveAction:"Rotate the view",pinch:"Pinch",pinchAction:"Open or close a photo",stretch:"Spread hands",stretchAction:"Expand the particles",compress:"Bring hands together",compressAction:"Gather the particles",heart:"Heart gesture",heartAction:"Form a heart",idleGesture:"Waiting for hands",clearAllPrompt:"Delete all local photos, wishes, music and settings? This cannot be undone.",clearPhotosPrompt:"Remove all local photos?",clearWishesPrompt:"Remove all wish stars?",more:"More",moreTools:"More to explore",fullscreen:"Fullscreen",cleanView:"Hide controls",snapshot:"Save snapshot",card:"Card",wand:"Wand",close:"Close",view:"Camera views",controls:"Tree controls",guide:"Drag to orbit, pinch or scroll to zoom. Tap the sky for fireworks.",guideHidden:"Tap the scene or press H to restore controls",countdownLabel:"UNTIL CHRISTMAS",countdownDays:"D",countdownHours:"H",countdownMins:"M",countdownSecs:"S",countdownReached:"MERRY CHRISTMAS · CELEBRATION",skipIntro:"Skip Intro",exitCinema:"Exit Cinema (ESC)",dockShapes:"Morph",dockThemes:"Theme",dockMusic:"Music",dockPhotos:"Photos",dockWish:"Wish",dockGesture:"Hands",dockCinema:"Cinema",dockSettings:"Studio",dockFirework:"Fireworks",panelShapesTitle:"Particle Morph",panelThemesTitle:"Scene & theme",winter:"Winter lake",cosmos:"Starry sky",panelMusicTitle:"Music & Visualizer",panelPhotosTitle:"Photo Memory Tree",panelGestureTitle:"AI Hand Gestures",panelSettingsTitle:"Visual & Export Studio",scatterBtn:"Scatter",autoCycleBtn:"Auto Tour",replayIntroBtn:"Replay Intro",applyTextBtn:"Morph Text",blessingPlaceholder:"Type custom wish text...",playBtn:"Play",pauseBtn:"Pause",prevBtn:"Prev",nextBtn:"Next",loopBtn:"Loop",volumeLabel:"Volume",uploadAudioLabel:"+ Import Local Audio (MP3 / WAV / OGG)",photoDropTitle:"Drop or choose photos (JPG / PNG / WebP)",photoDropSub:"Photos are saved only in this browser.",temporaryStorage:"Storage unavailable. Photos, music and wishes will be lost on refresh.",selectPhotoBtn:"Choose Photos",sampleCardBtn:"Create Keepsake",photoGalaxyBtn:"Memory Galaxy",clearPhotosBtn:"Clear All",wishTitle:"Make a Wish",wishHint:"Write a wish — it dissolves into golden stardust ascending to the star topper and lights your personal Wish Star.",wishPlaceholder:"May your winter glow with warmth...",wishSubmitBtn:"Send Wish",wishCancelBtn:"Cancel",wishClearAll:"Clear All",gestureEnableBtn:"Enable Camera",gestureDisableBtn:"Stop Camera",settingsBasicTab:"General",settingsAdvancedTab:"Advanced",settingsExportTab:"Export",visualPresetsLabel:"One-Tap Visual Presets",visualPresetCustom:"Custom",visualPresetsHint:"Pick a curated look anytime — all sliders below remain tunable",qualityLabel:"Quality Tier",languageLabel:"Language",countdownToggleLabel:"Show Festival Countdown",countdownTargetLabel:"Custom Target Date",previewCelebrationBtn:"Preview Celebration",gyroToggleLabel:"Gyroscope Parallax",resetDefaultsBtn:"Reset Defaults",clearAllDataBtn:"Clear All Local Data",screenshotTitle:"HD PNG Capture (Hides UI, includes full Bloom post-processing)",videoTitle:"Local Video Recording (Zero upload, muxes active audio when supported)",startRecordBtn:"Start Recording",stopRecordBtn:"Stop & Save"}};function Ar(h,t,e,s,i,a){const r=Math.max(1,e),o=Math.max(0,Math.min(1,(h-t)/r)),l=s+o*(i-s),c=a>0?a:1,n=s+Math.round((l-s)/c)*c,u=Math.max(s,Math.min(i,n)),d=String(c),p=d.includes(".")?d.split(".")[1].length:0;return Number(u.toFixed(p))}function kr(h,t){const e=Math.abs(h),s=Math.abs(t);return s>6&&s>=e*.9?"vertical":e>8&&e>s*1.15?"horizontal":"pending"}function xe(h,t){let e=!1,s="idle",i=h.value,a=0,r=0,o=Number(h.value),l=0;const c=()=>({min:Number(h.min||"0"),max:Number(h.max||"100"),step:Number(h.step||"1")}),n=(u,d,p)=>{const m=h.getBoundingClientRect(),{min:g,max:v,step:f}=c(),b=Ar(u,m.left,m.width,g,v,f);h.value=String(b),b!==o&&(o=b,t.onLive?.(b)),p&&(o=b,t.onCommit?.(b))};h.addEventListener("input",()=>{if(e||performance.now()<l){s!=="horizontal"&&(h.value=i);return}const u=Number(h.value);o=u,t.onLive?.(u)}),h.addEventListener("change",()=>{if(e||performance.now()<l){s==="vertical"&&(h.value=i);return}const u=Number(h.value);o=u,t.onCommit?.(u)}),h.addEventListener("touchstart",u=>{u.touches.length===1&&(e=!0,s="pending",i=h.value,o=Number(i),a=u.touches[0].clientX,r=u.touches[0].clientY)},{passive:!0}),h.addEventListener("touchmove",u=>{if(!e||u.touches.length!==1)return;const d=u.touches[0],p=d.clientX-a,m=d.clientY-r;if(s==="pending"){if(s=kr(p,m),s==="vertical"){h.value=i;return}s==="horizontal"&&h.classList.add("is-sliding")}s==="horizontal"?(u.preventDefault(),n(d.clientX,!0,!1)):s==="vertical"&&(h.value=i)},{passive:!1}),h.addEventListener("touchend",u=>{if(!e)return;h.classList.remove("is-sliding");const d=u.changedTouches[0];s==="horizontal"&&d||s==="pending"&&d&&Math.hypot(d.clientX-a,d.clientY-r)<8?(n(d.clientX,!0,!0),i=h.value,l=performance.now()+180):(h.value=i,l=performance.now()+260),e=!1,s="idle"},{passive:!0}),h.addEventListener("touchcancel",()=>{e&&(h.classList.remove("is-sliding"),s!=="horizontal"&&(h.value=i,l=performance.now()+260),e=!1,s="idle")},{passive:!0})}class Er{root;actions;dialogs;composer;locale="zh";activePanel="none";activeSettingsTab="basic";camMenuOpen=!1;activeCameraPresetId="hero";toastTimer=null;viewingWishId=null;pendingReceivedCard=null;sfxEnabled=!0;eqCanvas=null;eqCtx=null;cachedAccentHex="#e6c57f";activeVisualPreset="cinematic";currentConfig;constructor(t,e,s,i){this.root=t,this.locale=e,this.currentConfig={...s},this.actions=i,this.dialogs=new Cr(t),this.mount(),this.composer=new Mr(t,this.dialogs,{compose:i.onComposeCard,capture:i.onCaptureCardScene,preview:a=>this.showReceivedCardEnvelope(a,!0),notify:a=>this.showToast(a)})}t(){return Tr[this.locale]}renderVisualPresetStrip(){const t=this.t(),e=Vt.map(s=>{const i=this.locale==="zh"?s.nameZh:s.nameEn,a=this.locale==="zh"?s.taglineZh:s.taglineEn;return`
        <button class="preset-card ${this.activeVisualPreset===s.id?"active":""}" data-visual-preset="${s.id}">
          <span class="preset-swatch" style="background: ${s.swatch};"></span>
          <span class="preset-meta">
            <strong data-vp-name="${s.id}">${i}</strong>
            <small data-vp-tag="${s.id}">${a}</small>
          </span>
        </button>`}).join("");return`
      <div class="preset-strip">
        <div class="preset-head">
          <span data-vp-title>${t.visualPresetsLabel}</span>
          <span class="preset-badge ${this.activeVisualPreset==="custom"?"":"hidden"}" data-vp-custom-badge>${t.visualPresetCustom}</span>
        </div>
        <div class="preset-hint" data-vp-hint>${t.visualPresetsHint}</div>
        <div class="preset-grid">${e}</div>
      </div>`}renderSliderGroup(t){return Kt.filter(e=>e.tab===t).map(e=>{const s=this.currentConfig[e.key],i=this.locale==="zh"?e.labelZh:e.labelEn;return`
        <div class="param-row">
          <div class="param-head">
            <span id="lbl-${e.key}" data-slider-label="${e.key}">${i}</span>
            <output id="param-val-${e.key}">${Me(e.key,s)}</output>
          </div>
          <input type="range" data-param-key="${e.key}" aria-labelledby="lbl-${e.key}" min="${e.min}" max="${e.max}" step="${e.step}" value="${s}" />
        </div>`}).join("")}mount(){const t=this.t(),e=zt.map((l,c)=>`
      <button class="chip-btn ${l==="tree"?"active":""}" data-shape="${l}" title="Key ${c+1}">
        ${this.locale==="zh"?Yt[l].zh:Yt[l].en}
      </button>`).join(""),s=he.map(l=>`
      <button class="theme-card ${l.id==="emerald"?"active":""}" data-theme="${l.id}">
        <span class="theme-swatch" style="background: radial-gradient(circle at 30% 30%, ${l.accentHex}, ${l.treeOuterHex} 55%, ${l.bgInnerHex});"></span>
        <span class="theme-name" data-theme-label="${l.id}">${this.locale==="zh"?l.nameZh:l.nameEn}</span>
      </button>`).join(""),i=xi.map(l=>`<button class="mini-tag" data-blessing-preset="${kt(l)}">${kt(l)}</button>`).join(""),a=ct.map(l=>`<button class="mini-tag ${l.id==="hero"?"active":""}" data-cam-preset="${l.id}"><span data-cam-preset-label="${l.id}">${this.locale==="zh"?l.labelZh:l.labelEn}</span></button>`).join(""),r=ct.map(l=>`
        <button class="cam-hud-option ${l.id==="hero"?"active":""}" data-cam-preset="${l.id}" role="menuitem">
          <span class="cam-hud-dot"></span>
          <span data-cam-preset-label="${l.id}">${this.locale==="zh"?l.labelZh:l.labelEn}</span>
        </button>`).join(""),o=this.locale==="zh"?ct[0].labelZh:ct[0].labelEn;this.root.innerHTML=`
      <div class="cinema-vignette" aria-hidden="true"></div>
      <header class="brand-header" aria-label="Title">
        <img class="brand-mark" src="./star.svg" width="50" height="50" alt="" />
        <div>
          <div id="brand-kicker" class="brand-kicker">${t.brandKicker}</div>
          <h1 class="brand-title" lang="en">Merry Christmas</h1>
        </div>
      </header>

      <!-- Compact On-Canvas Camera View Selector Pill -->
      <div id="cam-hud-widget" class="cam-hud-widget" aria-label="Camera Presets">
        <button id="cam-hud-trigger" class="cam-hud-trigger" type="button" aria-haspopup="menu" aria-expanded="false" title="Camera Views ([ / ])">
          ${N.lens}
          <span id="cam-hud-label">${o}</span>
          <span class="cam-hud-caret">${N.chevronDown}</span>
        </button>
        <div id="cam-hud-menu" class="cam-hud-menu hidden" role="menu">
          ${r}
        </div>
      </div>

      <!-- Top-Right Festival Countdown HUD -->
      <div id="countdown-hud" class="countdown-hud" aria-label="Countdown">
        <div id="countdown-label" class="countdown-label">${t.countdownLabel}</div>
        <div id="countdown-digits" class="countdown-digits">
          <span><strong id="cd-days">00</strong><small id="cd-days-u">${t.countdownDays}</small></span>
          <span><strong id="cd-hours">00</strong><small id="cd-hours-u">${t.countdownHours}</small></span>
          <span><strong id="cd-mins">00</strong><small id="cd-mins-u">${t.countdownMins}</small></span>
          <span><strong id="cd-secs">00</strong><small id="cd-secs-u">${t.countdownSecs}</small></span>
        </div>
      </div>

      <div id="quick-tools" class="quick-tools">
        <button id="quick-shot" class="quick-btn" data-shot="current" data-title="snapshot">${N.shutter}</button>
        <button id="quick-settings" class="quick-btn compact-only" data-tool="settings" data-title="dockSettings">${N.sliders}</button>
        <button id="quick-hide" class="quick-btn" data-tool="hide" data-title="cleanView" data-shortcut="H">${N.eye}</button>
      </div>
      <div id="restore-tip" class="restore-tip hidden" role="status" data-copy="guideHidden">${t.guideHidden}</div>

      <!-- Recording Live Indicator (visible even while main UI hides during recording) -->
      <div id="recording-badge" class="recording-badge hidden">
        <span class="rec-dot"></span>
        <span id="recording-timer">REC 00:00</span>
        <button id="recording-stop-pill" class="mini-tag danger">${t.stopRecordBtn}</button>
      </div>

      <div id="toast-banner" class="toast-banner" role="status" aria-live="polite"></div>

      <div id="intro-greeting" class="intro-greeting" aria-live="polite">
        <div class="greeting-main">Merry Christmas</div>
        <div class="greeting-sub">May all your wishes come true.</div>
      </div>

      <button id="skip-intro-btn" class="glass-btn skip-intro-btn hidden">${t.skipIntro}</button>
      <button id="exit-cinema-btn" class="glass-btn exit-cinema-btn hidden">${t.exitCinema}</button>

      <!-- Camera Hand Gesture PiP Preview -->
      <div id="gesture-pip" class="gesture-pip hidden">
        <div class="pip-video-wrap">
          <video id="gesture-video" playsinline muted></video>
          <canvas id="gesture-skeleton" width="240" height="180"></canvas>
        </div>
        <div class="pip-footer">
          <span class="pip-dot"></span>
          <span id="gesture-live-label" data-copy="idleGesture">${t.idleGesture}</span>
          <button id="gesture-pip-close" class="icon-mini-btn">${N.close}</button>
        </div>
      </div>

      <!-- Popover: Shapes & Blessing Text -->
      <section id="panel-shapes" class="context-popover hidden" aria-label="Particle Shapes">
        <div class="popover-head">
          <span id="title-shapes">${t.panelShapesTitle}</span>
          <button class="icon-mini-btn" data-close-panel>${N.close}</button>
        </div>
        <div class="chip-grid">${e}</div>
        <div class="popover-row">
          <button id="btn-scatter" class="chip-btn" title="Space">${t.scatterBtn}</button>
          <button id="btn-cycle" class="chip-btn">${t.autoCycleBtn}</button>
          <button id="btn-replay" class="chip-btn" title="R">${t.replayIntroBtn}</button>
        </div>
        <div class="cam-preset-bar">
          <span class="cam-preset-label" id="lbl-cam-presets">${this.locale==="zh"?"镜头机位 ([ / ])":"Camera Views ([ / ])"}</span>
          <div class="blessing-presets">${a}</div>
        </div>
        <div class="blessing-box">
          <div class="blessing-presets">${i}</div>
          <div class="blessing-input-row">
            <input id="blessing-input" data-aria="blessingPlaceholder" type="text" maxlength="24" value="Merry Christmas" placeholder="${t.blessingPlaceholder}" />
            <button id="blessing-apply-btn" class="glass-btn accent">${t.applyTextBtn}</button>
          </div>
        </div>
      </section>

      <!-- Popover: Visual Themes -->
      <section id="panel-themes" class="context-popover hidden" aria-label="Visual Themes">
        <div class="popover-head">
          <span id="title-themes">${t.panelThemesTitle}</span>
          <button class="icon-mini-btn" data-close-panel>${N.close}</button>
        </div>
        <div class="landscape-switch">
          <button class="theme-card" data-landscape="winter">${N.alpine}<span id="lbl-winter">${t.winter}</span></button>
          <button class="theme-card" data-landscape="cosmos">${N.sparkles}<span id="lbl-cosmos">${t.cosmos}</span></button>
        </div>
        <div class="theme-grid">${s}</div>
      </section>

      <!-- Popover: Music & Visualizer -->
      <section id="panel-music" class="context-popover hidden" aria-label="Music Player">
        <div class="popover-head">
          <span id="title-music">${t.panelMusicTitle}</span>
          <button class="icon-mini-btn" data-close-panel>${N.close}</button>
        </div>
        <div class="music-now">
          <div id="music-track-name" class="music-track-name">Starlight Celesta Nocturne (Original)</div>
          <canvas id="music-eq-canvas" class="music-eq-canvas" width="360" height="36" aria-hidden="true"></canvas>
          <div class="music-controls-row">
            <button id="music-prev" class="chip-btn">${t.prevBtn}</button>
            <button id="music-play" class="glass-btn accent">${N.play} ${t.playBtn}</button>
            <button id="music-next" class="chip-btn">${t.nextBtn}</button>
            <button id="music-loop" class="chip-btn active">${t.loopBtn}</button>
            <button id="music-sfx" class="chip-btn active">音效</button>
          </div>
          <div class="music-slider-row">
            <span id="music-time-cur">0:00</span>
            <input id="music-seek" data-aria="seek" type="range" min="0" max="48" step="0.5" value="0" />
            <span id="music-time-dur">0:48</span>
          </div>
          <div class="music-slider-row">
            <span id="lbl-volume">${t.volumeLabel}</span>
            <input id="music-volume" aria-labelledby="lbl-volume" type="range" min="0" max="1" step="0.02" value="0.65" />
          </div>
        </div>
        <div id="music-track-list" class="track-list"></div>
        <p class="storage-notice" data-copy="temporaryStorage">${t.temporaryStorage}</p>
        <label class="upload-pill">
          <input id="music-upload-input" type="file" accept="audio/*" hidden />
          <span id="lbl-upload-audio">${t.uploadAudioLabel}</span>
        </label>
      </section>

      <!-- Side Drawer: Photo Memory Tree -->
      <aside id="panel-photos" class="side-drawer hidden" aria-label="Photo Memory Manager">
        <div class="popover-head">
          <span id="title-photos">${t.panelPhotosTitle}</span>
          <button class="icon-mini-btn" data-close-panel>${N.close}</button>
        </div>
        <div id="photo-dropzone" class="dropzone">
          <div id="lbl-drop-title">${t.photoDropTitle}</div>
          <div id="lbl-drop-sub" class="dropzone-sub">${t.photoDropSub}</div>
          <p class="storage-notice" data-copy="temporaryStorage">${t.temporaryStorage}</p>
          <div class="dropzone-actions">
            <label class="glass-btn accent">
              <input id="photo-upload-input" type="file" accept="image/*" multiple hidden />
              <span id="lbl-select-photo">${t.selectPhotoBtn}</span>
            </label>
            <button id="photo-add-sample" class="glass-btn">${t.sampleCardBtn}</button>
          </div>
        </div>
        <div class="drawer-toolbar">
          <button id="btn-photo-galaxy" class="chip-btn">${t.photoGalaxyBtn}</button>
          <button id="btn-photo-clear" class="chip-btn danger">${t.clearPhotosBtn}</button>
        </div>
        <div id="photo-list" class="photo-list"></div>
      </aside>

      <!-- Popover: AI Hand Gestures -->
      <section id="panel-gesture" class="context-popover hidden" aria-label="Hand Gestures">
        <div class="popover-head">
          <span id="title-gesture">${t.panelGestureTitle}</span>
          <button class="icon-mini-btn" data-close-panel>${N.close}</button>
        </div>
        <div class="gesture-status-row">
          <span id="gesture-status-text">摄像头已关闭（本地推理，不上传画面）</span>
          <button id="btn-gesture-toggle" class="glass-btn accent">${t.gestureEnableBtn}</button>
        </div>
        <div class="gesture-guide">
          <div><strong data-copy="fist">${t.fist}</strong><span data-copy="fistAction">${t.fistAction}</span></div>
          <div><strong data-copy="palm">${t.palm}</strong><span data-copy="palmAction">${t.palmAction}</span></div>
          <div><strong data-copy="move">${t.move}</strong><span data-copy="moveAction">${t.moveAction}</span></div>
          <div><strong data-copy="pinch">${t.pinch}</strong><span data-copy="pinchAction">${t.pinchAction}</span></div>
          <div><strong data-copy="stretch">${t.stretch}</strong><span data-copy="stretchAction">${t.stretchAction}</span></div>
          <div><strong data-copy="compress">${t.compress}</strong><span data-copy="compressAction">${t.compressAction}</span></div>
          <div><strong data-copy="heart">${t.heart}</strong><span data-copy="heartAction">${t.heartAction}</span></div>

        </div>
      </section>

      <!-- Side Drawer: Studio Settings, Advanced Parameters & Export -->
      <aside id="panel-settings" class="side-drawer hidden" aria-label="Studio Settings">
        <div class="popover-head">
          <span id="title-settings">${t.panelSettingsTitle}</span>
          <button class="icon-mini-btn" data-close-panel>${N.close}</button>
        </div>
        <div class="tab-bar">
          <button class="tab-btn active" data-stab="basic" id="tab-basic">${t.settingsBasicTab}</button>
          <button class="tab-btn" data-stab="advanced" id="tab-advanced">${t.settingsAdvancedTab}</button>
          <button class="tab-btn" data-stab="export" id="tab-export">${t.settingsExportTab}</button>
        </div>

        <div id="stab-basic" class="tab-content">
          ${this.renderVisualPresetStrip()}

          <div class="setting-block">
            <div class="param-head">
              <span id="lbl-quality">${t.qualityLabel}</span>
              <span id="quality-telemetry" class="muted-small">AUTO</span>
            </div>
            <div class="chip-grid five">
              <button class="chip-btn active" data-quality="auto" data-copy="qualityAuto">${t.qualityAuto}</button>
              <button class="chip-btn" data-quality="ultra" data-copy="qualityUltra">${t.qualityUltra}</button>
              <button class="chip-btn" data-quality="high" data-copy="qualityHigh">${t.qualityHigh}</button>
              <button class="chip-btn" data-quality="standard" data-copy="qualityStandard">${t.qualityStandard}</button>
              <button class="chip-btn" data-quality="performance" data-copy="qualityEco">${t.qualityEco}</button>
            </div>
          </div>

          <div class="setting-row-inline">
            <span id="lbl-language">${t.languageLabel}</span>
            <div class="segmented">
              <button class="mini-tag ${this.locale==="zh"?"active":""}" data-locale="zh">中文</button>
              <button class="mini-tag ${this.locale==="en"?"active":""}" data-locale="en">English</button>
            </div>
          </div>

          <div class="setting-row-inline">
            <span id="lbl-cd-toggle">${t.countdownToggleLabel}</span>
            <input id="chk-countdown" aria-labelledby="lbl-cd-toggle" type="checkbox" checked />
          </div>

          <div class="setting-block">
            <div class="param-head"><span id="lbl-cd-target">${t.countdownTargetLabel}</span></div>
            <div class="inline-field">
              <input id="input-countdown-target" aria-labelledby="lbl-cd-target" type="datetime-local" />
              <button id="btn-cd-reset" class="mini-tag" data-copy="christmas">${t.christmas}</button>
            </div>
            <button id="btn-preview-celebration" class="glass-btn accent full-w">${t.previewCelebrationBtn}</button>
          </div>

          <div class="setting-row-inline">
            <span id="lbl-gyro">${t.gyroToggleLabel}</span>
            <input id="chk-gyro" aria-labelledby="lbl-gyro" type="checkbox" />
          </div>

          <div class="slider-list">${this.renderSliderGroup("basic")}</div>

          <div class="setting-footer-btns">
            <button id="btn-reset-defaults" class="glass-btn">${t.resetDefaultsBtn}</button>
            <button id="btn-clear-all-data" class="glass-btn danger">${t.clearAllDataBtn}</button>
          </div>
        </div>

        <div id="stab-advanced" class="tab-content hidden">
          ${this.renderVisualPresetStrip()}
          <div class="slider-list">${this.renderSliderGroup("advanced")}</div>
        </div>

        <div id="stab-export" class="tab-content hidden">
          <div class="setting-block">
            <div id="lbl-shot-title" class="section-caption">${t.screenshotTitle}</div>
            <div class="chip-grid">
              <button class="glass-btn" data-shot="current" data-copy="screen">${t.screen}</button>
              <button class="glass-btn" data-shot="1080p">1080P</button>
              <button class="glass-btn" data-shot="2k">2K</button>
              <button class="glass-btn accent" data-shot="4k">4K</button>
            </div>
          </div>

          <div class="setting-block">
            <div id="lbl-vid-title" class="section-caption">${t.videoTitle}</div>
            <div class="export-field">
              <label for="rec-source" data-copy="recordSource">${t.recordSource}</label>
              <select id="rec-source">
                <option value="current" data-copy="currentScene">${t.currentScene}</option>
                <option value="cinema" data-copy="movieMode">${t.movieMode}</option>
                <option value="intro" data-copy="introMode">${t.introMode}</option>
              </select>
            </div>
            <div class="export-field">
              <label for="rec-size" data-copy="recordSize">${t.recordSize}</label>
              <select id="rec-size">
                <option value="current" data-copy="screen">${t.screen}</option>
                <option value="landscape">1280 × 720</option>
                <option value="portrait">720 × 1280</option>
                <option value="fullLandscape">1920 × 1080</option>
                <option value="fullPortrait">1080 × 1920</option>
              </select>
            </div>
            <div class="export-field">
              <span data-copy="durationFps">${t.durationFps}</span>
              <div class="inline-field">
                <select id="rec-duration" data-aria="duration">
                  <option value="5">5s</option>
                  <option value="10" selected>10s</option>
                  <option value="15">15s</option>
                  <option value="30">30s</option>
                </select>
                <select id="rec-fps" data-aria="frameRate">
                  <option value="30" selected>30 FPS</option>
                  <option value="60">60 FPS</option>
                </select>
              </div>
            </div>
            <button id="btn-record-start" class="glass-btn accent full-w">${t.startRecordBtn}</button>
          </div>
        </div>
      </aside>

      <!-- Fullscreen Photo Preview Overlay -->
      <div id="photo-preview-overlay" class="photo-preview-overlay hidden" role="dialog" aria-modal="true" aria-labelledby="preview-photo-title" aria-describedby="preview-photo-blessing">
        <div class="photo-preview-card">
          <div id="preview-photo-title" class="preview-title" aria-live="polite"></div>
          <div id="preview-photo-date" class="preview-date"></div>
          <div id="preview-photo-blessing" class="preview-blessing"></div>
          <div class="preview-controls">
            <button id="preview-prev" class="glass-btn" data-copy="previous">${t.previous}</button>
            <button id="preview-slideshow" class="glass-btn" data-copy="slideshow">${t.slideshow}</button>
            <button id="preview-next" class="glass-btn" data-copy="next">${t.next}</button>
            <button id="preview-close" class="glass-btn accent" data-copy="backToTree">${t.backToTree}</button>
          </div>
        </div>
      </div>

      <!-- Make a Wish Modal -->
      <div id="wish-modal" class="center-modal hidden" role="dialog" aria-modal="true" aria-labelledby="title-wish">
        <div class="wish-card">
          <div class="popover-head">
            <span id="title-wish">${t.wishTitle}</span>
            <button id="wish-modal-close" class="icon-mini-btn">${N.close}</button>
          </div>
          <p id="lbl-wish-hint" class="wish-hint">${t.wishHint}</p>
          <p class="storage-notice" data-copy="temporaryStorage">${t.temporaryStorage}</p>
          <textarea id="wish-input" aria-labelledby="title-wish" rows="3" maxlength="100" placeholder="${t.wishPlaceholder}"></textarea>
          <div class="wish-actions">
            <button id="wish-cancel-btn" class="glass-btn">${t.wishCancelBtn}</button>
            <button id="wish-submit-btn" class="glass-btn accent">${t.wishSubmitBtn}</button>
          </div>
          <div class="wish-history-wrap">
            <div class="wish-history-head">
              <span><span data-copy="wishStars">${t.wishStars}</span> (<span id="wish-count">0</span>)</span>
              <button id="wish-clear-all" class="mini-link danger">${t.wishClearAll}</button>
            </div>
            <div id="wish-list" class="wish-list"></div>
          </div>
        </div>
      </div>

      <!-- Single Wish Star Reader/Editor Card -->
      <div id="wish-star-modal" class="center-modal hidden" role="dialog" aria-modal="true" aria-labelledby="title-wish-star">
        <div class="wish-card compact">
          <div class="popover-head">
            <span id="title-wish-star" data-copy="wishStars">${t.wishStars}</span>
            <button id="wish-star-close" class="icon-mini-btn">${N.close}</button>
          </div>
          <div id="wish-star-date" class="preview-date"></div>
          <textarea id="wish-star-edit" aria-labelledby="title-wish-star" rows="3" maxlength="100"></textarea>
          <div class="wish-actions">
            <button id="wish-star-delete" class="glass-btn danger" data-copy="deleteWish">${t.deleteWish}</button>
            <button id="wish-star-save" class="glass-btn accent" data-copy="saveWish">${t.saveWish}</button>
          </div>
        </div>
      </div>

      <!-- Shareable Holiday Greeting Card Composer Modal -->
      <div id="card-composer-modal" class="center-modal hidden" role="dialog" aria-modal="true" aria-labelledby="title-card-composer"></div>

      <!-- Received Greeting Card Envelope Overlay -->
      <div id="card-envelope-modal" class="center-modal hidden" role="dialog" aria-modal="true" aria-labelledby="env-to" aria-describedby="env-msg">
        <div class="envelope-card">
          <div class="envelope-seal">✦</div>
          <div id="env-to" class="envelope-to"></div>
          <p id="env-msg" class="envelope-msg"></p>
          <div id="env-from" class="envelope-from"></div>
          <div class="wish-actions">
            <button id="env-edit-btn" class="glass-btn hidden"></button>
            <button id="env-open-btn" class="glass-btn primary"></button>
          </div>
        </div>
      </div>

      ${Pr(t)}
    `,this.bindEvents(),this.syncPanelVisibility()}bindEvents(){const t=o=>this.root.querySelector(o);t("#dock-more")?.addEventListener("click",()=>this.togglePanel("more")),t("#dock-shapes")?.addEventListener("click",()=>this.togglePanel("shapes")),this.root.querySelectorAll("[data-tool]").forEach(o=>{o.addEventListener("click",()=>t("#dock-"+o.dataset.tool)?.click())}),t("#dock-themes")?.addEventListener("click",()=>this.togglePanel("themes")),t("#dock-music")?.addEventListener("click",()=>this.togglePanel("music")),t("#dock-photos")?.addEventListener("click",()=>this.togglePanel("photos")),t("#dock-gesture")?.addEventListener("click",()=>this.togglePanel("gesture")),t("#dock-settings")?.addEventListener("click",()=>this.togglePanel("settings")),t("#dock-cinema")?.addEventListener("click",()=>{this.closeAllPanels(),this.actions.onToggleCinema()}),t("#dock-wish")?.addEventListener("click",()=>{this.closeAllPanels(),this.actions.onOpenWishFlow()}),t("#dock-card")?.addEventListener("click",()=>{this.closeAllPanels(),this.setCardComposerOpen(!0)}),t("#env-edit-btn")?.addEventListener("click",()=>{this.pendingReceivedCard=null,this.dialogs.set("#card-envelope-modal",!1),this.setCardComposerOpen(!0)}),t("#env-open-btn")?.addEventListener("click",()=>{const o=this.pendingReceivedCard;this.pendingReceivedCard=null,this.dialogs.set("#card-envelope-modal",!1),o&&this.actions.onOpenReceivedCard(o)});const e=(o,l)=>{t("#dock-"+o)?.addEventListener("click",()=>{this.closeAllPanels(),l()})};e("firework",this.actions.onLaunchFirework),e("wand",this.actions.onToggleWand),e("fullscreen",this.actions.onToggleFullscreen),e("hide",this.actions.onToggleUi),e("replay",this.actions.onReplayIntro),t("#skip-intro-btn")?.addEventListener("click",()=>this.actions.onSkipIntro()),t("#exit-cinema-btn")?.addEventListener("click",()=>this.actions.onToggleCinema()),this.root.querySelectorAll("[data-close-panel]").forEach(o=>{o.addEventListener("click",()=>this.closeAllPanels())}),t("#cam-hud-trigger")?.addEventListener("click",o=>{o.stopPropagation(),this.setCamMenuOpen(!this.camMenuOpen)}),t("#cam-hud-widget")?.addEventListener("keydown",o=>{const{key:l}=o;if(!["ArrowDown","ArrowUp","Home","End"].includes(l))return;o.preventDefault(),this.setCamMenuOpen(!0);const c=Array.from(this.root.querySelectorAll(".cam-hud-option")),n=c.indexOf(document.activeElement),u=l==="Home"?0:l==="End"?c.length-1:l==="ArrowUp"?n<=0?c.length-1:n-1:(n+1)%c.length;c[u]?.focus()}),this.root.querySelectorAll("[data-shape]").forEach(o=>{o.addEventListener("click",()=>{this.closeIfCoveringScene(),this.actions.onSelectShape(o.dataset.shape)})}),this.root.querySelectorAll("[data-cam-preset]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.camPreset;this.setCamMenuOpen(!1),this.actions.onSelectCameraPreset(l)})}),this.root.querySelectorAll("[data-blessing-preset]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.blessingPreset??"Merry Christmas",c=t("#blessing-input");c&&(c.value=l),this.closeIfCoveringScene(),this.actions.onApplyBlessingText(l)})});const s=()=>{const o=t("#blessing-input");this.closeIfCoveringScene(),o&&this.actions.onApplyBlessingText(o.value)};t("#blessing-apply-btn")?.addEventListener("click",s),t("#blessing-input")?.addEventListener("keydown",o=>{o.key==="Enter"&&!o.isComposing&&s()}),t("#btn-scatter")?.addEventListener("click",()=>this.actions.onToggleScatter()),t("#btn-cycle")?.addEventListener("click",()=>this.actions.onToggleAutoCycle()),t("#btn-replay")?.addEventListener("click",()=>{this.closeAllPanels(),this.actions.onReplayIntro()}),this.root.querySelectorAll("[data-landscape]").forEach(o=>{o.addEventListener("click",()=>this.actions.onSelectWinter(o.dataset.landscape==="winter"))}),this.root.querySelectorAll("[data-theme]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.theme;this.actions.onSelectTheme(l)})}),t("#music-play")?.addEventListener("click",()=>this.actions.onToggleMusic()),t("#music-sfx")?.addEventListener("click",()=>this.actions.onToggleSfx()),t("#music-prev")?.addEventListener("click",()=>this.actions.onPrevTrack()),t("#music-next")?.addEventListener("click",()=>this.actions.onNextTrack()),t("#music-loop")?.addEventListener("click",()=>this.actions.onToggleLoop());const i=t("#music-volume");i&&xe(i,{onLive:o=>this.actions.onVolumeChange(o)});const a=t("#music-seek");a&&xe(a,{onCommit:o=>this.actions.onSeekAudio(o)}),t("#music-upload-input")?.addEventListener("change",o=>{const l=o.target,c=l.files?.[0];c&&this.actions.onUploadAudio(c),l.value=""}),t("#photo-upload-input")?.addEventListener("change",o=>{const l=o.target;l.files&&l.files.length>0&&this.actions.onImportPhotos(l.files),l.value=""}),t("#photo-add-sample")?.addEventListener("click",()=>this.actions.onAddSamplePhoto()),t("#btn-photo-galaxy")?.addEventListener("click",()=>this.actions.onTogglePhotoGalaxy()),t("#btn-photo-clear")?.addEventListener("click",()=>{window.confirm(this.t().clearPhotosPrompt)&&this.actions.onClearPhotos()});const r=t("#photo-dropzone");r&&(r.addEventListener("dragover",o=>{o.preventDefault(),r.classList.add("dragover")}),r.addEventListener("dragleave",()=>r.classList.remove("dragover")),r.addEventListener("drop",o=>{o.preventDefault(),o.stopPropagation(),r.classList.remove("dragover"),o.dataTransfer?.files?.length&&this.actions.onImportPhotos(o.dataTransfer.files)})),t("#photo-preview-overlay")?.addEventListener("click",o=>{o.target===o.currentTarget&&this.actions.onClosePhotoPreview()}),t("#photo-preview-overlay")?.addEventListener("keydown",o=>{o.key==="ArrowLeft"&&this.actions.onStepPhotoPreview(-1),o.key==="ArrowRight"&&this.actions.onStepPhotoPreview(1)}),t("#preview-prev")?.addEventListener("click",()=>this.actions.onStepPhotoPreview(-1)),t("#preview-next")?.addEventListener("click",()=>this.actions.onStepPhotoPreview(1)),t("#preview-slideshow")?.addEventListener("click",()=>this.actions.onToggleSlideshow()),t("#preview-close")?.addEventListener("click",()=>this.actions.onClosePhotoPreview()),t("#wish-modal-close")?.addEventListener("click",()=>this.actions.onCloseWishFlow()),t("#wish-cancel-btn")?.addEventListener("click",()=>this.actions.onCloseWishFlow()),t("#wish-submit-btn")?.addEventListener("click",async o=>{const l=t("#wish-input"),c=l?.value.trim()??"";if(!c){this.showToast(this.locale==="zh"?"请输入你的圣诞愿望":"Please enter your wish");return}const n=o.currentTarget;n.disabled=!0;try{await this.actions.onSubmitWish(c)&&l?.value.trim()===c&&(l.value="")}finally{n.disabled=!1}}),t("#wish-clear-all")?.addEventListener("click",()=>{window.confirm(this.t().clearWishesPrompt)&&this.actions.onClearWishes()}),t("#wish-star-close")?.addEventListener("click",()=>this.closeWishStarModal()),t("#wish-star-delete")?.addEventListener("click",async()=>{const o=this.viewingWishId;o&&await this.actions.onDeleteWish(o)&&this.viewingWishId===o&&this.closeWishStarModal()}),t("#wish-star-save")?.addEventListener("click",async()=>{const o=t("#wish-star-edit"),l=this.viewingWishId;l&&o?.value.trim()&&await this.actions.onEditWish(l,o.value.trim())&&this.viewingWishId===l&&(this.closeWishStarModal(),this.showToast(this.locale==="zh"?"愿望已更新":"Wish updated"))}),t("#btn-gesture-toggle")?.addEventListener("click",()=>this.actions.onToggleGestureCamera()),t("#gesture-pip-close")?.addEventListener("click",()=>this.actions.onToggleGestureCamera()),this.actions.onBindCameraPreview(t("#gesture-video"),t("#gesture-skeleton")),this.root.querySelectorAll("[data-stab]").forEach(o=>{o.addEventListener("click",()=>{this.activeSettingsTab=o.dataset.stab,this.syncSettingsTabs()})}),this.root.querySelectorAll("[data-quality]").forEach(o=>{o.addEventListener("click",()=>{this.actions.onQualityChange(o.dataset.quality)})}),this.root.querySelectorAll("[data-locale]").forEach(o=>{o.addEventListener("click",()=>{this.actions.onLocaleChange(o.dataset.locale)})}),t("#chk-countdown")?.addEventListener("change",o=>{this.actions.onToggleCountdown(o.target.checked)}),t("#input-countdown-target")?.addEventListener("change",o=>{const l=o.target.value;this.actions.onSetCountdownTarget(l?new Date(l).toISOString():null)}),t("#btn-cd-reset")?.addEventListener("click",()=>this.actions.onSetCountdownTarget(null)),t("#btn-preview-celebration")?.addEventListener("click",()=>{this.closeAllPanels(),this.actions.onPreviewCelebration()}),t("#chk-gyro")?.addEventListener("change",o=>{this.actions.onToggleGyroscope(o.target.checked)}),this.root.querySelectorAll("[data-visual-preset]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.visualPreset;l&&this.actions.onSelectVisualPreset(l)})}),this.root.querySelectorAll("[data-param-key]").forEach(o=>{const l=o.dataset.paramKey;xe(o,{onLive:c=>{this.currentConfig[l]=c;const n=this.root.querySelector(`#param-val-${l}`);n&&(n.textContent=Me(l,c)),this.actions.onVisualParamChange(l,c)}})}),t("#btn-reset-defaults")?.addEventListener("click",()=>this.actions.onResetDefaults()),t("#btn-clear-all-data")?.addEventListener("click",()=>{window.confirm(this.t().clearAllPrompt)&&this.actions.onClearAllLocalData()}),this.root.querySelectorAll("[data-shot]").forEach(o=>{o.addEventListener("click",()=>{this.closeAllPanels(),this.actions.onCaptureScreenshot(o.dataset.shot)})}),t("#btn-record-start")?.addEventListener("click",()=>{const o=t("#rec-source")?.value??"current",l=Number(t("#rec-duration")?.value??"10"),c=Number(t("#rec-fps")?.value??"30"),n=t("#rec-size")?.value??"current";this.closeAllPanels(),this.actions.onStartRecording(o,l,c,n)}),t("#recording-stop-pill")?.addEventListener("click",()=>this.actions.onStopRecording())}syncSettingsTabs(){const t=["basic","advanced","export"];for(const e of t)this.root.querySelector(`[data-stab="${e}"]`)?.classList.toggle("active",this.activeSettingsTab===e),this.root.querySelector(`#stab-${e}`)?.classList.toggle("hidden",this.activeSettingsTab!==e)}setLocale(t){this.locale=t,this.composer.setLocale(t);const e=this.t(),s=(o,l)=>{const c=this.root.querySelector(o);c&&(c.textContent=l)};document.documentElement.lang=t==="zh"?"zh-CN":"en",this.root.querySelectorAll("[data-copy]").forEach(o=>{o.textContent=e[o.dataset.copy]}),this.root.querySelectorAll("[data-aria]").forEach(o=>{o.setAttribute("aria-label",e[o.dataset.aria])}),this.root.querySelectorAll("[data-title]").forEach(o=>{const l=e[o.dataset.title];o.title=l+(o.dataset.shortcut?` (${o.dataset.shortcut})`:""),o.setAttribute("aria-label",l)}),this.root.querySelectorAll(".icon-mini-btn").forEach(o=>o.setAttribute("aria-label",e.close)),this.root.querySelectorAll('[id^="panel-"]').forEach(o=>{o.removeAttribute("aria-label"),o.setAttribute("aria-labelledby",o.id.replace("panel-","title-"))}),this.root.querySelector("#main-dock")?.setAttribute("aria-label",e.controls),this.root.querySelector("#cam-hud-trigger")?.setAttribute("title",e.view+" ([ / ])"),s("#env-open-btn",t==="zh"?"拆开礼物":"Open gift"),s("#env-edit-btn",t==="zh"?"继续编辑":"Edit card"),s("#brand-kicker",e.brandKicker),s("#countdown-label",e.countdownLabel),s("#cd-days-u",e.countdownDays),s("#cd-hours-u",e.countdownHours),s("#cd-mins-u",e.countdownMins),s("#cd-secs-u",e.countdownSecs),s("#skip-intro-btn",e.skipIntro),s("#exit-cinema-btn",e.exitCinema),s("#title-shapes",e.panelShapesTitle),s("#title-themes",e.panelThemesTitle),s("#lbl-winter",e.winter),s("#lbl-cosmos",e.cosmos),s("#title-music",e.panelMusicTitle),s("#title-photos",e.panelPhotosTitle),s("#title-gesture",e.panelGestureTitle),s("#title-settings",e.panelSettingsTitle),s("#btn-scatter",e.scatterBtn),s("#btn-cycle",e.autoCycleBtn),s("#btn-replay",e.replayIntroBtn),s("#blessing-apply-btn",e.applyTextBtn),s("#music-prev",e.prevBtn),s("#music-next",e.nextBtn),s("#music-loop",e.loopBtn),s("#lbl-volume",e.volumeLabel),s("#lbl-upload-audio",e.uploadAudioLabel),s("#lbl-drop-title",e.photoDropTitle),s("#lbl-drop-sub",e.photoDropSub),s("#lbl-select-photo",e.selectPhotoBtn),s("#photo-add-sample",e.sampleCardBtn),s("#btn-photo-galaxy",e.photoGalaxyBtn),s("#btn-photo-clear",e.clearPhotosBtn),s("#title-wish",e.wishTitle),s("#lbl-wish-hint",e.wishHint),s("#wish-submit-btn",e.wishSubmitBtn),s("#wish-cancel-btn",e.wishCancelBtn),s("#wish-clear-all",e.wishClearAll),s("#tab-basic",e.settingsBasicTab),s("#tab-advanced",e.settingsAdvancedTab),s("#tab-export",e.settingsExportTab),s("#lbl-quality",e.qualityLabel),s("#lbl-language",e.languageLabel),s("#lbl-cd-toggle",e.countdownToggleLabel),s("#lbl-cd-target",e.countdownTargetLabel),s("#btn-preview-celebration",e.previewCelebrationBtn),s("#lbl-gyro",e.gyroToggleLabel),s("#btn-reset-defaults",e.resetDefaultsBtn),s("#btn-clear-all-data",e.clearAllDataBtn),s("#lbl-shot-title",e.screenshotTitle),s("#lbl-vid-title",e.videoTitle),s("#btn-record-start",e.startRecordBtn),s("#recording-stop-pill",e.stopRecordBtn);const i=this.root.querySelector("#blessing-input");i&&(i.placeholder=e.blessingPlaceholder);const a=this.root.querySelector("#wish-input");a&&(a.placeholder=e.wishPlaceholder),zt.forEach(o=>{const l=this.root.querySelector(`[data-shape="${o}"]`);l&&(l.textContent=t==="zh"?Yt[o].zh:Yt[o].en)}),he.forEach(o=>{const l=this.root.querySelector(`[data-theme-label="${o.id}"]`);l&&(l.textContent=t==="zh"?o.nameZh:o.nameEn)}),Kt.forEach(o=>{const l=this.root.querySelector(`#lbl-${o.key}`);l&&(l.textContent=t==="zh"?o.labelZh:o.labelEn)}),this.root.querySelectorAll("[data-locale]").forEach(o=>{o.classList.toggle("active",o.dataset.locale===t)}),this.syncSfxState(this.sfxEnabled);const r=this.root.querySelector("#lbl-cam-presets");r&&(r.textContent=t==="zh"?"镜头机位 ([ / ])":"Camera Views ([ / ])"),ct.forEach(o=>{const l=t==="zh"?o.labelZh:o.labelEn;this.root.querySelectorAll(`[data-cam-preset-label="${o.id}"]`).forEach(c=>{c.textContent=l})}),this.syncCameraPreset(this.activeCameraPresetId),this.root.querySelectorAll("[data-vp-title]").forEach(o=>{o.textContent=e.visualPresetsLabel}),this.root.querySelectorAll("[data-vp-custom-badge]").forEach(o=>{o.textContent=e.visualPresetCustom}),this.root.querySelectorAll("[data-vp-hint]").forEach(o=>{o.textContent=e.visualPresetsHint}),Vt.forEach(o=>{this.root.querySelectorAll(`[data-vp-name="${o.id}"]`).forEach(l=>{l.textContent=t==="zh"?o.nameZh:o.nameEn}),this.root.querySelectorAll(`[data-vp-tag="${o.id}"]`).forEach(l=>{l.textContent=t==="zh"?o.taglineZh:o.taglineEn})})}setCamMenuOpen(t){t&&this.activePanel!=="none"&&(this.activePanel="none",this.syncPanelVisibility()),this.camMenuOpen=t;const e=this.root.querySelector("#cam-hud-widget"),s=this.root.querySelector("#cam-hud-menu"),i=this.root.querySelector("#cam-hud-trigger");e?.classList.toggle("open",t),s?.classList.toggle("hidden",!t),i?.setAttribute("aria-expanded",String(t)),!t&&document.activeElement?.closest("#cam-hud-menu")&&this.root.querySelector("#cam-hud-trigger")?.focus({preventScroll:!0})}syncCameraPreset(t){this.activeCameraPresetId=t,this.root.querySelectorAll("[data-cam-preset]").forEach(i=>{i.classList.toggle("active",i.dataset.camPreset===t)});const e=ct.find(i=>i.id===t),s=this.root.querySelector("#cam-hud-label");e&&s&&(s.textContent=this.locale==="zh"?e.labelZh:e.labelEn)}syncWandMode(t){this.root.querySelector("#dock-wand")?.classList.toggle("is-live",t),document.body.classList.toggle("wand-cursor",t)}setCardComposerOpen(t){this.composer.setOpen(t)}showReceivedCardEnvelope(t,e=!1){this.root.querySelector("#env-edit-btn")?.classList.toggle("hidden",!e),this.pendingReceivedCard=t;const s=this.root.querySelector("#card-envelope-modal");if(!s)return;const i=s.querySelector("#env-to"),a=s.querySelector("#env-msg"),r=s.querySelector("#env-from");i&&(i.textContent=(this.locale==="zh"?"致  ":"FOR  ")+t.to),a&&(a.textContent=t.msg,a.scrollTop=0),r&&(r.textContent=`— ${t.from}`),this.dialogs.set("#card-envelope-modal",!0,"#env-open-btn")}closeIfCoveringScene(){(window.innerWidth<1180||window.innerHeight<=550)&&this.closeAllPanels()}togglePanel(t){this.camMenuOpen&&this.setCamMenuOpen(!1);const e=document.activeElement?.matches(":focus-visible");this.activePanel=this.activePanel===t?"none":t,this.syncPanelVisibility(),e&&this.activePanel!=="none"&&this.root.querySelector(`#panel-${t} [data-close-panel]`)?.focus({preventScroll:!0})}closeAllPanels(){const t=this.activePanel;if(this.activePanel="none",this.camMenuOpen&&this.setCamMenuOpen(!1),t==="none")return;const e=document.activeElement?.closest("#panel-"+t);if(this.syncPanelVisibility(),e){const s=this.root.querySelector("#dock-"+t),i=this.root.querySelector(t==="settings"?"#quick-settings":"#dock-more");(s?.getClientRects().length?s:i)?.focus({preventScroll:!0})}}hasOpenOverlay(){const t=!this.root.querySelector("#wish-modal")?.classList.contains("hidden"),e=!this.root.querySelector("#wish-star-modal")?.classList.contains("hidden"),s=!this.root.querySelector("#card-composer-modal")?.classList.contains("hidden"),i=!this.root.querySelector("#card-envelope-modal")?.classList.contains("hidden");return this.activePanel!=="none"||this.camMenuOpen||t||e||s||i||this.root.classList.contains("previewing-photo")}closeModals(){this.closeWishStarModal(),this.setCardComposerOpen(!1),this.dialogs.set("#card-envelope-modal",!1)}syncPanelVisibility(){const t=["shapes","themes","music","photos","gesture","settings","more"];for(const e of t){this.root.querySelector(`#panel-${e}`)?.classList.toggle("hidden",this.activePanel!==e);const s=this.activePanel===e;this.root.querySelectorAll(`#dock-${e}, [data-tool="${e}"]`).forEach(i=>{i.classList.toggle("active",s),i.setAttribute("aria-expanded",String(s)),i.setAttribute("aria-controls","panel-"+e)})}}setUiHidden(t){this.closeAllPanels(),this.root.classList.toggle("ui-hidden",t),this.root.inert=t,this.root.querySelector("#restore-tip")?.classList.toggle("hidden",!t)}setIntroMode(t){this.root.querySelector("#quick-tools")?.classList.toggle("hidden",t),this.root.querySelector("#skip-intro-btn")?.classList.toggle("hidden",!t),this.root.querySelector("#main-dock")?.classList.toggle("hidden",t),this.root.querySelector("#cam-hud-widget")?.classList.toggle("hidden",t),this.root.querySelector("#countdown-hud")?.classList.toggle("dimmed",t),t&&this.closeAllPanels()}setCinemaMode(t){this.root.classList.toggle("cinema-mode",t),this.root.querySelector("#exit-cinema-btn")?.classList.toggle("hidden",!t),this.root.querySelector("#dock-cinema")?.classList.toggle("is-live",t),t&&this.closeAllPanels()}setRecordingUi(t,e=0,s=10){this.root.classList.toggle("recording-mode",t),this.root.querySelector("#recording-badge")?.classList.toggle("hidden",!t);const i=this.root.querySelector("#recording-timer");i&&(i.textContent=`REC ${Qt(e)} / ${Qt(s)}`)}setCountdownVisibility(t,e=""){this.root.querySelector("#countdown-hud")?.classList.toggle("hidden",!t);const s=this.root.querySelector("#chk-countdown");s&&(s.checked=t);const i=this.root.querySelector("#input-countdown-target");i&&e&&(i.value=e)}updateCountdown(t){const e=a=>String(a).padStart(2,"0"),s=(a,r)=>{const o=this.root.querySelector(a);o&&(o.textContent=r)};s("#cd-days",e(t.days)),s("#cd-hours",e(t.hours)),s("#cd-mins",e(t.minutes)),s("#cd-secs",e(t.seconds));const i=this.root.querySelector("#countdown-label");i&&(i.textContent=t.reached?this.t().countdownReached:this.t().countdownLabel)}syncWinter(t){this.root.querySelectorAll("[data-landscape]").forEach(e=>{const s=e.dataset.landscape===(t?"winter":"cosmos");e.classList.toggle("active",s),e.setAttribute("aria-pressed",String(s))})}syncTheme(t){this.root.querySelectorAll("[data-theme]").forEach(s=>{s.classList.toggle("active",s.dataset.theme===t),s.setAttribute("aria-pressed",String(s.dataset.theme===t))});const e=he.find(s=>s.id===t);e&&(this.cachedAccentHex=e.accentHex)}syncQuality(t,e,s){this.root.querySelectorAll("[data-quality]").forEach(a=>{a.classList.toggle("active",a.dataset.quality===t),a.setAttribute("aria-pressed",String(a.dataset.quality===t))});const i=this.root.querySelector("#quality-telemetry");if(i){const a=s?` · ${Math.round(s)} FPS`:"";i.textContent=`${e.toUpperCase()}${a}`}}syncVisualPreset(t){this.activeVisualPreset=t,this.root.querySelectorAll("[data-visual-preset]").forEach(e=>{e.classList.toggle("active",e.dataset.visualPreset===t)}),this.root.querySelectorAll("[data-vp-custom-badge]").forEach(e=>{e.classList.toggle("hidden",t!=="custom")})}syncVisualConfig(t){this.currentConfig={...t};for(const e of Kt){const s=this.root.querySelector(`[data-param-key="${e.key}"]`);s&&(s.value=String(t[e.key]));const i=this.root.querySelector(`#param-val-${e.key}`);i&&(i.textContent=Me(e.key,t[e.key]))}}syncGyroscope(t){const e=this.root.querySelector("#chk-gyro");e&&(e.checked=t)}setIntroGreetingVisible(t,e="Merry Christmas",s="May all your wishes come true."){const i=this.root.querySelector("#intro-greeting");if(!i)return;const a=i.querySelector(".greeting-main"),r=i.querySelector(".greeting-sub");a&&(a.textContent=e),r&&(r.textContent=s),i.classList.toggle("visible",t)}syncShapeState(t,e,s){this.root.querySelectorAll("[data-shape]").forEach(i=>{i.classList.toggle("active",i.dataset.shape===t)}),this.root.querySelector("#btn-scatter")?.classList.toggle("active",e),this.root.querySelector("#btn-cycle")?.classList.toggle("active",s)}syncSfxState(t){this.sfxEnabled=t;const e=this.root.querySelector("#music-sfx");e&&(e.classList.toggle("active",t),e.textContent=this.locale==="zh"?t?"音效开":"音效关":t?"SFX On":"SFX Off")}syncAudioState(t,e,s,i,a){const r=this.root.querySelector("#music-play");r&&(r.innerHTML=t?`${N.pause} ${this.t().pauseBtn}`:`${N.play} ${this.t().playBtn}`);const o=this.root.querySelector("#music-track-name");o&&(o.textContent=e.name),this.root.querySelector("#music-loop")?.classList.toggle("active",a),this.root.querySelector("#music-loop")?.setAttribute("aria-pressed",String(a)),this.root.querySelector("#dock-music")?.classList.toggle("is-live",t);const l=this.root.querySelector("#music-volume");l&&(l.value=String(i));const c=this.root.querySelector("#music-track-list");if(c){c.innerHTML=s.map((u,d)=>`
          <div class="track-row">
            <button class="track-item ${u.id===e.id?"active":""}" data-track-idx="${d}" aria-pressed="${u.id===e.id}">
              <span>${kt(u.name)}</span>
              <small>${u.kind==="synth"?this.locale==="zh"?"内置":"Built-in":this.locale==="zh"?"本地":"Local"}</small>
            </button>
            ${u.kind==="local"?`<button class="mini-tag danger" data-remove-track="${d}">${this.locale==="zh"?"移除":"Remove"}</button>`:""}
          </div>`).join(""),c.querySelectorAll("[data-track-idx]").forEach(u=>{u.addEventListener("click",()=>{this.actions.onSelectTrack(Number(u.dataset.trackIdx))})}),c.querySelectorAll("[data-remove-track]").forEach(u=>{const d=Number(u.dataset.removeTrack),p=s[d].name;u.addEventListener("click",()=>{window.confirm(this.locale==="zh"?`从本地曲库移除“${p}”？`:`Remove “${p}” from this browser?`)&&this.actions.onDeleteTrack(d)})});const n=c.querySelector(".track-item.active");if(n&&c.clientHeight){const u=n.getBoundingClientRect(),d=c.getBoundingClientRect();u.bottom>d.bottom&&(c.scrollTop+=u.bottom-d.bottom),u.top<d.top&&(c.scrollTop-=d.top-u.top)}}}drawAudioSpectrum(t){if(this.activePanel!=="music")return;this.eqCanvas||(this.eqCanvas=this.root.querySelector("#music-eq-canvas"),this.eqCtx=this.eqCanvas?.getContext("2d")??null);const e=this.eqCanvas,s=this.eqCtx;if(!e||!s)return;const i=e.width,a=e.height;s.clearRect(0,0,i,a);const r=32,o=4,l=(i-o*(r-1))/r;s.fillStyle=this.cachedAccentHex;for(let c=0;c<r;c++){const n=t[Math.min(t.length-1,c*2)]??0,u=Math.max(2,n*(a-4)),d=c*(l+o),p=a-u;s.globalAlpha=.35+n*.65,s.fillRect(d,p,l,u)}s.globalAlpha=1}updateAudioProgress(t,e){const s=this.root.querySelector("#music-seek"),i=this.root.querySelector("#music-time-cur"),a=this.root.querySelector("#music-time-dur");s&&!s.matches(":active, .is-sliding")&&(s.max=String(Math.max(1,e)),s.value=String(Math.min(e,t))),i&&(i.textContent=Qt(t)),a&&(a.textContent=Qt(e))}syncPhotoList(t,e,s){this.root.querySelector("#btn-photo-galaxy")?.classList.toggle("active",s);const i=this.root.querySelector("#photo-list");if(i){if(t.length===0){i.innerHTML=`<div class="empty-hint">${this.locale==="zh"?"还没有上传照片，点击上方选择照片或生成纪念卡挂上圣诞树。":"No photos yet. Upload memories or create a keepsake card to hang on the tree."}</div>`;return}i.innerHTML=t.map((a,r)=>`
        <div class="photo-item" data-photo-row="${a.id}">
          <img class="photo-thumb" src="${e(a.id)}" alt="${kt(a.title)}" ${a.visible?`data-preview-id="${a.id}"`:""} />
          <div class="photo-meta">
            <input class="photo-title-input" value="${kt(a.title)}" data-title-id="${a.id}" placeholder="Title" />
            <input class="photo-blessing-input" value="${kt(a.blessing)}" data-blessing-id="${a.id}" placeholder="Blessing" />
            <div class="photo-item-actions">
              <button class="mini-tag" data-preview-id="${a.id}" ${a.visible?"":"disabled"}>${this.locale==="zh"?"预览":"View"}</button>
              <button class="mini-tag ${a.visible?"active":""}" data-vis-id="${a.id}">${a.visible?this.locale==="zh"?"展示":"Shown":this.locale==="zh"?"隐藏":"Hidden"}</button>
              <button class="mini-tag" data-up-id="${a.id}" ${r===0?"disabled":""}>↑</button>
              <button class="mini-tag" data-down-id="${a.id}" ${r===t.length-1?"disabled":""}>↓</button>
              <button class="mini-tag danger" data-del-id="${a.id}">${this.locale==="zh"?"删":"Del"}</button>
            </div>
          </div>
        </div>`).join(""),i.querySelectorAll("[data-preview-id]").forEach(a=>{a.addEventListener("click",()=>{a.dataset.previewId&&(this.closeAllPanels(),this.actions.onPreviewPhoto(a.dataset.previewId))})}),i.querySelectorAll("[data-title-id]").forEach(a=>{a.addEventListener("change",()=>{a.dataset.titleId&&this.actions.onUpdatePhotoMeta(a.dataset.titleId,{title:a.value})})}),i.querySelectorAll("[data-blessing-id]").forEach(a=>{a.addEventListener("change",()=>{a.dataset.blessingId&&this.actions.onUpdatePhotoMeta(a.dataset.blessingId,{blessing:a.value})})}),i.querySelectorAll("[data-vis-id]").forEach(a=>{a.addEventListener("click",()=>{const r=t.find(o=>o.id===a.dataset.visId);r&&this.actions.onUpdatePhotoMeta(r.id,{visible:!r.visible})})}),i.querySelectorAll("[data-up-id]").forEach(a=>{a.addEventListener("click",()=>{a.dataset.upId&&this.actions.onMovePhoto(a.dataset.upId,-1)})}),i.querySelectorAll("[data-down-id]").forEach(a=>{a.addEventListener("click",()=>{a.dataset.downId&&this.actions.onMovePhoto(a.dataset.downId,1)})}),i.querySelectorAll("[data-del-id]").forEach(a=>{a.addEventListener("click",()=>{a.dataset.delId&&this.actions.onDeletePhoto(a.dataset.delId)})})}}photoPreviewSpace(){const t=this.root.querySelector(".photo-preview-card");return t?t.getBoundingClientRect().top/window.innerHeight:.7}showPhotoPreview(t,e,s=0){const i=this.root.querySelector("#photo-preview-overlay");if(!i)return;if(this.root.classList.toggle("previewing-photo",!!t),!t){this.dialogs.set("#photo-preview-overlay",!1);return}i.querySelectorAll("#preview-prev, #preview-slideshow, #preview-next").forEach(c=>{c.classList.toggle("hidden",s<2)});const a=i.querySelector("#preview-photo-title"),r=i.querySelector("#preview-photo-date"),o=i.querySelector("#preview-photo-blessing"),l=i.querySelector("#preview-slideshow");a&&(a.textContent=t.title),r&&(r.textContent=t.date),o&&(o.textContent=t.blessing),l&&l.classList.toggle("accent",e),l?.setAttribute("aria-pressed",String(e)),this.dialogs.set("#photo-preview-overlay",!0,"#preview-close")}setWishModalOpen(t){this.dialogs.set("#wish-modal",t,"#wish-input")}syncWishList(t){const e=this.root.querySelector("#wish-count");e&&(e.textContent=String(t.length));const s=this.root.querySelector("#wish-list");if(s){if(t.length===0){s.innerHTML=`<div class="empty-hint">${this.locale==="zh"?"夜空中还没有愿望星，写下第一个愿望吧。":"No wish stars in the sky yet."}</div>`;return}s.innerHTML=t.map(i=>`
        <div class="wish-row">
          <button class="wish-row-text" data-open-wish="${i.id}">✦ ${kt(i.text)}</button>
          <button class="mini-tag danger" data-del-wish="${i.id}">${this.locale==="zh"?"删除":"Del"}</button>
        </div>`).join(""),s.querySelectorAll("[data-open-wish]").forEach(i=>{i.addEventListener("click",()=>{const a=t.find(r=>r.id===i.dataset.openWish);a&&(this.actions.onCloseWishFlow(),this.openWishStarModal(a))})}),s.querySelectorAll("[data-del-wish]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.delWish&&this.actions.onDeleteWish(i.dataset.delWish)})})}}openWishStarModal(t){this.viewingWishId=t.id;const e=this.root.querySelector("#wish-star-modal");if(!e)return;this.dialogs.set("#wish-star-modal",!0,"#wish-star-edit");const s=e.querySelector("#wish-star-date"),i=e.querySelector("#wish-star-edit");s&&(s.textContent=new Date(t.createdAt).toLocaleString()),i&&(i.value=t.text)}closeWishStarModal(){this.viewingWishId=null,this.dialogs.set("#wish-star-modal",!1)}syncGestureStatus(t,e){const s=this.root.querySelector("#gesture-status-text"),i=this.root.querySelector("#btn-gesture-toggle"),a=this.root.querySelector("#gesture-pip"),r=this.root.querySelector("#dock-gesture"),o=t==="active",l=t==="loading",c=this.locale==="zh",n=e&&{unsupported:c?"摄像头需要支持该功能的浏览器及 HTTPS 或本机地址。":"Camera access needs a compatible browser and HTTPS or localhost.",denied:c?"未获摄像头权限，仍可使用鼠标、触摸或快捷键。":"Camera permission denied. Mouse, touch and keyboard controls still work.",camera:c?"没有可用的摄像头，可继续使用触摸或键鼠操作。":"No camera available. Touch, keyboard and mouse controls still work.",model:c?"手势模型加载失败，摄像头已关闭。":"The hand model could not load. The camera has been turned off."}[e];s&&(s.textContent=n??(o?this.locale==="zh"?"手势识别运行中（纯本地计算）":"Hand tracking active (local only)":l?this.locale==="zh"?"正在启动摄像头与手势模型...":"Loading camera & hand model...":this.locale==="zh"?"摄像头已关闭（本地推理，不上传画面）":"Camera off (local on-device inference)")),i&&(i.textContent=o?this.t().gestureDisableBtn:l?c?"取消启动":"Cancel":this.t().gestureEnableBtn),a?.classList.toggle("hidden",!o),r?.classList.toggle("is-live",o),n&&this.showToast(n)}setGestureLiveLabel(t,e,s){const i=this.root.querySelector("#gesture-live-label");i&&(i.textContent=this.locale==="zh"?t:e),this.root.querySelector(".pip-dot")?.classList.toggle("detected",s)}setTemporaryStorage(t){this.root.classList.toggle("temporary-storage",t)}showToast(t,e=2800){const s=this.root.querySelector("#toast-banner");s&&(s.textContent=t,s.classList.add("visible"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{s.classList.remove("visible")},e))}}function kt(h){return h.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Qt(h){const t=Math.max(0,Math.floor(h)),e=Math.floor(t/60),s=t%60;return`${e}:${String(s).padStart(2,"0")}`}function Me(h,t){return h==="particleCount"?`${Math.round(t/1e3)}k`:h==="snowCount"||h==="canopyLayers"||h==="ribbonCount"?String(Math.round(t)):t.toFixed(2)}function es(h=new Date){const t=h.getFullYear(),e=new Date(t,11,25,0,0,0,0);return h.getMonth()===11&&h.getDate()>25?new Date(t+1,11,25,0,0,0,0):e}function Rr(h,t=Date.now()){const e=Math.max(0,h-t);if(e<=0)return{days:0,hours:0,minutes:0,seconds:0,totalMs:0,reached:!0};const s=Math.ceil(e/1e3),i=Math.floor(s/86400),a=Math.floor(s%86400/3600),r=Math.floor(s%3600/60),o=s%60;return{days:i,hours:a,minutes:r,seconds:o,totalMs:e,reached:!1}}function Lr(h){const t=e=>String(e).padStart(2,"0");return`${h.getFullYear()}-${t(h.getMonth()+1)}-${t(h.getDate())}T${t(h.getHours())}:${t(h.getMinutes())}`}class Hr{target=0;automatic=!0;armed=!1;reset(t,e=Date.now()){const s=t?Date.parse(t):NaN;this.automatic=!Number.isFinite(s),this.target=this.automatic?es(new Date(e)).getTime():s,this.armed=this.target>e}sample(t,e){const s=this.target;this.automatic&&t>=this.target&&es(new Date(t)).getTime()!==this.target&&this.reset(null,t);const i=Rr(this.target,t),a=i.reached&&e&&this.armed;return a&&(this.armed=!1),{target:this.target,parts:i,celebrate:a,changed:s!==this.target}}}class zr{canvas;uiRoot;resources=new di;db=new zo;settingsStorage=new Go;settings;appState=new ui;rendererManager;sceneManager;cameraManager;bloomEffect;treeScene;morpher;shootingStars;shockwave;fireworks;magicTrail;wandMode=!1;activeCameraPreset="hero";introTimeline;cinemaTimeline;celebrationTimeline;themeManager;qualityManager;screenshotExporter;videoRecorder;mouseController;touchController;keyboardController;gyroscopeController;gestureController;audioManager;audioReactive;sfx;photoGallery;photoManager;wishAnimation;wishManager;ui;renderLoop;hoverWorld=new R(999,999,999);hoverTargetStrength=0;hoverStrength=0;introGreetingTimer=null;audioProgressAccum=0;countdown=new Hr;lastClockSecond=0;autoFireworkAccum=0;viewingLink=!1;handleResizeBound;handleWindowDragOverBound;handleWindowDropBound;constructor(t,e){this.canvas=t,this.uiRoot=e,this.settings=this.settingsStorage.load(),this.handleResizeBound=this.onResize.bind(this),this.handleWindowDragOverBound=s=>s.preventDefault(),this.handleWindowDropBound=s=>{s.preventDefault(),s.dataTransfer?.files?.length&&this.importPhotoFiles(s.dataTransfer.files)}}get config(){return this.settings.visual}init(){tt.ticker.lagSmoothing(1500,120),window.addEventListener("hashchange",this.handleCardLink);const t=vt[this.settings.theme]??vt.emerald;this.qualityManager=new ae(this.settings.quality);const e=this.qualityManager.preset,s=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent),i=s?52e3:mt.ultra.particleCount,a={...mt.ultra,particleCount:i,snowCount:s?1600:mt.ultra.snowCount,stardustCount:s?900:mt.ultra.stardustCount,starfieldCount:s?2200:mt.ultra.starfieldCount},r=Ae.create(this.canvas,e,{onContextLost:()=>this.renderLoop?.stop(),onContextRestored:()=>this.renderLoop?.start()});if(!r){this.canvas.hidden=!0,Ge(this.uiRoot,this.settings.locale);return}this.rendererManager=r,this.rendererManager.setExposure(this.config.exposure),this.sceneManager=new Oi(this.rendererManager.renderer,t,this.resources),this.cameraManager=new Di(window.innerWidth/Math.max(1,window.innerHeight)),this.cameraManager.resize(window.innerWidth,window.innerHeight),this.cameraManager.parallaxStrength=this.config.cameraParallax;const o=this.rendererManager.getPixelRatio();this.treeScene=new mo(this.sceneManager.scene,this.config,a,t,o,this.resources),this.morpher=new Ei(this.treeScene,t,this.treeScene.metrics,()=>{const{x:n,z:u}=this.cameraManager.camera.position;return Math.atan2(n,u)}),this.morpher.onShapeChanged=n=>{this.appState.update({shape:n}),this.photoGallery.setVisibility(n==="tree"?1:0),this.ui.syncShapeState(n,this.morpher.scattered,this.morpher.autoCycling)},this.morpher.onGiftBurst=()=>{this.fireworks.burstAt(new R(0,3.2,0),"multiGold"),this.shockwave.trigger(new R(0,1.5,0),7.5,1.2)},this.shootingStars=new ea(t.starGlowHex,this.resources),this.sceneManager.scene.add(this.shootingStars.group),this.shockwave=new aa(t.ribbonPrimaryHex,this.resources),this.sceneManager.scene.add(this.shockwave.group),this.fireworks=new ha(t.fireworkColors,o,this.resources),this.sceneManager.scene.add(this.fireworks.points),this.magicTrail=new da(t,o,this.resources),this.sceneManager.scene.add(this.magicTrail.points),this.sceneManager.scene.add(this.cameraManager.camera),this.photoGallery=new Vo(this.treeScene.metrics,this.cameraManager.camera),this.treeScene.treeRoot.add(this.photoGallery.treeMountGroup),this.photoManager=new ar(this.db,this.photoGallery),this.syncPhotoBridge(),this.photoManager.onChanged=()=>{this.ui.syncPhotoList(this.photoManager.allPhotos,n=>this.photoManager.getThumbUrl(n),this.photoGallery.isGalaxyMode)},this.wishAnimation=new nr(o,this.resources),this.sceneManager.scene.add(this.wishAnimation.points),this.wishManager=new lr(this.db,this.resources),this.sceneManager.scene.add(this.wishManager.starGroup),this.wishManager.onChanged=()=>{this.ui.syncWishList(this.wishManager.allWishes)},this.audioManager=new Oo(this.db),this.audioManager.onPlaybackError=()=>this.ui.showToast(this.settings.locale==="zh"?"无法播放这首音乐，请检查文件格式或浏览器的音频权限。":"Could not play this track. Check its format or your audio permissions."),this.audioManager.onStateChange=()=>{this.ui.syncAudioState(this.audioManager.isPlaying,this.audioManager.currentTrack,this.audioManager.allTracks,this.audioManager.currentVolume,this.audioManager.isLooping);const n=this.audioManager.getProgress();this.ui.updateAudioProgress(n.current,n.duration)},this.audioReactive=new Do(this.treeScene,this.fireworks,this.shockwave),this.sfx=new _o(this.settings.sfxEnabled),this.bloomEffect=new Ki(this.rendererManager.renderer,this.sceneManager.scene,this.cameraManager.camera,e,s),this.themeManager=new hr(this.settings.theme,{sceneManager:this.sceneManager,treeScene:this.treeScene,morpher:this.morpher,bloom:this.bloomEffect,fireworks:this.fireworks,shootingStars:this.shootingStars,shockwave:this.shockwave,magicTrail:this.magicTrail}),this.themeManager.onThemeChanged=n=>this.ui.syncTheme(n.id),this.qualityManager.onResolvedTierChange=(n,u)=>{this.applyQualityPreset(u),this.ui.syncQuality(this.qualityManager.tier,n,this.renderLoop?.currentFps)},this.introTimeline=new go(this.treeScene,this.cameraManager,this.morpher,this.fireworks,this.shockwave,this.shootingStars,{onTitleReveal:n=>this.ui.setIntroGreetingVisible(n),onComplete:()=>{this.appState.transitionTo("Tree",{shape:"tree",isScattered:!1}),this.ui.setIntroMode(!1),this.ui.syncShapeState("tree",!1,this.morpher.autoCycling),this.introGreetingTimer!==null&&window.clearTimeout(this.introGreetingTimer),this.introGreetingTimer=window.setTimeout(()=>{this.ui.setIntroGreetingVisible(!1)},3400)}}),this.cinemaTimeline=new fo({cameraManager:this.cameraManager,morpher:this.morpher,fireworks:this.fireworks,photoGallery:this.photoGallery,shootingStars:this.shootingStars}),this.celebrationTimeline=new vo({treeScene:this.treeScene,morpher:this.morpher,fireworks:this.fireworks,shockwave:this.shockwave,shootingStars:this.shootingStars}),this.celebrationTimeline.onBanner=(n,u,d)=>{this.ui.setIntroGreetingVisible(n,u,d)},this.celebrationTimeline.onComplete=()=>{this.appState.mode==="Celebration"&&this.appState.transitionTo("Tree",{shape:"tree"})},this.appState.onExitMode("Intro",()=>{this.introTimeline.isPlaying&&(this.introTimeline.stop(),this.cameraManager.cinematicOverride=!1),this.ui.setIntroMode(!1)}),this.appState.onExitMode("Cinema",()=>{this.cinemaTimeline.stop(),this.ui.setCinemaMode(!1)}),this.appState.onExitMode("Celebration",()=>{this.celebrationTimeline.stop(),this.ui.setIntroGreetingVisible(!1)}),this.appState.onExitMode("Wishing",()=>{this.wishAnimation.cancelPending(),this.ui.setWishModalOpen(!1),this.audioManager.setSoftened(!1),this.resetCameraView()}),this.screenshotExporter=new ur({rendererManager:this.rendererManager,cameraManager:this.cameraManager,bloomEffect:this.bloomEffect,onPixelRatioChange:n=>this.syncAllPixelRatios(n)}),this.videoRecorder=new ie(this.canvas,{onStart:n=>{this.canvas.classList.add("recording-frame"),this.ui.setRecordingUi(!0,0,n)},onTick:(n,u)=>this.ui.setRecordingUi(!0,n,u),onStop:(n,u)=>{this.canvas.classList.remove("recording-frame"),this.onResize(),this.ui.setRecordingUi(!1),this.ui.showToast(u)}}),this.gestureController=new Ro({onStatusChange:(n,u)=>this.ui.syncGestureStatus(n,u),onGestureLabel:(n,u,d)=>this.ui.setGestureLiveLabel(n,u,d),onFist:()=>{this.photoGallery.activePreviewId&&this.closePhotoPreview(),this.selectShape("tree"),this.ui.showToast(this.settings.locale==="zh"?"手势：汇聚圣诞树":"Gesture: Converge Tree")},onOpenPalm:()=>{this.photoGallery.activePreviewId&&this.closePhotoPreview(),this.morpher.scattered||(this.toggleScatter(),this.ui.showToast(this.settings.locale==="zh"?"手势：星尘解体":"Gesture: Scatter"))},onPalmRotate:n=>this.cameraManager.orbitBy(n,0),onPinchToggle:()=>{if(this.photoGallery.activePreviewId)this.closePhotoPreview();else{const n=this.photoGallery.getFirstPhotoId();n?this.openPhotoPreview(n):(this.treeScene.starTopper.triggerBurst(1.6),this.shockwave.trigger(new R(0,1.2,0),7.2,1.2))}},onTwoHandExpand:n=>this.morpher.setExpandFactor(n??1,.22),onTwoHandClose:()=>{this.morpher.triggerCompressAndRestore(),this.ui.showToast(this.settings.locale==="zh"?"手势：能量核心汇聚":"Gesture: Core Pulse")},onTwoHandHeart:()=>{this.selectShape("heart"),this.fireworks.burstAt(new R(0,5.2,-5),"heart"),this.ui.showToast(this.settings.locale==="zh"?"手势：浪漫爱心":"Gesture: Romantic Heart")}}),this.ui=new Er(this.uiRoot,this.settings.locale,this.config,{onSelectShape:n=>this.selectShape(n),onSelectCameraPreset:n=>this.selectCameraPreset(n),onApplyBlessingText:n=>{this.morpher.setBlessingText(n,!1),this.selectShape("text")},onToggleScatter:()=>this.toggleScatter(),onToggleAutoCycle:()=>{const n=!this.morpher.autoCycling;this.morpher.setAutoCycle(n),this.appState.update({autoCycleShapes:n}),this.ui.syncShapeState(this.morpher.shape,this.morpher.scattered,n)},onLaunchFirework:()=>{this.sfx.playFireworkBurst(),this.fireworks.launch(),window.setTimeout(()=>this.fireworks.launch(),220)},onToggleWand:()=>this.toggleWandMode(),onReplayIntro:()=>this.playIntro(),onSkipIntro:()=>this.introTimeline.skip(),onToggleFullscreen:()=>this.toggleFullscreen(),onToggleUi:()=>this.toggleUiHidden(),onSelectTheme:n=>this.selectTheme(n),onSelectWinter:n=>this.selectWinter(n),onToggleCinema:()=>this.toggleCinemaMode(),onToggleMusic:()=>void this.audioManager.toggle(),onToggleSfx:()=>{const n=!this.sfx.isEnabled;this.sfx.setEnabled(n),this.settings.sfxEnabled=n,this.ui.syncSfxState(n),this.persistSettings()},onPrevTrack:()=>void this.audioManager.prevTrack(),onNextTrack:()=>void this.audioManager.nextTrack(),onSelectTrack:n=>void this.audioManager.selectTrack(n,!0),onVolumeChange:n=>{this.audioManager.setVolume(n),this.sfx.setVolume(n*.72)},onToggleLoop:()=>this.audioManager.setLoop(!this.audioManager.isLooping),onSeekAudio:n=>this.audioManager.seekTo(n),onUploadAudio:n=>{this.localChange(this.audioManager.uploadTrack(n).then(u=>{u&&this.audioManager.isPlaying&&this.ui.showToast(this.settings.locale==="zh"?"已导入本地音乐":"Local track imported")}))},onDeleteTrack:n=>{const u=this.audioManager.allTracks[n];u?.kind==="local"&&this.localChange(this.audioManager.deleteLocalTrack(u.id),"已移除音乐","Track removed")},onImportPhotos:n=>void this.importPhotoFiles(n),onAddSamplePhoto:()=>{const n=["Winter Eve","Starlight Memory","Warm December","Silent Night"],u=["May every snowflake bring joy.","Under the emerald starlight.","Wishing you warmth & wonder.","Forever glowing in memory."],d=this.photoManager.allPhotos.length%n.length;this.localChange(this.photoManager.addSampleMemoryCard(n[d],u[d]),"纪念卡已挂上圣诞树","Keepsake added to the tree")},onPreviewPhoto:n=>this.openPhotoPreview(n),onClosePhotoPreview:()=>this.closePhotoPreview(),onStepPhotoPreview:n=>this.stepPhotoPreview(n),onToggleSlideshow:()=>this.togglePhotoSlideshow(),onTogglePhotoGalaxy:()=>this.togglePhotoGalaxy(),onUpdatePhotoMeta:(n,u)=>void this.localChange(this.photoManager.updatePhotoMeta(n,u)),onMovePhoto:(n,u)=>void this.localChange(this.photoManager.movePhoto(n,u)),onDeletePhoto:n=>{this.photoGallery.activePreviewId===n&&this.closePhotoPreview(),this.localChange(this.photoManager.deletePhoto(n))},onClearPhotos:()=>{this.closePhotoPreview(),this.localChange(this.photoManager.clearAll(),"已清除照片","Photos cleared")},onOpenWishFlow:()=>this.openWishFlow(),onCloseWishFlow:()=>this.closeWishFlow(),onSubmitWish:n=>this.localChange(this.submitWish(n)),onEditWish:(n,u)=>this.localChange(this.wishManager.editWish(n,u)),onDeleteWish:n=>this.localChange(this.wishManager.deleteWish(n)),onClearWishes:()=>void this.localChange(this.wishManager.clearAll(),"已清除愿望星空","Wishes cleared"),onToggleGestureCamera:()=>this.toggleGestureCamera(),onBindCameraPreview:(n,u)=>this.gestureController.attachPreviewElements(n,u),onComposeCard:n=>this.composeCard(n),onCaptureCardScene:(n,u)=>this.screenshotExporter.captureScene(n,u),onOpenReceivedCard:n=>this.openReceivedGreetingCard(n),onQualityChange:n=>{this.settings.quality=n,this.qualityManager.setTier(n),this.ui.syncQuality(n,this.qualityManager.resolved,this.renderLoop?.currentFps),this.persistSettings()},onLocaleChange:n=>{this.settings.locale=n,this.applyLocale(n),this.persistSettings()},onToggleCountdown:n=>{this.settings.showCountdown=n,this.ui.setCountdownVisibility(n),this.persistSettings()},onSetCountdownTarget:n=>{this.settings.countdownTargetIso=n,this.syncCountdownDisplay(),this.persistSettings()},onPreviewCelebration:()=>this.startCelebration(),onToggleGyroscope:n=>{n?this.gyroscopeController.enable().then(u=>{this.settings.gyroEnabled=u,this.persistSettings(),this.ui.syncGyroscope(u),u||this.ui.showToast(this.settings.locale==="zh"?"当前设备不支持陀螺仪或权限未授予":"Gyroscope unavailable or permission denied")}):(this.gyroscopeController.disable(),this.settings.gyroEnabled=!1,this.persistSettings(),this.ui.syncGyroscope(!1))},onSelectVisualPreset:n=>this.applyVisualPreset(n),onVisualParamChange:(n,u)=>this.applyVisualParam(n,u),onResetDefaults:()=>this.resetAllSettings(),onClearAllLocalData:()=>void this.localChange(this.clearAllLocalData()),onCaptureScreenshot:n=>void this.captureScreenshot(n),onStartRecording:(n,u,d,p)=>this.startRecording(n,u,d,p),onStopRecording:()=>this.videoRecorder.stop()}),this.applyAllVisualParams(),this.syncAllPixelRatios(o),this.ui.setLocale(this.settings.locale),this.ui.syncGestureStatus(this.gestureController.currentStatus),this.ui.syncTheme(this.settings.theme),this.selectWinter(this.settings.winter,!1),this.ui.syncSfxState(this.settings.sfxEnabled),this.ui.syncVisualPreset(ds(this.settings.visualPresetId)?this.settings.visualPresetId:"custom"),this.ui.syncQuality(this.settings.quality,this.qualityManager.resolved),this.syncCountdownDisplay(),this.localChange(Promise.all([this.photoManager.init(),this.audioManager.init(),this.wishManager.init()])).then(()=>this.ui.setTemporaryStorage(this.db.temporary)),this.mouseController=new yo(this.canvas,this.cameraManager,{onBeforeSceneClick:()=>this.appState.snapshot.uiHidden?(this.toggleUiHidden(),!0):this.ui.hasOpenOverlay()?(this.ui.closeAllPanels(),this.ui.closeModals(),!0):!1,onClickStar:()=>{this.sfx.playStarChime(),this.treeScene.starTopper.triggerBurst(1.8),this.treeScene.magicCircle.triggerPulse();const n=this.treeScene.starTopper.group.getWorldPosition(new R);this.shockwave.trigger(n,7.8,1.2),n.y+=.5,this.fireworks.burstAt(n,"star")},onClickTree:n=>{this.sfx.playTreePulse(),this.morpher.shape==="gift"?this.morpher.triggerGiftOpenBurst():this.shockwave.trigger(n,6.8,1.15)},onClickSky:n=>{this.sfx.playFireworkBurst(),this.fireworks.launch(n)},onClickPhoto:n=>this.openPhotoPreview(n),onClickWishStar:n=>{const u=this.wishManager.getWishById(n);u&&this.ui.openWishStarModal(u)},onDoubleClickEmpty:()=>this.resetCameraView(),onHoverTreePoint:(n,u)=>{u?(this.hoverWorld.copy(n),this.treeScene.treeRoot.worldToLocal(this.hoverWorld),this.hoverTargetStrength=1):this.hoverTargetStrength=0},isWandMode:()=>this.wandMode,onPaintTrail:n=>this.magicTrail.emitAlong(n),onEndPaintTrail:()=>this.magicTrail.endStroke(),getInteractiveObjects:()=>({starHit:this.treeScene.starTopper.hitMesh,treeBoundsCenter:new R(0,(xt/ut.treeHeight+.5)*this.config.treeHeight,0),treeRadius:this.config.treeRadius,treeHeight:this.config.treeHeight,photoMeshes:this.photoGallery.getHitMeshes(),wishMeshes:this.wishManager.getHitMeshes()})}),this.touchController=new wo(this.canvas,this.cameraManager,this.mouseController),this.gyroscopeController=new Gt(this.cameraManager),this.settings.gyroEnabled&&Gt.isMobileDevice()?(this.ui.syncGyroscope(!0),this.gyroscopeController.enableOrArmAuto(n=>{this.settings.gyroEnabled=n,this.ui.syncGyroscope(n),this.persistSettings()})):this.ui.syncGyroscope(!1),this.keyboardController=new bo({onToggleScatter:()=>this.toggleScatter(),onSelectShape:n=>this.selectShape(n),onToggleFullscreen:()=>this.toggleFullscreen(),onToggleUi:()=>this.toggleUiHidden(),onToggleMusic:()=>void this.audioManager.toggle(),onReplayIntro:()=>this.playIntro(),onToggleCamera:()=>this.toggleGestureCamera(),onToggleWand:()=>this.toggleWandMode(),onStepCameraPreset:n=>this.stepCameraPreset(n),onEscape:()=>this.handleEscape()}),window.addEventListener("resize",this.handleResizeBound),window.addEventListener("dragover",this.handleWindowDragOverBound),window.addEventListener("drop",this.handleWindowDropBound),this.renderLoop=new _i((n,u)=>{const d=this.audioManager.sampleMetrics(n,this.config.audioReactivity);this.audioReactive.apply(d,this.appState.mode!=="Intro"),this.hoverStrength=Q(this.hoverStrength,this.hoverTargetStrength,7.5,n),this.treeScene.particleSystem.setHover(this.hoverWorld,this.hoverStrength);const p=this.renderLoop.reducedMotion;if(this.cameraManager.driftEnabled=!p,this.cameraManager.parallaxStrength=p?0:this.config.cameraParallax,this.cameraManager.update(n,u),this.morpher.update(n,p),this.treeScene.update(n,u,this.cameraManager.camera,d),this.treeScene.spectrumRing.update(n,u,this.audioManager.analyzer.bands,d.active),this.ui.drawAudioSpectrum(this.audioManager.analyzer.bands),this.photoGallery.update(u),this.wishAnimation.update(n,u),this.wishManager.update(u,this.cameraManager.camera),this.shootingStars.update(n),this.shockwave.update(n,this.cameraManager.camera,this.treeScene.particleSystem),this.fireworks.update(n),this.magicTrail.update(n,u),this.bloomEffect.render(),!p&&this.config.fireworkFrequency>.05&&this.appState.mode==="Tree"&&(this.autoFireworkAccum+=n*this.config.fireworkFrequency,this.autoFireworkAccum>=9.5&&(this.autoFireworkAccum=0,this.fireworks.launch())),this.audioProgressAccum+=n,this.audioProgressAccum>=.35){this.audioProgressAccum=0;const v=this.audioManager.getProgress();this.ui.updateAudioProgress(v.current,v.duration)}const m=Date.now(),g=Math.floor(m/1e3);g!==this.lastClockSecond&&(this.lastClockSecond=g,this.tickCountdown(m))},n=>{this.gestureController.setAdaptiveFrequency(n),this.videoRecorder.isRecording||this.qualityManager.reportFps(n),this.ui.syncQuality(this.qualityManager.tier,this.qualityManager.resolved,n)});const l=Ce(window.location.hash),c=new URLSearchParams(window.location.search);l?(this.ui.setIntroMode(!1),this.showLinkedCard(l)):c.get("intro")==="1"&&c.get("skipIntro")!=="1"&&!this.renderLoop.reducedMotion?this.playIntro():(this.appState.transitionTo("Tree",{shape:"tree"}),this.ui.setIntroMode(!1)),this.renderLoop.start(),window.__GALLERY__=()=>{const n=this.photoGallery;return{frames:n.frames?.size??-1,mountVisible:n.treeMountGroup?.visible??null,mountChildren:n.treeMountGroup?.children?.length??-1,hasParent:!!n.treeMountGroup?.parent,ordered:n.orderedIds?.length??-1}},window.__TREE_INFO__=()=>{const n=this.treeScene.treeRoot,u=new hs().setFromObject(n);return{children:n.children.length,names:n.children.slice(0,12).map(d=>d.name||d.type),min:u.min.toArray().map(d=>+d.toFixed(2)),max:u.max.toArray().map(d=>+d.toFixed(2))}},window.__CHRISTMAS_DEBUG__={setView:(n,u,d,p=.48)=>{this.cameraManager.setTargetView(n,u,d,p),this.cameraManager.applyImmediate()},resetView:()=>{this.resetCameraView(),this.cameraManager.applyImmediate()},setWinter:n=>this.selectWinter(n),selectTheme:(n,u=0)=>this.selectTheme(n,u),selectShape:n=>this.selectShape(n),snapShape:n=>{this.exitExclusiveModes(),this.morpher.snapTo(n),this.appState.transitionTo(n==="tree"?"Tree":"Explore",{shape:n}),this.ui.syncShapeState(n,!1,this.morpher.autoCycling)},setBlessingText:(n,u=!1)=>{this.exitExclusiveModes(),u?(this.morpher.setBlessingText(n,!1),this.morpher.snapTo("text")):this.morpher.setBlessingText(n,!0)},toggleCinema:()=>this.toggleCinemaMode(),startCelebration:()=>this.startCelebration(),setLocale:n=>{this.settings.locale=n,this.applyLocale(n)},openPanel:n=>this.ui.togglePanel(n),setCamMenuOpen:n=>this.ui.setCamMenuOpen(n),closePanels:()=>this.ui.closeAllPanels(),captureScreenshot:(n="current")=>this.captureScreenshot(n),setQuality:n=>{this.settings.quality=n,this.qualityManager.setTier(n),this.ui.syncQuality(n,this.qualityManager.resolved)},launchFirework:(n,u=0,d=4.5,p=-8)=>{this.fireworks.burstAt(new R(u,d,p),n??"multiGold")},selectCameraPreset:(n,u=!1)=>{this.selectCameraPreset(n),u&&this.cameraManager.applyImmediate()},applyVisualPreset:n=>this.applyVisualPreset(n),paintDemoTrail:()=>{for(let n=0;n<=40;n++){const u=n/40,d=-5.5+u*11,p=-1.2+Math.sin(u*Math.PI*2.2)*2.8+u*3.8,m=4.2+Math.cos(u*Math.PI*2)*1.4;this.magicTrail.emitAlong(new R(d,p,m))}this.magicTrail.endStroke()},previewCardEnvelope:()=>{this.ui.showReceivedCardEnvelope({to:"Dear Friend",from:"Christmas Wonderland",msg:"May every starlight tonight warm your winter and fulfill your wishes.",theme:this.themeManager.activeId,shape:"tree"})},getStats:()=>({fps:Math.round(this.renderLoop.currentFps),particles:this.treeScene.particleSystem.currentActiveCount,theme:this.themeManager.activeId,quality:this.qualityManager.resolved,winter:this.treeScene.landscape.isEnabled,mode:this.appState.mode,shape:this.morpher.shape,photos:this.photoManager.allPhotos.length,wishes:this.wishManager.allWishes.length})}}applyQualityPreset(t){this.rendererManager.setQuality(t),this.bloomEffect.setQuality(t),this.treeScene.applyQuality(this.config,t),this.onResize()}applyVisualPreset(t){const e=ps(t);this.settings.visual=ci(t),this.settings.visualPresetId=t,this.applyAllVisualParams(),this.ui.syncVisualConfig(this.config),this.ui.syncVisualPreset(t),this.persistSettings(),this.sfx.playMorphSweep(),this.ui.showToast(this.settings.locale==="zh"?`已切换参数预设：${e.nameZh}`:`Preset: ${e.nameEn}`,2e3)}applyVisualParam(t,e){switch(this.settings.visual[t]=e,this.settings.visualPresetId!=="custom"&&(this.settings.visualPresetId="custom",this.ui.syncVisualPreset("custom")),t){case"particleSize":case"particleBrightness":case"particleSpeed":this.treeScene.particleSystem.setVisualParams(this.config.particleSize,this.config.particleBrightness,this.config.particleSpeed);break;case"treeHeight":case"treeRadius":{const s=this.config.treeHeight/ut.treeHeight,i=this.config.treeRadius/ut.treeRadius;this.treeScene.setTreeScale(s,i),this.photoGallery.isGalaxyMode&&this.photoGallery.layoutFrames(),this.morpher.updateFraming();break}case"canopyLayers":this.treeScene.metrics.layers=Math.round(e),this.photoGallery.layoutFrames(),this.morpher.updateTreeMetrics({...this.treeScene.metrics,baseY:xt,layers:Math.round(e)});break;case"treeRotationSpeed":this.treeScene.autoRotateSpeed=e;break;case"ribbonCount":case"ribbonWidth":case"ribbonSpeed":this.treeScene.spiralRibbon.setConfig(this.config.ribbonCount,this.config.ribbonWidth,this.config.ribbonSpeed);break;case"bloomStrength":case"bloomThreshold":case"bloomRadius":this.bloomEffect.setParams(this.config.bloomStrength,this.config.bloomThreshold,this.config.bloomRadius);break;case"exposure":this.rendererManager.setExposure(e);break;case"particleCount":case"snowCount":case"snowSpeed":case"starfieldDensity":this.treeScene.applyQuality(this.config,this.qualityManager.preset);break;case"cameraParallax":this.cameraManager.parallaxStrength=e;break}this.persistSettings()}applyAllVisualParams(){this.treeScene.particleSystem.setVisualParams(this.config.particleSize,this.config.particleBrightness,this.config.particleSpeed),this.treeScene.applyQuality(this.config,this.qualityManager.preset),this.treeScene.setTreeScale(this.config.treeHeight/ut.treeHeight,this.config.treeRadius/ut.treeRadius),this.morpher.updateFraming();const t=Math.round(this.config.canopyLayers);this.treeScene.metrics.layers!==t&&(this.treeScene.metrics.layers=t,this.photoGallery.layoutFrames(),this.morpher.updateTreeMetrics({...this.treeScene.metrics,baseY:xt,layers:t})),this.treeScene.autoRotateSpeed=this.config.treeRotationSpeed,this.treeScene.spiralRibbon.setConfig(this.config.ribbonCount,this.config.ribbonWidth,this.config.ribbonSpeed),this.bloomEffect.setParams(this.config.bloomStrength,this.config.bloomThreshold,this.config.bloomRadius),this.rendererManager.setExposure(this.config.exposure),this.cameraManager.parallaxStrength=this.config.cameraParallax}applyLocale(t){this.ui.setLocale(t),this.photoManager.onChanged?.(),this.wishManager.onChanged?.(),this.audioManager.onStateChange?.(),this.ui.syncGestureStatus(this.gestureController.currentStatus,this.gestureController.currentIssue),this.ui.syncShapeState(this.morpher.shape,this.morpher.scattered,this.morpher.autoCycling),this.tickCountdown(Date.now())}selectTheme(t,e=1.25){this.themeManager.applyTheme(t,e);const s=this.themeManager.activeTheme;this.settings.theme=s.id,this.config.bloomStrength=s.bloomStrength,this.config.bloomThreshold=s.bloomThreshold,this.config.bloomRadius=s.bloomRadius,this.ui.syncVisualConfig(this.config),this.persistSettings()}selectWinter(t,e=!0){this.treeScene.setWinter(t),this.ui.syncWinter(t),e&&(this.settings.winter=t,this.persistSettings())}resetAllSettings(){this.settings=Ee(),this.persistSettings(),this.themeManager.applyTheme(this.settings.theme,.9),this.selectWinter(this.settings.winter,!1),this.qualityManager.setTier(this.settings.quality),this.applyAllVisualParams(),this.applyLocale(this.settings.locale),this.sfx.setEnabled(this.settings.sfxEnabled),this.ui.syncSfxState(this.settings.sfxEnabled),this.settings.gyroEnabled&&Gt.isMobileDevice()?this.gyroscopeController.enableOrArmAuto(t=>this.ui.syncGyroscope(t)):(this.gyroscopeController.disable(),this.ui.syncGyroscope(!1)),this.ui.syncVisualConfig(this.config),this.ui.syncVisualPreset("cinematic"),this.ui.syncQuality(this.settings.quality,this.qualityManager.resolved),this.syncCountdownDisplay(),this.ui.showToast(this.settings.locale==="zh"?"已恢复全部默认参数":"Restored default settings")}async localChange(t,e,s){try{await t}catch{return this.ui.showToast(this.settings.locale==="zh"?"无法完成本地操作，请检查浏览器存储权限和剩余空间。":"Could not finish this action. Check browser storage permissions and free space.",4500),!1}return e&&s&&this.ui.showToast(this.settings.locale==="zh"?e:s),!0}async clearAllLocalData(){this.closePhotoPreview(),this.closeWishFlow(),this.photoManager.cancelImports(),await this.db.clearAll();const t=this.settingsStorage.clear(),e=this.settings.locale==="zh";await Promise.all([this.photoManager.init(),this.audioManager.init(),this.wishManager.init()]),this.resetAllSettings(),this.db.temporary?this.ui.showToast(e?"本次页面的数据已清空，无法访问原有浏览器存储。":"Session cleared. Saved items are inaccessible."):t?this.ui.showToast(e?"已清空本地照片、愿望、音乐及配置":"Cleared local photos, wishes, music and settings"):this.ui.showToast(e?"照片、愿望和音乐已清空，浏览器设置无法清除。":"Media and wishes cleared. Settings could not be cleared.")}persistSettings(){this.settingsStorage.save(this.settings)}syncCountdownDisplay(){const t=Date.now();this.countdown.reset(this.settings.countdownTargetIso,t),this.tickCountdown(t,!0)}tickCountdown(t,e=!1){const s=this.appState.mode==="Tree"&&!this.ui.hasOpenOverlay()&&!this.renderLoop?.reducedMotion,{target:i,changed:a,parts:r,celebrate:o}=this.countdown.sample(t,s);(e||a)&&this.ui.setCountdownVisibility(this.settings.showCountdown,Lr(new Date(i))),this.ui.updateCountdown(r),o&&this.startCelebration()}toggleCinemaMode(){this.cinemaTimeline.isActive?(this.cinemaTimeline.stop(),this.ui.setCinemaMode(!1),this.appState.transitionTo("Tree",{shape:this.morpher.shape})):(this.exitExclusiveModes(),this.appState.transitionTo("Cinema"),this.ui.setCinemaMode(!0),this.cinemaTimeline.start())}startCelebration(){this.exitExclusiveModes(),this.appState.transitionTo("Celebration"),this.celebrationTimeline.play()}async captureScreenshot(t){this.ui.showToast(await this.screenshotExporter.capturePng(t,this.settings.locale))}startRecording(t,e,s,i){if(this.videoRecorder.isRecording)return;const a=pr(i,this.canvas.width,this.canvas.height);if(a)try{this.screenshotExporter.setExportSize(...a)}catch{this.onResize(),this.ui.showToast(this.settings.locale==="zh"?"请尝试更小的录制尺寸":"Try a smaller recording size.");return}const r=this.audioManager.isPlaying?this.audioManager.getRecordingAudioStream():null;this.videoRecorder.start({fps:s,durationSec:e,audioStream:r,locale:this.settings.locale})&&(t==="cinema"&&!this.cinemaTimeline.isActive?this.toggleCinemaMode():t==="intro"&&this.playIntro())}exitExclusiveModes(){this.introTimeline.isPlaying&&this.introTimeline.skip(),this.appState.mode==="Wishing"&&this.closeWishFlow(),this.cinemaTimeline.isActive&&(this.cinemaTimeline.stop(),this.ui.setCinemaMode(!1)),this.celebrationTimeline.isPlaying&&(this.celebrationTimeline.stop(),this.ui.setIntroGreetingVisible(!1)),this.photoGallery.activePreviewId&&this.closePhotoPreview()}async importPhotoFiles(t){this.photoGallery.activePreviewId&&this.closePhotoPreview();const e=t.length,s=this.settings.locale==="zh";await this.localChange(this.photoManager.importFiles(t,(i,a)=>{this.ui.showToast(s?`正在处理照片 ${i+1} / ${a}`:`Processing photo ${i+1} / ${a}`)}).then(i=>{if(i===0){const a=this.photoManager.lastError;this.ui.showToast(a?s?a:"Could not read that image.":s?"无法读取图片，请检查文件格式或内容（支持 JPG / PNG / WebP / GIF / AVIF）。":"No readable images. Check the file type and contents.")}else this.ui.showToast(s?`已导入 ${i} / ${e} 张照片`:`Imported ${i} of ${e} photos`)}))}openPhotoPreview(t){const e=this.photoManager.getPhotoById(t);e?.visible&&(this.ui.closeAllPanels(),this.ui.showPhotoPreview(e,this.photoManager.isSlideshowRunning,this.photoGallery.photoCount),this.photoGallery.focusPhoto(t,this.ui.photoPreviewSpace()),this.sfx.playPhotoOpen(),this.appState.transitionTo("PhotoPreview"),tt.to(this.treeScene.particleSystem.material.uniforms.uScatter,{value:.24,duration:.9,ease:"power2.out"}))}closePhotoPreview(){if(this.photoManager.stopSlideshow(),this.ui.showPhotoPreview(null,!1),!this.photoGallery.activePreviewId){this.appState.mode==="PhotoPreview"&&this.appState.transitionTo(this.morpher.shape==="tree"?"Tree":"Explore");return}this.photoGallery.restorePhoto(),tt.to(this.treeScene.particleSystem.material.uniforms.uScatter,{value:this.morpher.scattered?1:0,duration:.9,ease:"power2.inOut"}),this.appState.transitionTo(this.morpher.shape==="tree"?"Tree":"Explore")}stepPhotoPreview(t){const e=this.photoGallery.activePreviewId;if(!e)return;const s=this.photoGallery.getAdjacentPhotoId(e,t);s&&s!==e&&this.openPhotoPreview(s)}togglePhotoSlideshow(){this.photoManager.isSlideshowRunning?this.photoManager.stopSlideshow():this.photoManager.startSlideshow(()=>this.stepPhotoPreview(1));const t=this.photoGallery.activePreviewId,e=t?this.photoManager.getPhotoById(t)??null:null;this.ui.showPhotoPreview(e,this.photoManager.isSlideshowRunning,this.photoGallery.photoCount)}togglePhotoGalaxy(){if(this.closePhotoPreview(),!this.photoGallery.photoCount){this.ui.showToast(this.settings.locale==="zh"?"请先添加或显示至少一张照片":"Add or unhide a photo first");return}const t=!this.photoGallery.isGalaxyMode;this.photoGallery.setGalaxyMode(t),this.ui.closeAllPanels(),this.ui.syncPhotoList(this.photoManager.allPhotos,e=>this.photoManager.getThumbUrl(e),t),t?(this.cameraManager.setTargetView(0,1.38,this.photoGallery.orbit.distance,.8),this.ui.showToast(this.settings.locale==="zh"?"回忆星河 · 点击照片预览":"Memory Galaxy · Tap a photo to open it")):this.resetCameraView()}openWishFlow(){this.exitExclusiveModes(),this.appState.transitionTo("Wishing"),this.audioManager.setSoftened(!0),this.cameraManager.setTargetView(0,1.46,17.8,1.1),this.ui.setWishModalOpen(!0)}closeWishFlow(){this.appState.mode==="Wishing"&&this.appState.transitionTo(this.morpher.shape==="tree"?"Tree":"Explore")}async submitWish(t){const e=await this.wishManager.addWish(t);if(this.appState.mode!=="Wishing")return;this.ui.setWishModalOpen(!1),this.morpher.shape!=="tree"&&this.morpher.morphTo("tree","spiral",1.4);const s=new R;this.treeScene.starTopper.group.getWorldPosition(s),this.sfx.playWishAscend(),this.wishAnimation.launch(e.text,s,()=>{this.sfx.playStarChime(),this.treeScene.starTopper.triggerBurst(2),this.treeScene.magicCircle.triggerPulse(),this.shockwave.trigger(s,8.8,1.35),this.shootingStars.spawn(!0),this.fireworks.burstAt(new R(0,s.y+1.4,-4),"heart"),this.ui.setIntroGreetingVisible(!0,"Wish Granted",this.settings.locale==="zh"?"你的愿望已点亮夜空中的专属星辰":"Your wish now shines among the stars"),this.introGreetingTimer!==null&&window.clearTimeout(this.introGreetingTimer),this.introGreetingTimer=window.setTimeout(()=>this.ui.setIntroGreetingVisible(!1),3200),this.appState.transitionTo("Tree")})}syncPhotoBridge(){try{if(window.__dshPhotosLive)return;window.__dshPhotosLive=!0,Object.defineProperty(window,"__dshPhotos",{configurable:!0,get:()=>this.photoManager.allPhotos})}catch{}}composeCard(t){this.syncPhotoBridge();const e=t.particleText||(this.morpher.shape==="text"?this.morpher.currentText:void 0);return{to:t.to||(this.settings.locale==="zh"?"亲爱的朋友":"Dear Friend"),from:t.from||(this.settings.locale==="zh"?"圣诞幻境":"Christmas Wonderland"),msg:t.msg,theme:this.themeManager.activeId,shape:e?"text":this.morpher.shape,particleText:e,winter:this.treeScene.landscape.isEnabled,photoUrl:this.photoManager.allPhotos.find(s=>s.visible)?.photoUrl}}showLinkedCard(t){this.viewingLink=!0,this.themeManager.applyTheme(t.theme,0),this.selectWinter(t.winter??!1,!1),this.appState.transitionTo("Tree",{shape:"tree",isScattered:!1,autoCycleShapes:!1}),t.photoRefs?.length?this.loadSharedPhotos(t.photoRefs,t.photoData):t.photoData?this.loadPhotoFromData(t.photoData):t.photoUrl&&this.loadPhotoFromUrl(t.photoUrl),this.ui.showReceivedCardEnvelope(t)}async waitForScene(t=15e3){const e=Date.now();for(;Date.now()-e<t;){if(window.__CHRISTMAS_DEBUG__)return;await new Promise(s=>setTimeout(s,200))}}async loadSharedPhotos(t,e){await this.waitForScene();let s=0;for(const i of t.slice(0,3)){const a=await sr(i);if(a)try{const r=a.type||"image/webp",o=r.includes("png")?"png":r.includes("jpeg")?"jpg":"webp",l=new File([a],`shared-${s+1}.${o}`,{type:r});await this.photoManager.importFiles([l],void 0,{skipUpload:!0});const c=await new Promise(n=>{const u=new FileReader;u.onload=()=>n(typeof u.result=="string"?u.result:null),u.onerror=()=>n(null),u.readAsDataURL(a)});c&&this.mountCardPhoto(c,s),s++}catch(r){console.warn("load shared photo failed",r)}}if(!s&&e)try{const a=await(await fetch(e)).blob(),r=new File([a],"shared-photo.webp",{type:a.type||"image/webp"});await this.photoManager.importFiles([r],void 0,{skipUpload:!0}),s=1}catch(i){console.warn("fallback photo failed",i)}if(s>0){await new Promise(i=>setTimeout(i,600));try{this.resetCameraView(),this.cameraManager.applyImmediate(),await new Promise(i=>setTimeout(i,300)),this.photoGallery.rebuild(this.photoManager.allPhotos),this.photoManager.onChanged?.(),await new Promise(i=>setTimeout(i,400)),this.photoGallery.rebuild(this.photoManager.allPhotos)}catch(i){console.warn("gallery rebuild failed",i)}}}mountCardPhoto(t,e=0){try{const s=this.sceneManager?.scene;if(!s){console.warn("mountCardPhoto: no scene");return}const i="card-photo-frame-"+e,a=s.getObjectByName(i);a&&s.remove(a),console.log("mountCardPhoto: loading texture, srcLen=",t.length),new us().load(t,o=>{o.minFilter=Ut,o.magFilter=Ut,o.generateMipmaps=!1;try{const C=this.rendererManager?.renderer?.capabilities?.getMaxAnisotropy?.();C&&(o.anisotropy=C)}catch{}o.needsUpdate=!0,o.colorSpace=Pe;const l=(o.image?.width||3)/(o.image?.height||4),c=1.45,n=c*l,u=n*.1,d=c*.1,p=c*.24,m=new nt({color:16250092,transparent:!0,opacity:.97});m.toneMapped=!1;const g=new $(new Mt(n+u*2,c+d+p),m);g.position.set(0,(p-d)/2,-.002);const v=new nt({map:o,transparent:!0});v.toneMapped=!1;const f=new $(new Mt(n,c),v);f.position.set(0,(p-d)/2,.002);const b=new J;b.add(g,f);const y=[{x:2.35,y:1.05,z:2.05,ry:.26},{x:-2.3,y:2.15,z:2,ry:-.28},{x:1.15,y:3.15,z:2.1,ry:.16}],M=y[e%y.length];b.position.set(M.x,M.y,M.z),b.rotation.y=M.ry,b.rotation.z=-.035,b.name=i,b.renderOrder=10,g.frustumCulled=!1,f.frustumCulled=!1,s.add(b),console.log("mountCardPhoto: frame added, children=",s.children.length);const A=performance.now(),T=()=>{const C=(performance.now()-A)/1e3;b.rotation.y=M.ry+Math.sin(C*.85+e)*.035,b.position.y=M.y+Math.sin(C*1.15+e)*.035,C<1e9&&requestAnimationFrame(T)};T()})}catch(s){console.warn("mountCardPhoto failed",s)}}async loadPhotoFromData(t){try{await this.waitForScene();const s=await(await fetch(t)).blob(),i=new File([s],"shared-photo.webp",{type:s.type||"image/webp"});await this.photoManager.importFiles([i],void 0,{skipUpload:!0})}catch(e){console.warn("loadPhotoFromData failed",e)}}async loadPhotoFromUrl(t){try{const s=await(await fetch(t)).blob(),i=new File([s],"shared-photo.webp",{type:"image/webp"});await this.photoManager.importFiles([i],void 0,{skipUpload:!0})}catch(e){console.warn("loadPhotoFromUrl failed",e)}}handleCardLink=()=>{if(!this.rendererManager){Ge(this.uiRoot,this.settings.locale);return}const t=Ce(window.location.hash);!t&&!this.viewingLink||(this.videoRecorder.isRecording&&this.videoRecorder.stop(),this.exitExclusiveModes(),this.appState.snapshot.uiHidden&&this.toggleUiHidden(),this.ui.closeAllPanels(),this.ui.closeModals(),this.ui.setIntroGreetingVisible(!1),this.morpher.setAutoCycle(!1),this.morpher.snapTo("tree"),this.resetCameraView(),t?this.showLinkedCard(t):(this.viewingLink=!1,this.themeManager.applyTheme(this.settings.theme,0),this.selectWinter(this.settings.winter,!1),this.appState.transitionTo("Tree",{shape:"tree",isScattered:!1,autoCycleShapes:!1})))};openReceivedGreetingCard(t){this.sfx.playWishAscend(),t.theme!==this.themeManager.activeId&&this.themeManager.applyTheme(t.theme,1.1),this.selectWinter(t.winter??!1,!1),this.treeScene.starTopper.triggerBurst(2),this.treeScene.magicCircle.triggerPulse(),this.shockwave.trigger(new R(0,1.2,0),8.6,1.35),this.fireworks.launch(new R(-5.8,5.4,-10),"multiGold"),this.fireworks.launch(new R(5.8,5.8,-10),"heart"),t.particleText&&this.morpher.setBlessingText(t.particleText,!1),(t.particleText||t.shape!==this.morpher.shape||this.morpher.scattered)&&this.selectShape(t.particleText?"text":t.shape);const e=this.settings.locale==="zh"?`致 ${t.to}`:`For ${t.to}`,s=`— ${t.from}`,i=t.msg.length<=44?`${t.msg} ${s}`:s;this.ui.setIntroGreetingVisible(!0,e,i),this.introGreetingTimer!==null&&window.clearTimeout(this.introGreetingTimer),this.introGreetingTimer=window.setTimeout(()=>this.ui.setIntroGreetingVisible(!1),5200)}toggleGestureCamera(){this.gestureController.currentStatus==="active"||this.gestureController.currentStatus==="loading"?this.gestureController.disable():this.gestureController.enable()}playIntro(){this.introGreetingTimer!==null&&(window.clearTimeout(this.introGreetingTimer),this.introGreetingTimer=null),this.exitExclusiveModes(),this.closeWishFlow(),this.morpher.setAutoCycle(!1),this.appState.transitionTo("Intro",{shape:"tree",isScattered:!1,autoCycleShapes:!1}),this.activeCameraPreset="hero",this.ui.syncCameraPreset("hero"),this.ui.setIntroMode(!0),this.introTimeline.play()}selectShape(t){this.exitExclusiveModes(),this.sfx.playMorphSweep(),this.appState.transitionTo("Morphing",{shape:t,isScattered:!1}),this.morpher.morphTo(t,void 0,2,()=>{this.appState.mode==="Morphing"&&this.appState.transitionTo(t==="tree"?"Tree":"Explore",{shape:t})}),this.ui.syncShapeState(t,!1,this.morpher.autoCycling)}toggleScatter(){if(this.introTimeline.isPlaying){this.introTimeline.skip();return}const t=!this.morpher.scattered;this.morpher.setScattered(t),this.appState.transitionTo(t||this.morpher.shape!=="tree"?"Explore":"Tree",{isScattered:t}),this.ui.syncShapeState(this.morpher.shape,t,this.morpher.autoCycling)}resetCameraView(){this.cameraManager.resetView(),this.activeCameraPreset="hero",this.ui.syncCameraPreset("hero")}selectCameraPreset(t){this.cinemaTimeline.isActive&&this.toggleCinemaMode();const e=this.cameraManager.applyPreset(t);e&&(this.activeCameraPreset=t,this.ui.syncCameraPreset(t),this.ui.showToast(this.settings.locale==="zh"?`镜头机位：${e.labelZh}`:`Camera View: ${e.labelEn}`,1800))}stepCameraPreset(t){const s=(ct.findIndex(i=>i.id===this.activeCameraPreset)+t+ct.length)%ct.length;this.selectCameraPreset(ct[s].id)}toggleWandMode(){this.wandMode=!this.wandMode,this.ui.syncWandMode(this.wandMode),this.wandMode&&this.ui.showToast(this.settings.locale==="zh"?"魔法星尘画笔已开启：按住拖动在空中绘制星光（按 W 退出）":"Magic Stardust Wand active: drag to paint 3D stardust (press W to exit)")}toggleUiHidden(){const t=!this.appState.snapshot.uiHidden;this.appState.update({uiHidden:t}),this.ui.setUiHidden(t)}toggleFullscreen(){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?.().catch(()=>{})}handleEscape(){if(this.videoRecorder.isRecording){this.videoRecorder.stop();return}if(this.cinemaTimeline.isActive){this.toggleCinemaMode();return}if(this.introTimeline.isPlaying){this.introTimeline.skip();return}if(this.photoGallery.activePreviewId){this.closePhotoPreview();return}if(this.appState.mode==="Wishing"){this.closeWishFlow();return}if(this.ui.hasOpenOverlay()){this.ui.closeAllPanels(),this.ui.closeModals();return}if(this.wandMode){this.toggleWandMode();return}this.appState.snapshot.uiHidden&&this.toggleUiHidden()}syncAllPixelRatios(t){const{height:e}=this.canvas,s=e/t;t*=Math.max(.5,s/900)*(40/this.cameraManager.camera.fov),this.morpher.updateFraming(this.cameraManager.camera.projectionMatrix.elements[0]),this.treeScene.setPixelRatio(t),this.fireworks.setPixelRatio(t),this.wishAnimation.setPixelRatio(t),this.magicTrail.setPixelRatio(t)}onResize(){if(this.videoRecorder?.isRecording)return;const t=window.innerWidth,e=window.innerHeight;this.rendererManager.setSize(t,e),this.cameraManager.resize(t,e),this.photoGallery.isGalaxyMode&&!this.cinemaTimeline.isActive&&(this.photoGallery.layoutFrames(),this.cameraManager.setTargetView(0,1.38,this.photoGallery.orbit.distance,.8)),this.photoGallery.activePreviewId&&this.photoGallery.layoutPreview(this.ui.photoPreviewSpace());const s=this.rendererManager.getPixelRatio();this.bloomEffect.resize(t,e,s),this.syncAllPixelRatios(s)}dispose(){window.removeEventListener("hashchange",this.handleCardLink),window.removeEventListener("resize",this.handleResizeBound),window.removeEventListener("dragover",this.handleWindowDragOverBound),window.removeEventListener("drop",this.handleWindowDropBound),this.introGreetingTimer!==null&&window.clearTimeout(this.introGreetingTimer),this.videoRecorder?.dispose(),this.themeManager?.dispose(),this.cinemaTimeline?.dispose(),this.celebrationTimeline?.dispose(),this.gestureController?.dispose(),this.sfx?.dispose(),this.audioManager?.dispose(),this.photoManager?.dispose(),this.wishManager?.dispose(),this.introTimeline?.dispose(),this.morpher?.dispose(),this.mouseController?.dispose(),this.touchController?.dispose(),this.keyboardController?.dispose(),this.gyroscopeController?.dispose(),this.renderLoop?.dispose(),this.bloomEffect?.dispose(),this.resources.disposeAll(),this.rendererManager?.dispose()}}const ss=document.getElementById("webgl-canvas"),is=document.getElementById("ui-root");if(ss&&is){const h=new zr(ss,is);h.init(),window.addEventListener("beforeunload",()=>{h.dispose()})}
