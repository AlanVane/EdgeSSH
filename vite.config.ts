import { defineConfig } from 'vite';

export default defineConfig({
  root: 'frontend',
  base: '/',
  server: {
    port: 5173,
    proxy: {
      '/_forward': {
        target: 'http://127.0.0.1:8787',
      },
      '/auth': {
        target: 'http://127.0.0.1:8787',
      },
      '/api': {
        target: 'http://127.0.0.1:8787',
        ws: true,
      },
    },
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    sourcemap: false,
    modulePreload: { polyfill: false },
    rolldownOptions: {
      output: {
        // xterm 6 is already optimized; syntax compression can break DECRQM handling.
        minify: { compress: false, mangle: true, codegen: true },
      },
    },
  },
});
