import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Host 0.0.0.0 + allow all hosts: required by the Arena preview proxy
// (https://{port}-{sandboxId}.e2b.app). No WordPress, no PHP, no backend.
export default defineConfig({
  plugins: [react()],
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
});