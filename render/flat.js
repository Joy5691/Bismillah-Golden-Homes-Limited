import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
// Dollhouse view of a 3 bed / 3 toilet / 2 balcony / drawing / dining / kitchen flat. Units: metres. x 0..13.2, z 0..11.4 (about 1,620 sft gross)
let seed=11;const R=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};const rr=(a,b)=>a+(b-a)*R();
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const renderer=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});document.body.appendChild(renderer.domElement);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.outputColorSpace=THREE.LinearSRGBColorSpace;
const scene=new THREE.Scene();const C=h=>new THREE.Color(h);
const tex=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
const wood=tex(512,512,(g,w,h)=>{for(let i=0;i<8;i++){let y=-R()*300;while(y<h){const L=rr(180,320),v=rr(.86,1.08);g.fillStyle=`rgb(${176*v|0},${132*v|0},${92*v|0})`;g.fillRect(i*64,y,63,L-1.5);g.strokeStyle='rgba(90,55,30,.13)';for(let k=0;k<5;k++){g.beginPath();const x=i*64+rr(4,60);g.moveTo(x,y);g.lineTo(x+rr(-3,3),y+L);g.stroke()}y+=L}}});
const tile=tex(256,256,(g,w)=>{g.fillStyle='#e9e6df';g.fillRect(0,0,w,w);g.strokeStyle='#cfcac0';g.lineWidth=2;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,w);g.moveTo(0,i*64);g.lineTo(w,i*64);g.stroke()}});
const mk=(c,r=.8,m=0,o={})=>new THREE.MeshStandardMaterial({color:C(c),roughness:r,metalness:m,...o});
const M={wall:mk('#f1eee7',.9),cut:mk('#106667',.7),slab:mk('#d9d5cc',.9),wood:mk('#fff',.6,0,{map:wood}),tile:mk('#fff',.45,0,{map:tile}),deck:mk('#9a6b48',.8),linen:mk('#f4f1ea',.95),teal:mk('#1b6d6e',.9),teal2:mk('#62b8b7',.9),red:mk('#b22124',.85),oak:mk('#a87b52',.65),dark:mk('#2a2f30',.5),brass:mk('#c9a25f',.35,.8),white:mk('#fafafa',.35),sofa:mk('#d7d2c6',.95),rug:mk('#c9d8d5',1),rug2:mk('#e0c9ba',1),steel:mk('#b9bfc1',.3,.8),glass:mk('#9fc9cc',.1,0,{transparent:true,opacity:.28}),leaf:mk('#7ea45c',.9,0,{side:THREE.DoubleSide}),pot:mk('#b9aa97',.9),lamp:mk('#fff',.5,0,{emissive:C('#ffdca6'),emissiveIntensity:5}),screen:mk('#0a0c0d',.2),black:mk('#15191a',.6)};
const root=new THREE.Group();scene.add(root);const G={walls:new THREE.Group(),base:new THREE.Group(),furn:new THREE.Group(),lines:new THREE.Group()};Object.values(G).forEach(g=>root.add(g));
const items=[];
function B(g,w,h,d,x,y,z,m,r=0){const geo=r?new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)):new THREE.BoxGeometry(w,h,d);const o=new THREE.Mesh(geo,M[m]);o.position.set(x,y+h/2,z);o.castShadow=o.receiveShadow=true;g.add(o);return o}
const T=.15,WH=2.0;
/* floors: [x0,z0,x1,z1,mat] */
const F=[[0,0,4.1,3.9,'wood'],[4.1,0,8.3,3.6,'wood'],[8.3,0,13.2,3.9,'wood'],[0,3.9,2.5,5.7,'tile'],[2.5,3.9,4.1,5.7,'tile'],[4.1,3.6,13.2,11.4,'wood'],[0,5.7,4.1,7.4,'tile'],[0,7.4,4.1,11.4,'tile'],[11.2,3.9,13.2,6,'tile']];
for(const[a,b,c,d,m]of F){const g=new THREE.BoxGeometry(c-a,.1,d-b);const uv=g.attributes.uv;const s=m==='wood'?2.6:2.4;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(c-a)/s,uv.getY(i)*(d-b)/s);const o=new THREE.Mesh(g,M[m]);o.position.set((a+c)/2,.05,(b+d)/2);o.receiveShadow=true;G.base.add(o)}
B(G.base,13.6,.3,11.8,6.6,-.31,5.7,'slab',.05);
// balconies
for(const[a,b,c,d]of[[4.9,11.4,9.6,12.9],[8.9,-1.4,12.6,0]]){B(G.base,c-a,.25,d-b,(a+c)/2,-.2,(b+d)/2,'slab',.03);B(G.base,c-a-.1,.06,d-b-.1,(a+c)/2,.05,(b+d)/2,'deck');const z=d>11?d-.08:b+.08;B(G.walls,c-a,.05,.06,(a+c)/2,1,z,'black');B(G.walls,c-a-.1,.85,.02,(a+c)/2,.12,z,'glass');for(const x of[a+.04,c-.04]){B(G.walls,.06,.05,d-b,x,1,(b+d)/2,'black');B(G.walls,.02,.85,d-b-.1,x,.12,(b+d)/2,'glass')}}
/* walls: [x0,z0,x1,z1, openings [[from,to,type]]] along the long axis */
const ext=.2;const Wl=[[0,0,13.2,0,[[1.2,3,'w'],[5.3,7.1,'w'],[9.6,12,'d']]],[0,11.4,13.2,11.4,[[1.2,2.8,'w'],[5.4,9.1,'d'],[10.4,12.2,'w']]],[0,0,0,11.4,[[1.2,2.7,'w'],[4.5,5.1,'w'],[8.4,10.2,'w']]],[13.2,0,13.2,11.4,[[1.3,2.8,'w'],[4.7,5.3,'w'],[7.4,9.8,'w']]],
[4.1,0,4.1,3.9,[]],[8.3,0,8.3,3.9,[]],[0,3.9,4.1,3.9,[[1.5,2.25,'o'],[3.1,3.9,'o']]],[4.1,3.6,8.3,3.6,[[4.4,5.3,'o']]],[8.3,3.9,13.2,3.9,[[8.6,9.5,'o'],[11.6,12.3,'o']]],[2.5,3.9,2.5,5.7,[]],[0,5.7,4.1,5.7,[]],[4.1,3.9,4.1,5.7,[[4.2,5,'o']]],[0,7.4,4.1,7.4,[[2.9,3.8,'o']]],[4.1,5.7,4.1,11.4,[[6.1,7,'o'],[7.9,10.4,'o']]],[11.2,3.9,11.2,6,[]],[11.2,6,13.2,6,[[11.6,12.4,'x']]]];
const lineSeg=[];
for(const[x0,z0,x1,z1,op]of Wl){const h=Math.abs(z1-z0)<.01;const L=h?x1-x0:z1-z0,o=h?x0:z0;const e=(x0===x1&&(x0===0||x0===13.2))||(z0===z1&&(z0===0||z0===11.4));const t=e?ext:T;let c=o-(e?t/2:0);const end=o+L+(e?t/2:0);const put=(a,b,y,hh,m='wall')=>{if(b-a<.01)return;const s=b-a,q=(a+b)/2;const w=h?B(G.walls,s,hh,m==='glass'?.03:t,q,y,z0,m):B(G.walls,m==='glass'?.03:t,hh,s,x0,y,q,m);if(m==='wall'&&y+hh>WH-.01){const k=h?B(G.walls,s,.025,t,q,y+hh,z0,'cut'):B(G.walls,t,.025,s,x0,y+hh,q,'cut')}};
 for(const[a,b,ty]of op){put(c,a,.1,WH-.1);if(ty==='w'){put(a,b,.1,.75);put(a,b,.85,WH-.95,'glass')}if(ty==='d')put(a,b,.1,WH-.2,'glass');c=b;}
 put(c,end,.1,WH-.1);
 const q=t/2;let s=o;const seg=(a,b)=>{const A=h?[[a,z0-q],[b,z0-q],[b,z0+q],[a,z0+q]]:[[x0-q,a],[x0-q,b],[x0+q,b],[x0+q,a]];for(let i=0;i<4;i++)lineSeg.push([...A[i],...A[(i+1)%4]])};for(const[a,b]of op){seg(s,a);s=b}seg(s,o+L)}
/* furniture helpers: each piece is a group that drops in */
let order=0;const P=(x,z,ry,f)=>{const g=new THREE.Group();g.position.set(x,.1,z);g.rotation.y=ry;G.furn.add(g);f(g);items.push({g,k:order++,y:.1});return g};
const bed=(x,z,ry,c,w=1.7)=>P(x,z,ry,g=>{B(g,w+.16,.3,2.15,0,.05,0,'oak',.04);B(g,w,.24,2.02,0,.32,.02,'linen',.08);B(g,w+.06,.12,1.35,0,.5,.36,c,.06);B(g,w+.3,1.05,.1,0,0,-1.1,'oak',.04);for(const s of[-1,1])B(g,w*.42,.16,.42,s*w*.24,.56,-.72,'linen',.08);for(const s of[-1,1]){B(g,.45,.42,.4,s*(w/2+.34),0,-.85,'oak',.03);B(g,.13,.26,.13,s*(w/2+.34),.42,-.85,'lamp',.05)}});
const chair=(g,x,z,ry,c='oak')=>{const k=new THREE.Group();k.position.set(x,0,z);k.rotation.y=ry;g.add(k);B(k,.44,.06,.44,0,.42,0,c,.02);B(k,.44,.42,.05,0,.5,-.2,c,.02);for(const a of[-1,1])for(const b of[-1,1])B(k,.04,.42,.04,a*.18,0,b*.18,'dark')};
const plant=(x,z,s=1)=>P(x,z,0,g=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.2*s,.15*s,.36*s,16),M.pot);p.position.y=.18*s;p.castShadow=true;g.add(p);const lg=new THREE.PlaneGeometry(.2*s,.42*s);for(let i=0;i<46;i++){const l=new THREE.Mesh(lg,M.leaf);const a=R()*6.28,r=rr(.05,.34)*s;l.position.set(Math.cos(a)*r,rr(.45,1.05)*s,Math.sin(a)*r);l.rotation.set(rr(-.9,.9),-a,rr(-.6,.6));l.castShadow=true;g.add(l)}});
const rug=(x,z,w,d,m)=>P(x,z,0,g=>B(g,w,.025,d,0,0,0,m,.01));
const wc=(x,z,ry)=>P(x,z,ry,g=>{B(g,.42,.38,.5,0,0,.1,'white',.12);B(g,.44,.75,.2,0,0,-.22,'white',.05)});
const basin=(x,z,ry)=>P(x,z,ry,g=>{B(g,.7,.75,.44,0,0,0,'oak',.02);B(g,.5,.12,.34,0,.75,0,'white',.06);B(g,.03,.2,.03,0,.78,-.17,'brass')});
const shower=(x,z,w,d)=>P(x,z,0,g=>{B(g,w,.06,d,0,0,0,'slab',.01);B(g,.02,1.7,d,w/2,0,0,'glass');B(g,.2,.02,.2,-w*.2,1.75,0,'steel')});
// bedrooms
rug(2.1,2.1,3,2.2,'rug');bed(2.1,1.35,0,'teal');P(.42,3.3,0,g=>B(g,.55,1.75,.9,0,0,0,'oak',.02));plant(3.6,.45,.8);
rug(6.2,2.1,2.9,2,'rug2');bed(6.2,1.35,0,'red',1.55);P(7.9,3.0,0,g=>B(g,.55,1.75,1,0,0,0,'oak',.02));P(4.6,2.9,Math.PI/2,g=>{B(g,1,.05,.5,0,.7,0,'oak');B(g,.05,.7,.45,-.45,0,0,'oak');B(g,.05,.7,.45,.45,0,0,'oak');B(g,.5,.32,.03,0,.76,-.12,'screen');chair(g,0,.45,Math.PI,'teal2')});
rug(11.6,2,2.2,2.9,'rug');bed(12.0,2,-Math.PI/2,'teal2');P(8.75,2.6,0,g=>B(g,.55,1.75,1.6,0,0,0,'oak',.02));plant(8.85,.5,.9);
// toilets
wc(.45,4.6,Math.PI/2);basin(1.2,5.4,Math.PI);shower(2,5.15,.8,.9);wc(3.65,5.35,Math.PI);basin(2.85,4.4,Math.PI/2);wc(12.8,4.5,-Math.PI/2);basin(11.55,4.7,Math.PI/2);shower(12.6,5.5,.95,.8);
// kitchen (front left) + utility
P(0,0,0,g=>{B(g,.6,.85,3.6,.42,0,9.45,'white',.02);B(g,.64,.05,3.64,.42,.85,9.45,'dark');B(g,3,.85,.6,1.6,0,11.02,'white',.02);B(g,3.04,.05,.64,1.6,.85,11.02,'dark');B(g,.5,.02,.6,.42,.9,9,'screen');for(const a of[-.12,.12])for(const b of[-.14,.14]){const c=new THREE.Mesh(new THREE.TorusGeometry(.07,.012,8,20).rotateX(Math.PI/2),M.steel);c.position.set(.42+a,.93,9+b);g.add(c)}B(g,.4,.03,.5,1.9,.9,11.02,'steel');B(g,.7,1.75,.65,3.65,0,11,'steel',.03)});
P(1.6,6.55,0,g=>{B(g,.6,.82,.6,-1.1,0,-.45,'white',.04);B(g,1.8,1.6,.35,.4,0,-.62,'oak',.02)});
// dining
P(7.2,6.0,0,g=>{B(g,2.1,.06,1,0,.72,0,'oak',.03);for(const a of[-1,1])for(const b of[-1,1])B(g,.07,.72,.07,a*.92,0,b*.4,'dark');for(const a of[-.62,0,.62]){chair(g,a,.72,Math.PI,'teal');chair(g,a,-.72,0,'teal')}const v=new THREE.Mesh(new THREE.CylinderGeometry(.06,.09,.26,14),M.red);v.position.y=.9;v.castShadow=true;g.add(v)});
// drawing
rug(8.9,9.3,3.6,2.6,'rug');P(8.9,10.55,Math.PI,g=>{B(g,2.5,.4,.95,0,.08,0,'sofa',.1);B(g,2.5,.45,.25,0,.4,-.36,'sofa',.1);for(const s of[-1,1])B(g,.25,.6,.95,s*1.2,.08,0,'sofa',.1);B(g,.42,.36,.14,-.75,.48,-.1,'red',.06);B(g,.42,.36,.14,.7,.48,-.1,'teal',.06)});
P(11,9.2,-Math.PI/2,g=>{B(g,.9,.4,.85,0,.08,0,'teal',.12);B(g,.9,.45,.2,0,.38,-.34,'teal',.09);for(const s of[-1,1])B(g,.16,.52,.85,s*.42,.08,0,'teal',.07)});
P(8.9,9.2,0,g=>{B(g,1.2,.06,.65,0,.36,0,'oak',.03);for(const a of[-1,1])for(const b of[-1,1])B(g,.04,.36,.04,a*.5,0,b*.25,'dark');B(g,.3,.04,.22,-.2,.42,0,'teal2');B(g,.24,.04,.2,-.2,.46,0,'linen')});
P(8.9,7.75,0,g=>{B(g,2.2,.4,.4,0,0,0,'oak',.02);B(g,1.35,.75,.05,0,.55,0,'screen')});
P(12.85,8.6,0,g=>{B(g,.36,1.7,2.2,0,0,0,'oak',.02);for(let i=0;i<14;i++)B(g,.2,rr(.18,.28),.05,-.1,1.7,-.9+i*.075,['red','teal','teal2','linen','dark'][i%5])});
plant(12.7,10.9,1.3);plant(4.6,11,1.1);plant(10.8,6.5,1.1);
// balconies
P(6.2,12.2,.3,g=>chair(g,0,0,0,'oak'));P(7.8,12.2,-.3,g=>chair(g,0,0,0,'oak'));P(7,12.25,0,g=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.04,24),M.oak);t.position.y=.5;t.castShadow=true;g.add(t);B(g,.04,.5,.04,0,0,0,'dark')});plant(9.2,12.4,1);plant(5.25,12.4,.9);plant(9.25,-.8,.9);plant(12.3,-.8,.9);P(10.8,-.75,0,g=>chair(g,0,0,0,'teal2'));
// plan lines
{const p=[];for(const[a,b,c,d]of lineSeg)p.push(a,.02,b,c,.02,d);const n=p.length/6;const shape=[];for(let i=0;i<n;i++){const a=p[i*6],b=p[i*6+2],c=p[i*6+3],d=p[i*6+5];const L=Math.hypot(c-a,d-b);const m=new THREE.Mesh(new THREE.BoxGeometry(L+.03,.012,.03),new THREE.MeshBasicMaterial({color:'#106667'}));m.position.set((a+c)/2,.02,(b+d)/2);m.rotation.y=-Math.atan2(d-b,c-a);G.lines.add(m);shape.push({m,k:i/n})}G.lines.userData.s=shape}
const gnd=new THREE.Mesh(new THREE.PlaneGeometry(200,200).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#fff',roughness:1}));gnd.position.y=-.32;gnd.receiveShadow=true;scene.add(gnd);
root.position.set(-6.6,0,-5.75);
const dome=new THREE.DirectionalLight('#fff',1),sun=new THREE.DirectionalLight('#fff',1);for(const l of[dome,sun]){l.castShadow=true;l.shadow.mapSize.set(2048,2048);const c=l.shadow.camera;c.left=c.bottom=-12;c.right=c.top=12;c.near=1;c.far=80;l.shadow.bias=-.0004;l.shadow.normalBias=.02;scene.add(l,l.target)}
const hemi=new THREE.HemisphereLight('#fff','#e8d8c4',.5);scene.add(hemi);
const cam=new THREE.PerspectiveCamera(24,1,1,200);const fs=new THREE.Scene(),fc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),fq=new THREE.Mesh(new THREE.PlaneGeometry(2,2));fq.frustumCulled=false;fs.add(fq);const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const addM=new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 u;uniform sampler2D t;uniform float w;void main(){gl_FragColor=vec4(min(texture2D(t,u).rgb,vec3(20.))*w,w);}',uniforms:{t:{value:null},w:{value:1}},blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,depthTest:false,depthWrite:false,transparent:true});
const outM=new THREE.ShaderMaterial({vertexShader:vs,depthTest:false,uniforms:{t:{value:null},ex:{value:1},bg:{value:C('#dfeceb')}},fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float ex;uniform vec3 bg;void main(){vec3 c=texture2D(t,u).rgb*ex;c=c/(1.+max(c-.75,0.)*.55);c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),c));gl_FragColor=vec4(c,1.);}`});
let rt={};
window.shot=function({w,h,n=64,az=-32,el=46,dist=40,tx=0,tz=0,ty=0,fov=24,sx=0,sy=0,t=1,bg='#dfeceb',ex=1,q=.96}){
 if(rt.w!==w||rt.h!==h){const o={type:THREE.HalfFloatType};rt={w,h,s:new THREE.WebGLRenderTarget(w,h,o),a:new THREE.WebGLRenderTarget(w,h,{...o,depthBuffer:false})};renderer.setPixelRatio(1);renderer.setSize(w,h,false)}
 // timeline: lines 0-.3, floor .22-.4, walls .3-.6, furniture .5-1
 for(const s of G.lines.userData.s)s.m.visible=t>s.k*.28+.01;
 G.base.visible=t>.2;G.base.position.y=-(1-ss(.2,.36,t))*.5;const ws=ss(.3,.62,t);G.walls.visible=ws>.003;G.walls.scale.y=Math.max(ws,.001);
 const N=items.length;items.forEach((it,i)=>{const k=ss(.5+.38*i/N,.62+.38*i/N,t);it.g.visible=k>.001;it.g.position.y=it.y+(1-k)*3.2;it.g.scale.setScalar(.6+.4*k)});
 const a=az*Math.PI/180,e=el*Math.PI/180;cam.fov=fov;cam.aspect=w/h;cam.position.set(tx+Math.sin(a)*Math.cos(e)*dist,ty+Math.sin(e)*dist,tz+Math.cos(a)*Math.cos(e)*dist);cam.lookAt(tx,ty,tz);
 const bc=C(bg);gnd.material.color.copy(bc);scene.background=bc;
 renderer.setRenderTarget(rt.a);renderer.setClearColor(0,0);renderer.clear();addM.uniforms.w.value=1/n;const sd=new THREE.Vector3(-.62,.72,.32).normalize();
 for(let i=0;i<n;i++){const u1=(i+.5)/n,u2=(i*.61803398875)%1,u3=(i*.7548776662+.3)%1,u4=(i*.569840291+.7)%1;const r=Math.sqrt(u1),p=u2*6.2832,dy=Math.max(.08,Math.sqrt(1-u1));
  dome.color.set('#f2f7fa');dome.intensity=.62*Math.PI/Math.max(dy,.2)*.62;dome.position.set(r*Math.cos(p),dy,r*Math.sin(p)).normalize().multiplyScalar(40);
  sun.color.set('#ffe9c9');sun.intensity=1.9;sun.position.copy(sd).add(new THREE.Vector3(u3-.5,u4-.5,u2-.5).multiplyScalar(.1)).normalize().multiplyScalar(40);hemi.intensity=.55;
  cam.setViewOffset(w,h,-sx*w+u3-.5,-sy*h+u4-.5,w,h);renderer.setRenderTarget(rt.s);renderer.render(scene,cam);addM.uniforms.t.value=rt.s.texture;fq.material=addM;renderer.setRenderTarget(rt.a);renderer.autoClear=false;renderer.render(fs,fc);renderer.autoClear=true}
 outM.uniforms.t.value=rt.a.texture;outM.uniforms.ex.value=ex;fq.material=outM;renderer.setRenderTarget(null);renderer.render(fs,fc);return renderer.domElement.toDataURL('image/jpeg',q)};
