// Local server. Rebuilds on every page load, so a refresh always shows the latest code.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { build } from './build.mjs';

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.png': 'image/png', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon', '.txt': 'text/plain' };
const once = process.argv.includes('--once'), port = +(process.env.PORT || 4173);
let dir = build();
createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) {
    p += 'index.html';
    if (!once) try { dir = build(); } catch (e) { res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' }); return res.end(e.message); }
  }
  const file = normalize(join(dir, p));
  if (!file.startsWith(dir)) { res.writeHead(403); return res.end(); }
  try {
    const data = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(data);
  } catch { res.writeHead(404); res.end('not found'); }
}).listen(port, () => console.log(`http://localhost:${port}/  (Portuguese)\nhttp://localhost:${port}/en/  (English)`));
