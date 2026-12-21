import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

// Keeps AI Studio local preview & production build working cleanly
// with pure static HTML / CSS / JS files at the project root.
export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'copy-static-site-files',
      apply: 'build',
      closeBundle(error?: Error) {
        if (error) return;
        const distDir = path.resolve(__dirname, 'dist');
        if (!fs.existsSync(distDir)) return;

        // Copy static files so dist/ works identically to root on GitHub Pages
        const staticFiles = ['script.js', 'CNAME', '.nojekyll'];
        for (const file of staticFiles) {
          const src = path.resolve(__dirname, file);
          if (fs.existsSync(src)) {
            fs.copyFileSync(src, path.resolve(distDir, file));
          }
        }

        const imagesSrc = path.resolve(__dirname, 'images');
        const imagesDist = path.resolve(distDir, 'images');
        if (fs.existsSync(imagesSrc)) {
          fs.cpSync(imagesSrc, imagesDist, {recursive: true, force: true});
        }
      },
    },
  ],
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
