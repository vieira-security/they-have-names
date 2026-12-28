import { defineConfig, type Plugin } from 'vite';
// @ts-expect-error plain JavaScript on purpose: the release build runs with Node alone
import { legal, page, translate } from './scripts/build.mjs';

/** Serves the joined game while you edit: any change in src/ reloads the page. */
const game = (): Plugin => ({
  name: 'they-have-names',
  configureServer(server) {
    server.watcher.add('src');
    server.watcher.on('change', file => { if (/[\\/]src[\\/]/.test(file)) server.ws.send({ type: 'full-reload' }); });
    server.middlewares.use((req, res, next) => {
      const path = new URL(req.url ?? '/', 'http://x').pathname;
      const extra: string | undefined = legal()[path.slice(1)];
      if (path !== '/' && path !== '/en/' && !extra) return next();
      res.setHeader('content-type', 'text/html; charset=utf-8');
      try {
        const html: string = extra ?? (path === '/' ? page() : translate(page()));
        res.end(html.replace('</head>', '<script type="module" src="/@vite/client"></script></head>'));
      } catch (e) {
        res.statusCode = 500;
        res.end(`<script type="module" src="/@vite/client"></script><pre>${(e as Error).message.replaceAll('<', '&lt;')}</pre>`);
      }
    });
  },
});

export default defineConfig({ plugins: [game()], appType: 'custom', publicDir: 'public', server: { port: 5173 }, test: { include: ['tests/unit/**/*.test.ts'] } } as Parameters<typeof defineConfig>[0]);
