// node render/render.mjs stills|hero|films|rise|turn [filter]     (skips files that already exist; add --force to redo)
// PREVIEW=folder renders small, rough versions there instead.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { open, sharp } from './open.mjs'; import { execFileSync } from 'node:child_process'; import * as C from './cams.mjs'; import { STILLS } from './stills.mjs';
const OUT = process.env.PREVIEW || process.env.RENDER_OUT || path.join(path.dirname(fileURLToPath(import.meta.url)), '../site/assets'), pv = !!process.env.PREVIEW, force = process.argv.includes('--force'), args = process.argv.slice(2).filter(a => a[0] !== '-'), [job, filt] = args, pad = i => String(i).padStart(3, '0');
const t0 = Date.now(); let made = 0;
async function run(sc, list, q) { // list: [file, options][]
  list = list.filter(([f]) => force || pv || !fs.existsSync(path.join(OUT, f + '.webp'))); if (!list.length) return; const entry = sc === 'flat' ? 'flat.js' : 'scene.js'; let v = await open(sc, entry), k = 0;
  // the graphics driver can reset on long jobs and return blank pictures: check each one, reopen and retry
  const safe = async o => { for (let t = 0; t < 5; t++) { if (++k % 60 === 0) { await v.b.close(); v = await open(sc, entry); } try { const j = await v.shot(o), st = await sharp(j).stats(); if (st.channels[0].mean > 60 || (Math.max(...st.channels.map(x => x.max)) > 20 && Math.max(...st.channels.map(x => x.stdev)) > 1.2)) return j; } catch (e) { console.log(sc, 'retry', String(e).slice(0, 80)); } await v.b.close().catch(() => {}); await new Promise(r => setTimeout(r, 4000)); v = await open(sc, entry); console.log(sc, 'reopened'); } throw new Error('blank picture'); };
  for (const [f, o] of list) { const p = path.join(OUT, f + '.webp'); fs.mkdirSync(path.dirname(p), { recursive: true }); const oo = pv ? { ...o, w: Math.round(o.w / 2.5), h: Math.round(o.h / 2.5), n: 10 } : o; await sharp(await safe(oo)).webp({ quality: q, effort: 4, smartSubsample: true }).toFile(p + '.tmp'); fs.renameSync(p + '.tmp', p); made++; }
  await v.b.close(); console.log(sc, job, list.length, 'done', ((Date.now() - t0) / 60000).toFixed(1), 'min');
}
const seq = (dir, n, f) => Array.from({ length: n }, (_, i) => [`${dir}/${pad(i)}`, f(i / (n - 1))]);
if (job === 'stills') for (const sc in STILLS) { if (filt && sc !== filt) continue; await run(sc, Object.entries(STILLS[sc]).map(([f, o]) => [f, { n: 72, q: .97, ...o }]), 76); }
const ST = C.START, scr = t => ST + (1 - ST) * t;
/* films: frames are drawn to <out>/../frames, then packed as H.264 at 60 fps with a first and last picture beside them */
const FR = path.join(OUT, '../frames');
async function movie(sc, name, n, f) {
  const out = path.join(OUT, 'film', name); if (filt && !name.startsWith(filt)) return; if (fs.existsSync(out + '.mp4') && !force) return; const rel = path.relative(OUT, path.join(FR, name));
  await run(sc, Array.from({ length: n }, (_, i) => [`${rel}/${pad(i)}`, f(i / (n - 1))]), 94); fs.mkdirSync(path.dirname(out), { recursive: true });
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', '60', '-i', path.join(FR, name, '%03d.webp'), '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-x264-params', 'aq-mode=3:keyint=120', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', '-an', out + '.mp4']);
  for (const [k, i] of [['a', 0], ['z', n - 1]]) await sharp(path.join(FR, name, pad(i) + '.webp')).webp({ quality: 76, effort: 5 }).toFile(`${out}-${k}.webp`); console.log('film', name, (fs.statSync(out + '.mp4').size / 1e6).toFixed(2), 'MB');
}
if (job === 'films') {
  await movie('momela', 'intro-l', 191, t => C.intro(t, false)); await movie('momela', 'intro-p', 191, t => C.intro(t, true));
  await movie('land', 'land', 359, C.duoLand); await movie('build', 'build', 359, C.duoBuild); await movie('flat', 'flat', 329, C.flat);
  for (const id of ['momela', 'rose', 'famous', 'apon']) { await movie(id, id + '-l', 319, t => C.project(t, false, id)); await movie(id, id + '-p', 319, t => C.project(t, true, id)); }
}
if (job === 'rise') for (const i of [1, 2, 3, 4]) await movie('build', 'rise-' + i, 167, t => C.rise(i, t));
/* reels: pictures the visitor moves by hand (the hero by scrolling, the 360 views by dragging). Every picture stands alone, so the browser can jump to any of them
   file: count, then for each picture its number and size (32 bit), then the pictures, rough steps first so a half loaded reel already works */
async function reel(sc, out, n, f, crf, step, q) {
  const name = out.replace('/', '-'), dir = path.join(FR, name), rel = path.relative(OUT, dir), to = path.join(OUT, out + '.reel'); if (fs.existsSync(to) && !force) return;
  await run(sc, Array.from({ length: n }, (_, i) => [`${rel}/${pad(i)}`, f(i)]), 94);
  const d = execFileSync('ffmpeg', ['-v', 'error', '-framerate', '30', '-i', path.join(dir, '%03d.webp'), '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-g', '1', '-bf', '0', '-crf', crf, '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-f', 'h264', '-'], { maxBuffer: 1 << 28 });
  const at = []; for (let i = 0; i + 4 < d.length; i++) if (!d[i] && !d[i + 1] && d[i + 2] === 1 && (d[i + 3] & 31) === 7) at.push(d[i - 1] === 0 ? i - 1 : i); at.push(d.length); if (at.length !== n + 1) throw new Error(`${out}: ${at.length - 1} pictures, expected ${n}`);
  const order = new Set([0, n - 1]); for (const s of [16, 8, 4, 2, 1]) for (let i = 0; i < n; i += s) order.add(i);
  const head = Buffer.alloc(4 + n * 8); head.writeUInt32LE(n, 0); [...order].forEach((i, k) => { head.writeUInt32LE(i, 4 + k * 8); head.writeUInt32LE(at[i + 1] - at[i], 8 + k * 8); });
  fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, Buffer.concat([head, ...[...order].map(i => d.subarray(at[i], at[i + 1]))])); for (let i = 0; i < n; i += step) { const p = path.join(OUT, out, pad(i / step) + '.webp'); fs.mkdirSync(path.dirname(p), { recursive: true }); await sharp(path.join(dir, pad(i) + '.webp')).webp({ quality: q, effort: 4, smartSubsample: true }).toFile(p); } // plain pictures, every "step"th one, for browsers that cannot open a reel
  console.log('reel', out, (fs.statSync(to).size / 1e6).toFixed(2), 'MB');
}
if (job === 'hero') for (const [k, n] of [['l', 221], ['p', 161]]) if (!filt || filt === k) await reel('momela', 'hero/' + k, n, i => C.hero(scr(i / (n - 1)), k === 'p'), k === 'p' ? '26' : '25', 2, 64);
if (job === 'turn') for (const id of ['momela', 'rose', 'famous', 'apon']) if (!filt || filt === id) await reel(id, 'turn/' + id, 144, i => C.turn(i, 144, id), '26', 3, 62);
console.log('finished', job, made, 'files');
