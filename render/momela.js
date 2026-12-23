// Momela Tower, modelled from the company's own artwork.
export const D=16,F0=3.9,FH=3.1,N=9,H=F0+FH*N,ZF=D/2;
export function momela({THREE,bx,box,add,win,lights,edges,root,blob,vine,wins,clip,R,rr}){
const bays=[[-8,3.7],[-2.7,3.3],[5.3,2.9],[9,2.5]];
const zi=ZF-.55;
bx(-11,11,F0,H,-ZF,zi,'white');for(let f=1;f<N;f++){const y=F0+f*FH,q=[[-11,-8],[11,-8],[11,7.45],[-11,7.45],[-11,-8]];for(let i=0;i<4;i++)edges.push(q[i][0],y,q[i][1],q[i+1][0],y,q[i+1][1])}
for(const s of[-1,1])for(let f=0;f<=N;f++)box(.1,.06,D,s*11,F0+f*FH-.06,0,'grey',false);
bx(-11.05,11.05,F0,F0+.3,-ZF-.05,ZF+.05,'off');
const piers=[[-11,-9.85],[-6.15,-4.35],[-1.05,1.6],[3.2,3.85],[6.75,7.75],[10.25,11]];
for(const[p,q]of piers)bx(p,q,F0,H,zi-.1,ZF,'white');
bx(1.6,3.2,F0,H+1,zi-.4,ZF-.45,'dark');
bx(-5.95,-4.55,F0-.2,H+1.4,zi,ZF+.65,'stone');
bx(1.0,1.6,F0,H+1.1,zi,ZF+.45,'white');
for(let f=0;f<N;f++){const y=F0+f*FH;
 bays.forEach(([x,w],b)=>{
  bx(x-w/2-.1,x+w/2+.1,y+2.5,y+FH,zi-.1,ZF,'white');
  bx(x-w/2-.1,x+w/2+.1,y,y+.12,zi-.1,ZF,'off',false);
  const lit=R()<.86;win(w,2.38,x,y+.12,zi+.06,0,lit,rr(0,.8));
  for(let k=0;k<=4;k++)box(.07,2.38,.1,x-w/2+w*k/4,y+.12,zi+.12,'black',false);
  box(w,.08,.1,x,y+2.42,zi+.12,'black',false);box(w,.06,.1,x,y+1.95,zi+.12,'black',false);
  const bw=w+.5,z1=ZF+1.55;bx(x-bw/2,x+bw/2,y-.36,y,ZF-.05,z1,'white');
  bx(x-bw/2+.05,x+bw/2-.05,y+.98,y+1.04,z1-.1,z1-.04,'black');bx(x-bw/2+.05,x+bw/2-.05,y+.1,y+.14,z1-.1,z1-.05,'black',false);
  const n=Math.round(bw/.17);for(let k=0;k<=n;k++)box(.028,.95,.028,x-bw/2+.07+(bw-.14)*k/n,y+.06,z1-.08,'black',false);
  for(const s of[-1,1]){bx(x+s*(bw/2-.08)-.03,x+s*(bw/2-.08)+.03,y+.98,y+1.04,ZF,z1-.05,'black',false);for(let k=0;k<7;k++)box(.028,.95,.028,x+s*(bw/2-.08),y+.06,ZF+.15+k*.2,'black',false)}
  box(.16,.03,.16,x,y+FH-.4,ZF+.7,'lamp',false);
  if(lit||R()<.5)lights.push([x,y+FH-.75,ZF+.75,1,6,rr(0,.8)]);
  if(R()<.8){const px=x+(b%2?-1:1)*(bw/2-.5);box(.42,.4,.42,px,y,z1-.45,'dark',false);blob(px,y+.85,z1-.45,.48,150,.13)}
 });
 for(const s of[-1,1]){const X=s*11;for(const[z,w,l]of[[5.6,1.3,.35],[1.4,1.7,.5],[-2.2,1.1,.25],[-5.6,1.5,.4]]){const lit=R()<l;win(w,1.5,X+s*.14,y+.95,z,s*Math.PI/2,lit,rr(0,.9));
   for(const k of[-.5,0,.5])box(.08,1.5,.06,X+s*.15,y+.95,z+k*w,'black',false);bx(Math.min(X,X+s*.5),Math.max(X,X+s*.5),y+2.55,y+2.65,z-w/2-.15,z+w/2+.15,'white')}}
 for(const x of[-8,-3,3,8]){win(1.8,1.5,x,y+.95,-ZF-.03,Math.PI,R()<.4,rr(0,.9));bx(x-1.1,x+1.1,y+2.55,y+2.65,-ZF-.45,-ZF,'white')}
}
bx(-11.12,-11,F0,H+.6,-.2,3,'grey');bx(11,11.12,F0,H+.6,-.2,3,'grey');
/* roof */
bx(-11.2,11.2,H,H+.25,-ZF-.2,ZF+.2,'white');bx(-10.7,10.7,H+.25,H+.3,-ZF+.3,ZF-.3,'paver',false);
const pr=(a,b,c,d)=>bx(a,b,H+.25,H+1.35,c,d,'white');pr(-11.2,11.2,-ZF-.2,-ZF);pr(-11.2,-11,-ZF,ZF);pr(11,11.2,-ZF,ZF);pr(-11,1.6,ZF-.02,ZF+.18);
const PY=H+3.7;for(const[x,z]of[[-11,ZF+.1],[-11,2.2],[.9,ZF+.1],[.9,2.2]])box(.5,3.5,.5,x,H+.25,z,'white');
bx(-11.4,1.4,PY,PY+.4,ZF-.4,ZF+.6,'white');bx(-11.4,1.4,PY,PY+.4,1.7,2.5,'white');bx(-11.4,-10.6,PY,PY+.4,2.5,ZF-.4,'white');bx(.6,1.4,PY,PY+.4,2.5,ZF-.4,'white');
for(let i=0;i<14;i++)box(.2,.3,5.2,-9.9+i*.76,PY+.05,4.9,'white');
{const s=new THREE.Shape();s.moveTo(3,0);s.lineTo(11.3,0);s.lineTo(11.3,4.1);s.lineTo(3,4.5);s.closePath();for(const[x,r]of[[5.2,1.15],[9,1.15]]){const h=new THREE.Path();h.absarc(x,2.2,r,0,6.2832,true);s.holes.push(h)}
 const g=new THREE.ExtrudeGeometry(s,{depth:.4,bevelEnabled:false,curveSegments:40});g.translate(0,H+.25,ZF-.2);add(g,'white');bx(10.9,11.3,H+.25,H+4.35,2.5,ZF,'white');bx(2.9,3.3,F0+FH*7.6,H+4.7,ZF-.2,ZF+1.7,'white')}
bx(-3,3.6,H+.25,H+3.6,-6.6,-1.6,'white');bx(-4,4.6,H+3.6,H+3.9,-7.6,-.6,'white');bx(-2,2.6,H+3.9,H+5.3,-6,-2.2,'off');box(1.1,2.2,.1,.4,H+.3,-1.56,'wood');
for(const x of[-2,2.6])lights.push([x,H+2.8,-1,1.6,8,.7]);
for(const[x,z]of[[-8,-1],[-6.4,-4.8],[7.4,-3.4]]){const g=new THREE.ConeGeometry(1.5,.6,16);g.translate(x,H+2.9,z);add(g,'red');box(.08,2.6,.08,x,H+.3,z,'white',false);box(1,.08,1,x,H+1,z,'wood',false);lights.push([x,H+2.2,z,1.2,7,.75])}
for(const[x,z]of[[-9.5,-6.4],[-5,.4],[6,.6],[9.4,-.4],[9.6,-6],[4.8,-6.4]]){const g=new THREE.CylinderGeometry(.6,.45,.7,14);g.translate(x,H+.65,z);add(g,'wood',false);for(let k=0;k<5;k++)blob(x,H+1.3+k*.42,z,.85-k*.16,70,.13)}
lights.push([-8,PY-.5,5,1.6,8,.6],[-2,PY-.5,5,1.6,8,.65],[7,H+3,5.5,1.6,8,.7]);
/* ground floor */
bx(-10.6,10.6,.35,F0,-ZF+.4,4.2,'dark');bx(-11.2,11.2,0,.35,-ZF-.4,ZF+1.4,'conc');
for(const x of[-10.6,-5.3,1.2,3.6,7.2,10.6])box(.6,F0-.35,.6,x,.35,ZF-.5,'white');
for(let x=-10.2;x<-5.9;x+=.28)box(.1,F0-.7,.22,x,.35,ZF-.2,'wood',false);
for(let x=7.6;x<10.4;x+=.28)box(.1,F0-.7,.22,x,.35,ZF-.2,'wood',false);
win(5.6,3,-2,.4,4.3,0,true,.05);win(2.9,3,5.4,.4,4.3,0,true,.1);for(const x of[-4.8,-3.4,-2,-.6,.8,4,5.4,6.8])box(.08,3,.1,x,.4,4.36,'black',false);
bx(-6,7.4,F0-.45,F0-.1,ZF-.6,ZF+3.4,'white');bx(-5.9,7.3,F0-.5,F0-.45,ZF-.5,ZF+3.3,'wood',false);
for(const x of[-4,-1,2,5]){box(.2,.04,.2,x,F0-.55,ZF+1.4,'lamp',false);lights.push([x,F0-.9,ZF+1.4,1.3,7,.05]);lights.push([x,F0-1.2,ZF-2,1.4,7,.02])}
{const c=document.createElement('canvas');c.width=1024;c.height=300;const g=c.getContext('2d');g.fillStyle='#17110d';g.fillRect(0,0,1024,300);g.fillStyle='#ffe2b4';g.font='700 128px Bahnschrift, Arial Narrow, Arial';g.textAlign='center';g.fillText('BISMILLAH',512,150);g.font='500 62px Bahnschrift, Arial';g.fillText('GOLDEN HOMES',512,235);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 const m=new THREE.MeshStandardMaterial({color:'#201812',emissive:'#fff',emissiveMap:t,emissiveIntensity:0});m.clippingPlanes=[clip];const me=new THREE.Mesh(new THREE.PlaneGeometry(4.1,1.2),m);me.position.set(-8.05,2.3,ZF+.2);root.add(me);wins.push({m,lit:true,thr:.0,k:1.2});bx(-10.2,-5.9,1.6,3,ZF+.02,ZF+.15,'black')}
for(let i=0;i<3;i++)bx(-5.4,7,0,.35-i*.11,ZF+1.4+i*.4,ZF+1.8+i*.4,'conc',i==0);
vine(-11,PY+.3,ZF+.5,6.4,900,.75);vine(.9,PY+.3,ZF+.6,4.4,520,.6);vine(3.1,H+4.6,ZF+1.2,5,620,.6);vine(11,H+4.2,ZF+.35,4.6,520,.5);vine(-10.4,F0+FH*6.9,ZF+.35,5.4,600,.6);
}
