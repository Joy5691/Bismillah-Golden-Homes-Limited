// Every still picture on the site: scene, file name, camera. No two share a view.
import { stage } from './cams.mjs';
const DAY = { mood: 'day', win: 0, wet: 0, ex: 1.05 }, GOLD = { mood: 'gold', win: 0, wet: 0, ex: 1.05 }, DUSK = { mood: 'dusk', win: 1, wet: 1, ex: 1.1 }, NIGHT = { mood: 'night', win: 1, wet: 1, ex: 1.15, litP: .45 };
const L = { w: 1600, h: 1200 }, W = { w: 1920, h: 1080 }, T = { w: 1200, h: 1500 }, P = { w: 900, h: 1300 };
const hour = { az: 31, el: -2, ty: 16, fov: 36 };
const time = {}; for (const [k, o] of Object.entries({ dawn: { ...GOLD, mood: 'dawn', win: .35, ex: 1.1, saz: 110, sel: 14 }, day: { ...DAY, saz: 62 }, dusk: DUSK, night: NIGHT })) { time[`time/${k}-l`] = { ...W, ...hour, dist: 76, sx: .15, ...o }; time[`time/${k}-p`] = { ...P, ...hour, dist: 98, sy: -.03, ...o }; }
const card = { ...T, fov: 34 };
export const STILLS = {
  momela: {
    ...time,
    'proj/momela': { ...card, ...DUSK, az: -27, el: -4, dist: 88, ty: 17 },
    'proj/momela-d1': { ...L, ...DUSK, az: -33, el: 24, dist: 36, ty: 34, tz: 2, fov: 36 },
    'proj/momela-d2': { ...L, ...DUSK, az: -42, el: 6, dist: 15, ty: 19.6, tx: -5, tz: 8, fov: 42 },
    'proj/momela-d3': { ...L, ...DUSK, az: -16, el: 1, dist: 19, ty: 3.6, tx: -1, tz: 9, fov: 46 },
    'shots/pergola': { ...L, ...GOLD, az: -52, el: -16, dist: 19, ty: 33.5, tx: -6, tz: 6, fov: 48 },
    'shots/portholes': { ...L, ...DAY, az: 26, el: -8, dist: 22, ty: 33, tx: 6, tz: 7, fov: 40 },
    'shots/lookup': { ...L, ...DAY, eye: [-3, 1.5, 25], tx: -3, ty: 24, tz: 8, fov: 62, ex: 1.1 },
    'shots/side': { ...L, ...GOLD, az: -78, el: 4, dist: 58, ty: 17, fov: 40, saz: -100 },
    'shots/aerial': { ...W, ...DUSK, ex: 1.5, fog: .002, az: 42, el: 40, dist: 96, ty: 10, fov: 38, sx: .1 },
    'shots/wire': { ...L, az: -50, el: 24, dist: 96, ty: 15, line: 60, lineA: .8, solid: 0, mood: 'ink', ring: 0, win: 0, shareA: 1, share: 1, city: 0, n: 48 },
    'shots/cmp-b': { ...L, ...DUSK, az: 36, el: 10, dist: 84, ty: 16, fov: 34 },
    'shots/cmp-a': { ...L, az: 36, el: 10, dist: 84, ty: 16, fov: 34, line: 60, lineA: .85, solid: 0, mood: 'ink', ring: 0, win: 0, shareA: 1, share: 1, city: 0, n: 48 },
    'shots/og': { ...DUSK, w: 1200, h: 630, az: -30, el: -5, dist: 74, ty: 16.5, sx: .18, fov: 36 }
  },
  rose: {
    'proj/rose': { ...card, ...DAY, az: -44, el: -5, dist: 84, ty: 16.5 },
    'proj/rose-d1': { ...L, ...DAY, az: -34, el: -12, dist: 20, ty: 25, tx: -7, tz: 7, fov: 44 },
    'proj/rose-d2': { ...L, ...GOLD, az: 14, el: 8, dist: 18, ty: 20, tx: 2.4, tz: 8, fov: 44 },
    'proj/rose-d3': { ...L, ...DUSK, az: -30, el: 2, dist: 26, ty: 5, tx: -2, tz: 9, fov: 46 },
    'shots/rose-roof': { ...L, ...GOLD, az: -22, el: 22, dist: 42, ty: 31, fov: 38 }
  },
  famous: {
    'proj/famous': { ...card, ...GOLD, az: -38, el: -5, dist: 90, ty: 18, saz: -50 },
    'proj/famous-d1': { ...L, ...GOLD, eye: [-13, 2, 27], tx: -5.5, ty: 23, tz: 10, fov: 58 },
    'proj/famous-d2': { ...L, ...GOLD, az: -62, el: 10, dist: 19, ty: 27, tx: -5, tz: 9, fov: 44 },
    'proj/famous-d3': { ...L, ...GOLD, az: 22, el: 18, dist: 48, ty: 30, fov: 40 }
  },
  apon: {
    'proj/apon': { ...card, ...GOLD, az: 30, el: -5, dist: 98, ty: 19, saz: 70 },
    'proj/apon-d1': { ...L, ...GOLD, az: 34, el: 2, dist: 17, ty: 21, tx: 9, tz: 10, fov: 44, saz: 60 },
    'proj/apon-d2': { ...L, ...DAY, eye: [1, 1.6, 26], tx: 1, ty: 26, tz: 9, fov: 62 },
    'proj/apon-d3': { ...L, ...DUSK, az: -30, el: 24, dist: 62, ty: 34, fov: 38 },
    'shots/street': { ...W, ...DUSK, az: -50, el: -6, dist: 66, ty: 14, fov: 42 }
  },
  twin: { 'proj/twin': { ...card, ...GOLD, az: -28, el: -5, dist: 118, ty: 21, tx: -9, saz: -60 } },
  view: { 'proj/view': { ...card, ...DAY, az: -30, el: -6, dist: 84, ty: 17 }, 'shots/view-green': { ...L, ...GOLD, az: -20, el: -4, dist: 20, ty: 22, tx: -6, tz: 9, fov: 42 } },
  tower: { 'proj/tower': { ...card, ...GOLD, az: 36, el: -5, dist: 84, ty: 16.5, saz: 62 } },
  garden: { 'proj/garden': { ...card, ...DAY, az: 42, el: -5, dist: 84, ty: 16, saz: 10 } },
  palace: { 'proj/palace': { ...card, ...DUSK, az: -36, el: -5, dist: 84, ty: 16 } },
  build: {
    ...Object.fromEntries([.03, .23, .5, .76, 1].map((p, i) => [`stage/${i}`, stage(p)])),
    'shots/site-aerial': { ...W, ...GOLD, az: -36, el: 24, dist: 74, ty: 10, fov: 38, pg: .5, sx: .12 },
    'shots/site-deck': { ...L, ...GOLD, az: -30, el: 16, dist: 22, ty: 15.5, tz: 2, fov: 46, pg: .36, saz: -70 },
    'shots/site-scaffold': { ...L, ...DAY, az: -64, el: -6, dist: 24, ty: 12, tx: -6, tz: 4, fov: 46, pg: .56 },
    'shots/site-yard': { ...L, ...GOLD, az: 24, el: 14, dist: 24, ty: 3, tx: 5, tz: 10, fov: 46, pg: .3, saz: 60 },
    'shots/site-brick': { ...L, ...DAY, az: 18, el: 4, dist: 17, ty: 11, tx: 2, tz: 8, fov: 46, pg: .48, saz: 46 },
    'shots/site-done': { ...L, ...DUSK, az: -24, el: 4, dist: 64, ty: 12.5, fov: 36, pg: 1 }
  },
  land: {
    'shots/land-l': { ...W, ...GOLD, ex: 1.3, az: -20, el: 34, dist: 60, ty: 0, fov: 36, sx: .17, sel: 32, shareA: 1, share: 1, hot: 1 },
    'shots/land-p': { ...P, ...GOLD, ex: 1.3, az: -20, el: 44, dist: 84, ty: 0, fov: 34, sy: -.16, sel: 32, shareA: 1, share: 1, hot: 1 },
    'shots/land-top': { ...W, ...GOLD, ex: 1.35, az: 14, el: 66, dist: 62, ty: 0, fov: 36, sel: 34, saz: -60, shareA: 1, share: 1, hot: 1 },
    'shots/land-low': { ...L, ...GOLD, ex: 1.1, az: -32, el: 7, dist: 36, ty: 2.4, fov: 42, sel: 22, shareA: 0 }
  }
};
