// Joins src/ into dist/. Portuguese is the source language; dist/en/ is generated from it with src/i18n/en.json.
//   node scripts/build.mjs          release build in dist/
//   node scripts/build.mjs --beta   test channel: separate save slot and cache, hidden from search engines
import { createHash } from 'node:crypto';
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

/** The public address lives in site.config.json. The source is written with the original one. */
const ORIGINAL = 'https://vieira-security.github.io/they-have-names/';
export const SITE = JSON.parse(read('site.config.json')).url;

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
    .replace('{{js}}', () => js)
    .replaceAll(ORIGINAL, SITE);
}

/** The English page. Fails listing every string that has no translation. */
export function translate(html) {
  const { trechos, falas } = JSON.parse(read('src/i18n/en.json').replaceAll(ORIGINAL, SITE));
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
  const U = SITE;
  for (const [a, b] of [
    [`<link rel="canonical" href="${U}">`, `<link rel="canonical" href="${U}en/">`],
    [`<meta property="og:url" content="${U}">`, `<meta property="og:url" content="${U}en/">`],
    [U + 'previa.png', U + 'en/preview.png'],
    ['href="favicon', 'href="../favicon'],
    ['href="icone-192.png"', 'href="../icone-192.png"'],
    ['href="fonte.woff2"', 'href="../fonte.woff2"'],
    ['url(fonte.woff2)', 'url(../fonte.woff2)'],
    ['url(conquistas-5.png)', 'url(../conquistas-5.png)'],
    ['url(carnaval-1.png)', 'url(../carnaval-1.png)'],
    ['url(carnaval-2.png)', 'url(../carnaval-2.png)'],
    ['data-raiz=""', 'data-raiz="../"'],
    ['url(arvore-2.png)', 'url(../arvore-2.png)'],
    ['url(ouro-1.png)', 'url(../ouro-1.png)'],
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

const CONTACT = {
  pt: 'Escreva em <a href="https://github.com/vieira-security/theyhavenames/issues" rel="noopener">github.com/vieira-security/theyhavenames/issues</a>. As mensagens lá são públicas, então não coloque dados pessoais.',
  en: 'Write at <a href="https://github.com/vieira-security/theyhavenames/issues" rel="noopener">github.com/vieira-security/theyhavenames/issues</a>. Messages there are public, so do not include personal data.',
};
/** Privacy and terms, in both languages: { 'privacidade.html': html, 'en/privacy.html': html, ... } */
export function legal() {
  const pages = [['privacidade', 'pt', 'privacy'], ['termos', 'pt', 'terms'], ['privacy', 'en', 'privacidade'], ['terms', 'en', 'termos']], out = {};
  for (const [name, lang, other] of pages) {
    const pt = lang === 'pt', body = read(`src/legal/${name}.html`), meta = k => body.match(new RegExp(`<!-- ${k}: (.*?) -->`))[1];
    const nav = pt
      ? `<a href="./">Voltar ao jogo</a><a href="privacidade.html">Privacidade</a><a href="termos.html">Termos de uso</a><a href="en/${other}.html" lang="en">English</a>`
      : `<a href="./">Back to the game</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms of use</a><a href="../${other}.html" lang="pt-BR">Português</a>`;
    const file = `${pt ? '' : 'en/'}${name}.html`, fill = {
      lang: pt ? 'pt-BR' : 'en', title: meta('title'), description: meta('description'), canonical: SITE + file, up: pt ? '' : '../', nav,
      body: body.replace(/<!--.*?-->\n/g, '').replace('{{contact}}', CONTACT[lang]),
    };
    out[file] = read('src/legal/layout.html').replace(/\{\{(\w+)\}\}/g, (_, k) => fill[k]);
  }
  return out;
}

/** Content Security Policy: only the scripts written here may run, and the page may only talk to its own address. */
export function secure(html) {
  const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
  const policy = [
    "default-src 'self'", `script-src 'self' ${hashes.join(' ')}`.trim(), "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:",
    "font-src 'self'", "connect-src 'self'", "media-src 'self' blob:", "object-src 'none'", "base-uri 'none'", "form-action 'none'",
  ].join('; ');
  return swap(html, '<meta charset="utf-8">', `<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="${policy}">`);
}

/** The test channel must never touch a real player's progress, so it gets its own save key and cache. */
const beta = text => text
  .replaceAll("'batata-clicker'", "'batata-clicker-beta'")
  .replace('const TESTE=null;', () => `const TESTE=${read('src/beta/era8.json').trim()};`)
  .replaceAll("'thn-", "'thnbeta-")
  .replace('</title>', ' (beta)</title><meta name="robots" content="noindex">');

/** `isAndroid` packs only what the Android app needs: it has no service worker, link previews or web manifest. */
export function build({ out = 'dist', isBeta = false, isAndroid = false } = {}) {
  const dir = join(root, out), pt = page(), en = translate(pt), f = isBeta ? beta : x => x, write = (p, html) => writeFileSync(join(dir, p), secure(f(html)));
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, 'en'), { recursive: true });
  cpSync(join(root, 'public'), dir, { recursive: true });
  write('index.html', pt);
  write('en/index.html', en);
  for (const [p, html] of Object.entries(legal())) write(p, html);
  if (!isAndroid) writeFileSync(join(dir, 'versao.json'), JSON.stringify({ v: JSON.parse(read('package.json')).version }));
  writeFileSync(join(dir, 'sw.js'), f(read('public/sw.js')));
  if (isAndroid) for (const p of ['sw.js', 'previa.png', 'en/preview.png', 'manifest.webmanifest', 'en/manifest.webmanifest']) rmSync(join(dir, p));
  return dir;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const isAndroid = process.argv.includes('--android');
  const dir = build({ isBeta: process.argv.includes('--beta'), isAndroid, out: isAndroid ? 'android/app/src/main/assets/www' : 'dist' });
  console.log('built', dir);
}
