import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // './' keeps every URL relative to the page, so images and scripts load on
  // https://<user>.github.io/<repo>/ as well as on a custom domain.
  base: './',
  css: { preprocessorOptions: { scss: { api: 'modern-compiler' } } },
  build: { outDir: 'build', emptyOutDir: true },
});
