// Realistic parts for the 3D scenes: painted/brick/concrete surfaces, glass, branched trees, apartment blocks, construction.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
let seed = 11; export const reseed = s => { seed = s; };
export const R = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const rr = (a, b) => a + (b - a) * R(), pickOf = a => a[R() * a.length | 0];
export const C = h => new THREE.Color(h);
export const U = { cut: { value: 999 }, cutGlow: { value: 1 }, ring: { value: 999 }, win: { value: 1 }, litP: { value: .55 }, sk0: { value: C('#000') }, sk1: { value: C('#000') }, sk2: { value: C('#000') } };
export const clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), 999);
const V3 = (a, b, c) => new THREE.Vector3(a, b, c), UP = V3(0, 1, 0);
export const NOISE = `float hk(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float nk(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hk(i),hk(i+vec2(1,0)),f.x),mix(hk(i+vec2(0,1)),hk(i+vec2(1,1)),f.x),f.y);}
float fk(vec2 p){return nk(p)*.5+nk(p*2.1+3.)*.27+nk(p*4.3+9.)*.15+nk(p*9.1)*.08;}`;
const VP = `varying vec3 vP;varying vec3 vNw;varying float vInst;`;
const VS = `{vec4 q=vec4(transformed,1.);vec3 nq=objectNormal;vInst=0.;
#ifdef USE_INSTANCING
q=instanceMatrix*q;nq=mat3(instanceMatrix)*nq;vInst=float(gl_InstanceID);
#endif
vP=(modelMatrix*q).xyz;vNw=normalize(mat3(modelMatrix)*nq);}`;
const KIND = {
  plain: '',
  paint: `{vec3 an=abs(vNw);float hz=an.x>an.z?vP.z:vP.x;vec2 w=vec2(hz,vP.y);float g=fk(w*.4+vInst*3.);float st=nk(vec2(hz*4.6+vInst,vP.y*.16));float st2=nk(vec2(hz*13.,vP.y*.3));
 float d=uD*(1.15*smoothstep(.45,.95,st)*smoothstep(.35,.7,g)+.5*smoothstep(.6,1.,st2)*g+.55*smoothstep(.35,.8,g));diffuseColor.rgb*=mix(vec3(1.),vec3(.34,.33,.30),clamp(d,0.,.85));diffuseColor.rgb*=.95+.1*nk(w*7.);}`,
  brick: `{vec3 an=abs(vNw);if(an.y<.6){float hz=an.x>an.z?vP.z:vP.x;vec2 b=vec2(hz/.25,vP.y/.083);b.x+=.5*step(.5,fract(b.y*.5));vec2 f=fract(b),i=floor(b);float m=step(.07,f.x)*step(.16,f.y);float v=hk(i);diffuseColor.rgb*=mix(vec3(.74,.93,1.05),vec3(.72+.5*v,.72+.46*v,.74+.4*v),m);float g=fk(vec2(hz,vP.y)*.5);diffuseColor.rgb*=mix(1.,.5,uD*smoothstep(.4,.75,g));}}`,
  conc: `{vec3 an=abs(vNw);vec2 w=an.y>.6?vP.xz:vec2(an.x>an.z?vP.z:vP.x,vP.y);float g=fk(w*.7);float p=smoothstep(.75,.9,nk(w*14.));float st=nk(vec2(w.x*6.,w.y*.2));diffuseColor.rgb*=(.72+.5*g)*(1.-.12*p)*(1.-uD*.4*smoothstep(.55,.95,st));}`,
  soil: `{vec2 w=vP.xz;float g=fk(w*.5),k=nk(w*9.);diffuseColor.rgb*=.6+.6*g+.18*k;}`
};
export const M = {};
export function mat(n, col, rough = .8, metal = 0, o = {}) {
  const { kind = 'plain', dirt = .35, ...rest } = o, m = new THREE.MeshStandardMaterial({ color: C(col), roughness: rough, metalness: metal, ...rest }), uD = { value: dirt };
  m.clippingPlanes = [clip]; m.clipShadows = true; m.customProgramCacheKey = () => 'k' + kind;
  m.onBeforeCompile = s => {
    s.uniforms.uCut = U.cut; s.uniforms.uG = U.cutGlow; s.uniforms.uD = uD;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VP).replace('#include <project_vertex>', '#include <project_vertex>\n' + VS);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + VP + 'uniform float uCut,uG,uD;' + NOISE).replace('#include <color_fragment>', '#include <color_fragment>\n' + KIND[kind])
      .replace('#include <opaque_fragment>', 'outgoingLight+=uG*vec3(.25,.95,.92)*(1.6*smoothstep(.55,0.,uCut-vP.y)+.25*smoothstep(4.,0.,uCut-vP.y));\n#include <opaque_fragment>');
  };
  M[n] = m; return m;
}
export const paint = (c, dirt = .22) => { const k = `P${c}|${dirt}`; if (!M[k]) mat(k, c, .86, 0, { kind: 'paint', dirt }); return k; };
export const brick = (c, dirt = .3) => { const k = `B${c}|${dirt}`; if (!M[k]) mat(k, c, .92, 0, { kind: 'brick', dirt }); return k; };
/* ---- window interiors ---- */
export function winCanvas(k) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 192; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 192); gr.addColorStop(0, '#ffe9c0'); gr.addColorStop(.35, '#f7c27c'); gr.addColorStop(1, '#a5622c'); g.fillStyle = gr; g.fillRect(0, 0, 256, 192);
  g.fillStyle = 'rgba(90,45,18,.55)'; if (k % 3 == 0) { g.fillRect(150, 110, 70, 82); g.fillRect(140, 96, 20, 96); } if (k % 3 == 1) { g.fillRect(60, 125, 110, 67); g.beginPath(); g.arc(190, 70, 12, 0, 7); g.fill(); } if (k % 3 == 2) { g.fillRect(96, 60, 60, 40); g.fillRect(40, 140, 60, 52); }
  const r = g.createRadialGradient(128, 14, 4, 128, 14, 120); r.addColorStop(0, 'rgba(255,250,225,.95)'); r.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 192);
  const cw = [38, 58, 90, 24, 120, 46, 70, 30][k % 8], tint = [[255, 226, 170], [250, 240, 220], [205, 120, 90], [150, 190, 185], [240, 215, 160], [225, 180, 120], [190, 205, 170], [245, 235, 225]][k % 8];
  for (const s of [0, 1]) for (let i = 0; i < cw; i += 7) { const v = .72 + R() * .28; g.fillStyle = `rgba(${tint[0] * v | 0},${tint[1] * v | 0},${tint[2] * v | 0},.93)`; g.fillRect(s ? 256 - i - 7 : i, 0, 6, 192); }
  return c;
}
export const tex = c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
{
  const c = document.createElement('canvas'); c.width = 1024; c.height = 384; const g = c.getContext('2d'); for (let k = 0; k < 8; k++) g.drawImage(winCanvas(k), (k % 4) * 256, (k / 4 | 0) * 192);
  const atlas = tex(c), m = new THREE.MeshStandardMaterial({ color: '#141d21', roughness: .25 }); m.clippingPlanes = [clip];
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uA: { value: atlas }, uW: U.win, uL: U.litP, s0: U.sk0, s1: U.sk1, s2: U.sk2 });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VP + 'attribute vec2 aw;attribute vec2 uv9;varying vec2 vA,vU;').replace('#include <project_vertex>', '#include <project_vertex>\nvA=aw;vU=uv9;' + VS);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + VP + 'varying vec2 vA,vU;uniform sampler2D uA;uniform float uW,uL;uniform vec3 s0,s1,s2;' + NOISE).replace('#include <opaque_fragment>', `{vec3 t=texture2D(uA,vU).rgb;float id=hk(vec2(vA.x*1.37+vInst*7.13,vA.x*.71));float on=step(id,uL*vA.y*1.6)*smoothstep(id*.8,id*.8+.2,uW);float k=.35+.75*hk(vec2(id*91.,3.));vec3 wt=mix(vec3(1.),vec3(.82,1.,1.25),step(.8,hk(vec2(id*17.,8.))));
 vec3 V=normalize(cameraPosition-vP);vec3 r=reflect(-V,vNw);float f=.05+.95*pow(1.-max(dot(V,vNw),0.),5.);vec3 sk=mix(s0,s1,smoothstep(0.,.3,r.y));sk=mix(sk,s2,smoothstep(.2,.8,r.y));sk=mix(sk*.35,sk,smoothstep(-.02,.12,r.y+.05*nk(vP.xz*.4+vP.y)));
 outgoingLight+=t*dot(s1,vec3(.4))*.16*(1.-on)+sk*(f*1.2+.10)+t*on*k*wt*1.05;}\n#include <opaque_fragment>`);
  }; M.glass = m;
}
/* ---- batching ---- */
let bag = {};
export function inBag(fn) { const o = bag; bag = {}; fn(); const b = bag; bag = o; return merged(b); }
export function add(geo, m) { (bag[m] ??= []).push(geo.index ? geo.toNonIndexed() : geo); }
export function merged(b) { const o = {}; for (const k in b) { o[k] = mergeGeometries(b[k].map(g => { const keep = k === 'glass' ? ['position', 'normal', 'aw', 'uv9'] : ['position', 'normal', 'uv']; for (const n of Object.keys(g.attributes)) if (!keep.includes(n)) g.deleteAttribute(n); return g; })); } return o; }
export function meshes(geos, parent) { const out = []; for (const k in geos) { const m = new THREE.Mesh(geos[k], M[k]); m.castShadow = !['lamp', 'glass', 'gls'].includes(k); m.receiveShadow = true; parent.add(m); out.push(m); } return out; }
let wid = 0;
export function glassGeo(w, h, p = 1) {
  const g = new THREE.PlaneGeometry(w, h), k = R() * 8 | 0, id = wid++, u = new Float32Array(8), a = new Float32Array(8), uv = g.attributes.uv;
  for (let i = 0; i < 4; i++) { u[i * 2] = (k % 4 + .02 + uv.getX(i) * .96) / 4; u[i * 2 + 1] = 1 - ((k / 4 | 0) + 1 - (.02 + uv.getY(i) * .96)) / 2; a[i * 2] = id; a[i * 2 + 1] = p; }
  g.setAttribute('uv9', new THREE.BufferAttribute(u, 2)); g.setAttribute('aw', new THREE.BufferAttribute(a, 2)); return g;
}
export function pole(a, b, r, m, n = 6) { const d = b.clone().sub(a), L = d.length(), g = new THREE.CylinderGeometry(r * .88, r, L, n); g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.normalize())); g.translate(a.x, a.y, a.z); add(g, m); }
export function boxAt(x0, x1, y0, y1, z0, z1, m, ry = 0) { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); if (ry) g.rotateY(ry); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); add(g, m); }

/* ---- trees ---- */
const LV = [[0, 0, 0], [-.5, .5, .12], [0, 1, 0], [.5, .5, .12]];
export function leafGeo(list) { // [x,y,z,size, nx,ny,nz, r,g,b, aspect, dir?]
  const n = list.length, P = new Float32Array(n * 12), N = new Float32Array(n * 12), K = new Float32Array(n * 12), I = new Uint32Array(n * 6), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e = new THREE.Euler(), v = V3(0, 0, 0);
  for (let i = 0; i < n; i++) {
    const l = list[i]; if (l[11]) q.setFromUnitVectors(UP, l[11]).multiply(q2.setFromAxisAngle(UP, R() * 6.28)); else q.setFromEuler(e.set(R() * 6.28, R() * 6.28, R() * 6.28));
    for (let k = 0; k < 4; k++) { v.set(LV[k][0] * l[3] * l[10], LV[k][1] * l[3], LV[k][2] * l[3]).applyQuaternion(q); const j = (i * 4 + k) * 3; P[j] = l[0] + v.x; P[j + 1] = l[1] + v.y; P[j + 2] = l[2] + v.z; N[j] = l[4]; N[j + 1] = l[5]; N[j + 2] = l[6]; K[j] = l[7]; K[j + 1] = l[8]; K[j + 2] = l[9]; }
    const b = i * 4, t = i * 6; I[t] = b; I[t + 1] = b + 1; I[t + 2] = b + 2; I[t + 3] = b; I[t + 4] = b + 2; I[t + 5] = b + 3;
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(K, 3)); g.setIndex(new THREE.BufferAttribute(I, 1)); return g;
}
export const leafMat = new THREE.MeshStandardMaterial({ color: '#fff', roughness: .95, vertexColors: true, side: THREE.DoubleSide });
leafMat.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); };
export const barkMat = new THREE.MeshStandardMaterial({ color: '#5b4a3c', roughness: .95 });
const col = new THREE.Color();
export const lc = (h, s, l) => { col.setHSL(h, s, l); return [col.r, col.g, col.b]; };
const tri = () => R() + R() + R() - 1.5;
export function broadTree({ h = 8, r = 3.4, n = 42000, leaf = .2, hue = .27, sat = .42, lum = .2, flower = 0, trunk = .24, up = .5, bl = 9 }) {
  const bark = [], tips = [], v0 = V3(0, 0, 0);
  const cyl = (a, b, r0, r1) => { const d = b.clone().sub(a), L = d.length(), g = new THREE.CylinderGeometry(r1, r0, L * 1.04, r0 > .08 ? 8 : 4, 1, true); g.translate(0, L / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.normalize())); g.translate(a.x, a.y, a.z); bark.push(g); };
  const go = (p, d, len, rad, lv) => {
    let a = p.clone(); const dir = d.clone(), st = lv ? 2 : 3;
    for (let i = 0; i < st; i++) { dir.add(v0.set(rr(-.16, .16), rr(-.03, .14), rr(-.16, .16))).normalize(); const b = a.clone().addScaledVector(dir, len / st); if (lv <= bl) cyl(a, b, rad * (1 - .25 * i / st), rad * (1 - .25 * (i + 1) / st)); a = b; if (lv >= 2) tips.push([a.clone(), rr(.7, 1)]); }
    if (lv >= 4) return; const k = lv === 0 ? 5 : lv === 1 ? 4 : 3, a0 = R() * 6.28;
    for (let i = 0; i < k; i++) { const an = a0 + i / k * 6.283 + rr(-.4, .4), tilt = lv === 0 ? rr(.55, 1.05) : rr(.45, 1), nd = dir.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(V3(Math.cos(an), 0, Math.sin(an)), Math.sin(tilt)); nd.y += up * .25; go(a, nd.normalize(), len * rr(.62, .82), rad * .58, lv + 1); }
  };
  go(V3(0, -.1, 0), V3(0, 1, 0), h * .36, trunk, 0);
  const c = V3(0, 0, 0); let mx = 0, top = 0; tips.forEach(t => c.add(t[0])); c.multiplyScalar(1 / tips.length); tips.forEach(t => { mx = Math.max(mx, Math.hypot(t[0].x - c.x, t[0].z - c.z)); top = Math.max(top, t[0].y); });
  const k = r / mx, ky = h / top, B = mergeGeometries(bark.map(g => g.toNonIndexed())), p = B.attributes.position;
  const fx = y => 1 + (k - 1) * Math.min(1, Math.max(0, (y - h * .2) / (h * .25))); for (let i = 0; i < p.count; i++) { const f = fx(p.getY(i)); p.setXYZ(i, p.getX(i) * f, p.getY(i) * ky, p.getZ(i) * f); }
  const L = [], cy = c.y * ky, hh = h - cy + .4;
  for (let i = 0; i < n; i++) {
    const [t, w] = tips[i % tips.length], f = fx(t.y), s = .42 * w * (r / 3.4) + .14, ox = tri() * 1.5, oy = tri() * 1.05, oz = tri() * 1.5, x = t.x * f + ox * s, y = t.y * ky + oy * s, z = t.z * f + oz * s;
    const dx = (x - c.x * k) / r, dy = (y - cy) / hh, dz = (z - c.z * k) / r, q = Math.hypot(dx, dy, dz), nx = dx * .55 + ox * .45 + rr(-.35, .35), ny = dy * .55 + oy * .5 + .35 + rr(-.35, .35), nz = dz * .55 + oz * .45 + rr(-.35, .35), m = Math.hypot(nx, ny, nz) || 1;
    const ao = Math.min(1, .25 + .8 * Math.min(1, q) * (.72 + .28 * Math.max(-1, Math.min(1, dy + oy * .5)))); const fl = flower && R() < flower * Math.max(0, dy + .5);
    L.push([x, y, z, leaf * rr(.7, 1.3), nx / m, ny / m, nz / m, ...(fl ? lc(.015 + rr(0, .03), .85, .42 * ao) : lc(hue + rr(-.03, .022), sat * rr(.8, 1.15), lum * ao * rr(.72, 1.35))), .52]);
  }
  return { leaf: leafGeo(L), bark: B, h };
}
export function columnTree({ h = 12, r = 1.15, n = 26000 }) { // debdaru
  const L = []; for (let i = 0; i < n; i++) { const t = Math.pow(R(), .85), y = 1.3 + t * (h - 1.5), rad = r * (1 - Math.pow(t, 2.2)) * (.82 + .25 * Math.sin(y * 5 + i % 7)), a = R() * 6.283, q = Math.pow(R(), .45), x = Math.cos(a), z = Math.sin(a), ao = .3 + .7 * q; L.push([x * rad * q, y, z * rad * q, rr(.2, .36), x * .8 + rr(-.3, .3), .35 + rr(-.3, .3), z * .8 + rr(-.3, .3), ...lc(.28 + rr(-.02, .02), .45, .15 * ao * rr(.8, 1.4)), .3, V3(x * .5, -1, z * .5).normalize()]); }
  return { leaf: leafGeo(L), bark: new THREE.CylinderGeometry(.04, .17, h * .95, 8).translate(0, h * .475, 0), h };
}
export function palmTree({ h = 8, bend = .8, n = 22 }) {
  const bark = [], L = [], at = t => V3(bend * t * t, h * t, 0), seg = (a, d, len, r0, r1, k) => { const g = new THREE.CylinderGeometry(r1, r0, len * 1.02, k); g.translate(0, len / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d)); g.translate(a.x, a.y, a.z); bark.push(g); };
  for (let i = 0; i < 14; i++) { const a = at(i / 14), d = at((i + 1) / 14).sub(a); seg(a, d.clone().normalize(), d.length(), .15 - .003 * i, .13 - .003 * i, 9); }
  const top = at(1), st = 34; for (let f = 0; f < n; f++) {
    const a = f * 2.4 + rr(-.2, .2), len = rr(2.7, 3.5), sd = V3(-Math.sin(a), 0, Math.cos(a)); let p = top.clone(), e = 1.2 - 1.55 * (f / n) + rr(-.1, .1);
    for (let i = 0; i < st; i++) { const d = V3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)), q = p.clone().addScaledVector(d, len / st); e -= .045 + .02 * (i / st); const w = Math.sin(Math.min(1, i / st * 1.05 + .12) * Math.PI) * .85 + .1;
      for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { const dir = sd.clone().multiplyScalar(s).addScaledVector(d, .55).add(V3(0, -.45 + rr(-.1, .1), 0)).normalize(); L.push([p.x + d.x * k * .05, p.y + d.y * k * .05, p.z + d.z * k * .05, w, rr(-.2, .2), .85, rr(-.2, .2), ...lc(.235 + rr(-.015, .02), .5, .17 * rr(.85, 1.25)), .055, dir]); }
      seg(p, d, len / st, .02, .014, 4); p = q; }
  }
  return { leaf: leafGeo(L), bark: mergeGeometries(bark.map(g => g.toNonIndexed())), h };
}
export function bush(r = .6, n = 1400, hue = .27, flower = 0) { const L = []; for (let i = 0; i < n; i++) { const u = rr(-.3, 1), a = R() * 6.283, k = Math.sqrt(Math.max(0, 1 - u * u)), q = Math.pow(R(), .4), nx = Math.cos(a) * k, nz = Math.sin(a) * k, ao = .3 + .7 * q * (.6 + .4 * u); L.push([nx * r * q, r * .35 + u * r * q * .8, nz * r * q, rr(.09, .16), nx + rr(-.4, .4), u + .4 + rr(-.3, .3), nz + rr(-.4, .4), ...(R() < flower ? lc(pickOf([.95, 0, .12]), .8, .42) : lc(hue + rr(-.03, .03), .45, .2 * ao * rr(.8, 1.35))), .5]); } return { leaf: leafGeo(L), bark: null, h: r }; }
export function tuft(n = 7, h = .3, dry = 0) { const L = []; for (let i = 0; i < n; i++) L.push([rr(-.12, .12), 0, rr(-.12, .12), h * rr(.6, 1.3), rr(-.2, .2), 1, rr(-.2, .2), ...lc(.225 - .07 * dry + rr(-.03, .04), .5, .135 * rr(.7, 1.4)), .09, V3(rr(-.6, .6), 1, rr(-.6, .6)).normalize()]); return { leaf: leafGeo(L), bark: null, h }; }
/* things that rise out of the ground as the reveal ring passes */
export const growers = [];
export function plant(scene, t, list, o = {}) { // list: [x,z,scale,y?]
  if (!list.length) return; const ob = new THREE.Object3D(), ms = [];
  for (const [g, m] of [[t.leaf, leafMat], [t.bark, barkMat]]) if (g) { const im = new THREE.InstancedMesh(g, m, list.length); im.castShadow = !o.noShadow; im.receiveShadow = true; im.frustumCulled = false; scene.add(im); ms.push(im); }
  const it = list.map(l => ({ x: l[0], z: l[1], s: l[2] ?? 1, y: l[3] ?? 0, r: R() * 6.28, sy: rr(.92, 1.1), d: Math.hypot(l[0], l[1]) })); it.forEach((_, i) => { const v = rr(.8, 1.18); ms[0].setColorAt(i, col.setRGB(v * rr(.94, 1.08), v, v * rr(.85, 1.05))); });
  growers.push(f => { it.forEach((p, i) => { const e = f(p.d); ob.position.set(p.x, p.y, p.z); ob.rotation.set(0, p.r, 0); ob.scale.set(p.s * e, p.s * p.sy * e, p.s * e); ob.updateMatrix(); ms.forEach(m => m.setMatrixAt(i, ob.matrix)); }); ms.forEach(m => { m.instanceMatrix.needsUpdate = true; }); }); return ms;
}
export function instance(scene, geos, list) { // whole buildings, list: {x,z,ry,sx,sy,sz,tint}
  const ob = new THREE.Object3D(), ms = []; for (const k in geos) { const im = new THREE.InstancedMesh(geos[k], M[k], list.length); im.castShadow = !['lamp', 'glass', 'gls'].includes(k); im.receiveShadow = true; im.frustumCulled = false; if (k !== 'glass') list.forEach((l, i) => im.setColorAt(i, l.tint || col.set('#fff'))); scene.add(im); ms.push(im); }
  growers.push(f => { list.forEach((p, i) => { const e = f(Math.hypot(p.x, p.z), 1); ob.position.set(p.x, 0, p.z); ob.rotation.set(0, p.ry || 0, 0); const on = e > .002 ? 1 : 0; ob.scale.set((p.sx || 1) * on, (p.sy || 1) * e, (p.sz || 1) * on); ob.updateMatrix(); ms.forEach(m => m.setMatrixAt(i, ob.matrix)); }); ms.forEach(m => { m.instanceMatrix.needsUpdate = true; }); }); return ms;
}

/* ---- apartment block ---- */
mat('lamp', '#ffffff', .5, 0, { emissive: C('#ffd9a0'), emissiveIntensity: 6 }); mat('rail', '#191d1f', .5, .5); mat('alu', '#c9ccca', .45, .6); mat('tankB', '#101415', .6); mat('tankW', '#d4d6d2', .7); mat('tankU', '#2f5f86', .65);
mat('conc', '#a39f96', .95, 0, { kind: 'conc', dirt: .5 }); mat('concN', '#b3afa6', .95, 0, { kind: 'conc', dirt: .2 }); mat('steel', '#5d4034', .8, .5); mat('bamboo', '#b4935a', .85); mat('woodF', '#8a6238', .85);
mat('sand', '#c2a679', 1, 0, { kind: 'soil' }); mat('earth', '#6d5440', 1, 0, { kind: 'soil' }); mat('tin', '#8fa0a6', .5, .55, { kind: 'paint', dirt: .5 }); mat('shut', '#8d9794', .55, .4, { kind: 'paint', dirt: .5 });
mat('gls', '#8fb7bd', .12, .1, { transparent: true, opacity: .35 });
export function tower(S) {
  const { w, d, N, fh = 3.1, f0 = 4, x = 0, z = 0, ry = 0, lod = 0, white = '#e6e2d9', dirt = .16, faces, shop = ['f'], lights = null, from = 0, to = N, roof = {}, ac = .25 } = S;
  const H = f0 + fh * N, W0 = paint(white, dirt), Q = (g, a) => { if (a) g.rotateY(a); if (ry) g.rotateY(ry); g.translate(x, 0, z); return g; };
  const bx = (x0, x1, y0, y1, z0, z1, m) => { if (x1 - x0 < .004 || y1 - y0 < .004) return; const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); add(Q(g), m); };
  const cm = (c, f) => { c = typeof c === 'function' ? c(f) : c; return !c ? W0 : M[c] ? c : c.startsWith('brick') ? brick(c.slice(5) || '#a9502f', dirt) : paint(c, dirt); };
  const wpt = (u, y, o) => V3(u, y, o);
  bx(-w / 2 + 1.4, w / 2 - 1.4, from ? f0 + from * fh : .1, f0 + to * fh, -d / 2 + 1.4, d / 2 - 1.4, paint('#8b8680', dirt));
  for (let f = from; f <= to; f++) bx(-w / 2 + .05, w / 2 - .05, f0 + f * fh - .16, f0 + f * fh, -d / 2 + .05, d / 2 - .05, 'conc');
  for (const [nm, W, D, A] of [['f', w, d / 2, 0], ['r', d, w / 2, Math.PI / 2], ['b', w, d / 2, Math.PI], ['l', d, w / 2, -Math.PI / 2]]) {
    const P = (u0, u1, y0, y1, o0, o1, m) => { if (u1 - u0 < .004 || y1 - y0 < .004) return; const g = new THREE.BoxGeometry(u1 - u0, y1 - y0, o1 - o0); g.translate((u0 + u1) / 2 - W / 2, (y0 + y1) / 2, D + (o0 + o1) / 2); add(Q(g, A), m); };
    const G = (u, y, gw, gh, o, p = 1) => { const g = glassGeo(gw, gh, p); g.translate(u - W / 2, y + gh / 2, D + o); add(Q(g, A), 'glass'); };
    const world = (u, y, o) => { const v = wpt(u - W / 2, y, D + o).applyAxisAngle(UP, A + ry); v.x += x; v.z += z; return v; };
    const LP = (u, y, o, i = 1, di = 6) => { if (!lights) return; const v = world(u, y, o); lights.push([v.x, v.y, v.z, i, di, rr(0, .8)]); };
    const sg = faces[nm] || faces[nm === 'r' ? 'l' : nm === 'l' ? 'r' : 'f'] || faces.f, tw = sg.reduce((a, s) => a + s.w, 0); let u = 0;
    for (const s of sg) {
      const u0 = u, u1 = u += s.w / tw * W, uc = (u0 + u1) / 2, sw = u1 - u0, out = s.out || 0;
      for (let f = from; f < to; f++) {
        const y = f0 + f * fh, c = cm(s.c, f), t = (typeof s.t === 'function' ? s.t(f) : s.t) || 'wall';
        if (t === 'wall') P(u0, u1, y, y + fh, -.3, out, c);
        else if (t === 'win' || t === 'small' || t === 'slit') {
          const k = s.n || 1, ww = t === 'small' ? .6 : s.ww || Math.min(1.6, sw / k - .5), wh = t === 'small' ? .5 : t === 'slit' ? 2 : s.wh || 1.45, sy = t === 'small' ? 1.75 : t === 'slit' ? .45 : .95; let p = u0;
          for (let i = 0; i < k; i++) {
            const c0 = u0 + sw * (i + .5) / k, a = c0 - ww / 2, b = c0 + ww / 2, o = out - .16, fr = s.fr || 'alu'; P(p, a, y, y + fh, -.3, out, c); p = b; P(a, b, y, y + sy, -.3, out, c); P(a, b, y + sy + wh, y + fh, -.3, out, c); G(c0, y + sy, ww, wh, out - .17, s.lit ?? 1);
            if (lod < 2) { P(a, a + .05, y + sy, y + sy + wh, o, o + .05, fr); P(b - .05, b, y + sy, y + sy + wh, o, o + .05, fr); P(a, b, y + sy, y + sy + .05, o, o + .05, fr); P(a, b, y + sy + wh - .05, y + sy + wh, o, o + .05, fr); } if (ww > .9) P(c0 - .025, c0 + .025, y + sy, y + sy + wh, o, o + .05, fr);
            if (s.grid && !lod) for (let j = 1; j < 8; j++) P(a, b, y + sy + wh * j / 8 - .008, y + sy + wh * j / 8 + .008, o + .09, o + .1, 'rail');
            if (s.hood !== 0) P(a - .14, b + .14, y + sy + wh + .06, y + sy + wh + .15, out, out + (s.hood || .42), s.hc ? cm(s.hc, f) : W0); if (lod < 2) P(a - .06, b + .06, y + sy - .06, y + sy, out - .1, out + .07, W0);
            if (t === 'win' && R() < ac && lod < 2) { P(b - .02, b + .7, y + .42, y + .95, out + .03, out + .33, 'tankW'); P(b + .1, b + .5, y + .5, y + .88, out + .33, out + .34, 'rail'); }
          }
          P(p, u1, y, y + fh, -.3, out, c);
        } else { // balc (projecting) or rec (recessed)
          const inn = s.in ?? 1.3, z1 = t === 'rec' ? .02 : s.o ?? 1.15, gap = t === 'rec' ? 0 : s.gap ?? .12, c2 = cm(s.c2 || s.c, f), fr = s.fr || 'rail', dw = Math.min(sw - .7, s.dw || 2.4);
          P(u0, u0 + .14, y, y + fh, -inn, out, c); P(u1 - .14, u1, y, y + fh, -inn, out, c); P(u0, u1, y, y + fh, -inn - .1, -inn, c2); P(u0, u1, y + fh - .42, y + fh, -.25, 0, c);
          G(uc, y + .06, dw, 2.28, -inn + .03, 1.15); for (let j = 0; j <= 3; j++) P(uc - dw / 2 + dw * j / 3 - .03, uc - dw / 2 + dw * j / 3 + .03, y, y + 2.36, -inn + .04, -inn + .1, fr); P(uc - dw / 2, uc + dw / 2, y + 2.3, y + 2.36, -inn + .04, -inn + .1, fr);
          P(u0 - gap, u1 + gap, y - .2, y + .06, -inn, z1, s.sc ? cm(s.sc, f) : W0); if (s.can) P(u0 - gap - .25, u1 + gap + .25, y + fh - .62, y + fh - .5, -.2, z1 + s.can, W0);
          const a = u0 + (t === 'rec' ? .14 : 0), b = u1 - (t === 'rec' ? .14 : 0), zr = z1 - .06, rl = s.rail || 'bars', rc = s.rc ? cm(s.rc, f) : c;
          if (rl === 'solid') { P(a, b, y, y + .95, zr - .1, zr, rc); if (t === 'balc') for (const e of [a, b - .1]) P(e, e + .1, y, y + .95, 0, zr, rc); P(a, b, y + .95, y + 1, zr - .13, zr + .03, W0); }
          else {
            P(a, b, y + .98, y + 1.04, zr - .05, zr, 'rail'); P(a, b, y + .12, y + .15, zr - .04, zr - .01, 'rail'); if (rl === 'glass') P(a, b, y + .15, y + .96, zr - .03, zr - .015, 'gls');
            const n = Math.max(2, Math.round((b - a) / (lod > 1 ? 1.2 : lod ? .5 : rl === 'glass' ? .9 : .12))); for (let j = 0; j <= n; j++) { const e = a + (b - a - .025) * j / n; P(e, e + .025, y + .05, y + 1, zr - .05, zr - .02, 'rail'); }
            if (t === 'balc') for (const e of [a, b - .03]) { P(e, e + .03, y + .98, y + 1.04, 0, zr, 'rail'); if (rl === 'glass') P(e, e + .015, y + .15, y + .96, 0, zr, 'gls'); else if (!lod) for (let j = 1; j < z1 / .13; j++) P(e, e + .025, y + .05, y + 1, j * .13, j * .13 + .025, 'rail'); }
          }
          if (!lod) { P(uc - .09, uc + .09, y + fh - .46, y + fh - .42, -inn / 2 - .1, -inn / 2 + .1, 'lamp'); if (R() < .7) LP(uc, y + fh - .8, 0, 1, 5.5); if (S.green && R() < S.green) { const v = world(u0 + .5 + R() * Math.max(0, sw - 1), y + .06, zr - .35); S.pots.push([v.x, v.z, rr(.6, 1), v.y]); } }
          else if (R() < .35) { const e = u0 + .3; P(e, e + rr(.5, 1.1), y + .3, y + 1, zr - .25, zr - .2, paint(pickOf(['#a2463b', '#37658a', '#d8d2c4', '#b98a3a', '#4b7a5a']), 0)); }
        }
        if (s.band !== 0 && t !== 'balc') P(u0, u1, y - .1, y + .08, out, out + (s.bo || .07), s.bc ? cm(s.bc, f) : S.band ? cm(S.band, f) : W0);
      }
      if (s.top && to === N) P(u0, u1, H, H + s.top, -2.2, out, cm(s.c, N - 1));
    }
    if (from) continue; /* street level */
    if (!shop.includes(nm)) { P(0, W, 0, f0, -.4, 0, S.gc ? cm(S.gc, 0) : paint('#c9c2b4', dirt + .2)); continue; }
    const n = Math.max(2, Math.round(W / 4.2)); for (let i = 0; i < n; i++) {
      const a = W * i / n, b = W * (i + 1) / n; P(a, a + .3, 0, f0, -.5, .1, W0); P(b - .3, b, 0, f0, -.5, .1, W0);
      if (R() < (S.shut ?? .25)) { P(a + .3, b - .3, .2, f0 - 1, -.5, -.4, 'shut'); if (!lod) for (let j = 0; j < 22; j++) P(a + .3, b - .3, .25 + j * .125, .28 + j * .125, -.4, -.37, 'shut'); }
      else { G((a + b) / 2, .35, b - a - .6, f0 - 1.35, -.45, 9); for (let j = 0; j <= 3; j++) { const e = a + .3 + (b - a - .65) * j / 3; P(e, e + .05, .3, f0 - 1, -.42, -.36, 'rail'); } LP((a + b) / 2, f0 - 1.2, 1.2, 1.2, 6.5); }
      P(a + .35, b - .35, f0 - .95, f0 - .3, -.3, .06, paint(S.sign || pickOf(['#8e2a22', '#1d5b5c', '#243a5a', '#b98427', '#3c3c3c', '#6b2f52']), .1)); if (!lod) P(a + .8, b - .8, f0 - .68, f0 - .58, .06, .08, 'lamp');
    }
    P(0, W, f0 - .3, f0, -.5, .9, W0); P(0, W, 0, .2, -1, .9, 'conc');
  }
  if (to === N) { /* roof */
    const ph = roof.ph ?? 1, pm = roof.pm ? cm(roof.pm, 0) : W0; bx(-w / 2 - .12, w / 2 + .12, H - .12, H + .14, -d / 2 - .12, d / 2 + .12, W0); bx(-w / 2, w / 2, H, H + ph, d / 2 - .15, d / 2, pm); bx(-w / 2, w / 2, H, H + ph, -d / 2, -d / 2 + .15, pm); bx(-w / 2, -w / 2 + .15, H, H + ph, -d / 2, d / 2, pm); bx(w / 2 - .15, w / 2, H, H + ph, -d / 2, d / 2, pm);
    const sx = roof.sx ?? rr(-.15, .15) * w, sz = roof.sz ?? -d * .18; bx(sx - 2.4, sx + 2.4, H, H + 2.7, sz - 2.2, sz + 2.2, W0); bx(sx - 2.7, sx + 2.7, H + 2.7, H + 2.85, sz - 2.5, sz + 2.5, W0); const tk = roof.tk || pickOf(['tankB', 'tankB', 'tankU', 'tankW']); for (let i = 0; i < 2; i++) { const g = new THREE.CylinderGeometry(.75, .8, 1.5, 18); g.translate(sx - .95 + i * 1.9, H + 3.6, sz); add(Q(g), tk); const g2 = new THREE.CylinderGeometry(.25, .75, .25, 18); g2.translate(sx - .95 + i * 1.9, H + 4.47, sz); add(Q(g2), tk); }
    if (roof.perg) { const [a, b, e, g, py = 3.1] = roof.perg, y = H + py; for (const px of [a + .25, b - .5]) for (const pz of [e + .25, g - .5]) bx(px, px + .25, H, y, pz, pz + .25, W0); bx(a, b, y, y + .28, g - .3, g, W0); bx(a, b, y, y + .28, e, e + .3, W0); bx(a, a + .3, y, y + .28, e, g, W0); bx(b - .3, b, y, y + .28, e, g, W0); for (let k = a + .7; k < b - .3; k += .62) bx(k, k + .13, y + .04, y + .24, e, g, W0); if (lights) lights.push([(a + b) / 2 + x, y - .5, (e + g) / 2 + z, 1.4, 8, .7]); }
    if (lod && R() < .6) for (let i = 0; i < 5; i++) { const g = new THREE.CylinderGeometry(.02, .02, 2.6, 4); g.translate(rr(-w / 2 + .6, w / 2 - .6), H + 1.3, rr(-d / 2 + .6, d / 2 - .6)); add(Q(g), 'steel'); }
  }
  return H;
}
/* ---- one floor of a building site ---- */
export function siteFloor({ w, d, y, fh = 3.1, what, f = 0, nx = 5, nz = 4 }) {
  const bx = boxAt, X = i => -w / 2 + .3 + (w - .6) * i / (nx - 1), Z = j => -d / 2 + .3 + (d - .6) * j / (nz - 1);
  if (what === 'frame') { for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) bx(X(i) - .22, X(i) + .22, y, y + fh - .1, Z(j) - .22, Z(j) + .22, 'concN'); for (let j = 0; j < nz; j++) bx(-w / 2, w / 2, y + fh - .62, y + fh - .1, Z(j) - .14, Z(j) + .14, 'concN'); for (let i = 0; i < nx; i++) bx(X(i) - .14, X(i) + .14, y + fh - .62, y + fh - .1, -d / 2, d / 2, 'concN'); bx(-w / 2 - .2, w / 2 + .2, y + fh - .15, y + fh, -d / 2 - .2, d / 2 + 1.2, 'concN'); }
  if (what === 'brick') {
    const br = brick('#9a5f4a', .25); for (const s of [0, 1]) for (let i = 0; i < nx - 1; i++) { const z0 = s ? d / 2 - .25 : -d / 2, z1 = z0 + .25, a = X(i) + .22, b = X(i + 1) - .22, c = (a + b) / 2, bal = s && i % 2 === 0, ww = bal ? 1.25 : .8, sy = bal ? 0 : .95, hh = bal ? 2.25 : 1.45; bx(a, c - ww, y, y + fh - .62, z0, z1, br); bx(c + ww, b, y, y + fh - .62, z0, z1, br); if (sy) bx(c - ww, c + ww, y, y + sy, z0, z1, br); bx(c - ww, c + ww, y + sy + hh, y + fh - .62, z0, z1, br); bx(c - ww - .15, c + ww + .15, y + sy + hh, y + sy + hh + .16, z0 - .02, z1 + .03, 'concN'); if (bal) bx(a, b, y, y + .9, d / 2 + 1.05, d / 2 + 1.17, br); }
    for (const s of [0, 1]) for (let j = 0; j < nz - 1; j++) { const x0 = s ? w / 2 - .25 : -w / 2, x1 = x0 + .25, a = Z(j) + .22, b = Z(j + 1) - .22, c = (a + b) / 2, ww = .75; bx(x0, x1, y, y + fh - .62, a, c - ww, br); bx(x0, x1, y, y + fh - .62, c + ww, b, br); bx(x0, x1, y, y + .95, c - ww, c + ww, br); bx(x0 - .03, x1 + .03, y + 2.4, y + 2.55, c - ww - .15, c + ww + .15, 'concN'); }
  }
  if (what === 'props') { for (let i = 0; i < nx * 3 - 2; i++) for (let j = 0; j < nz * 3 - 2; j++) { const a = X(i / 3) + rr(-.08, .08), b = Z(j / 3) + rr(-.08, .08); pole(V3(a, y, b), V3(a + rr(-.06, .06), y + fh - .2, b + rr(-.06, .06)), .045, 'bamboo'); } bx(-w / 2 - .5, w / 2 + .5, y + fh - .2, y + fh - .14, -d / 2 - .35, d / 2 + 1.35, 'woodF'); for (const s of [-d / 2 - .35, d / 2 + 1.3]) bx(-w / 2 - .5, w / 2 + .5, y + fh - .2, y + fh + .1, s, s + .05, 'woodF'); for (const s of [-w / 2 - .5, w / 2 + .45]) bx(s, s + .05, y + fh - .2, y + fh + .1, -d / 2 - .35, d / 2 + 1.35, 'woodF'); }
  if (what === 'rebar') for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { for (const a of [-.15, 0, .15]) for (const b of [-.15, 0, .15]) if (a || b) pole(V3(X(i) + a, y, Z(j) + b), V3(X(i) + a * 1.1 + rr(-.04, .04), y + rr(1.25, 1.5), Z(j) + b * 1.1 + rr(-.04, .04)), .016, 'steel'); for (const h of [.2, .5, .8]) bx(X(i) - .17, X(i) + .17, y + h, y + h + .015, Z(j) - .17, Z(j) + .17, 'steel'); }
  if (what === 'scaf') {
    const o = 2.1, po = (a, b, r = .045) => pole(a, b, r * rr(.85, 1.2), 'bamboo');
    const line = (n, fn) => { for (let i = 0; i <= n; i++) { const p = fn(i / n, 0), q = fn(i / n, .9); po(V3(p[0] + rr(-.05, .05), y - .1, p[1]), V3(p[0] + rr(-.05, .05), y + fh + .4, p[1])); if (i % 2 === 0) po(V3(q[0], y - .1, q[1]), V3(q[0] + rr(-.05, .05), y + fh + .2, q[1]), .04); for (const h of [.1, 1.65]) po(V3(p[0], y + h, p[1]), V3(q[0], y + h, q[1]), .032); if (i < n) { const r2 = fn((i + 1) / n, 0); for (const h of [.1, 1.1, 1.65]) po(V3(p[0], y + h + rr(-.05, .05), p[1]), V3(r2[0], y + h + rr(-.05, .05), r2[1]), .038); if ((i + f) % 3 === 0) po(V3(p[0], y, p[1]), V3(r2[0], y + fh, r2[1]), .034); } } };
    line(Math.round(w / 1.5), (t, i) => [-w / 2 - .6 + (w + 1.2) * t, d / 2 + o - i]); line(Math.round(d / 1.5), (t, i) => [-w / 2 - 1.3 + i, -d / 2 - .4 + (d + 1.6) * t]); line(Math.round(d / 1.5), (t, i) => [w / 2 + 1.3 - i, -d / 2 - .4 + (d + 1.6) * t]); bx(-w / 2 - .5, w / 2 + .5, y + 1.7, y + 1.74, d / 2 + o - .8, d / 2 + o - .1, 'woodF');
  }
}
