// Camera moves for every scroll sequence. t runs 0..1.
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)); const ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }; const lin = (a, b, x) => cl((x - a) / (b - a)); const mix = (a, b, t) => a + (b - a) * t;
const K = { land: [[0, -82, 60, 98, 1, 34], [.42, -58, 26, 96, 14, 34], [1, -30, -7, 75, 17.6, 36]], port: [[0, -82, 60, 120, 2, 34], [.42, -58, 24, 118, 15, 34], [1, -31, -4, 100, 17, 34]] };
export function hero(t, port) { // plot -> wireframe -> street at dusk
  const k = port ? K.port : K.land, f = i => { const a = k[0][i], b = k[1][i], c = k[2][i], m = (c - a) * .9, h = (p0, p1, m0, m1, s) => { const s2 = s * s, s3 = s2 * s; return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * m1; }; return t < .42 ? h(a, b, (b - a) * .6, m * .42, t / .42) : h(b, c, m * .58, (c - b) * .15, (t - .42) / .58); };
  const solid = lin(.36, .7, t) * 46;
  return { w: port ? 720 : 1600, h: port ? 1280 : 900, n: t < .4 ? 24 : 36, az: f(1), el: f(2), dist: f(3), ty: f(4), fov: f(5), sx: port ? 0 : .165 * ss(0, .3, t), sy: port ? -.13 : .02 * ss(.5, 1, t), plot: lin(0, .1, t), share: lin(.05, .2, t), shareA: 1 - ss(.66, .76, t), line: lin(.12, .4, t) * 43, lineA: .8 * (1 - ss(.62, .76, t)), solid: solid >= 45.9 ? 999 : solid, mood: 'ink', mood2: 'dusk', mt: ss(.58, .84, t), ring: t < .6 ? 0 : Math.pow(lin(.6, .93, t), 1.6) * 420 + 2, win: ss(.7, .98, t), city: t > .6 ? 1 : 0, ex: 1.08, litP: .2, fog: mix(.0032, .0046, ss(.6, .95, t)), ap: .5 * ss(.5, .9, t) };
}
const D = { wet: 0, win: 0, ex: 1.04, n: 32 };
// each open project gets its own light and its own camera move: detail first, then the whole tower
const PR = {
  momela: [{ mood: 'dusk', win: 1, wet: 1, ex: 1.08 }, [-14, 9, 30, 33, 34], [-33, -4, 72, 17.4, 36]],
  rose: [{ ...D, mood: 'day' }, [-72, -14, 34, 22, 40], [-40, -6, 70, 16.6, 36]],
  famous: [{ ...D, mood: 'gold', saz: -50 }, [-18, -34, 26, 24, 44], [-44, -5, 74, 18, 36]],
  apon: [{ ...D, mood: 'gold', saz: 20 }, [34, 4, 32, 27, 36], [-24, -5, 82, 18.8, 37]]
};
const glide = t => 1 - Math.pow(1 - t, 2.3) * (1 - .12 * t); // quick start, long soft stop
export function project(t, port, id) { const [l, a, b] = PR[id], e = glide(t), m = i => mix(a[i], b[i], e); return { ...l, w: port ? 720 : 1600, h: port ? 1280 : 900, n: id === 'momela' || id === 'rose' ? 17 : 13, az: m(0), el: m(1), dist: m(2) * (port ? mix(1, 1.22, e) : 1), ty: m(3), fov: m(4), sx: port ? 0 : .17, sy: port ? -.12 : 0 }; }
export function build(t, port) { // construction film
  const e = ss(0, 1, t); return { ...D, mood: 'day', mood2: 'gold', mt: ss(.45, 1, t), w: port ? 720 : 1600, h: port ? 1280 : 900, pg: mix(.02, 1, Math.pow(t, .92)), az: mix(-58, 24, e), el: mix(16, 2, ss(.1, .9, t)), dist: mix(40, 66, ss(0, .75, t)) * (port ? 1.2 : 1), ty: mix(4, 14, ss(0, .8, t)), fov: 36, sx: port ? 0 : .13, sy: port ? -.12 : .03, saz: -52, sel: 40 };
}
export function duoBuild(t) { const e = ss(0, 1, t); t = mix(t, e, .5); return { ...D, n: 18, mood: 'gold', saz: 46, sel: 30, w: 1080, h: 1200, pg: mix(.05, 1, t), ex: 1.2, az: mix(52, 26, e), el: mix(22, 12, e), dist: mix(70, 102, e), ty: mix(8, 15.5, e), fov: 34, sy: -.12 }; }
export function duoLand(t) { const e = mix(t, ss(0, 1, t), .7); return { ...D, n: 18, mood: 'gold', saz: -70, sel: 34, w: 1080, h: 1200, ex: 1.42, az: mix(-52, -18, e), el: mix(24, 46, e), dist: mix(70, 98, e), ty: 0, tx: mix(2, 0, e), fov: 36, sy: -.15, shareA: ss(.06, .16, t), plot: lin(.08, .4, t), share: lin(.34, .72, t), hot: ss(.7, .88, t) }; }
export function turn(i, n, id) { return { ...(id === 'momela' ? { mood: 'dusk', win: 1, wet: 1, ex: 1.1 } : { ...D, mood: 'gold', sel: 34 }), w: 900, h: 900, n: 18, az: -33 + i * 360 / n, el: 13, dist: id === 'apon' ? 112 : 98, ty: 16, fov: 32, cityMin: 138 }; }
export const START = .3; // the hero opens with a film of t 0..START, then the scroll takes over
export function intro(t, port) { const e = t < .5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t); return { ...hero(e * START, port), n: 16 }; }
export function flat(t) { const e = ss(0, 1, t); return { w: 1200, h: 960, n: 28, t: mix(t, e, .5), az: -62 + 30 * e, el: 62 - 17 * e, dist: 40, fov: 24 }; }
export function stage(pg) { return { ...D, mood: 'gold', saz: -8, sel: 36, w: 1600, h: 960, n: 72, pg, az: -37, el: 10, dist: 80, ty: 12.8, fov: 34, sx: .05, ex: 1.26 }; }

/* films between the five stages: same camera at both ends, a small drift between, and a band of light at the floor being worked on */
export const PG = [.03, .23, .5, .76, 1], LEVEL = [null, [0, 4], [1.2, 5.5], [2.4, 6.5], [6.5, 9.4]];
export function rise(i, t) { const e = ss(0, 1, t), s = Math.sin(Math.PI * t) ** 2, [a, b] = LEVEL[i], S = stage(0); return { ...S, w: 1280, h: 768, n: 16, pg: mix(PG[i - 1], PG[i], e), az: S.az + 9 * s, el: S.el + 3 * s, dist: S.dist - 7 * s, bandY: mix(a, b, e), bandA: ss(0, .12, t) * (1 - ss(.86, 1, t)) }; }
