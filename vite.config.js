import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

// Dev-only: serve la cartella brandbook/ su /brandbook/ (documentazione interna).
// Non entra nella build di produzione.
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.pdf': 'application/pdf',
};
function brandbookDev() {
  return {
    name: 'numina-brandbook-dev',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/brandbook', (req, res, next) => {
        const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
        const rel = normalize(urlPath === '/' ? '/index.html' : urlPath).replace(/^(\.\.[/\\])+/, '');
        const filePath = join(process.cwd(), 'brandbook', rel);
        if (!filePath.startsWith(join(process.cwd(), 'brandbook')) || !existsSync(filePath) || !statSync(filePath).isFile()) {
          return next();
        }
        res.setHeader('Content-Type', MIME[extname(filePath)] || 'application/octet-stream');
        createReadStream(filePath).pipe(res);
      });
    },
  };
}

// Host 0.0.0.0 + allow all hosts: required by the Arena preview proxy
// (https://{port}-{sandboxId}.e2b.app). No WordPress, no PHP, no backend.
export default defineConfig({
  plugins: [react(), brandbookDev()],
  server: {
    host: '0.0.0.0',
    port: 8080,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 8080,
    strictPort: true,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.{js,jsx}'],
  },
});