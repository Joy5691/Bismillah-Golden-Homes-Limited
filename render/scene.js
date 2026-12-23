// Scenes: window.SC = momela | rose | famous | apon | twin | view | tower | garden | palace | build | land
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { R, rr, pickOf, C, U, clip, M, mat, paint, brick, NOISE, add, inBag, meshes, glassGeo, pole, boxAt, leafGeo, leafMat, lc, broadTree, columnTree, palmTree, bush, tuft, growers, plant, instance, tower, siteFloor, reseed } from './kit.js';
import { momela, H as MH, F0, FH, N as MN } from './momela.js';
import { SPECS } from './specs.js';
const SC = window.SC || 'momela', Q = window.QUAL || 1;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
const V = (a, b, c) => new THREE.Vector3(a, b, c);
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
document.body.appendChild(renderer.domElement);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.localClippingEnabled = true; renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
const scene = new THREE.Scene(), root = new THREE.Group(), site = new THREE.Group(), farG = new THREE.Group(); scene.add(root, site, farG);
const lights = [], wins = [], edges = [], pots = [];
/* names used by the Momela model */
mat('white', '#e9e6df', .78, 0, { kind: 'paint', dirt: .12 }); mat('off', '#cfccc4', .8, 0, { kind: 'paint', dirt: .2 }); mat('grey', '#6d7172', .85); mat('dark', '#2b3032', .7); mat('black', '#0c0f10', .45, .4); mat('wood', '#7a4a2c', .7); mat('paver', '#9a7860', .9, 0, { kind: 'soil' }); mat('red', '#b22124', .5);
{ const c = document.createElement('canvas'); c.width = 128; c.height = 512; const g = c.getContext('2d'); for (let y = 0; y < 512; y += 12) for (let x = 0; x < 160; x += 32) { const v = 150 + R() * 70 | 0; g.fillStyle = `rgb(${v},${v - 3},${v - 9})`; g.fillRect(x + (y / 12 % 2) * -16, y, 31, 11); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; mat('stone', '#b9b5ab', .95, 0, { map: t }); }
const leafPos = [];
function blob(cx, cy, cz, r, n, s = .22, flat = 1) { n *= 1.7; for (let i = 0; i < n; i++) { const u = rr(-1, 1), a = R() * 6.283, k = Math.sqrt(1 - u * u), q = Math.pow(rr(.3, 1), .5), nx = k * Math.cos(a), nz = k * Math.sin(a), ao = .3 + .7 * q * (.65 + .35 * u); leafPos.push([cx + nx * r * q, cy + u * r * q * flat, cz + nz * r * q, s * rr(.7, 1.35), nx * .7 + rr(-.3, .3), u * .7 + .3 + rr(-.3, .3), nz * .7 + rr(-.3, .3), ...lc(.27 + rr(-.03, .03), .45, .2 * ao * rr(.75, 1.4)), .52]); } }
function vine(x, y, z, len, n, w = .5) { n *= 1.5; for (let i = 0; i < n; i++) { const t = Math.pow(R(), 1.3), k = (1 - .6 * t); leafPos.push([x + rr(-w, w) * k, y - len * t + rr(-.1, .2), z + rr(-.22, .3), rr(.13, .26), rr(-.4, .4), .3 + rr(-.2, .3), .8, ...lc(.29 + rr(-.03, .02), .45, .17 * rr(.7, 1.5)), .5, V(rr(-.3, .3), -1, rr(.1, .5)).normalize()]); } }
function edgeBox(geo) { const e = new THREE.EdgesGeometry(geo, 30).attributes.position.array; for (let i = 0; i < e.length; i++) edges.push(e[i]); }
function addE(geo, m, edge = true) { if (edge) edgeBox(geo); add(geo, m); }
function box(w, h, d, x, y, z, m, edge = true) { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y + h / 2, z); if (m === 'stone') { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i), uv.getY(i) * h / 4); } addE(g, m, edge); }
const bx = (x0, x1, y0, y1, z0, z1, m, e = true) => box(x1 - x0, y1 - y0, z1 - z0, (x0 + x1) / 2, y0, (z0 + z1) / 2, m, e);
function win(w, h, x, y, z, ry, lit) { const g = glassGeo(w, h, lit ? 1.15 : 0); g.rotateY(ry); g.translate(x, y + h / 2, z); add(g, 'glass'); const g2 = new THREE.PlaneGeometry(w, h); g2.rotateY(ry); g2.translate(x, y + h / 2, z); edgeBox(g2); }

/* ---------------- subject ---------------- */
let H = MH, TOP = MH, build = null, landU = null;
const spec = SPECS[SC];
if (SC === 'momela') {
  meshes(inBag(() => { momela({ THREE, bx, box, add: addE, win, lights, edges, root, blob, vine, wins, clip, R, rr });
    bx(-17, -12, 0, 1.5, 12.6, 12.9, 'white'); bx(12, 17, 0, 1.5, 12.6, 12.9, 'white'); bx(-17.2, -16.9, 0, 1.5, -12, 12.9, 'white'); bx(16.9, 17.2, 0, 1.5, -12, 12.9, 'white'); bx(-17.2, 17.2, 0, 1.5, -12.3, -12, 'white'); for (const [a, b] of [[-12, -6.6], [7.8, 12]]) { bx(a, b, 0, .6, 11.6, 12.9, 'conc'); for (let x = a + .5; x < b; x += .75) blob(x, .85, 12.2, .55, 110, .13, .8); } for (const s of [-1, 1]) for (let z = -10; z < 11; z += 1.1) blob(s * 15.6, .5, z, .65, 80, .16, .8); }), root);
} else if (spec && SC !== 'concept') {
  const pz = 12.2 - spec.d / 2 - 1.4; spec.pots = pots; meshes(inBag(() => { H = tower({ ...spec, z: pz, lights, shop: ['f'] }); if (spec.second && !window.SOLO) { const s = { ...spec, roof: {}, ...spec.second }; tower({ ...s, lights: null, shop: [] }); }
    if (spec.roof?.roofTrees) for (const [x, z] of [[-11, pz + 9], [-4.4, pz + 9.8], [4.4, pz + 9.8], [11, pz + 9], [-11, pz - 4], [11, pz - 6]]) blob(x, H + 2.6, z, 1.15, 700, .2, 1.5);
    for (const s of [-1, 1]) { const x = s * (spec.w / 2 + 4); boxAt(Math.min(x, x + s * .25), Math.max(x, x + s * .25), 0, 1.9, -13, 11, M.white ? 'white' : 'conc'); for (let z = -12; z < 10.5; z += 1.2) blob(x - s * .9, .55, z, .62, 90, .15, .8); } }), root); TOP = H;
  if (pots.length) plant(root, bush(.5, 700, .27, .06), pots.map(p => [p[0], p[1], p[2], p[3] + .3]));
}
if (pots.length) meshes(inBag(() => pots.forEach(p => { const g = new THREE.CylinderGeometry(.22, .16, .36, 10); g.translate(p[0], p[3] + .18, p[1]); add(g, 'P#9c5a3c|0'); paint('#9c5a3c', 0); })), root);

/* ---------------- construction site ---------------- */
if (SC === 'build') {
  const S = SPECS.concept, fh = 3.1, N = S.N, w = S.w, d = S.d; H = S.f0 + fh * N; TOP = H; S.pots = pots;
  const G = () => { const g = new THREE.Group(); root.add(g); return g; }, mk = fn => { const g = G(); meshes(inBag(fn), g); return g; };
  const fr = [], br = [], pr = [], rb = [], sc = [], fi = [];
  for (let f = 0; f <= N; f++) { const y = f * fh, o = { w, d, y, fh, f }; fr.push(mk(() => siteFloor({ ...o, what: 'frame' }))); if (f) br.push(mk(() => siteFloor({ ...o, what: 'brick' }))); else br.push(G()); pr.push(mk(() => siteFloor({ ...o, what: 'props' }))); rb.push(mk(() => siteFloor({ ...o, what: 'rebar' }))); sc.push(mk(() => siteFloor({ ...o, what: 'scaf' }))); }
  rb.push(mk(() => siteFloor({ w, d, y: (N + 1) * fh, fh, f: 0, what: 'rebar' })));
  const fl = []; for (let f = 0; f < N; f++) { const L0 = []; fi.push(mk(() => tower({ ...S, from: f, to: f + 1, lights: L0 }))); fl.push(L0); lights.push(...L0.map(l => [...l.slice(0, 5), .2 + .6 * l[5]])); }
  /* crane */
  const crane = mk(() => { const Y = paint('#d9a51f', .15), x = 14.2, z = -9, b = .75, Ht = 41; for (const a of [-b, b]) for (const c of [-b, b]) pole(V(x + a, 0, z + c), V(x + a, Ht, z + c), .09, Y); for (let y = 0; y < Ht; y += 1.5) for (const s of [-1, 1]) { pole(V(x - b, y, z + s * b), V(x + b, y + 1.5, z + s * b), .045, Y); pole(V(x + s * b, y, z - b), V(x + s * b, y + 1.5, z + b), .045, Y); pole(V(x - b, y, z + s * b), V(x + b, y, z + s * b), .04, Y); } boxAt(x - 1.6, x + 1.6, 0, .9, z - 1.6, z + 1.6, 'concN'); });
  const jib = new THREE.Group(); jib.position.set(14.2, 41, -9); root.add(jib); meshes(inBag(() => { const Y = paint('#d9a51f', .15); boxAt(-1, 1, 0, .5, -1, 1, Y); boxAt(.9, 2.3, -.3, 1.9, -.8, .8, paint('#e8e6e0', .1)); pole(V(0, .5, 0), V(0, 6.2, 0), .16, Y); for (const [a, b, n] of [[0, 32, 22], [0, -11, 8]]) { for (const s of [-.6, .6]) pole(V(a, .5, s), V(b, .5, s), .075, Y); pole(V(a, 1.7, 0), V(b, 1.7, 0), .08, Y); for (let i = 0; i < n; i++) { const p = a + (b - a) * i / n, q = a + (b - a) * (i + 1) / n, m = (p + q) / 2; for (const s of [-.6, .6]) { pole(V(p, .5, s), V(m, 1.7, 0), .035, Y); pole(V(m, 1.7, 0), V(q, .5, s), .035, Y); } pole(V(p, .5, -.6), V(p, .5, .6), .03, Y); } } pole(V(0, 6.2, 0), V(22, 1.7, 0), .035, 'rail'); pole(V(0, 6.2, 0), V(-10, 1.7, 0), .035, 'rail'); boxAt(-11, -8.4, -1.6, .6, -.7, .7, 'concN'); }), jib);
  const hook = new THREE.Group(); jib.add(hook); meshes(inBag(() => { for (const s of [-.15, .15]) pole(V(s, 0, 0), V(s, 1, 0), .02, 'rail'); }), hook); const load = new THREE.Group(); jib.add(load); meshes(inBag(() => { for (let i = 0; i < 9; i++) pole(V(-3, -.2 + (i % 3) * .07, (i / 3 | 0) * .09), V(3, -.2 + (i % 3) * .07, (i / 3 | 0) * .09), .035, 'steel'); pole(V(0, .9, 0), V(-2, 0, .1), .015, 'rail'); pole(V(0, .9, 0), V(2, 0, .1), .015, 'rail'); boxAt(-.15, .15, .8, 1.15, -.1, .1, paint('#d9a51f', 0)); }), load);
  /* yard */
  const yard = mk(() => {
    for (let x = -17; x < 17; x += 1.02) { if (x > 5 && x < 10.5) continue; const g = new THREE.BoxGeometry(1, 2.3, .04); for (const k of [0]) { g.translate(x + .5, 1.2, 13.6 + rr(-.02, .02)); } add(g, 'tin'); } for (let z = -12; z < 13.4; z += 1.02) for (const s of [-17, 17]) { const g = new THREE.BoxGeometry(.04, 2.3, 1); g.translate(s, 1.2, z + .5); add(g, 'tin'); } for (let x = -17; x <= 17; x += 3.4) pole(V(x, 0, 13.5), V(x, 2.7, 13.5), .05, 'bamboo');
    for (const [x, z, r, h, m] of [[-13.6, 10.4, 2.3, 1.35, 'sand'], [-13.8, 4.8, 1.9, 1.1, 'earth'], [13.2, 10.6, 1.8, 1, 'conc']]) { const g = new THREE.ConeGeometry(r, h, 40, 8); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setXYZ(i, p.getX(i) * rr(.94, 1.07), y + rr(-.05, .05), p.getZ(i) * rr(.94, 1.07)); } g.computeVertexNormals(); g.translate(x, h / 2 - .05, z); add(g, m); }
    const br2 = brick('#9a5f4a', .1); for (const [x, z, a, b, c] of [[-9.2, 11.6, 2.4, 1.2, 1.1], [-6.2, 11.7, 2, 1.3, 1], [13.8, 6.4, 1.2, 2.6, 1.2]]) { boxAt(x - a / 2, x + a / 2, 0, b, z - c / 2, z + c / 2, br2); boxAt(x - a / 2 + .3, x + a / 2 - .2, b, b + .25, z - c / 2 + .1, z + c / 2 - .1, br2); }
    for (let i = 0; i < 26; i++) pole(V(-4.5 + rr(-.1, .1), .1 + (i % 4) * .05, 12.1 + (i / 4 | 0) * .06), V(3.6 + rr(-.1, .1), .1 + (i % 4) * .05, 12.1 + (i / 4 | 0) * .06), .02, 'steel'); for (let i = 0; i < 24; i++) boxAt(11.4 + (i % 4) * .62, 11.95 + (i % 4) * .62, .16 * (i / 8 | 0), .16 * (i / 8 | 0) + .15, 1.2 + (i % 8 / 4 | 0) * .4, 1.56 + (i % 8 / 4 | 0) * .4, paint('#c9c3b2', .1));
    { const g = new THREE.SphereGeometry(.62, 20, 14); g.scale(1, 1.15, 1); g.rotateZ(.6); g.translate(7.6, 1.35, 10.2); add(g, paint('#7d6a55', .5)); boxAt(7, 8.3, .35, .75, 9.8, 10.6, 'steel'); for (const s of [-.5, .5]) { const w2 = new THREE.CylinderGeometry(.32, .32, .12, 16); w2.rotateX(Math.PI / 2); w2.translate(7.6, .32, 10.2 + s); add(w2, 'rail'); } }
  });
  const done = mk(() => { for (const [a, b] of [[-12.5, -6.6], [7.8, 12.5]]) { boxAt(a, b, 0, .55, 11.3, 12.7, 'conc'); for (let x = a + .5; x < b; x += .75) blob(x, .8, 12, .55, 120, .13, .8); } boxAt(-17, -12.6, 0, 1.5, 12.6, 12.85, 'white'); boxAt(12.6, 17, 0, 1.5, 12.6, 12.85, 'white'); for (const s of [-1, 1]) { boxAt(s * 17 - .12, s * 17 + .12, 0, 1.5, -12, 12.8, 'white'); for (let z = -10; z < 11; z += 1.1) blob(s * 15.6, .5, z, .65, 80, .16, .8); } }); const dl = leafPos.splice(0); if (dl.length) { const m = new THREE.Mesh(leafGeo(dl), leafMat); m.castShadow = m.receiveShadow = true; done.add(m); }
  const pg0 = pots.length ? (() => { const g = G(); const b = bush(.5, 700, .27, .06); plant(g, b, pots.map(p => [p[0], p[1], p[2], p[3] + .3])); return g; })() : null;
  build = p => { const L = p * (N + 7.2); let top = 0;
    for (let f = 0; f <= N; f++) { const on = L > f + .45, last = f === N; const fin = f >= 1 && L > f + 5.2; fr[f].visible = on && !last && !(fin); if (on && f < N) top = f + 1; br[f].visible = f < N && f > 0 && L > f + 2.4 && !fin; { const gr = (g, k) => { k = Math.max(.02, ss(0, 1, k)); g.scale.y = k; g.position.y = f * fh * (1 - k); }; gr(fr[f], (L - f - .45) / .5); gr(br[f], (L - f - 2.4) / 1.3); gr(sc[f], Math.min((L - f - 1.4) / .7, (f + 6.1 - L) / .6)); } pr[f].visible = f < N && L > f && L < f + 2.1; sc[f].visible = f < N && L > f + 1.4 && L < f + 6.1; rb[f].visible = false; }
    fi.forEach((g, f) => { g.visible = L > f + 1 + 5.2 - (f === N - 1 ? .0 : 0); }); if (L >= N + 5.2 - .01) fr[0].visible = true; const fl0 = fi.every(g => g.visible); fr[0].visible = !fi[0].visible && L > .45; if (fi[0].visible) fr[0].visible = false;
    rb.forEach(g => { g.visible = false; }); rb[0].visible = L <= .45; if (top > 0 && top <= N && L < N + .4) rb[top].visible = true;
    const clean = L > N + 5.9; yard.visible = !clean; done.visible = clean; crane.visible = jib.visible = L < N + 5; if (pg0) pg0.visible = fl0; jib.rotation.y = -2.2 + p * 5.2; const hx = 15 + 5 * Math.sin(p * 9), hy = -(41 - Math.max(4, top * fh + 5 + 3 * Math.sin(p * 14))); hook.position.set(hx, hy + 1.1, 0); hook.scale.y = -hy - .6; load.position.set(hx, hy, 0); gU.uSoil.value = clean ? 0 : 1; return top; };
}

/* ---------------- irregular land plot ---------------- */
const POLY = [[-19, -10.5], [-6, -15], [13.5, -12.8], [18.8, 1.2], [9.4, 5.4], [11, 12.4], [-4, 14.2], [-16.4, 10.6]];
if (SC === 'land') {
  H = TOP = 2; const cut = (p, a, b) => { const A = [], B = [], s = q => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]); for (let i = 0; i < p.length; i++) { const u = p[i], v = p[(i + 1) % p.length], su = s(u), sv = s(v); (su >= 0 ? A : B).push(u); if (su * sv < 0) { const t = su / (su - sv), m = [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t]; A.push(m); B.push(m); } } return [A, B]; };
  const [le, ri] = cut(POLY, [-2.4, -20], [.8, 20]), [a1, a2] = cut(le, [-30, -2.2], [10, -1]), [b1, b2] = cut(ri, [-10, -3.8], [30, -1.6]), [c1, c2] = cut(a1, [-11.6, -20], [-9.6, 20]), [d1, d2] = cut(a2, [-10.2, -20], [-11.4, 20]), [e1, e2] = cut(b2, [9, -20], [7.6, 20]); const parcels = [c1, c2, d1, d2, e1, e2, b1].filter(p => p.length > 2);
  const cen = p => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length]; let hot = parcels[0], bd = 99; for (const p of parcels) { const c = cen(p), q = Math.hypot(c[0] - 4.6, c[1] + 7); if (q < bd) { bd = q; hot = p; } }
  const inP = (x, z, p = POLY) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  const g1 = [], g2 = [], g3 = []; const hs = (x, z) => { const s = Math.sin(x * .35 + 1.3) * Math.cos(z * .31) + .6 * Math.sin(x * .9 - z * .7); return s; };
  for (let i = 0; i < 46000; i++) { const x = rr(-46, 46), z = rr(-40, 16.6), i2 = inP(x, z), s = hs(x, z) + rr(-.5, .5); if (x < -23.4 && x > -41 && z < -14 && z > -32) continue; if (i2) { if (s > -.1) g1.push([x, z, rr(.5, .95)]); } else (s > .3 ? g2 : g3).push([x, z, rr(.8, 1.5)]); }
  plant(site, tuft(9, .26, .7), g1, { noShadow: 1 }); plant(site, tuft(9, .42), g2, { noShadow: 1 }); plant(site, tuft(8, .34, .4), g3, { noShadow: 1 });
  const bs = []; for (let i = 0; i < 150; i++) { const x = rr(-44, 44), z = rr(-38, 12); if (!inP(x, z) && !POLY.some(p => Math.hypot(p[0] - x, p[1] - z) < 2) && !(x < -22 && x > -42 && z < -12 && z > -33) && Math.abs(x) + Math.abs(z) > 26) bs.push([x, z, rr(.8, 2)]); } plant(site, bush(.7, 1500, .26), bs);
  meshes(inBag(() => {
    POLY.forEach(([x, z]) => { boxAt(x - .14, x + .14, -.1, 1.15, z - .14, z + .14, 'concN'); boxAt(x - .15, x + .15, 1.15, 1.4, z - .15, z + .15, paint('#b22124', 0)); });
    const wall = (a, b, h0) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(-(b[1] - a[1]), b[0] - a[0]), g = new THREE.BoxGeometry(L, h0, .13); g.rotateY(an); g.translate((a[0] + b[0]) / 2, h0 / 2, (a[1] + b[1]) / 2); add(g, brick('#93604d', .5)); }; const off = (p, k) => [p[0] * k, p[1] * k]; wall(off(POLY[0], 1.05), off(POLY[1], 1.05), 1.5); wall(off(POLY[1], 1.05), off(POLY[2], 1.05), 1.5); wall(off(POLY[2], 1.05), off([16.6, -4.6], 1.05), .9);
    pole(V(-13.6, 0, 11.9), V(-13.6, 3.6, 11.9), .05, 'steel'); pole(V(-9.6, 0, 12.9), V(-9.6, 3.6, 12.9), .05, 'steel');
  }), site);
  { const c = document.createElement('canvas'); c.width = 1024; c.height = 440; const g = c.getContext('2d'); g.fillStyle = '#f3f1ea'; g.fillRect(0, 0, 1024, 440); g.fillStyle = '#b22124'; g.fillRect(0, 0, 1024, 26); g.fillRect(0, 414, 1024, 26); g.font = '700 128px Bahnschrift, Arial Narrow, Arial'; g.textAlign = 'center'; g.fillText('BISMILLAH', 512, 190); g.fillStyle = '#106667'; g.font = '600 74px Bahnschrift, Arial'; g.fillText('GOLDEN HOMES LTD.', 512, 300); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.8, .06), new THREE.MeshStandardMaterial({ map: t, roughness: .7 })); m.position.set(-11.6, 2.6, 12.4); m.rotation.y = -.245; m.castShadow = true; site.add(m); }
  landU = { parcels, hot, cen };
}

/* ---------------- planting ---------------- */
const b1 = broadTree({ h: 9, r: 4.2, n: 46000 * Q, leaf: .23, lum: .185, hue: .265 }), b2 = broadTree({ h: 7.2, r: 2.8, n: 30000 * Q, leaf: .2, hue: .25, lum: .225, up: .8 }), b3 = broadTree({ h: 10.5, r: 5.2, n: 46000 * Q, leaf: .27, hue: .285, lum: .16, trunk: .34 }), bf = broadTree({ h: 8, r: 4, n: 40000 * Q, leaf: .21, hue: .25, lum: .2, flower: .55 });
const ct = columnTree({ h: 11.5, r: 1.25, n: 26000 * Q }), p1 = palmTree({ h: 8.4, bend: 1 }), p2 = palmTree({ h: 6.6, bend: -.6 }), sh = bush(.7, 1600, .26), shf = bush(.6, 1500, .27, .14);
if (leafPos.length) { const m = new THREE.Mesh(leafGeo(leafPos), leafMat); m.castShadow = m.receiveShadow = true; root.add(m); leafMat.clippingPlanes = [clip]; }
const WL = spec?.w || 22, free = (x, z) => Math.abs(x) > WL / 2 + 3.5 || z < -14, T1 = [], T2 = [], T3 = [], TF = [], TC = [], P1 = [], P2 = [], S1 = [];
if (SC === 'land') { T1.push([-27, -24, 1.05], [23, -21, .9], [34, -14, 1.1], [-35, -6, .9]); T2.push([-25, 3, .9], [28, 8, .85], [8, -22, 1], [39, 4, 1]); T3.push([-9, -27, 1], [17, -30, 1.05], [-44, -24, 1.1]); P1.push([-22.5, -12, 1], [24, -8, 1], [-30, 12, 1], [30, -24, 1.1]); P2.push([-20.5, -16, 1], [26.5, -11, 1.1], [33, 14, 1]); }
else { T1.push([-23.5, 5, .8], [26, -3, .9], [-21, -16, .85], [5, -21, .8]); T2.push([21.5, 9.4, .72], [-28, 12.6, .95], [34.5, 14.2, .95], [-9, -20, .9], [19.8, -13, .9]); T3.push([-36, 2, .85], [40, 2, .9]); TF.push([48, 14, .95], [-44, 14.4, 1]); P1.push([-18.6, 11, .85], [29, 13.4, .95]); P2.push([18.4, 12.2, .95], [-31.5, 9, 1]); TC.push([-19.4, -6, .9], [-19.2, -9.4, 1], [19.6, -5, .95], [19.6, -8.4, .9]); }
const cityOn = [], backOn = [];
/* ---------------- city ---------------- */
reseed(404);
{
  const pal = ['#d9d2c2', '#cbbfa5', '#c7c9c4', '#b9a893', '#d8c3b0', '#aeb7b4', '#c9b7a6', '#bfc7b4', '#d5d0c8', '#c9a088'], acc = ['#8e5a43', '#7c8a86', '#a8482f', '#6f7f8c', '#b28a4e', '#5f7468', '#8a3b34', '#93876c'];
  const protos = [], protos2 = []; for (let i = 0; i < 11; i++) {
    const w = rr(13, 20), d = rr(12, 17), c = pal[i % pal.length], a = acc[i % acc.length], N = [6, 8, 7, 9, 6, 10, 7, 8, 5, 9, 12][i], rl = pickOf(['bars', 'solid', 'bars']), bare = i % 3 === 1;
    const pat = [[{ w: 3, t: 'balc', c, o: 1.1, rail: rl, rc: a }, { w: 4, t: 'win', c: a, ww: 1.6, grid: 1 }, { w: 1.4, t: 'small', c }, { w: 4, t: 'win', c }, { w: 3, t: 'balc', c, o: 1.1, rail: rl, rc: a }], [{ w: 3.6, t: 'win', c }, { w: 3, t: 'balc', c: a, o: .9, rail: rl }, { w: 2, t: 'wall', c: a, out: .2, top: 1.4 }, { w: 3, t: 'balc', c, o: .9, rail: rl }, { w: 3.6, t: 'win', c }], [{ w: 2.6, t: 'rec', c: a, rail: rl }, { w: 3.6, t: 'win', c, out: .3 }, { w: 2.6, t: 'rec', c: a, rail: rl }, { w: 3.6, t: 'win', c, out: .3 }, { w: 2.6, t: 'rec', c: a, rail: rl }]][i % 3];
    const whi = pickOf(['#e6e2d8', '#dad5ca', '#ebe6db']), dr = rr(.2, .45); for (const lod of [1, 2]) (lod === 1 ? protos : protos2).push(inBag(() => tower({ w, d, N, fh: 3.05, f0: 3.5, lod, white: whi, dirt: dr, ac: .3, shut: .45, faces: { f: pat, l: bare ? [{ w: 4, t: 'wall', c: 'brick#8d5f4e' }, { w: 2.6, t: 'win', c: 'brick#8d5f4e' }, { w: 2, t: 'small', c: 'brick#8d5f4e' }, { w: 4, t: 'win', c: 'brick#8d5f4e' }] : [{ w: 4, t: 'win', n: 2, ww: 1.2, c }, { w: 1.6, t: 'small', c }, { w: 4, t: 'win', c }], r: [{ w: 4, t: 'win', c }, { w: 2, t: 'small', c: a }, { w: 5, t: 'win', n: 2, ww: 1.2, c }] } })));
  }
  const lists = protos.map(() => []), lists2 = protos.map(() => []), back = protos.map(() => []), tints = ['#ffffff', '#fff4e6', '#f0f4f2', '#ffe9dc', '#e9eef2', '#f4f0dc']; let k = 0; const put = (x, z, ry, s = 1) => { (z > 100 ? back : Math.hypot(x, z) > 92 ? lists2 : lists)[(k * 7 + (k / 11 | 0)) % 11].push({ x, z, ry, sx: s * rr(.92, 1.08), sy: rr(.94, 1.05), sz: s * rr(.92, 1.08), tint: C(pickOf(tints)).multiplyScalar(rr(.82, 1.02)) }); k++; };
  const L = SC === 'land', near = L ? 50 : 34; const col = [-190, -166, -142, -119, -97, -76, -56, near === 50 ? null : -37];
  for (const z of L ? [-58, -84, -110, -138, -168, -200, -236] : [-38, -63, -89, -116, -145, -176, -210, -246]) { const st = rr(0, 12); for (let x = -210 + st; x < 212; x += rr(20.5, 24)) { if (z < -150 && R() < .18) continue; put(x + rr(-1, 1), z + rr(-2, 2), pickOf([0, 0, 0, Math.PI]) + rr(-.03, .03), 1); } }
  for (const s of [-1, 1]) for (const x0 of L ? [56, 78, 101, 125, 150, 178] : [57, 80, 103, 127, 153, 180]) for (const z of [-5, -24]) if (!(R() < .06)) put(s * x0 + rr(-1.5, 1.5), z + rr(-1, 1) - 1, rr(-.03, .03) + (z ? Math.PI : 0), 1);
  for (const z of [150, 176, 204]) for (let x = -200; x < 200; x += rr(21, 25)) put(x, z, Math.PI + rr(-.03, .03));
  const cg = new THREE.Group(); scene.add(cg); protos.forEach((g, i) => { if (lists[i].length) cityOn.push(...instance(cg, g, lists[i])); if (lists2[i].length) cityOn.push(...instance(cg, protos2[i], lists2[i])); if (back[i].length) backOn.push(...instance(cg, protos2[i], back[i])); });
  for (let i = 0; i < 90; i++) { const x = rr(-185, 185), z = pickOf([-50, -51, -76, -102, -130, 12.6, 13.4, -9.5]) + rr(-2, 2); if (Math.abs(x) < (L ? 50 : 36) && z > -45) continue; pickOf([T1, T2, T3, T2, T1, T3]).push([x, z, rr(.7, 1.05)]); }
}
reseed(99);
{ const fr = l => l.filter(p => Math.hypot(p[0], p[1]) > 50), nr = l => l.filter(p => Math.hypot(p[0], p[1]) <= 50);
  const lo = [broadTree({ h: 9, r: 4.2, n: 8500, bl: 1, leaf: .52, lum: .185, hue: .265 }), broadTree({ h: 7.2, r: 2.8, n: 6000, bl: 1, leaf: .44, hue: .25, lum: .225, up: .8 }), broadTree({ h: 10.5, r: 5.2, n: 9000, bl: 1, leaf: .6, hue: .285, lum: .16, trunk: .34 })];
  for (const [t, l, f] of [[b1, T1, lo[0]], [b2, T2, lo[1]], [b3, T3, lo[2]], [bf, TF, null], [ct, TC, null], [p1, P1, null], [p2, P2, null]]) { plant(site, t, f ? nr(l) : l); if (f) plant(site, f, fr(l)); } }
if (SC !== 'land') { for (let x = -60; x < 60; x += 1.5) if (Math.abs(x) > 17.6 && R() < .6) S1.push([x, 12 + rr(-.8, .4), rr(.7, 1.25)]); plant(site, shf, S1); const gr = []; for (let i = 0; i < 9000; i++) { const x = rr(-34, 34), z = rr(-17, 12.4); if (Math.abs(x) > 17.6 || z < -12.6) gr.push([x, z, rr(.6, 1.2)]); } plant(site, tuft(8, .25), gr, { noShadow: 1 }); }

/* ---------------- ground ---------------- */
const gU = { uR: U.ring, tR: { value: null }, mR: { value: new THREE.Matrix4() }, uJ: { value: new THREE.Vector2() }, uW: { value: 1 }, uSoil: { value: SC === 'build' || SC === 'land' ? 1 : 0 }, uLand: { value: SC === 'land' ? 1 : 0 }, s0: U.sk0, s1: U.sk1 };
const gm = new THREE.MeshStandardMaterial({ color: '#fff', roughness: .95 });
gm.onBeforeCompile = s => {
  Object.assign(s.uniforms, gU); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
 varying vec3 vW;uniform float uR,uW,uSoil,uLand;uniform sampler2D tR;uniform mat4 mR;uniform vec2 uJ;uniform vec3 s0,s1;${NOISE}
 float h2(vec2 p){return hk(p);}float n2(vec2 p){return nk(p);}
 float ln(float v,float w){float d=abs(fract(v-.5)-.5);return 1.-smoothstep(w,w+fwidth(v)*1.5,d);}float PD;`)
    .replace('#include <color_fragment>', `#include <color_fragment>
 vec2 p=vW.xz;float d=length(p);float rev=1.-smoothstep(uR-1.,uR,d);PD=0.;
 float road=step(17.3,p.y)*step(p.y,28.5);float walk=step(12.9,p.y)*step(p.y,17.)+step(28.5,p.y)*step(p.y,60.);float lot=step(abs(p.x),17.)*step(abs(p.y),12.9);
 float gn=fk(p*.35),gf=fk(p*3.);vec3 earth=mix(vec3(.15,.115,.08),vec3(.22,.17,.12),gn)*(.75+.5*gf);vec3 grass=vec3(.055,.085,.028)*(.65+.7*gf);vec3 col=mix(earth,grass,smoothstep(.38,.56,gn));
 float lane=step(abs(p.y+50.5),3.)+step(abs(p.y+76.),2.5)+step(abs(p.y+102.5),2.5)+step(abs(p.y+9.6),1.6)*step(40.,abs(p.x));col=mix(col,vec3(.12,.115,.11)*(.8+.4*gf),min(lane,1.));
 float cr=smoothstep(.012,.0,abs(fk(p*.22)-.5))*.35;float pt=smoothstep(.62,.66,nk(p*.13+4.))*.25;vec3 as=vec3(.058,.059,.062)*(.72+.35*fk(p*.5)+.45*nk(p*38.))*(1.-cr)*(1.-pt);as*=1.+.22*smoothstep(1.2,.2,abs(abs(fract((p.y-17.3)/5.6)-.5)*5.6-.9));
 float dash=step(abs(p.y-22.9),.07)*step(.5,fract(p.x/5.))*smoothstep(.25,.5,nk(p*5.));float kerb=step(abs(p.y-17.15),.15);as=mix(as,vec3(.5),dash*.8);
 if(uLand>.5){float b=step(.5,fract(p.x/.26+.5*step(.5,fract(p.y/.26))));vec2 bi=floor(vec2(p.x/.26+.5*step(.5,fract(p.y/.26)),p.y/.13));as=vec3(.215,.125,.09)*(.65+.6*hk(bi))*(.75+.5*gf);as=mix(as,earth,.55*smoothstep(.45,.7,gn)+.4*smoothstep(3.4,5.4,abs(p.y-21.5)));road=step(17.,p.y)*step(p.y,26.);walk=0.;}
 col=mix(col,as,road);vec2 q=p/.6;float j=max(ln(q.x,.03),ln(q.y,.03));col=mix(col,vec3(.21,.195,.18)*(.78+.3*h2(floor(q+.5))+.2*gf)*(1.-.45*j)*(1.-.25*smoothstep(.5,.8,gn)),walk);col=mix(col,vec3(.36,.35,.33)*(.7+.5*gf),kerb*(1.-uLand));
 vec2 q2=p/.6;float j2=max(ln(q2.x,.03),ln(q2.y,.03));vec3 pav=vec3(.27,.225,.19)*(.8+.3*h2(floor(q2+.5))+.15*gf)*(1.-.4*j2);vec3 soil=mix(vec3(.21,.155,.105),vec3(.30,.235,.165),fk(p*.6+5.))*(.7+.55*fk(p*4.5));col=mix(col,mix(pav,soil,uSoil),lot*(1.-uLand));if(uLand>.5)col=mix(col,soil,.55*smoothstep(.42,.6,fk(p*.22+8.))*(1.-road));
 PD=smoothstep(.56,.66,fk(p*.3+2.));diffuseColor.rgb=col*rev;float wet=(road*.9*(1.-uLand*.8)+walk*.35+lot*.3*(1.-uSoil))*rev;`)
    .replace('#include <opaque_fragment>', `{vec4 c=mR*vec4(vW,1.);vec2 uv=c.xy/c.w*.5+.5;float pud=.18+.82*PD;uv+=uJ*(.35+1.2*n2(p*6.))*(1.3-PD);vec3 VV=normalize(cameraPosition-vW);float fr=.04+.96*pow(1.-max(VV.y,0.),4.);outgoingLight+=texture2D(tR,clamp(uv,0.001,.999)).rgb*fr*wet*pud*uW;
 float g1=max(ln(p.x/2.,.004),ln(p.y/2.,.004)),g2=max(ln(p.x/10.,.003),ln(p.y/10.,.003));float fall=exp(-d*.022);vec3 bp=vec3(.1,.5,.5)*(g1*.10+g2*.32)*fall;outgoingLight=mix(outgoingLight,bp+vec3(.0025,.011,.012),1.-rev);
 outgoingLight+=vec3(.3,1.,.95)*1.4*smoothstep(1.4,0.,abs(d-uR))*step(d,200.)*step(uR,190.)*step(1.,uR);}
 #include <opaque_fragment>`);
};
const ground = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400).rotateX(-Math.PI / 2), gm); ground.receiveShadow = true; scene.add(ground);
if (SC === 'land') { /* pond */
  const s = new THREE.Shape(); for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, r = 1 + .12 * Math.sin(a * 3 + 1) + .07 * Math.sin(a * 5); s[i ? 'lineTo' : 'moveTo'](-32 + Math.cos(a) * 8 * r, 23 + Math.sin(a) * 7.6 * r); } const g = new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2);
  const m = new THREE.ShaderMaterial({ uniforms: { s0: U.sk0, s1: U.sk1, s2: U.sk2 }, vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: `varying vec3 w;uniform vec3 s0,s1,s2;${NOISE}void main(){vec3 V=normalize(cameraPosition-w);vec2 q=w.xz;vec3 n=normalize(vec3((nk(q*1.6)-.5)*.09,1.,(nk(q*1.6+40.)-.5)*.09));vec3 r=reflect(-V,n);float f=.03+.97*pow(1.-max(dot(V,n),0.),5.);vec3 sk=mix(s0,s1,smoothstep(0.,.3,r.y));sk=mix(sk,s2,smoothstep(.2,.8,r.y));gl_FragColor=vec4(vec3(.045,.06,.04)*dot(s1,vec3(.7))+sk*(f+.12),1.);}` }); const w = new THREE.Mesh(g, m); w.position.y = .06; site.add(w);
}
/* kerb stones */
if (SC !== 'land') { const a = new THREE.MeshStandardMaterial({ color: C('#d8d5cc'), roughness: .9 }), b = new THREE.MeshStandardMaterial({ color: C('#23282a'), roughness: .9 }), g = new THREE.BoxGeometry(1.5, .22, .3), A = [], B = []; for (let i = -70; i < 70; i++) { const q = g.clone(); q.translate(i * 1.5 + .75, .11, 17.15); (i & 1 ? A : B).push(q); } const kb = [[A, a], [B, b]].map(([l, m]) => { const me = new THREE.Mesh(mergeGeometries(l), m); me.receiveShadow = me.castShadow = true; site.add(me); return me; }); growers.push(f => kb.forEach(m => m.scale.set(1, Math.max(.001, f(22)), 1))); }

/* ---------------- drawn lines ---------------- */
const eg = new LineSegmentsGeometry(); eg.setPositions(new Float32Array(edges.length ? edges : [0, -9, 0, 0, -9, .1])); const em = new LineMaterial({ color: '#8fe6e2', linewidth: 1.5, transparent: true, opacity: 1, depthWrite: false }); em.clipping = true; const clipE = new THREE.Plane(new THREE.Vector3(0, -1, 0), 999); em.clippingPlanes = [clipE]; const eo = new LineSegments2(eg, em); eo.frustumCulled = false; scene.add(eo);
function pathLine(pts, y, w, col, dt = true) { const seg = []; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], n = Math.ceil(Math.hypot(c - a, d - b) / .5); for (let k = 0; k < n; k++) seg.push(a + (c - a) * k / n, y, b + (d - b) * k / n, a + (c - a) * (k + 1) / n, y, b + (d - b) * (k + 1) / n); } const g = new LineSegmentsGeometry(); g.setPositions(seg); const m = new LineMaterial({ color: col, linewidth: w, transparent: true, depthTest: dt }); const o = new LineSegments2(g, m); o.frustumCulled = false; scene.add(o); return { o, m, w, n: seg.length / 6 }; }
let l1, l2, l3 = [], hotM = null, hotC = null;
if (landU) {
  l1 = pathLine([...POLY, POLY[0]], .5, 5, '#ffffff'); const done = new Set(); l3 = landU.parcels.map(p => pathLine([...p, p[0]], .45, 3, '#ffe2a8')); l2 = pathLine([...landU.hot, landU.hot[0]], .7, 7, '#ff3b36');
  const s = new THREE.Shape(landU.hot.map(p => new THREE.Vector2(p[0], -p[1]))); hotM = new THREE.Mesh(new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: C('#e0201c'), transparent: true, opacity: .5, depthWrite: false })); hotM.position.y = .55; scene.add(hotM);
  const P = [], K = [], h = 5; landU.hot.forEach((a, i) => { const b = landU.hot[(i + 1) % landU.hot.length]; P.push(a[0], 0, a[1], b[0], 0, b[1], b[0], h, b[1], a[0], 0, a[1], b[0], h, b[1], a[0], h, a[1]); K.push(.55, .55, 0, .55, 0, 0); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(K, 1)); hotC = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { a: { value: 1 } }, vertexShader: 'attribute float k;varying float v;void main(){v=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float v;uniform float a;void main(){gl_FragColor=vec4(vec3(1.,.13,.09)*v*v*a*1.6,1.);}' })); hotC.position.y = .3; scene.add(hotC);
} else {
  l1 = pathLine([[-17.2, -12.3], [17.2, -12.3], [17.2, 12.9], [-17.2, 12.9], [-17.2, -12.3]], .06, 3.4, '#ff5a50'); l2 = pathLine([[-11, -8], [11, -8], [11, 8], [-11, 8], [-11, -8]], .07, 2.6, '#8fe6e2');
  const sg = []; for (let i = 1; i < 6; i++) { const x = -17.2 + 34.4 * i / 6; sg.push([[x, -12.3], [x, 12.9]]); } sg.push([[-17.2, -3.9], [17.2, -3.9]], [[-17.2, 4.5], [17.2, 4.5]]); l3 = sg.map(s => pathLine(s, .05, 1.6, '#ff8a80'));
}
const std=(c,r=.9,o={})=>new THREE.MeshStandardMaterial({color:C(c),roughness:r,...o}),barkM=std('#6b4632'),prop=[];
/* street lamps (the pictures show no vehicles and no people) */
const carM={r:std('#b22124',.25,{metalness:.3}),w:std('#dfe3e3',.3,{metalness:.2}),k:std('#0a0c0d',.2,{metalness:.5}),h:std('#fff',.5,{emissive:'#fff2d8',emissiveIntensity:14}),t:std('#300',.5,{emissive:'#ff1a10',emissiveIntensity:9})};
const poleM=std('#1b2224',.5);for(const x of[-25,4.5,27]){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(.06,.1,7.4,8),poleM);p.position.y=3.7;g.add(p);const a=new THREE.Mesh(new THREE.BoxGeometry(.1,.08,2),poleM);a.position.set(0,7.4,.9);g.add(a);const l=new THREE.Mesh(new THREE.BoxGeometry(.24,.05,.7),carM.h);l.position.set(0,7.34,1.6);g.add(l);g.position.set(x,0,16.6);site.add(g);prop.push({o:g,d:Math.hypot(x,16)});lights.push([x,7,18.4,3,15,.1])}

const onRoad=SC!=='land';if(!onRoad)prop.forEach(p=>{p.o.visible=false});
function growLamps(ring){if(!onRoad)return;for(const p of prop){const e=ss(p.d-2,p.d+12,ring);p.o.visible=e>.002;p.o.scale.setScalar(Math.max(e,.0001))}}

/* ---------------- sky ---------------- */
const skyU = { top: { value: C('#000') }, mid: { value: C('#000') }, hor: { value: C('#000') }, sunD: { value: V(0, 0, 0) }, sunC: { value: C('#000') }, stars: { value: 0 }, cloud: { value: 1 } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(760, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: skyU, vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 v;uniform vec3 top,mid,hor,sunD,sunC;uniform float stars,cloud;${NOISE}
float fb(vec2 p){float a=.5,s=0.;mat2 m=mat2(.8,.6,-.6,.8);for(int i=0;i<7;i++){s+=a*nk(p);p=m*p*2.07+7.;a*=.5;}return s;}
float dens(vec2 q){vec2 w=vec2(fb(q*.7+3.),fb(q*.7+19.));return smoothstep(.47,.83,fb(q*vec2(.85,1.25)+w*1.3));}
void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.15,.75,y));float s=max(dot(d,sunD),0.);c+=sunC*(pow(s,5.)*.32+pow(s,60.)*.5);
vec2 q=d.xz/(d.y+.14)*1.15;float cl=dens(q)*cloud;vec2 sd=normalize(sunD.xz+1e-4)*.09;float cl2=dens(q+sd);float lit=clamp(.55+(cl-cl2)*2.2,0.,1.);float fade=smoothstep(.015,.2,y);vec3 sh=mix(hor,mid,.55)*.82,hi=mix(hor*1.12,vec3(dot(hor,vec3(.4))*1.25),.25)+sunC*.38;c=mix(c,mix(sh,hi,lit),cl*fade*.82);
vec2 g=floor(d.xz/(d.y+.4)*210.);c+=stars*step(.9975,hk(g))*hk(g+3.)*smoothstep(.1,.5,y)*.5*(1.-cl);gl_FragColor=vec4(c,1.);}` })); sky.frustumCulled = false; scene.add(sky);
scene.fog = new THREE.FogExp2('#000', .0032);
/* ---------------- lights ---------------- */
const dome = new THREE.DirectionalLight('#fff', 1), sun = new THREE.DirectionalLight('#fff', 1);
for (const l of [dome, sun]) { l.castShadow = true; l.shadow.mapSize.set(4096, 4096); const c = l.shadow.camera; c.left = -135; c.right = 135; c.top = 110; c.bottom = -110; c.near = 10; c.far = 620; l.shadow.bias = -.0005; l.shadow.normalBias = .09; scene.add(l, l.target); }
const hemi = new THREE.HemisphereLight('#fff', '#fff', 0); scene.add(hemi); const K = 5, pts = []; for (let i = 0; i < K; i++) { const p = new THREE.PointLight('#ffb765', 0, 6, 1.6); scene.add(p); pts.push(p); }
/* accumulation */
const cam=new THREE.PerspectiveCamera(32,16/9,1,900),vcam=cam.clone();
const fs=new THREE.Scene(),fc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const fq=new THREE.Mesh(new THREE.PlaneGeometry(2,2));fq.frustumCulled=false;fs.add(fq);
const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const addM=new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 u;uniform sampler2D t;uniform float w;void main(){gl_FragColor=vec4(min(texture2D(t,u).rgb,vec3(40.))*w,w);}',uniforms:{t:{value:null},w:{value:1}},blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendEquation:THREE.AddEquation,depthTest:false,depthWrite:false,transparent:true});
const blurM=new THREE.ShaderMaterial({vertexShader:vs,depthTest:false,uniforms:{t:{value:null},d:{value:new THREE.Vector2()},th:{value:0}},fragmentShader:`varying vec2 u;uniform sampler2D t;uniform vec2 d;uniform float th;void main(){vec3 s=vec3(0.);float W=0.;for(int i=-8;i<=8;i++){float w=exp(-float(i*i)/22.);vec3 c=texture2D(t,u+d*float(i)).rgb;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.5,l);}s+=c*w;W+=w;}gl_FragColor=vec4(s/W,1.);}`});
const outM=new THREE.ShaderMaterial({vertexShader:vs,depthTest:false,uniforms:{t:{value:null},b0:{value:null},b1:{value:null},b2:{value:null},ex:{value:1},vg:{value:1},bl:{value:1}},fragmentShader:`varying vec2 u;uniform sampler2D t,b0,b1,b2;uniform float ex,vg,bl;
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(b*x,0.,1.);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=texture2D(t,u).rgb;c+=bl*(texture2D(b0,u).rgb*.10+texture2D(b1,u).rgb*.12+texture2D(b2,u).rgb*.12);c*=ex;vec2 q=u-.5;c*=1.-vg*dot(q,q)*.75;c=aces(c*1.25);c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,.9);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),c));c+=(h(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}`});
let rt={};function alloc(w,h){if(rt.w===w&&rt.h===h)return;for(const k in rt)rt[k].dispose?.();const o={type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};rt={w,h,s:new THREE.WebGLRenderTarget(w,h,o),a:new THREE.WebGLRenderTarget(w,h,{...o,depthBuffer:false}),r:new THREE.WebGLRenderTarget(w>>1,h>>1,o)};
 [4,8,24].forEach((d,i)=>{rt['x'+i]=new THREE.WebGLRenderTarget(w/d|0,h/d|0,o);rt['y'+i]=new THREE.WebGLRenderTarget(w/d|0,h/d|0,o)});renderer.setPixelRatio(1);renderer.setSize(w,h,false)}
const pass=(m,t,clear)=>{fq.material=m;renderer.setRenderTarget(t);renderer.autoClear=!!clear;renderer.render(fs,fc);renderer.autoClear=true};

const SKY = { ink: { top: '#03181a', mid: '#04181a', hor: '#062426', sun: '#000000' }, dusk: { top: '#1f5674', mid: '#6d97aa', hor: '#f0a683', sun: '#ff9a5c' }, dawn: { top: '#5d93b5', mid: '#a9c6cf', hor: '#f7cfa8', sun: '#ffc58a' }, day: { top: '#2f78b8', mid: '#7fb4d6', hor: '#d3e2e6', sun: '#fff1d6' }, gold: { top: '#3f7fae', mid: '#93b9c9', hor: '#f3d3a4', sun: '#ffce8a' }, night: { top: '#030c18', mid: '#0a2233', hor: '#1b4653', sun: '#000000' } };
const LGT = { ink: { sky: 9, sun: 0 }, dusk: { sky: 2.15, sun: 1.9, c: '#ff9a5c', az: -115, el: 9 }, dawn: { sky: .85, sun: 2.2, c: '#ffd0a0', az: -60, el: 16 }, day: { sky: 1.0, sun: 5.4, c: '#fff3dc', az: -52, el: 48 }, gold: { sky: .95, sun: 4.4, c: '#ffcf93', az: -62, el: 24 }, night: { sky: 2.2, sun: .5, c: '#8fc4ff', az: 40, el: 50 } };
const lerpC = (a, b, t) => C(a).lerp(C(b), t), tv = V(0, 0, 0);
let grown = null;
// a band of light around the building under construction, at the floor being worked on (films of the five stages)
const band = new THREE.Group(), bandM = new THREE.MeshBasicMaterial({ transparent: true, fog: false }), haloM = new THREE.MeshBasicMaterial({ color: C('#ffb066'), transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, blending: THREE.AdditiveBlending });
if (SC === 'build') { const X = SPECS.concept.w / 2 + 2.1, Z = SPECS.concept.d / 2 + 2.1, t = .19; const bx = (w, h, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); band.add(o); }; for (const s of [-1, 1]) { bx(2 * X + t, t, t, 0, 0, s * Z, bandM); bx(t, t, 2 * Z + t, s * X, 0, 0, bandM); } const hq = (w, x, z, r) => { const g = new THREE.PlaneGeometry(w, 2.2, 1, 1), o = new THREE.Mesh(g, haloM); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array([1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0]), 3)); o.position.set(x, -1.1, z); o.rotation.y = r; band.add(o); }; haloM.vertexColors = true; hq(2 * X, 0, Z, 0); hq(2 * X, 0, -Z, 0); hq(2 * Z, X, 0, Math.PI / 2); hq(2 * Z, -X, 0, Math.PI / 2); band.visible = false; scene.add(band); }
const px1 = new Float32Array(4), gl = renderer.getContext();
window.shot = async function (o) {
  const { w, h, n = 48, fov = 32, az = -28, el = 8, dist = 70, tx = 0, ty = 15, tz = 0, sx = 0, sy = 0, line = 999, lineA = 0, solid = 999, plot = 1, share = 0, shareA = 0, ring = 999, win: wn = 1, litP = .34, mood = 'dusk', mood2, mt = 0, ex = 1, vg = 1, city = 1, cityMin = 0, wet = 1, bloom = 1, ap = 0, fd, q = .95, lw = 1, pg, hot = 0, saz: oaz, sel: oel, fog = .0032, eye, raw, bandY = 0, bandA = 0 } = o;
  alloc(w, h); const m2 = mood2 || mood, A = SKY[mood], B = SKY[m2], la = LGT[mood], lb = LGT[m2];
  skyU.top.value = lerpC(A.top, B.top, mt); skyU.mid.value = lerpC(A.mid, B.mid, mt); skyU.hor.value = lerpC(A.hor, B.hor, mt); skyU.sunC.value = lerpC(A.sun, B.sun, mt); U.sk0.value.copy(skyU.hor.value); U.sk1.value.copy(skyU.mid.value); U.sk2.value.copy(skyU.top.value);
  skyU.cloud.value = mix(mood === 'ink' ? 0 : 1, m2 === 'ink' ? 0 : 1, mt); scene.fog.color = skyU.hor.value.clone().lerp(skyU.mid.value, .5); scene.fog.density = fog; skyU.stars.value = mix(mood === 'night' ? 1 : mood === 'dusk' ? .12 : 0, m2 === 'night' ? 1 : m2 === 'dusk' ? .12 : 0, mt);
  const skyI = mix(la.sky, lb.sky, mt), sunI = mix(la.sun, lb.sun, mt), sunCol = lerpC(la.c || lb.c || '#fff', lb.c || la.c || '#fff', mt), saz = (oaz ?? mix(la.az ?? lb.az ?? 0, lb.az ?? la.az ?? 0, mt)) * Math.PI / 180, sel = (oel ?? mix(la.el ?? lb.el ?? 30, lb.el ?? la.el ?? 30, mt)) * Math.PI / 180;
  const sd = V(Math.sin(saz) * Math.cos(sel), Math.sin(sel), Math.cos(saz) * Math.cos(sel)); skyU.sunD.value = sd.clone();
  U.cut.value = solid; U.cutGlow.value = solid < H + 8 ? 1 : 0; clip.constant = solid; root.visible = solid > 0.01; clipE.constant = line; eo.visible = lineA > .003 && line > 0; em.opacity = lineA; em.linewidth = 1.25 * lw * h / 900; em.resolution.set(w, h);
  for (const l of [l1, ...(landU ? [] : [l2])]) { l.m.resolution.set(w, h); l.m.linewidth = l.w * lw * h / 900; l.o.geometry.instanceCount = Math.max(0, Math.floor(l.n * plot)); l.o.visible = plot > 0 && shareA > .01; l.m.opacity = shareA; }
  l3.forEach((l, i) => { l.m.resolution.set(w, h); l.m.linewidth = l.w * lw * h / 900; const t = cl(share * 1.6 - i * .08); l.o.geometry.instanceCount = Math.floor(l.n * t); l.o.visible = t > 0 && shareA > .01; l.m.opacity = .75 * shareA; });
  if (landU) { l2.m.resolution.set(w, h); l2.m.linewidth = l2.w * h / 900; l2.o.visible = hot > .01; l2.m.opacity = hot; hotM.material.opacity = .46 * hot; hotC.material.uniforms.a.value = hot; hotC.scale.y = .05 + hot; }
  if (build) { build(pg ?? 1); band.visible = bandA > .01; band.position.y = bandY * 3.1 + .2; bandM.color.setRGB(3.2 * bandA, 1.55 * bandA, .5 * bandA); bandM.opacity = Math.min(1, bandA * 1.4); haloM.opacity = .34 * bandA; }
  U.ring.value = ring; const gk = ring + '|' + cityMin; if (gk !== grown) { grown = gk; const f = (d, bld) => { if (cityMin && d > (bld ? 12 : 44) && d < cityMin) return .0001; const t = ss(d - 2, d + 12, ring); return t <= 0 ? .0001 : t; }; growers.forEach(g => g(f)); }
  site.visible = ring > 8; cityOn.forEach(m => { m.visible = !!city && ring > 20; }); backOn.forEach(m => { m.visible = !!cityMin && !!city && ring > 20; }); growLamps(ring);
  for (const x of wins) x.m.emissiveIntensity = x.lit ? ss(x.thr, x.thr + .2, wn * 1.01) * x.k : 0; U.win.value = wn * 1.01; U.litP.value = litP / .55 * .55; M.lamp.emissiveIntensity = (ap ? 3 : 6) * ss(.1, .5, wn); carM.h.emissiveIntensity = 14 * wn; carM.t.emissiveIntensity = 9 * wn; gU.uW.value = wet;
  const a = az * Math.PI / 180, e = el * Math.PI / 180; cam.fov = fov; cam.aspect = w / h; tv.set(tx, ty, tz); cam.position.set(tx + Math.sin(a) * Math.cos(e) * dist, ty + Math.sin(e) * dist, tz + Math.cos(a) * Math.cos(e) * dist); if (eye) cam.position.set(...eye); cam.position.y = Math.max(1.2, cam.position.y); cam.up.set(0, 1, 0); cam.lookAt(tv);
  vcam.fov = fov; vcam.aspect = w / h; vcam.position.set(cam.position.x, -cam.position.y, cam.position.z); vcam.up.set(0, 1, 0); vcam.lookAt(tx, -ty, tz);
  cam.updateMatrixWorld(); const camP = cam.position.clone(), camR = V(1, 0, 0).applyQuaternion(cam.quaternion), camU = V(0, 1, 0).applyQuaternion(cam.quaternion);
  renderer.setRenderTarget(rt.a); renderer.setClearColor(0, 0); renderer.clear(); addM.uniforms.w.value = 1 / n; const up = new THREE.Plane(V(0, 1, 0), 0), nl = Math.max(1, lights.length), full = Math.max(1, Math.floor(n * K / nl));
  for (let i = 0; i < n; i++) {
    const u1 = (i + .5) / n, u2 = (i * .61803398875) % 1, u3 = (i * .7548776662 + .3) % 1, u4 = (i * .5698402910 + .7) % 1, r = Math.sqrt(u1), ph = u2 * 6.2832, dy = Math.max(.06, Math.sqrt(1 - u1)), dd = V(r * Math.cos(ph), dy, r * Math.sin(ph)).normalize(), t = dd.y;
    const sc = skyU.hor.value.clone().lerp(skyU.mid.value, ss(0, .3, t)).lerp(skyU.top.value, ss(.2, .8, t)); sc.lerp(sunCol, .35 * Math.pow(Math.max(0, dd.dot(sd)), 3) * (sunI > 0 ? 1 : 0));
    dome.color.copy(sc); dome.intensity = skyI * Math.PI / Math.max(dd.y, .15); dome.position.copy(dd).multiplyScalar(300).add(V(0, 8, -40)); dome.target.position.set(0, 8, -40); const si = Math.floor(i / 6), sj = sd.clone().add(V((si * .7549 + .3) % 1 - .5, (si * .5698 + .7) % 1 - .5, (si * .618) % 1 - .5).multiplyScalar(.035)).normalize(); sun.shadow.autoUpdate = false; if (i % 6 === 0) sun.shadow.needsUpdate = true; sun.color.copy(sunCol); sun.intensity = sunI; sun.position.copy(sj).multiplyScalar(300).add(V(0, 8, -40)); sun.target.position.set(0, 8, -40);
    hemi.color.copy(skyU.mid.value); hemi.groundColor.set('#7a6a58').multiplyScalar(.6); hemi.intensity = skyI * .28 + sunI * .05;
    for (let k = 0; k < K; k++) { const ix = i * K + k, L = lights[ix % nl]; if (!L) { pts[k].intensity = 0; continue; } const use = ix < full * nl || n * K < nl, on = use ? ss(L[5], L[5] + .2, wn * 1.01) * (L[1] < solid ? 1 : 0) : 0; pts[k].position.set(L[0], L[1], L[2]); pts[k].distance = L[4]; pts[k].intensity = on * L[3] * 5.2 * n / full; }
    const jx = u3 - .5, jy = u4 - .5; const lr = ap * Math.sqrt((i * .4142135624 + .13) % 1), lp = (i * .7320508076 + .41) % 1 * 6.2832, lx = lr * Math.cos(lp), ly = lr * Math.sin(lp), sh = h / 2 / Math.tan(fov * Math.PI / 360) / (fd || dist); if (ap) cam.position.copy(camP).addScaledVector(camR, lx).addScaledVector(camU, ly); cam.setViewOffset(w, h, -sx * w + jx - lx * sh, -sy * h + jy + ly * sh, w, h); vcam.setViewOffset(w, h, -sx * w, sy * h, w, h); cam.updateMatrixWorld(); vcam.updateMatrixWorld();
    if (wet > 0 && (i % 3 === 0)) { const cv = cityOn.map(m => m.visible); ground.visible = false; renderer.clippingPlanes = [up]; renderer.setRenderTarget(rt.r); renderer.render(scene, vcam); renderer.clippingPlanes = []; ground.visible = true; gU.tR.value = rt.r.texture; gU.mR.value.multiplyMatrices(vcam.projectionMatrix, vcam.matrixWorldInverse); renderer.shadowMap.autoUpdate = false; }
    gU.uJ.value.set((u3 - .5) * .006, (u2 - .5) * .05);
    renderer.setRenderTarget(rt.s); renderer.render(scene, cam); renderer.shadowMap.autoUpdate = true; addM.uniforms.t.value = rt.s.texture; pass(addM, rt.a, false);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, px1); if (i % 4 === 3) await new Promise(r => setTimeout(r)); // wait for the graphics card, so its queue never grows long enough to be reset
  }
  let src = rt.a;[0, 1, 2].forEach(k => { const x = rt['x' + k], y = rt['y' + k]; blurM.uniforms.th.value = k === 0 ? .9 : 0; blurM.uniforms.t.value = src.texture; blurM.uniforms.d.value.set(1 / x.width, 0); pass(blurM, y, true); blurM.uniforms.th.value = 0; blurM.uniforms.t.value = y.texture; blurM.uniforms.d.value.set(0, 1 / x.height); pass(blurM, x, true); src = x; outM.uniforms['b' + k].value = x.texture; });
  outM.uniforms.t.value = rt.a.texture; outM.uniforms.ex.value = ex; outM.uniforms.vg.value = vg; outM.uniforms.bl.value = bloom; pass(outM, null, true); return renderer.domElement.toDataURL('image/jpeg', q);
};
window.ready = true;
window.info=()=>{const o={};scene.traverse(m=>{if(!m.geometry)return;const g=m.geometry,t=(g.index?g.index.count:g.attributes.position?.count||0)/3*(m.count||1);const k=m.parent===site?'site':m.parent===root?'root':'other';o[k]=(o[k]||0)+t});return o};
