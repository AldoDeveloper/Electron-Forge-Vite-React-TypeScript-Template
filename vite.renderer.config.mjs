// vite.renderer.config.ts

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // ...
  // WAJIB: Tentukan path tsconfig untuk proses ini
  ts: {
    tsconfigPath: './tsconfig.renderer.json', 
  },
  
  root: 'src/renderer',
  base: './',
  
  build: {
    outDir: '../../.vite/renderer/main_window', // Sesuaikan dengan struktur folder setelah build
    rollupOptions: {
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]'
      }
    }
  }
});