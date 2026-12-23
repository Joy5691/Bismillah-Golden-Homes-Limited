// node render/small.mjs     makes the small "-s.webp" copy of every picture in proj, shots and stage. Run it after changing a picture there.
// Small places on a page load the small copy, which keeps scrolling smooth.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { sharp } from './open.mjs';
const A = path.join(path.dirname(fileURLToPath(import.meta.url)), '../site/assets'); let n = 0;
for (const [d, w] of [['proj', 720], ['shots', 720], ['stage', 1152]]) for (const f of fs.readdirSync(path.join(A, d))) {
  if (!/\.webp$/.test(f) || /-s\.webp$/.test(f)) continue; const from = path.join(A, d, f), to = from.replace('.webp', '-s.webp');
  if (fs.existsSync(to) && fs.statSync(to).mtimeMs >= fs.statSync(from).mtimeMs) continue; await sharp(from).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 5, smartSubsample: true }).toFile(to); n++;
}
console.log(n, 'small pictures made');
