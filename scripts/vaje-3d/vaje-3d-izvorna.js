import {WebGLRenderer,PCFShadowMap,ACESFilmicToneMapping,Scene,Color,Fog,PerspectiveCamera,HemisphereLight,DirectionalLight,CanvasTexture,SRGBColorSpace,RepeatWrapping,MeshStandardMaterial,MeshBasicMaterial,Mesh,PlaneGeometry,InstancedMesh,Object3D,Group,CapsuleGeometry,SphereGeometry,CylinderGeometry,ConeGeometry,BoxGeometry,LatheGeometry,Vector2,Vector3,Matrix4,Quaternion,Euler,Sprite,SpriteMaterial,DynamicDrawUsage,DoubleSide} from 'three';
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,f)=>a+(b-a)*f,ss=u=>u*u*(3-2*u),hyp=Math.hypot;
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t};
let R,S,cam,sun,svet=null;
function pripravi(){
 if(R)return;
 R=new WebGLRenderer({antialias:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=PCFShadowMap;R.toneMapping=ACESFilmicToneMapping;R.toneMappingExposure=1.05;
 S=new Scene();S.background=new Color('#b9d2e6');S.fog=new Fog('#c3d5df',90,260);cam=new PerspectiveCamera(42,1,.5,500);
 S.add(new HemisphereLight('#cfe4ff','#4b6a2c',1.6));sun=new DirectionalLight('#ffe2b5',3.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0008;sun.shadow.normalBias=.04;S.add(sun,sun.target);
 const tile=tex(512,512,c=>{c.fillStyle='#4d7f2c';c.fillRect(0,0,512,512);for(let i=0;i<16000;i++){const x=rnd()*512,y=rnd()*512,l=5+rnd()*10;c.strokeStyle=`hsla(${82+rnd()*26},${40+rnd()*22}%,${17+rnd()*25}%,.6)`;c.lineWidth=1+rnd();for(const ox of[0,-512])for(const oy of[0,-512]){if((ox&&x<500)||(oy&&y<495))continue;c.beginPath();c.moveTo(x+ox,y+oy);c.lineTo(x+ox+(rnd()-.5)*6,y+oy+l);c.stroke()}}});
 tile.wrapS=tile.wrapT=RepeatWrapping;tile.repeat.set(130,130);
 const m=new MeshStandardMaterial({map:tile,roughness:.95});
 m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wp;').replace('#include <begin_vertex>','#include <begin_vertex>\nwp=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 wp;float h2(vec2 p){p=mod(p,289.);return fract(sin(dot(p,vec2(12.9,78.2)))*437.585);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace('#include <map_fragment>',`#include <map_fragment>
float st=smoothstep(-.06,.06,sin(wp.z*3.14159/5.));float n=ns(wp.xz*.35)*.5+ns(wp.xz*1.3)*.3+ns(wp.xz*5.)*.2;
diffuseColor.rgb*=mix(.88,1.14,st)*(.78+.44*n);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.2,.09),smoothstep(.68,.88,n)*.3);`)};
 const g=new Mesh(new PlaneGeometry(420,420),m);g.rotation.x=-Math.PI/2;g.receiveShadow=true;S.add(g);
 const leaf=tex(256,256,c=>{for(let i=0;i<1500;i++){const a=rnd()*6.283,q=Math.sqrt(rnd())*(100+18*Math.sin(a*5)),x=128+Math.cos(a)*q,y=128+Math.sin(a)*q;c.fillStyle=`hsl(${78+rnd()*35},${28+rnd()*20}%,${16+rnd()*24+(128-y)*.11}%)`;c.beginPath();c.ellipse(x,y,3+rnd()*5,2+rnd()*3,rnd()*3,0,7);c.fill()}});
 const N=3000,T=130,tr=new InstancedMesh(new PlaneGeometry(2,2),new MeshBasicMaterial({map:leaf,alphaTest:.5,side:DoubleSide}),N),q=new Quaternion(),mm=new Matrix4(),col=new Color(),ts=[];
 for(let i=0;i<T;i++){const a=i/T*6.283+rnd()*.03,r=82+rnd()*22;ts.push([Math.cos(a)*r,Math.sin(a)*r,9+rnd()*8,.75+rnd()*.5,3+rnd()*1.6])}
 for(let i=0;i<N;i++){const t=ts[i%T],a=rnd()*6.28,e=rnd(),w=t[4]*Math.sin(Math.PI*(.15+.8*e)),x=t[0]+Math.cos(a)*w,z=t[1]+Math.sin(a)*w,k=1.3+rnd()*1.3;q.setFromEuler(new Euler(0,Math.atan2(-x,-z),rnd()*.8-.4,'YXZ'));mm.compose(new Vector3(x,t[2]*(.12+.88*e),z),q,new Vector3(k,k,k));tr.setMatrixAt(i,mm);const l=(.55+.75*e)*t[3];tr.setColorAt(i,col.setRGB(l*1.05,l,l*.85))}
 tr.frustumCulled=false;S.add(tr);
 const pm=new MeshStandardMaterial({color:'#80898f',roughness:.5}),lm=new MeshStandardMaterial({color:'#dfe5e8',roughness:.3});
 for(let i=0;i<6;i++){const a=.52+i*1.047,x=Math.cos(a)*72,z=Math.sin(a)*72,p=new Mesh(new BoxGeometry(.35,19,.35),pm);p.position.set(x,9.5,z);const l=new Mesh(new BoxGeometry(3.4,1.8,.3),lm);l.position.set(x,19,z);l.lookAt(0,0,0);S.add(p,l)}
}
// telo igralca: vsi deli iste vrste so ena instancirana mreža (malo izrisov tudi na telefonu)
const cap=(r,l)=>new CapsuleGeometry(r,l,4,10);
let GEO;const geo=()=>GEO||(GEO={tor:new LatheGeometry([[0,-.04],[.15,-.03],[.165,.05],[.16,.18],[.185,.34],[.205,.45],[.18,.535],[.09,.585],[.06,.6]].map(p=>new Vector2(...p)),18),sho:new SphereGeometry(.175,16,10),nk:cap(.052,.06),hd:new SphereGeometry(.105,16,12),ha:new SphereGeometry(.113,16,10,0,6.3,0,1.75),th:cap(.073,.3),shs:new CylinderGeometry(.095,.118,.27,12),kk:cap(.054,.05),so:new CylinderGeometry(.06,.041,.35,10),ft:cap(.043,.16),sl:cap(.062,.14),ua:cap(.043,.2),fa:cap(.036,.2),hn:new SphereGeometry(.045,8,6)});
const DRES={'#3b82f6':['#74bdec','#f4f6f7','#74bdec'],'#ef4444':['#d92832','#1b1b1f','#d92832'],'#facc15':['#f4c81a','#1b1b1f','#f4c81a'],'#9ca3af':['#b9c0c9','#4b5563','#b9c0c9']},KOZA=['#c98f6b','#e0ad88','#8a5a3c','#d9a27c','#5f3d2a'],LAS=['#2a1c14','#111','#5b3b20','#1a1512','#8a6a3c'];
function igralec(barva,i,listi){
 const [sh,st,so]=DRES[barva]||DRES['#3b82f6'],sk=KOZA[i%5],G=new Group(),hip=new Group();G.add(hip);
 const L=(st0,k,c,y=0,x=0,z=0)=>{const o=new Object3D();o.position.set(x,y,z);st0.add(o);listi.push([k,o,c]);return o};
 const body=new Group();hip.add(body);L(body,'tor',sh).scale.z=.68;const s0=L(hip,'sho',st,-.05);s0.scale.set(1.02,.72,.74);L(body,'nk',sk,.62);
 const hd=new Group();hd.position.y=.765;body.add(hd);L(hd,'hd',sk).scale.set(.88,1.15,1);const ha=L(hd,'ha',LAS[(i*3)%5],.012);ha.scale.set(.9,1.1,1.02);ha.rotation.x=-.42;
 const N=[],A=[];for(const s of[-1,1]){const th=new Group();th.position.set(s*.09,-.06,0);hip.add(th);L(th,'th',sk,-.2);L(th,'shs',st,-.1);const kn=new Group();kn.position.y=-.42;th.add(kn);L(kn,'kk',sk);L(kn,'so',so,-.215);const f=L(kn,'ft',['#111','#eee','#e6e34a'][i%3],-.415,0,.055);f.rotation.x=Math.PI/2;N.push([th,kn]);
  const ar=new Group();ar.position.set(s*.205,.49,0);body.add(ar);L(ar,'sl',sh,-.09);L(ar,'ua',sk,-.16);const el=new Group();el.position.y=-.29;ar.add(el);L(el,'fa',sk,-.12);L(el,'hn',sk,-.26);A.push([ar,el,s])}
 return{G,hip,body,hd,N,A,i,ph:i*1.7,v:0,a:0,brca:9}}
function drza(p,v,kick,sc){const r=cl(v/6),w=cl(v/1.2),ph=p.ph,kk=Math.abs(kick)<1.3;
 p.N.forEach(([th,kn],i)=>{const s=Math.sin(ph+i*Math.PI),c=Math.cos(ph+i*Math.PI);th.rotation.x=-(s*(.35+.5*r)*w+.12*r+.22*(1-w));kn.rotation.x=.12+Math.max(0,c)*(.55+1.1*r)*w+.3*(1-w);th.rotation.z=(i?1:-1)*.13*(1-w);
  if(kk&&i){th.rotation.x=kick<0?lerp(.2,.75,cl(1+kick)):lerp(.75,-.95,cl(kick*2.2));kn.rotation.x=kick<0?1.1*cl(1.3+kick):lerp(1.1,.1,cl(kick*2.5))}});
 p.A.forEach(([ar,el,s],i)=>{ar.rotation.x=Math.sin(ph+(i?0:Math.PI))*(.25+.6*r)*w+.1;ar.rotation.z=s*(.16+.22*(1-w)+(kk?.5:0));el.rotation.x=-(.35+1.05*r)});
 p.body.rotation.x=.08+.2*r;p.body.rotation.y=Math.sin(ph)*.12*w;p.hip.position.y=.915+.045*r*Math.abs(Math.cos(ph))-.03*(1-w);p.hd.rotation.x=.12-.15*r;p.G.scale.setScalar(sc)}

// koraki vaje: ista pravila kot pri 2D-animaciji
function koraki(D){
 const k=D.k||1,meja=3*Math.max(1,k*.9),rz=hyp,P=(D.p||[]).map(a=>({ox:a[0],oy:a[1],dx:a[2],dy:a[3],v:a[4],o:a[5]})),K=[],TIP={p:'Podaja',t:'Tek brez žoge',v:'Vodenje'};
 for(const a of P){const z=K[K.length-1];
  if(z&&a.v==='t'&&z.some(b=>b.v==='p'&&rz(b.dx-a.dx,b.dy-a.dy)<meja)){z.push(a);continue}
  if(z&&a.v==='p'&&z.length===1&&z[0].v==='t'&&rz(z[0].dx-a.dx,z[0].dy-a.dy)<meja){z.push(a);continue}K.push([a])}
 const naj=(o,x,y,b)=>{let n=-1,m=1e9;o.forEach((p,i)=>{if(b.includes(i))return;const d=rz(p[0]-x,p[1]-y);if(d<m){m=d;n=i}});return n};
 let poz=D.i.map(p=>[p[0],p[1]]);const prva=P.find(a=>a.v!=='t')||P[0],z0=D.z?[D.z[0],D.z[1]]:prva?[prva.ox,prva.oy]:null;
 if(!z0)return{S:[],poz,z0:null,nos:-1};
 const nosi=(o,z)=>{const n=naj(o,z[0],z[1],[]);return n>=0&&rz(o[n][0]-z[0],o[n][1]-z[1])<=meja?n:-1};
 let nos=nosi(poz,z0),zp=z0.slice();const nos0=nos,zac=poz.map(p=>p.slice()),S=[];
 for(const kor of K){const od=poz.map(p=>p.slice()),gibi=[],upor=[],zogaOd=zp.slice(),n0=nos;let cas=600,pod=null,vodi=-1;
  for(const a of kor){const d=rz(a.ox-a.dx,a.oy-a.dy);if(a.v==='p'){pod=[a.dx,a.dy];cas=Math.max(cas,d*75+520);continue}
   const kdo=naj(od,a.ox,a.oy,upor);if(kdo<0)continue;upor.push(kdo);gibi.push([kdo,od[kdo][0],od[kdo][1],a.dx,a.dy]);poz[kdo]=[a.dx,a.dy];cas=Math.max(cas,d*(a.v==='v'?210:170)+200);if(a.v==='v')vodi=kdo}
  if(pod){zp=pod.slice();nos=nosi(poz,pod)}else if(vodi>=0){nos=vodi;zp=poz[vodi].slice()}else if(nos>=0)zp=poz[nos].slice();
  S.push({od,gibi,cas,pod,vodi,zogaOd,n0,n1:nos,opis:kor.map(a=>TIP[a.v]+(a.o?' ('+a.o+')':'')).join(' + ')})}
 return{S,poz,zac,z0,nos:nos0}}

class Vaja{
 constructor(fig){this.fig=fig;const svg=this.svg=fig.querySelector('svg');this.naslov=(fig.querySelector('figcaption span')||fig.querySelector('figcaption')||fig).textContent.trim();
  const ig=[...svg.querySelectorAll('[data-ig]')];this.D=(fig.dataset.anim||fig.dataset.anim3d)?JSON.parse(fig.dataset.anim||fig.dataset.anim3d):{k:1,p:[],i:ig.map(g=>{const c=g.querySelector('circle');return[+c.getAttribute('cx'),+c.getAttribute('cy')]})};
  this.K=koraki(this.D);const vb=svg.getAttribute('viewBox').split(/\s+/).map(Number),r=svg.querySelectorAll('rect')[1],at=(e,a)=>+e.getAttribute(a)||0;
  this.w=at(r,'width')||vb[2];this.h=at(r,'height')||vb[3];const cx=this.cx=at(r,'x')+this.w/2,cy=this.cy=at(r,'y')+this.h/2;
  // igralci zunaj roba polja (menjave, čakalne vrste) naj bodo v kadru
  this.sc=cl(Math.max(this.w,this.h)/30,1,1.75);
  const O=this.O=new Group();S.add(O);
  // tla: črte, cone in napisi iz obstoječe skice
  const cc=svg.cloneNode(true);cc.querySelectorAll('[data-ig],[data-anim-puscice],[data-anim-zoga],defs,polygon,circle').forEach(e=>e.remove());const rr=[...cc.querySelectorAll('rect')];rr[0].remove();rr[1].setAttribute('fill','none');rr.slice(2).forEach(e=>{if(e.getAttribute('fill')==='white')e.remove()});
  const px=2048/Math.max(vb[2],vb[3]);cc.setAttribute('xmlns','http://www.w3.org/2000/svg');cc.setAttribute('width',Math.round(vb[2]*px));cc.setAttribute('height',Math.round(vb[3]*px));cc.removeAttribute('class');cc.style.fontFamily='Arial,sans-serif';
  const im=new Image();im.onload=()=>{if(this.konec)return;const t=tex(Math.round(vb[2]*px),Math.round(vb[3]*px),c=>c.drawImage(im,0,0));const m=new Mesh(new PlaneGeometry(vb[2],vb[3]),new MeshStandardMaterial({map:t,transparent:true,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(vb[0]+vb[2]/2-cx,.015,vb[1]+vb[3]/2-cy);m.receiveShadow=true;O.add(m)};
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(cc));
  // stožci
  const pg=[...svg.querySelectorAll('polygon')];if(pg.length){const m=new InstancedMesh(new ConeGeometry(.19,.34,14),new MeshStandardMaterial({color:'#ff6a13',roughness:.6}),pg.length),M=new Matrix4();const s=Math.min(1.5,this.sc);pg.forEach((p,i)=>{const q=p.getAttribute('points').trim().split(/\s+/).map(a=>a.split(',').map(Number));M.makeScale(s,s,s);M.setPosition((q[1][0]+q[2][0])/2-cx,.17*s,(q[0][1]+q[1][1])/2-cy);m.setMatrixAt(i,M)});m.castShadow=true;O.add(m)}
  // goli
  const bel=new MeshStandardMaterial({color:'#f5f5f0',roughness:.4}),mr=tex(64,64,c=>{c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=5;c.strokeRect(0,0,64,64)});mr.wrapS=mr.wrapT=RepeatWrapping;
  [...svg.querySelectorAll('rect')].slice(2).filter(e=>e.getAttribute('fill')==='white').forEach(e=>{const w=at(e,'width'),h=at(e,'height'),x=at(e,'x')+w/2-cx,z=at(e,'y')+h/2-cy,nav=h>w,L=Math.max(w,h),H=L>6?2.44:L>4.4?2:L>2.6?1.6:1,Gl=new Group(),d=L>6?1.8:L>2.6?1.2:.7,t=L>4?.12:.08;
   const kos=(a,b,c,X,Y,Z)=>{const m=new Mesh(new BoxGeometry(a,b,c),bel);m.position.set(X,Y,Z);m.castShadow=true;Gl.add(m)};kos(t,H,t,-L/2,H/2,0);kos(t,H,t,L/2,H/2,0);kos(L+t,t,t,0,H,0);kos(L,t*.6,t*.6,0,.04,-d);
   const net=(a,b,X,Y,Z,rx,ry)=>{const mt=mr.clone();mt.repeat.set(a/.24,b/.24);mt.needsUpdate=true;const m=new Mesh(new PlaneGeometry(a,b),new MeshBasicMaterial({map:mt,transparent:true,opacity:.55,side:DoubleSide,depthWrite:false}));m.position.set(X,Y,Z);m.rotation.set(rx,ry,0);Gl.add(m)};
   net(L,H,0,H/2,-d,0,0);net(L,d,0,H,-d/2,Math.PI/2,0);net(d,H,-L/2,H/2,-d/2,0,Math.PI/2);net(d,H,L/2,H/2,-d/2,0,Math.PI/2);
   Gl.position.set(x,0,z);Gl.rotation.y=nav?(x<0?Math.PI/2:-Math.PI/2):(z<0?0:Math.PI);O.add(Gl)});
  // igralci
  const listi=[];this.I=ig.map((g,i)=>{const c=g.querySelector('circle'),b=c.getAttribute('fill'),p=igralec(b,i,listi);p.x=this.D.i[i][0]-cx;p.z=this.D.i[i][1]-cy;const t=g.querySelector('text');
   if(t&&t.textContent.trim()){const n=t.textContent.trim(),s=new Sprite(new SpriteMaterial({map:tex(128,128,q=>{q.fillStyle=b;q.beginPath();q.roundRect?q.roundRect(8,20,112,88,26):q.rect(8,20,112,88);q.fill();q.lineWidth=7;q.strokeStyle='#fff';q.stroke();q.fillStyle=b==='#3b82f6'||b==='#ef4444'?'#fff':'#111827';q.font='bold '+(n.length>2?46:62)+'px Arial,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(n,64,67)}),depthTest:true,fog:false,toneMapped:false}));s.scale.setScalar(.85*this.sc);O.add(s);p.zn=s}return p});
  const sk={};listi.forEach(l=>(sk[l[0]]=sk[l[0]]||[]).push(l));const mt=new MeshStandardMaterial({roughness:.75}),co=new Color();
  this.M=Object.entries(sk).map(([k,l])=>{const m=new InstancedMesh(geo()[k],mt,l.length);m.instanceMatrix.setUsage(DynamicDrawUsage);l.forEach((e,i)=>m.setColorAt(i,co.set(e[2])));m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;O.add(m);return[m,l]});
  // žoge
  const bm=new MeshStandardMaterial({map:tex(512,256,c=>{c.fillStyle='#fafafa';c.fillRect(0,0,512,256);c.fillStyle='#1d2733';for(let r=0;r<4;r++)for(let i=0;i<5;i++){c.beginPath();c.ellipse((i+.5*(r%2)+.25)*102,32+r*64,17/Math.sin((32+r*64)/256*Math.PI),17,0,0,7);c.fill()}}),roughness:.35}),bg=new SphereGeometry(.13,20,14);
  const z0=this.K.z0;this.rb=.13*this.sc;const zoga=(x,z)=>{const m=new Mesh(bg,bm);m.scale.setScalar(this.sc);m.position.set(x,this.rb,z);m.castShadow=true;O.add(m);return m};
  let gl=false;[...svg.querySelectorAll('circle')].filter(c=>!c.closest('[data-ig]')&&!c.hasAttribute('data-anim-zoga')&&c.getAttribute('fill')==='white').forEach(c=>{const x=at(c,'cx'),y=at(c,'cy');if(z0&&!gl&&hyp(x-z0[0],y-z0[1])<1.2*(this.D.k||1)){gl=true;return}zoga(x-cx,y-cy)});
  if(z0){this.z=zoga(z0[0]-cx,z0[1]-cy)}
  this.znova();this.kam=Math.max(this.w,this.h)>44&&z0?1:0;this.yaw=0;this.c=null}
 znova(){this.j=0;this.t=0;this.cak=700;this.vrn=0;this.I.forEach((p,i)=>{p.x=this.D.i[i][0]-this.cx;p.z=this.D.i[i][1]-this.cy;p.brca=9;p.v=0;p.nov=true});if(this.z){this.z.position.x=this.K.z0[0]-this.cx;this.z.position.z=this.K.z0[1]-this.cy}this.nos=this.K.nos;this.krog=0}
 opis(){const S=this.K.S;return !S.length?'Postavitev igralcev':this.vrn?'Vrnitev na začetek':'Korak '+Math.min(this.j+1,S.length)+'/'+S.length+' · '+S[Math.min(this.j,S.length-1)].opis}
 korak(dt,T){const S=this.K.S,I=this.I,cx=this.cx,cy=this.cy,z=this.z,sc=this.sc;let cilji=null,let_=false,s=null;
  if(S.length){
   if(this.cak>0){this.cak-=dt;if(this.cak<=0&&this.j>=S.length){if(!this.vrn){this.vrn=1;this.krog++;this.vt=0;this.vod=I.map(p=>[p.x,p.z]);this.vz=[z.position.x,z.position.z]}}}
   else if(this.vrn){this.vt+=dt;const u=ss(cl(this.vt/1900));cilji=this.K.zac.map((p,i)=>[lerp(this.vod[i][0],p[0]-cx,u),lerp(this.vod[i][1],p[1]-cy,u)]);z.position.x=lerp(this.vz[0],this.K.z0[0]-cx,u);z.position.z=lerp(this.vz[1],this.K.z0[1]-cy,u);let_=true;if(this.vt>=1900){this.vrn=0;this.j=0;this.t=0;this.cak=600;this.nos=this.K.nos}}
   else{s=S[this.j];if(!this.t){this.bz=[z.position.x,z.position.z];this.nos=s.n0;if(s.pod&&s.n0>=0)I[s.n0].brca=-1.2}
    this.t+=dt;const u=ss(cl(this.t/s.cas));cilji=s.od.map(p=>[p[0]-cx,p[1]-cy]);s.gibi.forEach(g=>{cilji[g[0]]=[lerp(g[1],g[3],u)-cx,lerp(g[2],g[4],u)-cy]});
    if(s.pod){const f0=cl((this.t-260)/(s.cas-260)),f=f0*(1.2-.2*f0);let e=[s.pod[0]-cx,s.pod[1]-cy];if(s.n1>=0){const q=s.gibi.find(g=>g[0]===s.n1),p=q?[q[3]-cx,q[4]-cy]:[s.od[s.n1][0]-cx,s.od[s.n1][1]-cy],d=hyp(this.bz[0]-p[0],this.bz[1]-p[1])||1;e=[p[0]+(this.bz[0]-p[0])/d*.5*sc,p[1]+(this.bz[1]-p[1])/d*.5*sc]}
     if(this.t>260){let_=true;const L=hyp(e[0]-this.bz[0],e[1]-this.bz[1]);z.position.x=lerp(this.bz[0],e[0],f);z.position.z=lerp(this.bz[1],e[1],f);z.position.y=this.rb+(L>26?L*.09*4*f*(1-f):0)}}
    else if(s.vodi>=0)this.nos=s.vodi;
    if(this.t>=s.cas){this.j++;this.t=0;this.nos=s.n1;this.cak=this.j>=S.length?1500:230;z.position.y=this.rb;this.konc=s}}
   if(!cilji){const q=this.konc&&!this.vrn&&this.j>0?this.konc:null;cilji=q?q.od.map(p=>[p[0]-cx,p[1]-cy]):this.K.zac.map(p=>[p[0]-cx,p[1]-cy]);if(q)q.gibi.forEach(g=>{cilji[g[0]]=[g[3]-cx,g[4]-cy]})}
  }else cilji=this.D.i.map(p=>[p[0]-cx,p[1]-cy]);
  const d=Math.max(.001,dt/1000);
  I.forEach((p,i)=>{const n=.28*sc,x=cilji[i][0]+Math.sin(T*.7+i*2.1)*n*(i===this.nos?.2:1),y=cilji[i][1]+Math.cos(T*.57+i*1.3)*n*(i===this.nos?.2:1);
   const f=p.nov?1:1-Math.exp(-d*11),ox=p.x,oz=p.z;p.x+=(x-p.x)*f;p.z+=(y-p.z)*f;const vx=(p.x-ox)/d,vz=(p.z-oz)/d,v=p.nov?0:hyp(vx,vz);p.v=lerp(p.v,v,1-Math.exp(-d*12));
   const tz=z?[z.position.x,z.position.z]:[0,0];let a=Math.atan2(tz[0]-p.x,tz[1]-p.z);if(i===this.nos&&!let_&&p.v<1.5&&s&&s.pod)a=Math.atan2(s.pod[0]-cx-p.x,s.pod[1]-cy-p.z);else if(i===this.nos&&!let_&&p.v<1.5)a=p.a;
   const b=p.v>.6?Math.atan2(vx,vz):a,W=q=>((q+3*Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;a+=W(b-a)*cl((p.v-1.4)/1.8);p.a=p.nov?a:p.a+W(a-p.a)*(1-Math.exp(-d*9));p.nov=false;
   const vs=p.v/sc;p.ph+=vs*d*2.15/(.75+cl(vs/7)*.55);if(p.brca<3)p.brca+=d/.22;drza(p,vs,p.brca,1.12*sc);p.G.position.set(p.x,0,p.z);p.G.rotation.y=p.a;p.G.updateMatrixWorld(true);if(p.zn)p.zn.position.set(p.x,2.55*sc,p.z)});
  if(z&&!let_&&this.nos>=0){const p=I[this.nos],r=(.55+.14*Math.sin(p.ph*2)*cl(p.v/3))*sc,f=1-Math.exp(-d*14);z.position.x+=(p.x+Math.sin(p.a)*r-z.position.x)*f;z.position.z+=(p.z+Math.cos(p.a)*r-z.position.z)*f;z.position.y=this.rb}
  if(z){if(this.pz){z.rotation.x+=(z.position.z-this.pz[1])/this.rb;z.rotation.z-=(z.position.x-this.pz[0])/this.rb}this.pz=[z.position.x,z.position.z]}
  this.M.forEach(([m,l])=>{l.forEach((e,i)=>m.setMatrixAt(i,e[1].matrixWorld));m.instanceMatrix.needsUpdate=true})}
 kamera(as,dt){const k=this.kam,vel=k!==1&&Math.max(this.w,this.h)>44,g=k===3?1.35:k===2?(vel?.7:.42):vel?.9:.62,yaw=this.yaw+(k===2?-Math.PI/2:0);let hw=this.w/2+1,hh=this.h/2+1,c=[0,0];
  if(k===1){const o=Math.min(1,15/Math.max(hw,1)),q=Math.min(1,12/hh);const nw=hw*o,nh=hh*q;c=this.z?[cl(this.z.position.x,-(hw-nw),hw-nw),cl(this.z.position.z,-(hh-nh),hh-nh)]:c;hw=nw;hh=nh}
  if(!this.c||dt===0)this.c=c;const f=1-Math.exp(-dt/1000*2.2);this.c=[lerp(this.c[0],c[0],f),lerp(this.c[1],c[1],f)];
  const key=[k,as.toFixed(2),yaw.toFixed(2)].join();cam.aspect=as;cam.fov=as<.8||vel?55:42;cam.updateProjectionMatrix();
  const post=(d,x,z)=>{const G=Math.max(g,Math.cos(g)*d>74?Math.acos(74/d):0);cam.position.set(x+Math.sin(yaw)*Math.cos(G)*d,Math.sin(G)*d,z+Math.cos(yaw)*Math.cos(G)*d);cam.lookAt(x,0,z);cam.updateMatrixWorld()};
  if(key!==this.key){let a=6,b=170;const v=new Vector3(),vrh=2.2*this.sc;for(let i=0;i<18;i++){const m=(a+b)/2;post(m,0,0);let ok=true;for(const x of[-hw,hw])for(const z of[-hh,hh])for(const y of[0,vrh]){v.set(x,y,z).project(cam);if(Math.abs(v.x)>.97||Math.abs(v.y)>.93)ok=false}ok?b=m:a=m}this.dc=b;this.key=key}
  if(!this.ds||dt===0)this.ds=this.dc;this.ds=lerp(this.ds,this.dc,1-Math.exp(-dt/1000*5));post(this.ds,this.c[0],this.c[1]);
  const e=Math.min(60,Math.max(hw,hh)*1.35+4);sun.target.position.set(this.c[0],0,this.c[1]);sun.position.set(this.c[0]-34,42,this.c[1]-20);if(this.e!==e){this.e=e;Object.assign(sun.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:1,far:150});sun.shadow.camera.updateProjectionMatrix()}
  S.fog.near=this.ds+40;S.fog.far=this.ds+230}
 pocisti(){this.konec=true;S.remove(this.O);this.O.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry&&!Object.values(geo()).includes(o.geometry))o.geometry.dispose();if(o.material){o.material.map&&o.material.map.dispose();o.material.dispose()}})}}

const RAZ='rounded-lg border border-slate-600 px-2 py-1 text-xs font-normal hover:border-sky-400',KAM=['Celo polje','Sledi žogi','Za ekipo','Od zgoraj'];
let akt=null;
function zapri(){if(!akt)return;const a=akt;akt=null;cancelAnimationFrame(a.raf);if(a.rec&&a.rec.state!=='inactive'){a.prekini=true;a.rec.stop()}a.v.pocisti();a.el.remove();a.skriti.forEach(e=>e.style.display='');a.gumb.textContent=a.gumb.dataset.ime||'▶ 3D video';a.gumb.setAttribute('aria-pressed','false')}
function odpri(fig,gumb){
 if(akt){const isti=akt.fig===fig;zapri();if(isti)return}
 try{pripravi()}catch(e){gumb.textContent='3D ni na voljo';gumb.title='Ta naprava ali brskalnik ne podpira 3D-prikaza (WebGL).';return}
 const v=new Vaja(fig),el=document.createElement('div'),op=document.createElement('p'),vr=document.createElement('div'),okv=document.createElement('div'),c=R.domElement;
 el.setAttribute('data-vaja3d','');el.className='print:hidden';okv.style.cssText='position:relative;width:100%;border-radius:12px;overflow:hidden;background:#0b1a2e;aspect-ratio:'+(innerWidth<760?(v.kam!==1&&v.w>v.h*1.4?'5/4':'1/1'):'16/10');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;touch-action:pan-y;cursor:grab';c.setAttribute('role','img');c.setAttribute('aria-label','3D prikaz: '+v.naslov);okv.append(c);
 op.className='mt-2 text-xs text-slate-400';op.style.minHeight='1.25rem';vr.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin-top:8px';
 const G=(t,f)=>{const b=document.createElement('button');b.type='button';b.className=RAZ;b.style.minHeight='40px';b.textContent=t;b.onclick=f;vr.append(b);return b};
 const a=akt={fig,gumb,v,el,igra:true,skriti:[fig.querySelector('svg'),fig.querySelector('[data-anim-korak]'),...fig.querySelectorAll('[data-anim-igraj],[data-anim-znova]')].filter(Boolean)};
 const ig=v.K.S.length?G('❚❚ Ustavi',()=>{a.igra=!a.igra;ig.textContent=a.igra?'❚❚ Ustavi':'▶ Predvajaj'}):null;if(ig)G('↺ Znova',()=>{if(a.rec)return;v.znova();a.igra=true;ig.textContent='❚❚ Ustavi'});
 const kb=G('Kamera: '+KAM[v.kam],()=>{do v.kam=(v.kam+1)%4;while(v.kam===1&&!v.z);v.yaw=0;kb.textContent='Kamera: '+KAM[v.kam]});
 const mime=typeof MediaRecorder!=='undefined'&&c.captureStream?['video/mp4;codecs=avc1.640028','video/mp4','video/webm;codecs=vp9','video/webm'].find(m=>MediaRecorder.isTypeSupported(m)):null;
 const rb=mime&&v.K.S.length?G('● Shrani video',()=>a.rec?0:snemaj()):null;G('✕ 2D skica',zapri);
 el.append(okv,op,vr);a.skriti.forEach(e=>e.style.display='none');fig.querySelector('svg').after(el);gumb.textContent='✕ Zapri 3D';gumb.setAttribute('aria-pressed','true');
 let px=null;c.onpointerdown=e=>{px=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(px!==null){v.yaw-=(e.clientX-px)*.008;px=e.clientX}};c.onpointerup=c.onpointercancel=()=>{px=null};
 let W=0,H=0;const mera=()=>{const w=a.rec?1080:okv.clientWidth,h=a.rec?1920:okv.clientHeight;if(!w||(w===W&&h===H))return w>0;W=w;H=h;R.setPixelRatio(a.rec?1:Math.min(devicePixelRatio||1,2));R.setSize(w,h,false);return true};
 let plat,p2;const vrste=(g,t,s,mx)=>{const o=[];let l='';for(const b of t.split(/\s+/)){if(l&&g.measureText(l+' '+b).width>mx){o.push(l);l=b}else l=l?l+' '+b:b}o.push(l);return o};
 function sestavi(){p2.drawImage(c,0,0,1080,1920);p2.textAlign='center';p2.textBaseline='middle';p2.lineJoin='round';const n=(t,y,s)=>{p2.font='800 '+s+'px Inter,Arial,sans-serif';const q=vrste(p2,t,s,900).slice(0,4);q.forEach((l,i)=>{p2.lineWidth=s*.17;p2.strokeStyle='rgba(6,22,38,.88)';p2.strokeText(l,540,y+i*s*1.2);p2.fillStyle='#fff';p2.fillText(l,540,y+i*s*1.2)})};n(v.naslov,200,50);n(v.opis(),1500,44)}
 function snemaj(){plat=document.createElement('canvas');plat.width=1080;plat.height=1920;p2=plat.getContext('2d');const deli=[];a.prekini=false;v.znova();a.igra=true;ig.textContent='❚❚ Ustavi';v.key=null;v.ds=0;let r;try{r=new MediaRecorder(plat.captureStream(30),{mimeType:mime,videoBitsPerSecond:9e6})}catch(e){op.textContent='Snemanje v tem brskalniku ni mogoče.';return}
  a.rec=r;rb.textContent='● Snemam …';r.ondataavailable=e=>e.data.size&&deli.push(e.data);r.onstop=()=>{a.rec=null;v.key=null;v.ds=0;rb.textContent='● Shrani video';if(a.prekini||!deli.length)return;const b=new Blob(deli,{type:mime.split(';')[0]}),ime=v.naslov.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)+(mime.includes('mp4')?'.mp4':'.webm');
   const S0=window.U15Shramba;a.spor=1;if(S0&&S0.prenesi)S0.prenesi(ime,b).then(m=>{op.textContent=/kopiraj/i.test(m)?'Prenos videa ni uspel.':m;setTimeout(()=>{a.spor=0},5000)})};r.start(500)}
 let prej=0,T=0,zad='';const zanka=t=>{if(akt!==a)return;a.raf=requestAnimationFrame(zanka);const dt=prej?Math.min(60,t-prej):16;prej=t;if(!mera())return;if(!a.rec){const b=okv.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight)return}
  if(a.igra){T+=dt/1000;v.korak(dt,T)}v.kamera(W/H,dt);R.render(S,cam);if(a.rec&&a.rec.state==='recording'){sestavi();if(v.krog)a.rec.stop()}
  const o=v.opis();if(!a.spor&&o!==zad){zad=o;op.textContent=o}if(a.spor)zad=''};
 v.korak(1,0);a.raf=requestAnimationFrame(zanka);a.test=(ms)=>{cancelAnimationFrame(a.raf);for(let i=0;i<ms;i+=33){T+=.033;v.korak(33,T);v.kamera(cam.aspect,33)}mera();v.kamera(W/H,0);R.render(S,cam)};
}
window.Vaje3D={odpri,zapri,akt:()=>akt};
