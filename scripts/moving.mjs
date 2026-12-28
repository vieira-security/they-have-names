// Builds the pages that stay at the old github.io address and send players, with their farms, to the current one.
//   node scripts/moving.mjs      writes dist-moving/
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE } from './build.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, 'src/moving', p), 'utf8');

export const movingPage = (lang = '', to = SITE) => read('index.html')
  .replaceAll('{{new}}', to).replaceAll('{{lang}}', lang).replaceAll('{{host}}', new URL(to).host)
  .replaceAll('{{image}}', lang ? 'en/preview.png' : 'previa.png');

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = join(root, 'dist-moving'), put = (p, text) => writeFileSync(join(dir, p), text);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, 'en'), { recursive: true });
  put('index.html', movingPage());
  put('en/index.html', movingPage('en/'));
  put('sw.js', read('sw.js'));
  for (const p of ['privacidade.html', 'termos.html', 'en/privacy.html', 'en/terms.html'])
    put(p, `<!DOCTYPE html><meta charset="utf-8"><title>They Have Names</title><link rel="canonical" href="${SITE + p}"><meta http-equiv="refresh" content="0;url=${SITE + p}"><a href="${SITE + p}">${SITE + p}</a>\n`);
  console.log('built', dir);
}
