// Opens a 3D scene in a headless Chrome and returns shot(options) -> JPEG buffer.
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const MODS = process.env.RENDER_MODULES || path.join(here, '../node_modules'); // needs three, esbuild, playwright-core, sharp
const req = createRequire(pathToFileURL(path.join(MODS, 'x.js')));
export const sharp = req('sharp'); const esbuild = req('esbuild'), { chromium } = req('playwright-core');
export async function open(sc = 'momela', entry = 'scene.js', o = {}) {
  const js = (await esbuild.build({ entryPoints: [path.join(here, entry)], bundle: true, write: false, format: 'iife', minify: true, nodePaths: [MODS] })).outputFiles[0].text;
  const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage(); p.setDefaultTimeout(600000);
  p.on('console', m => { if (['error', 'warning'].includes(m.type())) console.log(sc, m.text().slice(0, 900)); }); p.on('pageerror', e => console.log(sc, 'ERR', e.message));
  await p.setContent('<body style="margin:0"></body>'); await p.evaluate(([s, q, solo]) => { window.SC = s; window.QUAL = q; window.SOLO = solo; }, [sc, o.q || 1, !!(o.solo || process.argv[2] === 'turn')]); await p.addScriptTag({ content: js });
  return { b, p, shot: async o => Buffer.from((await p.evaluate(o => window.shot(o), o)).split(',')[1], 'base64') };
}
