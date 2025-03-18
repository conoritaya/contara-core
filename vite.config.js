import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../assets',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/scripts/main.js'),
        styles: resolve(__dirname, 'src/styles/main.css'),
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: '[name].[ext]',
      },
    },
    emptyOutDir: false, // Don't delete other assets in the assets directory
  },
  server: {
    hmr: {
      protocol: 'ws',
    },
  },
}); 