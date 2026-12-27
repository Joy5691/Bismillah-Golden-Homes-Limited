// The three pictures of the Import page: lift lobby, TV wall with air conditioner, door and fixing hardware.
// Drawn with real light paths (three-gpu-pathtracer), so steel, glass and soft shadows behave as they do in a photo. Run it with goods.mjs.
import * as THREE from 'three/webgpu';
import { WebGPUPathTracer } from 'three-gpu-pathtracer/webgpu';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

let seed = 7; const R = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mix = (a, b, t) => a + (b - a) * t, cl = x => Math.min(1, Math.max(0, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };

/* ---------- textures, all computed ---------- */
const grid = n => { const g = new Float32Array(n * n).map(R); return (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), at = (a, b) => g[((b % n) + n) % n * n + ((a % n) + n) % n]; return mix(mix(at(xi, yi), at(xi + 1, yi), u), mix(at(xi, yi + 1), at(xi + 1, yi + 1), u), v); }; };
const N = [8, 16, 32, 64, 128, 256].map(grid); // repeats every tile
const fbm = (u, v, o = 0, k = 5) => { let s = 0, a = .5, t = 0; for (let i = o; i < Math.min(6, o + k); i++) { const n = 8 << i; s += N[i](u * n, v * n) * a; t += a; a *= .5; } return s / t; };
const paint = (n, f, srgb = true, rx = 1, ry = 1) => { const d = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = f(x / n, y / n); for (let k = 0; k < 3; k++) d[(y * n + x) * 4 + k] = cl(c[k]) * 255; d[(y * n + x) * 4 + 3] = 255; } const t = new THREE.DataTexture(d, n, n); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
const relief = (n, h, k, rx, ry) => paint(n, (u, v) => { const e = 1 / n, dx = (h(u + e, v) - h(u - e, v)) * k, dy = (h(u, v + e) - h(u, v - e)) * k, l = Math.hypot(dx, dy, 1); return [.5 - dx / l / 2, .5 - dy / l / 2, .5 + .5 / l]; }, false, rx, ry);
const draw = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const picture = url => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(draw(1024, 576, (g, w, h) => { const s = Math.max(w / i.width, h / i.height); g.drawImage(i, (w - i.width * s) / 2, (h - i.height * s) / 2, i.width * s, i.height * s); })); i.onerror = no; i.src = url; });

/* ---------- materials ---------- */
const phys = o => new THREE.MeshPhysicalMaterial({ ...o, color: new THREE.Color(o.color || '#fff') });
const streak = (along, k = 1) => (u, v) => { const [a, b] = along ? [v, u] : [u, v]; return N[5](b * 256, a * 8) * .6 + N[4](b * 128, a * 8 + 3) * .4; };
const brushed = (color, rough, along = true, rep = 1) => phys({ color, metalness: 1, roughness: 1, roughnessMap: paint(512, (u, v) => { const r = rough * mix(.72, 1.28, streak(along)(u, v)); return [0, r, 0]; }, false, rep, rep), normalMap: relief(512, streak(along), .06, rep, rep) });
const steel = (r = .22) => phys({ color: '#d3d6d8', metalness: 1, roughness: r }), chrome = steel(.07), dark = phys({ color: '#0c0d0e', roughness: .5 });
const glow = (c, i) => phys({ color: '#000', roughness: 1, emissive: new THREE.Color(c), emissiveIntensity: i });

/* ---------- shapes ---------- */
const scene = new THREE.Scene();
const put = (g, m, x = 0, y = 0, z = 0, p = scene) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
const box = (w, h, d, m, x, y, z, r = 0, p) => put(r ? new RoundedBoxGeometry(w, h, d, 5, r) : new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
const cyl = (r, h, m, x, y, z, p, r2 = r, n = 64) => put(new THREE.CylinderGeometry(r2, r, h, n), m, x, y, z, p);
const rrect = (w, h, r, s = new THREE.Shape()) => { const x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
const hole = (s, x, y, r) => { const p = new THREE.Path(); p.absarc(x, y, r, 0, Math.PI * 2, true); s.holes.push(p); return s; };
const slab = (s, depth, bevel = 0, n = 48) => new THREE.ExtrudeGeometry(s, { depth: depth - bevel * 2, bevelEnabled: !!bevel, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 4, curveSegments: n }).translate(0, 0, bevel);
const flat = g => g.rotateX(-Math.PI / 2); // drawn upright, laid on the table
const area = (c, i, w, h, from, to) => { const l = new THREE.RectAreaLight(c, i, w, h); l.position.set(...from); l.lookAt(...to); l.visibleToCameraRays = false; scene.add(l); return l; };
const sky = (f) => { const w = 256, h = 128, d = new Float32Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = f(x / w, y / h); d.set([...c, 1], (y * w + x) * 4); } const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.FloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };

/* ---------- 1. lift lobby (metres) ---------- */
function lift() {
  const joint = (u, v, a, b) => { const x = (u * a) % 1, y = (v * b) % 1; return Math.min(x, 1 - x) / a < .0011 || Math.min(y, 1 - y) / b < .0011; };
  const veins = (u, v) => { const w = fbm(u, v, 0, 4) - .5, s = Math.abs(Math.sin((u * 2 + v * 3 + w * 2.6) * Math.PI)); return Math.pow(1 - s, 9); };
  const stone = phys({ roughness: .34, map: paint(1024, (u, v) => { if (joint(u, v, 2, 4)) return [.44, .41, .37]; const k = fbm(u, v, 1), t = Math.floor(u * 2) * 3 + Math.floor(v * 4) * 5, o = .02 * Math.sin(t * 2.3), g = veins(u, v) * .035; return [.80 + (k - .5) * .16 + o - g, .765 + (k - .5) * .16 + o - g * .9, .71 + (k - .5) * .16 + o - g * .7]; }, true, 1 / 2.4, 1 / 2.4) });
  const floor = phys({ roughness: .13, map: paint(1024, (u, v) => { if (joint(u, v, 2, 2)) return [.12, .12, .12]; const k = fbm(u, v, 1), g = veins(v, u) * .07; return [.20 + (k - .5) * .16 + g, .205 + (k - .5) * .16 + g, .21 + (k - .5) * .16 + g]; }, true, 1 / 1.6, 1 / 1.6) });
  const door = brushed('#d3d6d7', .27, false, 3), trim = brushed('#c6c9cb', .34, false, 3), inner = brushed('#cfc9bd', .36, false, 3), plaster = phys({ color: '#d8d2c8', roughness: .9 });
  // lobby
  const w = new THREE.Shape(); w.moveTo(-3, 0); w.lineTo(3, 0); w.lineTo(3, 3); w.lineTo(-3, 3); const o = new THREE.Path(); o.moveTo(-.575, 0); o.lineTo(-.575, 2.175); o.lineTo(.575, 2.175); o.lineTo(.575, 0); w.holes.push(o); put(slab(w, .09), stone, 0, 0, -.09);
  put(new THREE.ShapeGeometry(new THREE.Shape([[-3, -5], [3, -5], [3, .09], [-3, .09]].map(p => new THREE.Vector2(...p)))).rotateX(-Math.PI / 2), floor);
  box(6, .1, 5.2, plaster, 0, 2.95, 2.5); box(.1, 3, 5.2, plaster, -2.35, 1.5, 2.5); box(6, 3, .1, phys({ color: '#8d8478', roughness: .8 }), 0, 1.5, 5); box(.1, 3, 5.2, plaster, 2.9, 1.5, 2.5);
  // steel surround
  const s = new THREE.Shape([[-.69, 0], [-.55, 0], [-.55, 2.15], [.55, 2.15], [.55, 0], [.69, 0], [.69, 2.31], [-.69, 2.31]].map(p => new THREE.Vector2(...p))); put(slab(s, .13, .004), trim, 0, 0, -.095);
  // doors, a little open
  for (const d of [-1, 1]) { box(.56, 2.14, .035, door, d * (.28 + .315), 1.075, -.125, .003); box(.012, 2.12, .03, dark, d * .318, 1.075, -.127); }
  box(1.5, .012, .12, steel(.35), 0, .004, -.13); for (const z of [-.11, -.15]) box(1.5, .014, .008, dark, 0, .0045, z);
  // cabin
  const D = -1.72; box(1.7, .06, 1.6, phys({ color: '#a3927c', roughness: .25 }), 0, -.032, -.98); box(1.7, .06, 1.6, plaster, 0, 2.42, -.98);
  for (const d of [-1, 1]) { box(.05, 2.45, 1.6, inner, d * .8, 1.2, -.98); for (let i = 1; i < 3; i++) box(.004, 2.3, .012, dark, d * .7735, 1.2, -.2 - i * .5); const r = cyl(.019, 1.2, chrome, d * .72, .92, -.98); r.rotation.x = Math.PI / 2; for (const z of [-.5, -1.45]) { const k = cyl(.009, .06, chrome, d * .748, .92, z); k.rotation.z = Math.PI / 2; } }
  box(1.7, .98, .05, inner, 0, .47, D); box(1.7, .5, .05, inner, 0, 2.2, D); box(1.55, 1.0, .02, phys({ color: '#eef1f1', metalness: 1, roughness: .015 }), 0, 1.45, D + .02); box(1.56, .014, .03, chrome, 0, .945, D + .025); box(1.56, .014, .03, chrome, 0, 1.955, D + .025);
  { const r = cyl(.019, 1.34, chrome, 0, .9, D + .09); r.rotation.z = Math.PI / 2; for (const x of [-.45, .45]) { const k = cyl(.009, .07, chrome, x, .9, D + .055); k.rotation.x = Math.PI / 2; } }
  box(1.02, .02, .9, glow('#fff1da', 7), 0, 2.385, -.98, .008); area('#fff4e6', 24, .95, .85, [0, 2.36, -.98], [0, 0, -.98]);
  // indicator over the doors and the call panel
  box(.42, .105, .014, phys({ color: '#050606', roughness: .06 }), 0, 2.232, .04, .006);
  put(new THREE.PlaneGeometry(.36, .08), phys({ color: '#000', roughness: .3, emissive: new THREE.Color('#fff'), emissiveIntensity: 5, emissiveMap: draw(720, 160, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 720, 160); g.fillStyle = '#ff5a2e'; g.beginPath(); g.moveTo(250, 112); g.lineTo(300, 40); g.lineTo(350, 112); g.fill(); g.font = '700 128px Bahnschrift,Arial'; g.fillText('5', 395, 126); }) }), 0, 2.232, .0485);
  const P = new THREE.Group(); P.position.set(1.0, 1.12, .002); scene.add(P); put(slab(rrect(.125, .36, .012), .012, .003), brushed('#c4c7c9', .22, false, 6), 0, 0, 0, P); box(.085, .075, .004, phys({ color: '#050606', roughness: .06 }), 0, .115, .0125, .0015, P);
  put(new THREE.PlaneGeometry(.07, .055), phys({ color: '#000', emissive: new THREE.Color('#fff'), emissiveIntensity: 5, emissiveMap: draw(280, 220, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 280, 220); g.fillStyle = '#ff5a2e'; g.font = '700 190px Bahnschrift,Arial'; g.fillText('5', 88, 176); }) }), 0, .115, .0152, P);
  [[.01, 1], [-.075, 0]].forEach(([y, on]) => { const b = new THREE.Group(); b.position.set(0, y, .012); P.add(b); const ring = put(new THREE.TorusGeometry(.0235, .0026, 16, 64), on ? glow('#ffb35c', 14) : steel(.2), 0, 0, .001, b); ring.scale.z = .7; const k = cyl(.0205, .008, steel(.18), 0, 0, .002, b); k.rotation.x = Math.PI / 2; const a = new THREE.Shape([[-.007, -.004], [.007, -.004], [0, .008]].map(p => new THREE.Vector2(...p))); const m = put(new THREE.ShapeGeometry(a), on ? glow('#ffb35c', 10) : dark, 0, 0, .0064, b); if (!on) m.rotation.z = Math.PI; });
  // light: two long ceiling strips and wall washers
  for (const z of [.95, 2.5]) { box(3.4, .03, .1, glow('#fff3e2', 7), -.1, 2.892, z); area('#fff0de', 19, 3.4, .14, [-.1, 2.86, z], [-.1, 0, z]); }
  area('#dfe9f0', 2.2, 2.2, 2.2, [-2.2, 1.6, 3], [0, 1, 0]);
  return { from: [1.12, 1.19, 3.95], to: [.12, 1.19, 0], fov: 36, bg: '#101010', ex: 1.2, b: 12 };
}

/* ---------- 2. television wall with air conditioner (metres) ---------- */
async function electronics() {
  const grain = (u, v) => { const w = fbm(u, v * .5, 0, 3); return N[3](u * 64 + w * 5, v * 4) * .5 + N[5](u * 256, v * 6) * .3 + Math.sin((u * 9 + w * 5) * Math.PI * 2) * .1 + .1; };
  const oak = (rx, ry) => phys({ roughness: .42, map: paint(1024, (u, v) => { const g = grain(u, v); return [mix(.42, .68, g), mix(.29, .50, g), mix(.19, .35, g)]; }, true, rx, ry) });
  const wall = phys({ color: '#cfc9bf', roughness: .92, normalMap: relief(512, (u, v) => fbm(u, v, 3, 3), .5, 1.2, 1.2) }), black = phys({ color: '#08090a', roughness: .32 }), white = phys({ color: '#f1f1ee', roughness: .28, clearcoat: .5, clearcoatRoughness: .12 }), cream = phys({ color: '#e9e3d8', roughness: .85 });
  put(new THREE.PlaneGeometry(9, 6), wall, 0, 1.5, 0); put(new THREE.PlaneGeometry(9, 7).rotateX(-Math.PI / 2), oak(5, 2), 0, 0, 3);
  // ribbed timber panel with a line of light down both sides
  const timber = oak(.5, .8), PX = -.05, PW = 2.02; for (let i = 0; i < 34; i++) { const t = timber.clone(); t.map = timber.map.clone(); t.map.offset.set(R(), R()); t.map.needsUpdate = true; box(.044, 3.2, .035, t, PX - PW / 2 + .03 + i * (PW - .06) / 33, 1.6, .03, .004); } box(PW, 3.2, .012, phys({ color: '#17120e', roughness: .9 }), PX, 1.6, .008);
  for (const d of [-1, 1]) box(.012, 3.2, .012, glow('#ffc684', 8), PX + d * (PW / 2 + .012), 1.6, .012);
  // television
  const T = new THREE.Group(); T.position.set(-.05, 1.3, .1); scene.add(T); box(1.56, .895, .03, black, 0, 0, 0, .006, T);
  const film = await picture('/a/time/dusk-l.webp'); put(new THREE.PlaneGeometry(1.54, .866), phys({ color: '#020202', roughness: .12, emissive: new THREE.Color('#fff'), emissiveIntensity: 1.35, emissiveMap: film }), 0, .006, .0156, T); box(.5, .3, .05, black, 0, 0, -.035, .01, T);
  // low cabinet, sound bar, a lamp and a few things on top
  const C = oak(1.1, 1.1); box(2.3, .035, .44, C, -.05, .5, .26, .004); box(2.3, .035, .44, C, -.05, .17, .26, .004); for (const x of [-1.18, 1.08]) box(.035, .33, .44, C, x, .335, .26, .003); for (let i = 0; i < 3; i++) box(.742, .288, .018, i === 1 ? black : cream, -.8 + i * .75, .335, .47, .003); box(1.9, .1, .3, black, -.05, .09, .24);
  { const S = new THREE.Group(); S.position.set(-.05, .555, .3); scene.add(S); put(slab(rrect(.98, .072, .03), .1, .006), phys({ color: '#15171a', roughness: .72, normalMap: relief(256, (u, v) => (Math.sin(u * Math.PI * 128) * Math.sin(v * Math.PI * 128) + 1) / 2, .5, 6, 6) }), 0, 0, -.05, S); box(.03, .004, .002, glow('#dff3ff', 6), .42, 0, .0515, 0, S); }
  { const L = new THREE.Group(); L.position.set(.86, .518, .25); scene.add(L); cyl(.075, .016, phys({ color: '#b88a4a', metalness: 1, roughness: .25 }), 0, .008, 0, L); cyl(.007, .3, phys({ color: '#b88a4a', metalness: 1, roughness: .25 }), 0, .16, 0, L); const sh = put(new THREE.CylinderGeometry(.085, .115, .17, 64, 1, true), phys({ color: '#f4e4c8', roughness: .9, side: THREE.DoubleSide, emissive: new THREE.Color('#ffcf94'), emissiveIntensity: 3.2 }), 0, .34, 0, L); }
  { const v = new THREE.LatheGeometry([[0, 0], [.05, 0], [.075, .05], [.07, .12], [.035, .19], [.03, .23], [.036, .245]].map(p => new THREE.Vector2(...p)), 64); put(v, phys({ color: '#2f6f6c', roughness: .3, clearcoat: 1, clearcoatRoughness: .08, side: THREE.DoubleSide }), -.98, .518, .25); [['#e6dfd2', .24], ['#8c2a2a', .22], ['#24484a', .2]].forEach(([c, w], i) => { const b = box(w, .026, .17, phys({ color: c, roughness: .7 }), -.74, .532 + i * .027, .25, .003); b.rotation.y = .1 - i * .13; }); }
  // split air conditioner
  const A = new THREE.Group(); A.position.set(.12, 2.12, .055); scene.add(A); const AW = 1.02, a = new THREE.Shape(); a.moveTo(0, .02); a.lineTo(0, .3); a.lineTo(.165, .3); a.bezierCurveTo(.215, .298, .226, .25, .224, .19); a.bezierCurveTo(.222, .12, .205, .07, .17, .042); a.lineTo(.09, 0); a.lineTo(.02, 0);
  const shell = put(slab(a, AW, .009, 40), white, 0, 0, 0, A); shell.rotation.y = -Math.PI / 2; shell.position.x = AW / 2; // side view, pulled out along the wall
  const lip = put(slab(rrect(AW - .07, .012, .005), .072, .002), white, 0, .012, .118, A); lip.rotation.x = .62; const slot = box(AW - .075, .005, .066, dark, 0, .0175, .14, 0, A); slot.rotation.x = .52;
  box(AW - .02, .0025, .004, phys({ color: '#a9abaa', roughness: .6 }), 0, .098, .2145, 0, A); put(new THREE.PlaneGeometry(.075, .035), phys({ color: '#f1f1ee', roughness: .3, emissive: new THREE.Color('#fff'), emissiveIntensity: 2.2, emissiveMap: draw(300, 140, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 300, 140); g.fillStyle = '#9fe6ff'; g.font = '600 112px Bahnschrift,Arial'; g.fillText('24°', 60, 110); }) }), .38, .17, .2265, A);
  // switch and socket plates on the plain wall
  const plate = (x, y, w, f) => { const g = new THREE.Group(); g.position.set(x, y, 0); scene.add(g); put(slab(rrect(w, .09, .008), .011, .003), white, 0, 0, 0, g); f(g); };
  plate(1.29, 1.18, .15, g => { for (const x of [-.045, 0, .045]) { const k = box(.038, .062, .007, white, x, 0, .012, .002, g); k.rotation.x = x ? .09 : -.09; } }); plate(1.29, 1.05, .15, g => { for (const x of [-.036, .036]) { for (const [dx, dy, w, h] of [[-.011, -.008, .006, .012], [.011, -.008, .006, .012], [0, .014, .007, .014]]) box(w, h, .001, dark, x + dx, dy, .0112, 0, g); } });
  // window light from the left, soft fill
  area('#eaf2ff', 7.5, 1.8, 2.2, [-3.1, 1.9, 2.6], [0, 1.1, 0]); area('#ffe9cf', 2.6, 2.4, 1.2, [1.2, 3.4, 2.6], [0, .8, 0]);
  return { from: [-.62, 1.36, 3.95], to: [.06, 1.36, 0], fov: 37, bg: '#5d5a55', env: () => [.16, .165, .175], ex: 1.05, b: 8 };
}

/* ---------- 3. hardware on a stone top (1 = 10 cm) ---------- */
function hardware() {
  const top = phys({ roughness: .5, map: paint(1024, (u, v) => { const k = fbm(u, v, 1), s = N[5](u * 256, v * 256) > .93 ? .05 : 0; return [.105 + (k - .5) * .11 + s, .125 + (k - .5) * .115 + s, .13 + (k - .5) * .115 + s]; }, true, .3, .3), roughnessMap: paint(512, (u, v) => [0, .75 + fbm(u, v, 2) * .5, 0], false, .5, .5), normalMap: relief(512, (u, v) => fbm(u, v, 3, 3), .35, .5, .5) });
  put(new THREE.ShapeGeometry(new THREE.Shape([[-9, -9], [9, -9], [9, 9], [-9, 9]].map(p => new THREE.Vector2(...p)))).rotateX(-Math.PI / 2), top);
  const satin = brushed('#cfd1d2', .25, true, 1.2), zinc = steel(.27), smooth = steel(.2), brass = phys({ color: '#d9ac57', metalness: 1, roughness: .2 }), brushedBrass = brushed('#d3a552', .26, false, 2), yellow = phys({ color: '#d8b15c', metalness: 1, roughness: .3 });
  const group = (x, z, ry = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); return g; };
  // threads: radius depends on height and angle together, which makes a real spiral
  const thread = (r, d, pitch, len, taper = 0) => { const na = 72, ny = Math.ceil(len / pitch * 14), pos = [], idx = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= na; i++) { const y = j / ny * len, th = i / na * Math.PI * 2, f = ((y / pitch + i / na) % 1 + 1) % 1, saw = Math.abs(f - .5) * 2, k = Math.min(1, y / (pitch * .9)), tp = taper ? cl(y / taper) : 1, q = (r - d * mix(1, 1 - ss(.12, .88, saw), k)) * mix(.12, 1, tp); pos.push(Math.cos(th) * q, y, Math.sin(th) * q); if (i < na && j < ny) { const a = j * (na + 1) + i; idx.push(a, a + na + 1, a + 1, a + 1, a + na + 1, a + na + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
  const hex = (af, h, bore = 0) => { const r = af / Math.sqrt(3), s = new THREE.Shape(Array.from({ length: 6 }, (_, i) => new THREE.Vector2(Math.cos(i * Math.PI / 3) * r, Math.sin(i * Math.PI / 3) * r))); if (bore) hole(s, 0, 0, bore); return slab(s, h, .009, 40).rotateX(-Math.PI / 2); };
  const bolt = (p, len, m = zinc) => { const g = new THREE.Group(); p.add(g); put(hex(.19, .078), m, 0, len, 0, g); cyl(.0905, .006, m, 0, len - .003, 0, g); cyl(.0585, len * .38, m, 0, len * .81, 0, g); put(thread(.0585, .0085, .0185, len * .63), m, 0, 0, 0, g); cyl(.048, .004, m, 0, 0, 0, g); return g; };
  const lying = (x, z, ry, len, r) => { const g = group(x, z, ry), b = bolt(g, len); b.rotation.z = Math.PI / 2 - Math.asin((.095 - .058) / len) ; b.position.set(len / 2, .0585, 0); b.rotation.x = r; return g; };
  const nut = (x, z, ry, y = 0) => { const g = group(x, z, ry); put(hex(.19, .1, .054), zinc, 0, y, 0, g); const t = put(thread(.0605, .0085, .0185, .096), phys({ color: '#b9bcbe', metalness: 1, roughness: .35, side: THREE.DoubleSide }), 0, y + .002, 0, g); return g; };
  const washer = (x, z, y = 0, tilt = 0) => { const g = group(x, z), m = put(flat(slab(hole(new THREE.Shape().absarc(0, 0, .12, 0, Math.PI * 2), 0, 0, .064), .02, .003, 64)), zinc, 0, y, 0, g); m.rotation.z = tilt; return g; };
  const screw = (x, z, ry) => { const g = group(x, z, ry), s = new THREE.Group(); g.add(s); put(thread(.026, .0105, .026, .36, .07), yellow, 0, 0, 0, s); cyl(.019, .09, yellow, 0, .4, 0, s); cyl(.02, .034, yellow, 0, .459, 0, s, .048); cyl(.048, .006, yellow, 0, .479, 0, s); for (const r of [0, Math.PI / 2]) { const c = box(.05, .004, .011, dark, 0, .4815, 0, 0, s); c.rotation.y = r; } s.rotation.z = Math.PI / 2 - .06; s.position.set(.24, .024, 0); return g; };

  // lever handle on a long plate
  { const g = group(-.62, -.16, .3), s = rrect(.44, 2.3, .06); for (const y of [.98, -.98]) hole(s, 0, y, .034); put(flat(slab(s, .085, .014)), satin, 0, 0, 0, g);
    for (const z of [.98, -.98]) { cyl(.03, .05, zinc, 0, .035, z, g); const c = box(.045, .003, .01, dark, 0, .0615, z, 0, g); c.rotation.y = .6; }
    cyl(.135, .05, smooth, 0, .108, -.42, g); cyl(.137, .006, chrome, 0, .087, -.42, g); cyl(.085, .34, smooth, 0, .29, -.42, g);
    const p = new THREE.CatmullRomCurve3([[0, .4, -.42], [.02, .47, -.42], [.09, .515, -.42], [.3, .525, -.42], [.75, .522, -.425], [1.15, .515, -.45], [1.27, .5, -.462]].map(q => new THREE.Vector3(...q)), false, 'centripetal'); put(new THREE.TubeGeometry(p, 160, .088, 48), smooth, 0, 0, 0, g); put(new THREE.SphereGeometry(.088, 48, 32), smooth, 1.27, .5, -.462, g); put(new THREE.SphereGeometry(.088, 48, 32), smooth, 0, .4, -.42, g);
    // lock cylinder
    const e = new THREE.Shape(); e.absarc(0, .06, .085, -.95, Math.PI + .95); e.lineTo(-.05, -.14); e.absarc(0, -.14, .05, Math.PI, Math.PI * 2); put(flat(slab(e, .12, .006)), brushedBrass, 0, 0, .42, g); cyl(.066, .008, brass, 0, .122, .36, g); box(.014, .003, .075, dark, 0, .127, .36, 0, g); }
  // butt hinge, opened flat
  { const g = group(.88, -.74, -.42), L = 1.02, leaf = d => { const s = new THREE.Shape(); s.moveTo(0, -L / 2); s.lineTo(.4, -L / 2); s.lineTo(.4, L / 2); s.lineTo(0, L / 2); for (const [x, y] of [[.27, .36], [.16, .12], [.27, -.12], [.16, -.36]]) hole(s, x, y, .036); const m = put(flat(slab(s, .032, .004)), satin, d * .045, .0, 0, g); if (d < 0) m.rotation.y = Math.PI; for (const [x, y] of [[.27, .36], [.16, .12], [.27, -.12], [.16, -.36]]) { const c = put(new THREE.CylinderGeometry(.056, .034, .02, 48, 1, true), phys({ color: '#c9cbcc', metalness: 1, roughness: .3, side: THREE.DoubleSide }), d * (.045 + x), .0235, d * -y, g); } };
    leaf(1); leaf(-1); for (let i = 0; i < 5; i++) { const k = cyl(.062, L / 5 - .008, satin, 0, .062, -L / 2 + L / 10 + i * L / 5, g); k.rotation.x = Math.PI / 2; } for (const d of [-1, 1]) { const c = put(new THREE.SphereGeometry(.05, 40, 24), chrome, 0, .062, d * (L / 2 + .008), g); c.scale.z = .7; } const pin = cyl(.034, L, chrome, 0, .062, 0, g); pin.rotation.x = Math.PI / 2; }
  // padlock with its key
  { const g = group(.62, .5, .38), s = rrect(.6, .5, .05); put(flat(slab(s, .25, .022)), brushedBrass, 0, 0, 0, g); const q = [[-.2, .2], [-.2, .42], [-.17, .55], [-.09, .635], [0, .66], [.09, .635], [.17, .55], [.2, .42], [.2, .2]].map(([x, y]) => new THREE.Vector3(x, .125, -y)); put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q, false, 'centripetal'), 120, .047, 40), chrome, 0, 0, 0, g); for (const x of [-.2, .2]) { const c = cyl(.06, .012, steel(.3), x, .125, -.252, g); c.rotation.x = Math.PI / 2; } const mark = put(flat(slab(rrect(.34, .012, .005), .004)), phys({ color: '#7c5a22', metalness: 1, roughness: .5 }), 0, .2485, -.06, g); const m2 = put(flat(slab(rrect(.34, .012, .005), .004)), phys({ color: '#7c5a22', metalness: 1, roughness: .5 }), 0, .2485, .06, g); }
  const key = (x, z, ry, y, tilt) => { const g = group(x, z, ry), s = new THREE.Shape(); s.absarc(0, 0, .13, .38, Math.PI * 2 - .38); s.lineTo(.62, -.045); s.lineTo(.66, 0); s.lineTo(.6, .02); for (let i = 0; i < 6; i++) { const a = .56 - i * .062; s.lineTo(a, [.0, .03, .008, .034, .012, .036][i]); s.lineTo(a - .026, [.026, .006, .036, .012, .03, .046][i]); } s.lineTo(.17, .048); hole(s, -.055, 0, .034); const m = put(flat(slab(s, .022, .004)), phys({ color: '#d5d3cc', metalness: 1, roughness: .2 }), 0, y, 0, g); m.rotation.z = tilt; return g; }; key(.2, 1.02, .22, 0, 0); key(.3, 1.13, -.32, .024, .02);
  // bolts, nuts, washers and screws
  lying(-.74, 1.25, .2, .62, .3); lying(-.7, 1.51, .04, .62, 1.1); { const g = group(.02, .62); const b = bolt(g, .5); b.rotation.z = Math.PI; b.position.y = .578; }
  nut(-1.16, .5, .2); nut(-.06, 1.42, .6); nut(1.16, .98, .1); washer(1.0, 1.2); washer(-.2, 1.12, 0); washer(-.12, 1.2, .021, .05); washer(.36, -1.12);
  screw(.62, 1.44, .3); screw(1.12, .46, 1.25); screw(.02, .3, .9); screw(.12, -.02, .35); screw(-1.2, .26, 1.1);
  // softboxes, as in a product photo
  area('#ffffff', 7.4, 3.4, 2.2, [-1.6, 4.4, -3.2], [0, 0, 0]); area('#dcecff', 7, .9, 4.2, [4.2, 2.6, .6], [0, 0, 0]); area('#ffe6c8', 3.2, 1.2, 3, [-4.2, 2.2, 1.6], [0, 0, 0]);
  return { from: [.27, 4.35, 3.75], to: [-.08, .08, .15], fov: 31.5, bg: '#0b1213', env: (u, v) => { const k = ss(.35, 1, v); return [.05 + k * .3, .06 + k * .31, .065 + k * .33]; }, ex: 1.02, b: 8, dof: 5.6 };
}

/* ---------- drawing ---------- */
window.begin = async (name, w, h, samples) => {
  const renderer = new THREE.WebGPURenderer({ antialias: false, trackTimestamp: true }); renderer.setPixelRatio(1); renderer.setSize(w, h); renderer.toneMapping = THREE.ACESFilmicToneMapping; document.body.appendChild(renderer.domElement); await renderer.init();
  const o = await ({ lift, electronics, hardware })[name](); renderer.toneMappingExposure = o.ex; scene.background = new THREE.Color(o.bg); if (o.env) scene.environment = sky(o.env);
  const cam = new THREE.PerspectiveCamera(o.fov, w / h, .05, 60); cam.position.set(...o.from); cam.lookAt(...o.to); cam.updateMatrixWorld(); scene.updateMatrixWorld(true);
  const pt = new WebGPUPathTracer(renderer); pt.maxBounces = o.b; pt.maxSamples = samples; pt.filterGlossyFactor = .6; pt.dynamicLowRes = false; pt.renderDelay = 0; pt.fadeDuration = 0; pt.targetFrameTime = 60; pt.clampIndirect = 2.5; window.info = 'building'; window.ready = false;
  pt.addEventListener('progress', e => { window.info = `${e.stage} ${e.progress == null ? '' : Math.round(e.progress * 100) + '%'} ${e.samples ? JSON.stringify(e.samples) : ''}`; }); pt.addEventListener('complete', () => { window.ready = true; });
  await pt.setScene(scene, cam); const go = () => { pt.renderSample(); requestAnimationFrame(go); }; go();
};
