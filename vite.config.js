import { defineConfig } from 'vite';
import path from 'path';
import fs from 'fs';

// Plugin to replace placeholders in index.html
function placeholderPlugin() {
  return {
    name: 'placeholder-replacer',
    transformIndexHtml(html) {
      const criticalCssPath = path.resolve(__dirname, 'src/styles/critical.css');
      let criticalCss = '';
      if (fs.existsSync(criticalCssPath)) {
        criticalCss = `<style>${fs.readFileSync(criticalCssPath, 'utf8')}</style>`;
      }
      const basePath = '/rmotion/';
      return html
        .replace(/%BASE_PATH%/g, basePath)
        .replace(/%CRITICAL_CSS%/g, criticalCss);
    }
  };
}

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  base: './',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'src/index.html')
      }
    }
  },
  server: {
    port: 3000,
    open: true
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  plugins: [placeholderPlugin()]
});