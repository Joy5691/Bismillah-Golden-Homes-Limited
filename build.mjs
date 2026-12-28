// Builds the whole site into ./site  (English at /, বাংলা at /bn/)
// Usage: npm install, then: node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';
import { pages } from './src/pages.mjs';
import { htaccess, vercel } from './hosting.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'site');
const js = path.join(out, 'assets/js'), css = path.join(out, 'assets/css');
fs.mkdirSync(js, { recursive: true }); fs.mkdirSync(css, { recursive: true });

for (const f of ['maplibre-gl.js', 'maplibre-gl.css']) fs.copyFileSync(path.join(root, 'node_modules/maplibre-gl/dist', f), path.join(js, f)); // loaded only beside the office map
await esbuild.build({ entryPoints: { app: path.join(root, 'src/app.js'), map: path.join(root, 'src/map.js'), office: path.join(root, 'src/office.js') }, bundle: true, minify: true, format: 'iife', target: 'es2020', outdir: js, legalComments: 'none' });
await esbuild.build({ entryPoints: { site: path.join(root, 'src/site.css'), office: path.join(root, 'src/office.css') }, minify: true, outdir: css, external: ['../fonts/*'], bundle: true });

let n = 0;
for (const lang of [0, 1]) for (const p of pages(lang)) {
  const file = path.join(out, lang ? 'bn' : '', p.file);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, p.html); n++;
}
// tab icon, from the logo
const { ICON } = await import('./src/pages.mjs');
fs.writeFileSync(path.join(out, 'assets/icon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="245 44 384 384"><style>.lg-d{fill:#16565a}.lg-e{fill:#106667}.lg-w{fill:#060606}</style>${ICON}</svg>`);
fs.writeFileSync(path.join(out, 'robots.txt'), 'User-agent: *\nDisallow: /office.html\n');
fs.writeFileSync(path.join(out, '.htaccess'), htaccess); fs.writeFileSync(path.join(out, '../vercel.json'), vercel);
console.log(`Built ${n} pages into site/`);

// every picture, film and link on every page must exist, so nothing can go out broken
const lost = new Set(), has = (from, u) => { u = decodeURI(u.split(/[?#]/)[0]); if (u && !fs.existsSync(path.join(from, u))) lost.add(path.relative(out, path.join(from, u)).replaceAll('\\', '/')); };
const scan = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) { if (e.name !== 'assets') scan(f); continue; } if (!f.endsWith('.html')) continue; const h = fs.readFileSync(f, 'utf8'), base = (h.match(/data-a="([^"]*)"/) || [])[1] || '';
  for (const [, u0] of h.matchAll(/(?:src|srcset|href)="([^"]+)"/g)) for (const u of / \d+w/.test(u0) ? u0.split(',').map(x => x.trim().split(' ')[0]) : [u0]) if (!/^(https?:|mailto:|tel:|#|data:)/.test(u)) has(d, u);
  for (const [, v] of h.matchAll(/data-(?:l|p)="([\w-]+)"/g)) for (const x of ['.mp4', '-a.webp', '-z.webp']) has(d, `${base}assets/film/${v}${x}`); } };
scan(out); for (const [d, k] of [['hero/l', 111], ['hero/p', 81], ...['momela', 'rose', 'famous', 'apon'].map(x => ['turn/' + x, 48])]) for (let i = 0; i < k; i++) has(out, `assets/${d}/${String(i).padStart(3, '0')}.webp`);
for (const r of ['hero/l', 'hero/p', ...['momela', 'rose', 'famous', 'apon'].map(x => 'turn/' + x)]) has(out, `assets/${r}.reel`);
if (lost.size) { console.error(`\n${lost.size} missing files:\n  ` + [...lost].slice(0, 40).join('\n  ')); process.exitCode = 1; } else console.log('All pictures, films and links are in place');
