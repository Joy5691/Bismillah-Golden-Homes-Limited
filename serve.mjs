// Tiny local preview server. Usage: node serve.mjs  ->  http://localhost:4173
// node serve.mjs 4174 lock  ->  the same on another port, with the picture guard of the live site switched on
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { refuse } from './hosting.mjs';
const port = +process.argv[2] || 4173, lock = process.argv[3] === 'lock';
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'site');
const T = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', webp: 'image/webp', mp4: 'video/mp4', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2', xml: 'application/xml', txt: 'text/plain' };
http.createServer((q, r) => {
  if (lock && refuse(q.url.split('?')[0], q.headers)) { r.writeHead(302, { location: '/' }).end(); return; }
  let f = path.normalize(path.join(dir, decodeURIComponent(q.url.split('?')[0])));
  if (!f.startsWith(dir)) { r.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { r.writeHead(404, { 'content-type': 'text/plain' }).end('Not found'); return; }
  const size = fs.statSync(f).size, head = { 'content-type': T[path.extname(f).slice(1)] || 'application/octet-stream', 'cache-control': 'no-cache', 'accept-ranges': 'bytes' }, g = /^bytes=(\d*)-(\d*)$/.exec(q.headers.range || '');
  if (g && (g[1] || g[2])) { const a = g[1] ? +g[1] : Math.max(0, size - +g[2]), z = g[1] && g[2] ? Math.min(+g[2], size - 1) : size - 1; if (a > z) { r.writeHead(416, { 'content-range': `bytes */${size}` }).end(); return; } r.writeHead(206, { ...head, 'content-range': `bytes ${a}-${z}/${size}`, 'content-length': z - a + 1 }); fs.createReadStream(f, { start: a, end: z }).pipe(r); return; }
  r.writeHead(200, { ...head, 'content-length': size }); fs.createReadStream(f).pipe(r);
}).listen(port, '127.0.0.1', () => console.log(`Preview: http://localhost:${port}`));
