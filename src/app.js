import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CO, PROJECTS } from './data.mjs';
import { getUnits, addLead } from './store.js';
import './guard.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const B = document.body, A = B.dataset.a, lang = +B.dataset.lang, T = (e, b) => lang ? b : e;
const bn = v => lang ? String(v).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]) : String(v);
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const touch = matchMedia('(hover:none)').matches;
const tall = () => innerWidth / innerHeight < .9;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const pad = i => String(i).padStart(3, '0');
const put = (el, t) => { if (el._t !== t) { el._t = t; el.textContent = t; } }, vary = (el, k, v) => { v = v.toFixed(4); if (el['_' + k] !== v) { el['_' + k] = v; el.style.setProperty('--' + k, v); } }; // touch the page only when something really changed

/* Scrolling. Fingers, touchpads, keys and the scroll bar are left to the browser, which already moves them evenly.
   A mouse wheel moves in hard steps of 100 px, so each step becomes a target the page glides to, and everything tied to the scroll moves in the same frame.
   If a computer cannot keep up, the glide switches itself off and the browser's own scrolling is used. */
let moved = 0, glideTo = null, glideY = 0, stopGlide = () => { glideTo = null; };
const goTo = y => { stopGlide(); scrollTo({ top: y, behavior: still ? 'auto' : 'smooth' }); };
addEventListener('scroll', () => { moved = performance.now(); }, { passive: true });
if (!still && !touch) {
  let pad0 = -1e9, slowN = 0, n = 0, off = false;
  const canScroll = (e, d) => { for (let x = e.target; x && x !== B && x.nodeType === 1; x = x.parentElement) if (x.scrollHeight > x.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(x).overflowY) && (d > 0 ? x.scrollTop + x.clientHeight < x.scrollHeight - 1 : x.scrollTop > 0)) return true; };
  const notch = w => [w, w * devicePixelRatio].some(v => Math.abs(v) > 60 && Math.abs(v / 120 - Math.round(v / 120)) < .01); // a wheel step is 120, or 120 divided by the screen scale
  addEventListener('wheel', e => {
    const d = e.deltaY, w = e.wheelDeltaY; if (off || e.defaultPrevented || e.ctrlKey || e.shiftKey || !d || Math.abs(e.deltaX) > 1 || document.documentElement.classList.contains('menu-open')) return;
    if (!w || !notch(w)) { pad0 = e.timeStamp; stopGlide(); return; } if (e.timeStamp - pad0 < 500 || canScroll(e, d)) return; // a touchpad, or a box that scrolls by itself
    e.preventDefault(); if (glideTo === null) glideY = scrollY; glideTo = clamp((glideTo ?? scrollY) + (e.deltaMode ? d * 33 : d), 0, document.documentElement.scrollHeight - innerHeight);
  }, { passive: false });
  ['keydown', 'pointerdown', 'hashchange'].forEach(t => addEventListener(t, stopGlide, { passive: true }));
  gsap.ticker.add((t, ms) => {
    if (glideTo === null) return; if (Math.abs(scrollY - glideY) > 2) return stopGlide(); // something else moved the page
    n++; if (ms > 34) slowN++; if (n > 90) { if (slowN > 45) { off = true; scrollTo({ top: glideTo, behavior: 'smooth' }); return stopGlide(); } n = slowN = 0; }
    const g = glideTo - glideY, y = Math.abs(g) < .5 ? glideTo : glideY + g * (1 - Math.exp(-Math.min(ms, 50) / 1000 * 8)); scrollTo({ top: y, behavior: 'instant' }); glideY = scrollY; if (Math.abs(glideY - y) < 1) glideY = y; if (y === glideTo) glideTo = null; ScrollTrigger.update();
  }, false, true);
}

/* header: always see-through. Gone while reading down, back as a slim line when scrolling up, white or dark to suit what is under it */
const hd = $('#hd'); let ly = scrollY, turnY = ly, down = false;
const root = document.documentElement, wake = ms => setTimeout(() => root.classList.remove('wake'), ms), showing = () => root.classList.toggle('hd-on', hd.classList.contains('solid') && !hd.classList.contains('up'));
root.classList.add('wake'); if (!$('#loader')) wake(900); // the header's blur is drawn once, unseen, so its first real use does not hold up the scroll
const onScroll = () => {
  const y = Math.max(0, scrollY), d = y > ly; if (Math.abs(y - ly) < .5) return; if (d !== down) { down = d; turnY = ly; } ly = y;
  hd.classList.toggle('solid', y > 24); if (y < 90) hd.classList.remove('up'); else if (down && y - turnY > 12) hd.classList.add('up'); else if (!down && turnY - y > 36) hd.classList.remove('up'); showing();
};
addEventListener('scroll', onScroll, { passive: true }); hd.classList.toggle('solid', ly > 24); showing();
{ const under = new Set(), io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? under.add(e.target) : under.delete(e.target)); const t = [...under].pop(); if (!t) return; const dark = t.matches('.on-dark,.hour,.ft,.strip'); hd.classList.toggle('night', dark); hd.classList.toggle('day', !dark); }, { rootMargin: `-30px 0px ${31 - innerHeight}px` }); $$('main section,.ft').forEach(s => io.observe(s)); }
const bg = $('#burger'), menu = $('#menu');
/* the menu is one curtain: it comes down and goes back up along the same path, at the same speed. The header turns white as the edge passes it, both ways */
let inkT = 0; const isOpen = () => menu.classList.contains('on');
const setMenu = (o, now) => { menu.classList.toggle('cut', !!now); menu.classList.toggle('on', o); menu.inert = !o; bg.setAttribute('aria-expanded', o); root.classList.toggle('menu-open', o); clearTimeout(inkT); inkT = setTimeout(() => root.classList.toggle('menu-ink', o), now || still ? 0 : o ? 225 : 430); };
bg.onclick = () => setMenu(!isOpen()); menu.onclick = e => { const a = e.target.closest('a'); if (a && a.hash && a.pathname === location.pathname) setMenu(false); };
addEventListener('pageshow', e => e.persisted && setMenu(false, true)); matchMedia('(min-width:1241px)').addEventListener('change', e => e.matches && setMenu(false, true));
addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { setMenu(false); bg.focus(); } });

/* ---------- pictures moved by hand: the hero (by the scroll) and the 360 views (by dragging) ----------
   A .reel file holds many pictures that the graphics chip unpacks in about 3 ms each. Browsers that cannot open it get numbered .webp pictures instead.
   `goal` is where the visitor is, `cur` glides after it, and the two nearest pictures are mixed, so movement stays even between pictures. Only pictures near `cur` are kept ready. */
const slow = navigator.connection && (navigator.connection.saveData || /2g|3g/.test(navigator.connection.effectiveType || ''));
const canFetch = location.protocol !== 'file:', KEEP = touch ? 5 : 7;
class Source { // where the pictures come from: src[i] = data of picture i
  constructor(dir, n, w, h) { Object.assign(this, { dir, n, w, h, src: [], wait: new Map(), reel: false }); }
  async load(cb) { // cb(pictures ready, pictures needed before the first show)
    const cfg = hw => ({ codec: 'avc1.640028', codedWidth: this.w, codedHeight: this.h, optimizeForLatency: true, hardwareAcceleration: hw });
    if (canFetch && !slow && 'VideoDecoder' in window) for (const hw of ['prefer-hardware', 'no-preference']) if (await VideoDecoder.isConfigSupported(cfg(hw)).then(x => x.supported, () => false)) { this.cfg = cfg(hw); break; }
    if (this.cfg && await this.open(cb).catch(() => false)) return; this.plain(cb);
  }
  async open(cb) {
    const r = await fetch(`${A}assets/${this.dir}.reel`); if (!r.ok || !r.body) return false; const rd = r.body.getReader(); let buf = new Uint8Array(1 << 20), len = 0, at = 0, list = null, k = 0;
    for (;;) {
      const { done, value } = await rd.read(); if (done) break; if (len + value.length > buf.length) { const b = new Uint8Array(Math.max(buf.length * 2, len + value.length)); b.set(buf.subarray(0, len)); buf = b; } buf.set(value, len); len += value.length;
      const dv = new DataView(buf.buffer); if (!list && len > 4 && len >= 4 + dv.getUint32(0, true) * 8) { const n = dv.getUint32(0, true); list = Array.from({ length: n }, (_, i) => [dv.getUint32(4 + i * 8, true), dv.getUint32(8 + i * 8, true)]); at = 4 + n * 8; this.reel = true; this.n0 ||= this.n; this.onsize?.(n); this.n = n; }
      while (list && k < list.length && len >= at + list[k][1]) { const [i, z] = list[k++]; this.src[i] = buf.slice(at, at + z); at += z; cb?.(k, Math.ceil(list.length / 16) + 1); }
    }
    return !!list && k === list.length;
  }
  plain(cb) { // rough steps first, then fill in
    this.reel = false; this.src = []; this.onsize?.(this.n0 ||= this.n); this.n = this.n0; const n = this.n, o = new Set([0, n - 1]); for (const s of slow ? [12, 4, 2] : [12, 4, 2, 1]) for (let i = 0; i < n; i += s) o.add(i);
    const l = [...o], need = Math.ceil(n / 12) + 1; let k = 0, d = 0; const go = async () => { while (k < l.length) { const i = l[k++], url = `${A}assets/${this.dir}/${pad(i)}.webp`; this.src[i] = await (canFetch ? fetch(url).then(x => x.ok ? x.blob() : null) : new Promise((ok, no) => { const m = new Image(); m.onload = () => ok(m); m.onerror = no; m.src = url; })).catch(() => null); cb?.(++d, need); } }; for (let i = 0; i < 6; i++) go();
  }
  picture(i) { // -> ImageBitmap
    const d = this.src[i]; if (!this.reel) return createImageBitmap(d);
    return new Promise((ok, no) => {
      if (!this.dec || this.dec.state === 'closed') { this.dec = new VideoDecoder({ output: f => { const w = this.wait.get(f.timestamp); this.wait.delete(f.timestamp); if (!w) return f.close(); clearTimeout(w.t); createImageBitmap(f).then(w.ok, w.no).finally(() => f.close()); }, error: () => this.fail() }); this.dec.configure(this.cfg); }
      const id = this.id = (this.id || 0) + 1; this.wait.set(id, { ok, no, t: setTimeout(() => this.fail(), 1500) }); this.dec.decode(new EncodedVideoChunk({ type: 'key', timestamp: id, data: d }));
    });
  }
  rest() { if (this.dec && this.dec.state !== 'closed' && !this.wait.size) { this.dec.close(); this.dec = null; } } // hand the video chip back while out of sight
  fail() { // first try the processor instead of the graphics chip, then plain pictures
    if (!this.reel) return; for (const w of this.wait.values()) { clearTimeout(w.t); w.no(); } this.wait.clear(); try { this.dec?.close(); } catch {} this.dec = null; if (this.cfg.hardwareAcceleration !== 'prefer-software') this.cfg = { ...this.cfg, hardwareAcceleration: 'prefer-software' }; else this.plain(); }
}
class Film {
  constructor(cv, dir, n, o = {}) {
    this.cv = cv; this.c = cv.getContext('2d', { alpha: false }); this.o = { fx: .5, k: 9, max: 1600, w: 1600, h: 900, ...o }; this.s = new Source(dir, n, this.o.w, this.o.h); this.n = n; this.bmp = new Map(); this.goal = this.cur = 0; this.busy = 0; this.t = 0; this.fresh = true; this.vis = false; this.size();
    this.s.onsize = m => { if (m === this.n) return; const r = this.o.loop ? m / this.n : (m - 1) / (this.n - 1); this.drop(); this.goal *= r; this.cur *= r; this.n = m; };
    new ResizeObserver(() => this.size()).observe(cv); new IntersectionObserver(e => { this.vis = e.at(-1).isIntersecting; if (!this.vis) { this.drop(); this.s.rest(); } else this.fresh = true; }, { rootMargin: '20% 0px' }).observe(cv); gsap.ticker.add((t, d) => this.tick(Math.min(d, 60) / 1000));
  }
  size() { const w = this.cv.clientWidth, h = this.cv.clientHeight, d = Math.min(devicePixelRatio || 1, this.o.max / Math.max(w, h, 1)), W = Math.max(1, Math.round(w * d)), H = Math.max(1, Math.round(h * d)); if (W !== this.cv.width || H !== this.cv.height) { this.cv.width = W; this.cv.height = H; this.fresh = true; } }
  load(cb) { this.s.load(cb); }
  to(p) { const f = this.o.loop ? p * this.n : clamp(p) * (this.n - 1); if (Math.abs(f - this.goal) > .001) { this.goal = f; this.t = performance.now(); } }
  drop() { for (const b of this.bmp.values()) b?.close(); this.bmp.clear(); }
  pair() { let lo = null, hi = null; for (const [i, b] of this.bmp) if (b) { if (i <= this.cur && (lo === null || i > lo)) lo = i; if (i >= this.cur && (hi === null || i < hi)) hi = i; } if (lo === null) return hi === null ? null : [hi, hi, 0]; if (hi === null || hi === lo) return [lo, lo, 0]; const w = (this.cur - lo) / (hi - lo); return hi - lo > 4 ? (w < .5 ? [lo, lo, 0] : [hi, hi, 0]) : [lo, hi, w]; }
  want(i, n) { const j = this.o.loop ? ((i % n) + n) % n : i; if (j < 0 || j >= n || this.bmp.has(i) || !this.s.src[j]) return; this.bmp.set(i, null); this.busy++; this.s.picture(j).then(b => { if (this.bmp.get(i) === null && this.n === n) { this.bmp.set(i, b); this.fresh = true; } else b.close(); }, () => { if (this.bmp.get(i) === null) this.bmp.delete(i); }).finally(() => this.busy--); }
  tick(dt) {
    if (!this.vis) return; const n = this.n, g = performance.now() - this.t > 140 ? Math.round(this.goal) : this.goal, was = this.cur; this.cur += (g - this.cur) * (1 - Math.exp(-dt * this.o.k)); if (Math.abs(g - this.cur) < .012) this.cur = g;
    const c = Math.round(this.cur), v = this.cur - was, dir = v < 0 ? -1 : 1, fast = Math.abs(v) > .6, st = Math.max(1, Math.min(4, Math.round(Math.abs(v)))), most = this.s.reel ? 3 : 2;
    for (let k = 0; k <= KEEP && this.busy < most; k++) this.want(k < KEEP - 1 ? c + dir * k * st : c - dir * (k - KEEP + 2), n);
    for (const [i, b] of this.bmp) if (Math.abs(i - c) > KEEP * st + 2) { b?.close(); this.bmp.delete(i); }
    if (was === this.cur && !this.fresh) return; const q = this.pair(); if (!q) return; this.fresh = false; const W = this.cv.width, H = this.cv.height, put = i => { const m = this.bmp.get(i), s = Math.max(W / m.width, H / m.height), w = m.width * s, h = m.height * s; this.c.drawImage(m, (W - w) * this.o.fx, (H - h) * .5, w, h); };
    if (fast) put(q[2] < .5 ? q[0] : q[1]); else { put(q[0]); if (q[2] > .03) { this.c.globalAlpha = q[2]; put(q[1]); this.c.globalAlpha = 1; } } if (!this.on) { this.on = true; this.cv.classList.add('ok'); }
  }
}

/* ---------- films: real video, played by time and only while on screen ---------- */
const prep = v => { if (!v || v.dataset.ok) return; v.dataset.ok = 1; const n = v.dataset.p && tall() ? v.dataset.p : v.dataset.l; const pic = () => { v.poster = `${A}assets/film/${n}-${slow ? 'z' : 'a'}.webp`; }; if (slow) return pic(); setTimeout(() => v.readyState < 2 && pic(), 600); /* a still only if the film is late */ v.src = `${A}assets/film/${n}.mp4`; v.preload = 'auto'; };
// warm films up one at a time, well before they are seen, and only while the page rests: opening a film takes the graphics chip a moment
const quiet = v => new Promise(r => { const t0 = performance.now(), f = () => v.dataset.ok || performance.now() - moved > 180 || performance.now() - t0 > 3000 ? r() : setTimeout(f, 90); f(); });
let pq = Promise.resolve(); const soon = v => { pq = pq.then(() => quiet(v)).then(() => { if (v.dataset.ok) return; prep(v); return new Promise(r => setTimeout(r, 450)); }); };
const run = (v, restart) => { if (slow) return Promise.reject(); if (restart && v.currentTime) v.currentTime = 0; return v.play(); };
const near = (el, f, m = '120% 0px') => { const io = new IntersectionObserver(e => { if (e.at(-1).isIntersecting) { io.disconnect(); f(); } }, { rootMargin: m }); io.observe(el); };
const whenSeen = (el, inn, out, th = .4) => new IntersectionObserver(e => { const x = e.at(-1); x.isIntersecting && x.intersectionRatio >= th ? inn() : !x.isIntersecting && out?.(); }, { threshold: [0, th] }).observe(el);
{ const g = $('#goods'); if (g) whenSeen(g, () => g.classList.add('on'), null, .15); }
const pos = v => v.duration ? v.currentTime / v.duration : 0;

/* ---------- hero ---------- */
const loader = $('#loader');
/* the logo fills with colour up to the real loading level. Once full, its windows light up, it flies to its place in the header and the film takes over the same grid */
let level = 0, leave = null; const closeLoader = then => { if (leave) return; leave = then || (() => {}); if (!loader || still) { loader?.remove(); leave(); } };
if (loader && !still) {
  const fill = $('.ld-f', loader), full = $('.ld-f>span', loader), pc = $('#ldp'); let been = false, at = 0, t0 = 0, H = 0; try { been = sessionStorage.bgh; sessionStorage.bgh = 1; } catch {} const MIN = been ? 500 : 2300; // a returning visitor is not kept waiting
  const size = () => { H = fill.offsetHeight; }; size(); addEventListener('resize', size);
  const tick = (t, ms) => {
    t0 ||= performance.now(); const lim = Math.min(leave ? 1 : level * .96, (performance.now() - t0) / MIN); at += (lim - at) * (1 - Math.exp(-Math.min(ms, 50) / 1000 * 7)); if (lim >= 1 && at > .994) at = 1;
    const y = (1 - at) * H; fill.style.transform = `translateY(${y}px)`; full.style.transform = `translateY(${-y}px)`; put(pc, bn(Math.round(at * 100))); if (at > .42) loader.classList.add('named');
    if (at === 1) { gsap.ticker.remove(tick); removeEventListener('resize', size); exit(); }
  };
  const exit = () => {
    loader.classList.add('out'); const end = () => loader.remove(), logo = $('.hd-logo .logo'), [mark, name] = logo.children, tl = gsap.timeline({ onComplete: end });
    if (scrollY > 24) { leave(); wake(250); tl.to(loader, { opacity: 0, duration: .45 }); return; } // the visitor is already further down
    const a = $('svg>g', full).getBoundingClientRect(), b = mark.getBoundingClientRect(), o = full.getBoundingClientRect(), bits = '.hd-nav a,.hd-r>*'; gsap.set(logo, { visibility: 'hidden' }); gsap.set(bits, { opacity: 0 }); fill.style.cssText += ';overflow:visible;mask:none;-webkit-mask:none';
    tl.to($$('.lg-w rect', full), { fill: '#ffc76b', duration: .16, stagger: .07 }, 0).to('.ld-p', { opacity: 0, duration: .3 }, .2).to($$('.ld-l,.ld-v,.ld-b', loader), { opacity: 0, duration: .35 }, .3)
      .add(() => { leave(); wake(250); }, .5).to('.ld-g', { opacity: 0, duration: .4, ease: 'none' }, .5).to('.ld-n', { opacity: 0, y: -14, duration: .3 }, .42)
      .to(full, { x: b.left - a.left, y: b.top - a.top, scale: b.height / a.height, transformOrigin: `${a.left - o.left}px ${a.top - o.top}px`, duration: 1.05, ease: 'power3.inOut' }, .5).to($$('.lg-w rect', full), { fill: '#fff', duration: .4 }, 1)
      .fromTo(bits, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: .7, stagger: .035, ease: 'power3.out', clearProps: 'all' }, 1).set(logo, { clearProps: 'visibility' }, 1.55).from(name, { opacity: 0, duration: .5, clearProps: 'all' }, 1.55).to(full, { opacity: 0, duration: .01 }, 1.58);
  };
  gsap.ticker.add(tick);
}
const hc = $('#heroC');
if (hc && !still) { // the plot and its wireframe open as a film, then the scroll takes over
  const P = tall(), n = P ? 81 : 111, seq = new Film(hc, `hero/${P ? 'p' : 'l'}`, n, P ? { w: 720, h: 1280, k: 14 } : { fx: .85, k: 14 }), iv = $('.stage video'), beats = $$('.beat'), rail = $$('#rail li'); let cur = 0, intro = true;
  const beat = k => { if (k === cur) return; const a = beats[cur], b = beats[k], up = k > cur ? 1 : -1; cur = k; gsap.killTweensOf(beats); beats.forEach(x => x !== a && x !== b && gsap.set(x, { opacity: 0 })); gsap.to(a, { opacity: 0, yPercent: -18 * up, duration: .35, ease: 'power2.in' }); gsap.fromTo(b, { opacity: 0, yPercent: 24 * up }, { opacity: 1, yPercent: 0, duration: .9, delay: .25, ease: 'expo.out' }); rail.forEach((l, i) => l.classList.toggle('on', i === k)); };
  const endIntro = () => { if (!intro) return; intro = false; iv.classList.add('gone'); setTimeout(() => { iv.pause(); iv.removeAttribute('src'); iv.load(); iv.remove(); }, 700); };
  const trig = ScrollTrigger.create({ trigger: '#hero', start: 'top top', end: 'bottom bottom', onUpdate: s => { const p = s.progress; if (p > .012) endIntro(); seq.to(p / .9); beat(p < .22 ? 0 : p < .6 ? 1 : 2); } });
  gsap.to('.hero-t,.rail', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'bottom 88%', end: 'bottom 48%', scrub: true } });
  let open = false; const start = () => { if (open) return; open = true; closeLoader(show); }, show = () => { if (trig.progress > .012) return endIntro(); iv.onended = endIntro; run(iv).catch(endIntro); gsap.from('.hero-b>*', { y: 26, opacity: 0, duration: 1, stagger: .1, delay: .35, ease: 'expo.out', clearProps: 'all' }); gsap.from(beats[0], { yPercent: 30, opacity: 0, duration: 1.1, ease: 'expo.out', delay: .15 }); };
  let film = 0, pics = 0; const step = () => { level = (film + pics * 4) / 5; if (film + pics >= 2) start(); };
  prep(iv); if (slow) { film = 1; step(); } else { const ok = () => { if (!film) { film = 1; step(); } }; iv.addEventListener('canplaythrough', ok); iv.addEventListener('error', ok); iv.load(); }
  seq.load((d, need) => { if (pics < 1) { pics = Math.min(1, d / need); step(); } }); setTimeout(start, 6000);
} else { closeLoader(); wake(900); }

/* ---------- two services and the flat: one film each, played when seen ---------- */
if (!still) $$('.duo-a,.room-c').forEach(b => {
  const v = $('video', b), li = $$('.fs li', b), at = li.map(l => +l.dataset.t), rooms = b.classList.contains('room-c') ? $$('#rooms li') : []; let seen = false;
  const mark = () => { const p = pos(v); li.forEach((l, i) => vary(l, 'v', clamp((p - at[i]) / ((at[i + 1] || 1) - at[i])))); rooms.forEach((l, i) => l.classList.toggle('on', slow || p > .34 + i * .09)); };
  const tick = () => { if (!seen) return; mark(); if (!v.ended) requestAnimationFrame(tick); };
  near(b, () => soon(v), '300% 0px'); v.addEventListener('ended', () => { mark(); b.classList.add('end'); }); if (slow) { li.forEach(l => l.style.setProperty('--v', 1)); mark(); }
  whenSeen(b, async () => { if (seen) return; seen = true; prep(v); if (b.classList.contains('dev') && innerWidth > 760) { await new Promise(r => setTimeout(r, 450)); if (!seen) return; } run(v, v.ended).then(tick, () => { rooms.forEach(l => l.classList.add('on')); }); }, () => { seen = false; v.pause(); });
});

/* ---------- open projects: scroll or a name picks one, the film plays at its own pace ---------- */
const rl = $('#reel');
if (rl && !still) {
  const vs = $$('video', rl), art = $$('.rp'), nav = $$('#reelN button'), bar = nav.map(b => $('i', b)), N = vs.length; let on = -1, seen = false, hold = 0, tok = 0;
  const show = k => {
    if (k === on) return; const was = on, me = ++tok; on = k; prep(vs[k]); prep(vs[k + 1]); prep(vs[k - 1]);
    art.forEach((x, i) => { x.classList.toggle('on', i === k); x.classList.toggle('gone', i < k); x.inert = i !== k; }); nav.forEach((b, i) => b.toggleAttribute('aria-current', i === k));
    const v = vs[k], go = () => { if (me !== tok) return; vs.forEach((x, i) => { x.classList.toggle('was', i === was); x.classList.toggle('on', i === k); }); if (seen) run(v, true).catch(() => {}); setTimeout(() => { if (me === tok) vs.forEach(x => { if (x !== v) { x.classList.remove('was'); x.pause(); } }); }, 1100); };
    if (was < 0 || v.readyState > 1 || slow) go(); else { v.addEventListener('loadeddata', go, { once: true }); setTimeout(go, 700); }
  };
  const tick = () => { if (!seen) return; bar.forEach((b, i) => vary(b, 'v', i === on ? pos(vs[i]) : i < on ? 1 : 0)); requestAnimationFrame(tick); };
  const tr = ScrollTrigger.create({ trigger: rl, start: 'top top', end: 'bottom bottom', onUpdate: s => { if (performance.now() > hold) show(Math.min(N - 1, Math.floor(s.progress * N))); } });
  near(rl, () => { soon(vs[0]); soon(vs[1]); }, '220% 0px'); near(rl, () => show(Math.min(N - 1, Math.floor(tr.progress * N)))); whenSeen($('.reel-s'), () => { if (seen) return; seen = true; if (on < 0) show(0); if (!vs[on].ended) run(vs[on]).catch(() => {}); tick(); }, () => { seen = false; vs.forEach(v => v.pause()); }, .3);
  nav.forEach((b, i) => b.onclick = () => { hold = performance.now() + 1100; show(i); goTo(tr.start + (tr.end - tr.start) * (i + .5) / N); });
}

/* ---------- five stages: opening one raises it out of the stage before ---------- */
const lv = $('#levels');
if (lv) {
  const ps = $$('.lp', lv), fs = ps.map(p => $('video', p)), box = $('.lv-p', lv), TIME = 6400, FL = [null, [1, 4], [2, 6], [3, 7], [7, 9]]; let on = 0, tm = 0, hv = 0, seen = false, auto = !still;
  // the light in the film and the gauge on the panel climb together
  const gb = ps.map(p => $('.lp-g b', p)), gauge = (i, t) => { const p = ps[i], e = t * t * (3 - 2 * t), f = FL[i] ? FL[i][0] + (FL[i][1] - FL[i][0]) * e : 0; vary(p, 'f', f / 9); put(gb[i], bn(Math.round(f))); };
  ps.forEach((p, i) => gauge(i, 1));
  const film = i => { const v = fs[i], p = ps[i]; fs.forEach((x, j) => { if (x && j !== i) { x.pause(); ps[j].classList.remove('film'); } }); if (!v || slow) { p.classList.add('up'); return; } prep(v); gauge(i, 0); const tick = () => { if (on !== i || v.paused) return; gauge(i, pos(v)); if (!v.ended) requestAnimationFrame(tick); }; v.onended = () => gauge(i, 1); v.currentTime = 0; v.play().then(() => { if (on !== i) return v.pause(); p.classList.add('film'); tick(); if (fs[i + 1]) soon(fs[i + 1]); }, () => { if (on === i) { gauge(i, 1); p.classList.add('up'); } }); };
  near(box, () => soon(fs[1]), '220% 0px');
  const open = k => { on = k; ps.forEach((p, i) => { const o = i === k; p.classList.toggle('on', o); p.setAttribute('aria-expanded', o); p.classList.remove('up'); }); if (!still) { void ps[k].offsetWidth; film(k); } next(); };
  const next = () => { clearTimeout(tm); box.classList.toggle('auto', auto && seen); if (auto && seen) tm = setTimeout(() => open((on + 1) % ps.length), TIME); };
  ps.forEach((p, i) => { p.onclick = () => { auto = false; if (i !== on) open(i); else next(); }; if (!touch) p.onpointerenter = () => { clearTimeout(hv); clearTimeout(tm); box.classList.remove('auto'); if (i !== on) hv = setTimeout(() => open(i), 140); }; }); box.onpointerleave = () => { clearTimeout(hv); next(); };
  whenSeen(box, () => { if (seen) return; seen = true; if (still) return; open(on); }, () => { seen = false; next(); fs[on]?.pause(); }, .35);
}

/* ---------- office map, loaded only when it is close ---------- */
const mc = $('#mapC');
if (mc) near(mc, () => { const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = `${A}assets/js/maplibre-gl.css`; document.head.append(c); const add = f => new Promise((ok, no) => { const x = document.createElement('script'); x.src = `${A}assets/js/${f}`; x.onload = ok; x.onerror = no; document.head.append(x); }); add('maplibre-gl.js').then(() => add('map.js')).catch(() => {}); }, '60% 0px');

/* ---------- 360 view ---------- */
const sc = $('#spinC');
if (sc) {
  // turns by itself; a drag takes over and lets go with the speed of the hand
  const seq = new Film(sc, `turn/${sc.dataset.k}`, 48, { loop: true, k: 16, max: 900, w: 900, h: 900 }), IDLE = still ? 0 : .07; let f = 0, v = IDLE, drag = false, x0 = 0, t0 = 0, vis = false;
  near(sc, () => seq.load(), '80% 0px'); new IntersectionObserver(e => { vis = e.at(-1).isIntersecting; }).observe(sc);
  sc.onpointerdown = e => { drag = true; x0 = e.clientX; t0 = e.timeStamp; v = 0; sc.setPointerCapture(e.pointerId); };
  sc.onpointermove = e => { if (!drag) return; const d = -(e.clientX - x0) / sc.clientWidth * .8, dt = Math.max(8, e.timeStamp - t0) / 1000; x0 = e.clientX; t0 = e.timeStamp; f += d; v += (d / dt - v) * .35; };
  sc.onpointerup = sc.onpointercancel = e => { if (drag && e.timeStamp - t0 > 90) v = 0; drag = false; };
  sc.onkeydown = e => { if (e.key === 'ArrowLeft') f -= 1 / 48; else if (e.key === 'ArrowRight') f += 1 / 48; else return; e.preventDefault(); v = 0; };
  gsap.ticker.add((t, ms) => { if (!vis) return; const dt = Math.min(ms, 60) / 1000; if (!drag) { f += v * dt; if (v !== IDLE) { v *= Math.exp(-dt * 2.2); if (Math.abs(v) < .004) v = 0; } } seq.to(f); });
}

/* ---------- time of day ---------- */
const hr = $('#hr');
if (hr) {
  const im = $$('.hour-pics img'), o = $('#hro'), K = [[0, 5.6], [100, 12], [200, 18.33], [300, 22]]; let hold = false;
  const set = v => { const k = Math.min(2, Math.floor(v / 100)), t = v / 100 - k; im.forEach((m, i) => m.style.opacity = i <= k ? 1 : i === k + 1 ? t : 0); const h = K[k][1] + (K[k + 1][1] - K[k][1]) * t, H = Math.floor(h), M = Math.floor((h - H) * 60 / 5) * 5; const hh = H % 12 || 12, mm = String(M).padStart(2, '0'); put(o, T(`${hh}:${mm} ${H < 12 ? 'am' : 'pm'}`, `${H < 12 ? 'সকাল' : H < 16 ? 'দুপুর' : H < 18 ? 'বিকেল' : H < 20 ? 'সন্ধ্যা' : 'রাত'} ${bn(hh + ':' + mm)}`)); };
  hr.oninput = () => { hold = true; set(+hr.value); }; set(+hr.value);
  if (!still) ScrollTrigger.create({ trigger: '#hour', start: 'top 70%', end: 'bottom 30%', onUpdate: s => { if (hold) return; hr.value = s.progress * 300; set(s.progress * 300); } });
}

/* ---------- reveals ---------- */
function split(el) {
  el._h = el.innerHTML; const seg = el._h.split('<br>').map(s => s.trim().split(/\s+/)); el.setAttribute('aria-label', seg.flat().join(' ')); el.innerHTML = seg.map(s => s.map(w => `<span class="w" style="display:inline-block">${w}</span>`).join(' ')).join('<br>');
  const lines = []; let top = null; $$('.w', el).forEach(w => { if (top === null || Math.abs(w.offsetTop - top) > 6) { lines.push([]); top = w.offsetTop; } lines.at(-1).push(w.textContent); });
  el.innerHTML = lines.map(l => `<span class="ln" aria-hidden="true"><span>${l.join(' ')}</span></span>`).join(''); return $$('.ln>span', el);
}
const reveal = () => {
  if (!still) {
    $$('[data-split]').forEach(el => { const l = split(el); gsap.from(l, { yPercent: 108, duration: 1.15, stagger: .09, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onComplete: () => { el.innerHTML = el._h; el.removeAttribute('aria-label'); } }); });
    $$('[data-words]').forEach(el => { el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' '); gsap.fromTo(el.children, { color: 'rgba(6,40,42,.22)' }, { color: 'rgba(6,40,42,1)', stagger: .05, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: true } }); });
    $$('[data-count]').forEach(el => { const n = +el.dataset.count, o = { v: 0 }; gsap.to(o, { v: n, duration: 1.8, ease: 'expo.out', onUpdate: () => put(el, bn(Math.round(o.v))), scrollTrigger: { trigger: el, start: 'top 92%' } }); });
    $$('.ab-i img').forEach(m => gsap.fromTo(m, { yPercent: 0 }, { yPercent: -11, ease: 'none', scrollTrigger: { trigger: m.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }));
    $$('.cover>img,.cover>picture>img').forEach(m => gsap.fromTo(m, { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'expo.out' }));
    $$('.dtl img,.strip img').forEach(m => gsap.fromTo(m, { yPercent: -7 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: m.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }));
    const pi = $('.pj-i img'); if (pi) gsap.fromTo(pi, { clipPath: 'polygon(0 100%,30% 92%,100% 100%,100% 100%,0 100%)' }, { clipPath: 'polygon(0 11%,30% 0%,100% 13%,100% 100%,0 100%)', duration: 1.5, ease: 'expo.inOut' });
    $$('.pr figure,.open-g figure,.work figure,.gd figure,.twc').forEach(f => gsap.from(f, { y: 70, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 96%' } }));
  }
  const ol = $('.steps ol'); if (ol) { const li = $$('li', ol); ScrollTrigger.create({ trigger: ol, start: 'top 60%', end: 'bottom 70%', scrub: true, onUpdate: s => { ol.style.setProperty('--p', s.progress * 100 + '%'); li.forEach((l, i) => l.classList.toggle('on', s.progress >= i / li.length)); } }); if (still) li.forEach(l => l.classList.add('on')); }
  ScrollTrigger.refresh();
};
Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 1500))]).then(reveal).then(() => {
  // a link to a place further down (Visit, the map, the steps): go there once the page has its final height, unless the reader already moved
  const t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!t || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return;
  let mine = true; const stop = () => { mine = false; }; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(e => addEventListener(e, stop, { once: true, passive: true }));
  const go = () => { if (mine && Math.abs(t.getBoundingClientRect().top - 80) > 12) t.scrollIntoView({ behavior: 'instant' }); }; go(); setTimeout(go, 350); document.readyState === 'complete' ? setTimeout(go, 1000) : addEventListener('load', () => setTimeout(go, 200), { once: true });
});

/* ---------- project filter ---------- */
const filt = $('#filt');
if (filt) {
  let k = 'all'; const sz = $('#sz'), cards = $$('#grid .pr');
  const run = () => { let n = 0; $('#szo').textContent = bn((+sz.value).toLocaleString('en-IN')) + T(' sft', ' বর্গফুট'); cards.forEach(c => { const ok = (k === 'all' || c.dataset.k.split(' ').includes(k)) && (!c.dataset.s || +c.dataset.s <= +sz.value); if (c.hidden && ok && !still) gsap.fromTo(c, { opacity: 0 }, { opacity: 1, duration: .5 }); c.hidden = !ok; n += ok; }); $('#none').hidden = n > 0; ScrollTrigger.refresh(); };
  filt.onclick = e => { const b = e.target.closest('button'); if (!b) return; k = b.dataset.f; $$('button', filt).forEach(x => x.setAttribute('aria-pressed', x === b)); run(); }; sz.oninput = run;
}

/* ---------- floor picker ---------- */
const pick = $('#pick');
if (pick) {
  const id = pick.dataset.id, P = PROJECTS.find(p => p.id === id), F = P.floors, U = getUnits(id, F), fh = 46, W = 420, top = 92, H = top + F * fh + 78; let s = `<svg viewBox="-34 0 ${W + 40} ${H}" role="group" aria-label="${T('Building front, choose a flat', 'ভবনের সম্মুখভাগ, ফ্ল্যাট বেছে নিন')}">`;
  s += `<path class="ro" d="M20 ${top - 2}L${W * .3} 30L${W - 20} ${top - 2}Z"/><rect class="wl" x="20" y="${top}" width="${W - 40}" height="${F * fh}"/>`;
  for (let f = F; f >= 1; f--) { const y = top + (F - f) * fh; s += `<text class="fn" x="-30" y="${y + 29}">${bn(f)}${T('F', ' তলা')}</text><path class="ln" d="M8 ${y + fh}H${W - 8}"/>`; ['A', 'B'].forEach((c, i) => { const st = U[c + f], x = i ? W / 2 + 10 : 34, w = W / 2 - 44; const nm = { a: T('available', 'খালি'), b: T('booked', 'বুকড'), s: T('sold', 'বিক্রিত') }[st]; s += `<g class="u ${st}" data-u="${c}${f}" tabindex="${st === 's' ? -1 : 0}" role="button" aria-label="${c}-${f}, ${nm}"><rect x="${x}" y="${y + 8}" width="${w}" height="${fh - 16}"/><text x="${x + w / 2}" y="${y + 28}">${c}-${bn(f)}</text></g>`; }); }
  const gy = top + F * fh; s += `<rect class="gr" x="20" y="${gy}" width="${W - 40}" height="50"/><path d="M${W / 2 - 34} ${gy + 50}v-34h68v34" fill="#ffe1b0"/><path class="ln" d="M-10 ${gy + 50}H${W + 10}" style="stroke-width:4"/></svg>`;
  $('#elev').innerHTML = s;
  const RM = [[0, 0, 41, 39, ''], [41, 0, 42, 36, ''], [83, 0, 49, 39, ''], [0, 39, 25, 18, 'wc'], [25, 39, 16, 18, 'wc'], [112, 39, 20, 21, 'wc'], [0, 57, 41, 17, 'ut'], [0, 74, 41, 40, 'kit'], [41, 36, 71, 38, ''], [41, 74, 91, 40, ''], [49, 114, 47, 15, 'bal'], [89, -14, 37, 14, 'bal']];
  const show = u => { const st = U[u]; $$('.u', pick).forEach(g => g.classList.toggle('on', g.dataset.u === u)); const c = u[0], f = u.slice(1), nm = `${c}-${bn(f)}`;
    $('#unit').innerHTML = `<svg viewBox="-3 -18 138 150" aria-hidden="true"${c === 'B' ? ' style="transform:scaleX(-1)"' : ''}>${RM.map(r => `<rect class="rm ${r[4]}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}"/>`).join('')}</svg><div><h3>${T('Flat ', 'ফ্ল্যাট ')}${nm}</h3><p>${T(`Floor ${f}, about ${P.sft.toLocaleString('en-IN')} sft`, `${bn(f)} তলা, প্রায় ${bn(P.sft.toLocaleString('en-IN'))} বর্গফুট`)}<br>${st === 'a' ? T('Available', 'খালি আছে') : T('Booked by another buyer', 'অন্য ক্রেতা বুক করেছেন')}</p><a class="btn sm" href="#visit">${st === 'a' ? T('Ask about this flat', 'এই ফ্ল্যাট সম্পর্কে জানুন') : T('Join the waiting list', 'অপেক্ষমাণ তালিকায় থাকুন')}</a></div>`;
    const m = $('.visit textarea'); if (m) m.value = T(`I am interested in flat ${u[0]}-${f} at ${P.n[0]}.`, `${P.n[1]}-এর ${nm} ফ্ল্যাটে আমি আগ্রহী।`); };
  const ev = e => { const g = e.target.closest('.u'); if (!g || g.classList.contains('s')) return; if (e.type === 'keydown') { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); } show(g.dataset.u); };
  $('#elev').onclick = ev; $('#elev').onkeydown = ev; show(Object.keys(U).find(k => U[k] === 'a' && +k.slice(1) >= F - 4) || Object.keys(U).find(k => U[k] === 'a') || 'A1');
}

/* ---------- compare ---------- */
$$('.cmp').forEach(c => { const r = $('input', c); r.oninput = () => c.style.setProperty('--x', r.value + '%'); if (!still) { const o = { v: 88 }; gsap.to(o, { v: 44, ease: 'none', scrollTrigger: { trigger: c, start: 'top 75%', end: 'center 45%', scrub: true, onUpdate() { if (!c.dataset.h) { r.value = o.v; r.oninput(); } } } }); r.onpointerdown = () => c.dataset.h = 1; } });

/* ---------- calculator ---------- */
const cf = $('#calc');
if (cf) {
  const tk = v => '৳' + bn(Math.round(v).toLocaleString('en-IN')), num = v => +String(v).replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[^\d.]/g, '') || 0, ids = ['cs', 'cr', 'pt', 'pb', 'pd', 'ph', 'pm'], el = id => $('#' + id), V = {}; let mode = 't';
  const big = { cs: 1, cr: 1, pt: 1 }, fmt = (id, v) => big[id] ? bn(Math.round(v).toLocaleString('en-IN')) : bn(v);
  const bar = id => { const r = el(id + 'r'); r.value = V[id]; r.style.setProperty('--f', (r.value - r.min) / (r.max - r.min) * 100 + '%'); };
  const month = i => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + i); return d.toLocaleDateString(lang ? 'bn-BD' : 'en-GB', { month: 'long', year: 'numeric' }); };
  const run = () => {
    const t = mode === 's' ? V.cs * V.cr : V.pt, bk = t * V.pb / 100, dp = t * V.pd / 100, ho = t * V.ph / 100, rest = t - bk - dp - ho, m = Math.max(1, Math.round(V.pm)), mo = rest / m, er = el('rer'), bad = V.pb + V.pd + V.ph > 100 ? T('Booking, down payment and handover add up to more than 100%. Lower one of them.', 'বুকিং, ডাউন পেমেন্ট ও হস্তান্তর মিলে ১০০% এর বেশি। একটি কমান।') : !t ? T('Enter a price to see the instalments.', 'কিস্তি দেখতে মূল্য লিখুন।') : '';
    el('pbo').textContent = tk(bk); el('pdo').textContent = tk(dp); el('pho').textContent = tk(ho); er.hidden = !bad; er.textContent = bad; el('rt').textContent = tk(t); el('rm').textContent = bad ? '–' : tk(mo); el('rwa').classList.toggle('off', !!bad);
    [bk, dp, Math.max(0, rest), ho].forEach((v, i) => { el('rbar').children[i].style.flex = v || .0001; });
    el('rdl').innerHTML = [[T('Booking money', 'বুকিং মানি'), bk, 'var(--ink)'], [T('Down payment', 'ডাউন পেমেন্ট'), dp, 'var(--teal)'], [T(`${m} instalments`, `${bn(m)}টি কিস্তি`), Math.max(0, rest), 'var(--aqua)'], ...(ho ? [[T('At handover', 'হস্তান্তরের সময়'), ho, 'var(--red)']] : [])].map(([k, v, c]) => `<div><dt style="--c:${c}">${k}</dt><dd>${tk(v)}</dd></div>`).join('');
    let sum = 0; const rows = []; const add = (w, n, v) => { if (v > .5) { sum += v; rows.push(`<tr><td>${w}<small>${n}</small></td><td>${tk(v)}</td><td>${tk(sum)}</td></tr>`); } };
    if (!bad) { add(month(0), T('Booking money', 'বুকিং মানি'), bk); add(month(0), T('Down payment', 'ডাউন পেমেন্ট'), dp); for (let i = 1; i <= m; i++) add(month(i), T(`Instalment ${i}`, `কিস্তি ${bn(i)}`), mo); add(month(m), T('At handover', 'হস্তান্তরের সময়'), ho); } el('rsc').innerHTML = rows.join('');
    const pj = el('cp').selectedOptions[0].dataset.n; el('rwa').href = `https://wa.me/${CO.wa}?text=` + encodeURIComponent(T(`Hello, I used the calculator on your website.${mode === 's' ? ` ${pj}, ${V.cs} sft at ${tk(V.cr)} per sft.` : ''} Total ${tk(t)}, booking ${V.pb}% (${tk(bk)}), down payment ${V.pd}% (${tk(dp)}), ${m} months at ${tk(mo)}${ho ? `, at handover ${tk(ho)}` : ''}. Is this possible?`, `আসসালামু আলাইকুম, ওয়েবসাইটের ক্যালকুলেটরে হিসাব করেছি। মোট ${tk(t)}, বুকিং ${tk(bk)}, ডাউন পেমেন্ট ${tk(dp)}, ${bn(m)} মাস, মাসে ${tk(mo)}${ho ? `, হস্তান্তরের সময় ${tk(ho)}` : ''}। এটা কি সম্ভব?`));
  };
  ids.forEach(id => { const i = el(id), r = el(id + 'r'); V[id] = num(i.value); i.value = fmt(id, V[id]); bar(id); r.oninput = () => { V[id] = +r.value; i.value = fmt(id, V[id]); bar(id); run(); }; i.oninput = () => { V[id] = num(i.value); if (id[0] === 'p' && id !== 'pt' && id !== 'pm') V[id] = Math.min(100, V[id]); if (id === 'pm') V[id] = Math.min(240, V[id]); bar(id); run(); }; i.onblur = () => { i.value = fmt(id, V[id]); }; i.onfocus = () => i.select(); });
  el('cp').onchange = () => { V.cs = +el('cp').value; el('cs').value = fmt('cs', V.cs); bar('cs'); run(); };
  $$('[name=md]', cf).forEach(r => r.onchange = () => { mode = r.value; $$('[data-md]', cf).forEach(d => { d.hidden = d.dataset.md !== mode; }); run(); }); cf.onsubmit = e => e.preventDefault(); $('.sch').ontoggle = () => ScrollTrigger.refresh(); run();
}

/* ---------- forms ---------- */
$$('[data-lead]').forEach(f => {
  const d = f.elements.date, now = new Date(); d.min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  f.onsubmit = e => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(f)), er = $('.err', f), okP = /^(\+?88)?01[3-9]\d{8}$/.test(v.phone.replace(/[\s-]/g, '')), okN = v.name.trim().length > 1;
    f.elements.name.setAttribute('aria-invalid', !okN); f.elements.phone.setAttribute('aria-invalid', !okP);
    if (!okN || !okP) { er.hidden = false; er.textContent = !okN ? T('Please add your name.', 'আপনার নাম লিখুন।') : T('Please check the number. It should have 11 digits and start with 01.', 'নম্বরটি দেখুন। ০১ দিয়ে শুরু ১১ সংখ্যার হতে হবে।'); (okN ? f.elements.phone : f.elements.name).focus(); return; }
    er.hidden = true; addLead({ name: v.name.trim(), phone: v.phone.trim(), project: v.project || 'Not sure yet', want: v.want, date: v.date, time: v.time, msg: v.msg });
    const tx = `Name: ${v.name}\nMobile: ${v.phone}\nProject: ${v.project || 'Not sure yet'}\nI want to: ${v.want}\nVisit: ${v.date || 'any day'}, ${v.time}\n${v.msg}`.trim(), done = f.nextElementSibling;
    $('[data-wa]', done).href = `https://wa.me/${CO.wa}?text=${encodeURIComponent(tx)}`; $('[data-mail]', done).href = `mailto:${CO.email}?subject=${encodeURIComponent('Site visit request')}&body=${encodeURIComponent(tx)}`; f.hidden = true; done.hidden = false; done.focus({ preventScroll: true });
  };
});
