// Joins src/ into dist/. Portuguese is the source language; dist/en/ is generated from it with src/i18n/en.json.
//   node scripts/build.mjs          release build in dist/
//   node scripts/build.mjs --beta   test channel: separate save slot and cache, hidden from search engines
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildSync } from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, p), 'utf8');
const swap = (text, from, to) => {
  if (!text.includes(from)) throw new Error('build: expected text not found: ' + from);
  return text.split(from).join(to);
};

/** src/core is TypeScript. It becomes one `Core` object the other scripts can call. */
const core = () => buildSync({
  entryPoints: [join(root, 'src/core/index.ts')], bundle: true, write: false, format: 'iife', globalName: 'Core',
  target: 'es2021', legalComments: 'none', charset: 'utf8',
}).outputFiles[0].text;

/** The Portuguese page: template + styles + every script in order.json, in the same scope. */
export function page() {
  const js = JSON.parse(read('src/js/order.json')).map(n => n === 'core' ? core() : read(`src/js/${n}.js`)).join('');
  return read('src/page.html')
    .replace(/\{\{style:([\w-]+)\}\}/g, (_, n) => read(`src/styles/${n}.css`))
    .replace('{{js}}', () => js);
}

/** The English page. Fails listing every string that has no translation. */
export function translate(html) {
  const { trechos, falas } = JSON.parse(read('src/i18n/en.json'));
  const missing = [];
  let s = html.replace(/<script>\/\* quem chega[\s\S]*?<\/script>\n/, '');
  if (s === html) throw new Error('build: language redirect not found');
  // screen fragments, longest first
  for (const pt of Object.keys(trechos).sort((a, b) => b.length - a.length)) {
    if (s.includes(pt)) s = s.split(pt).join(trechos[pt]);
    else missing.push('fragment not in the source anymore: ' + pt.slice(0, 90));
  }
  // whole quoted strings
  for (const [pt, en] of Object.entries(falas)) {
    const from = `'${pt}'`;
    if (s.includes(from)) s = s.split(from).join(`'${en.replaceAll("\\'", "'").replaceAll("'", "\\'")}'`);
    else missing.push('line not in the source anymore: ' + pt.slice(0, 90));
  }
  // files live one folder up
  const U = 'https://vieira-security.github.io/they-have-names/';
  for (const [a, b] of [
    [`<link rel="canonical" href="${U}">`, `<link rel="canonical" href="${U}en/">`],
    [`<meta property="og:url" content="${U}">`, `<meta property="og:url" content="${U}en/">`],
    [U + 'previa.png', U + 'en/preview.png'],
    ['href="favicon', 'href="../favicon'],
    ['href="icone-192.png"', 'href="../icone-192.png"'],
    ['href="fonte.woff2"', 'href="../fonte.woff2"'],
    ['url(fonte.woff2)', 'url(../fonte.woff2)'],
    ['url(conquistas-1.png)', 'url(../conquistas-1.png)'],
    ['url(arvore-1.png)', 'url(../arvore-1.png)'],
  ]) s = swap(s, a, b);
  // any Portuguese left outside comments?
  const done = [...Object.values(trechos), ...Object.values(falas)].join('\n');
  const code = s.replace(/<style>[\s\S]*?<\/style>/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [t] of code.matchAll(/'(?:[^'\\\n]|\\.)*'|>[^<>{}`$]{3,}</g))
    if (/[ãõçáéíóúâêôà]| (de|da|do|para|com|uma|um|batatas?|você|não|em|por) /.test(t) && !t.includes('Jogar em') && !t.includes('They Have Names') && !done.includes(t.replace(/^'+|'+$/g, '')))
      missing.push('no translation: ' + t.slice(0, 120));
  for (const [t] of code.matchAll(/.{25}[ãõçáéíóúâêôàÃÕÇÁÉÍÓÚÂÊÔ].{25}/g))
    if (!t.includes('Jogar em') && !t.includes('Sacré')) missing.push('accent: ' + t);
  if (missing.length) throw new Error('build: fix src/i18n/en.json\n' + missing.join('\n'));
  return s;
}

/** The test channel must never touch a real player's progress, so it gets its own save key and cache. */
const beta = text => text
  .replaceAll("'batata-clicker'", "'batata-clicker-beta'")
  .replaceAll("'thn-", "'thnbeta-")
  .replace('</title>', ' (beta)</title><meta name="robots" content="noindex">');

export function build({ out = 'dist', isBeta = false } = {}) {
  const dir = join(root, out), pt = page(), en = translate(pt), f = isBeta ? beta : x => x;
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, 'en'), { recursive: true });
  cpSync(join(root, 'public'), dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), f(pt));
  writeFileSync(join(dir, 'en/index.html'), f(en));
  writeFileSync(join(dir, 'sw.js'), f(read('public/sw.js')));
  return dir;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = build({ isBeta: process.argv.includes('--beta') });
  console.log('built', dir);
}
