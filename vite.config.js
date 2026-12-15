import { defineConfig } from 'vite';
import path from 'path';
import fs from 'fs';
import { compression } from 'vite-plugin-compression2';
import { visualizer } from 'rollup-plugin-visualizer';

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

// Plugin for generating preload hints
function preloadHintsPlugin() {
  return {
    name: 'preload-hints',
    transformIndexHtml(html) {
      const preloadHints = `
  <link rel="preload" as="style" href="./assets/main-[hash].css" crossorigin>
  <link rel="preload" as="script" href="./assets/main-[hash].js" crossorigin>`;
      return html.replace('</head>', `${preloadHints}\n</head>`);
    }
  };
}

export default defineConfig(({ command, mode }) => {
  const isProduction = mode === 'production';
  
  return {
    root: 'src',
    publicDir: '../public',
    base: './',
    build: {
      outDir: '../dist',
      emptyOutDir: true,
      minify: 'terser',
      cssCodeSplit: true,
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
          pure_funcs: ['console.log', 'console.info', 'console.debug'],
          passes: 2,
        },
        mangle: {
          safari10: true,
        },
        format: {
          comments: false,
        },
      },
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'src/index.html')
        },
        output: {
          manualChunks: {
            // Shared utilities chunk
            utils: [
              './src/scripts/routes.js',
              './src/scripts/icons.js',
              './src/scripts/layout.js'
            ],
          },
          chunkFileNames: 'assets/js/[name]-[hash].js',
          entryFileNames: 'assets/js/[name]-[hash].js',
          assetFileNames: (assetInfo) => {
            const info = assetInfo.name.split('.');
            const ext = info[info.length - 1];
            if (/\.(png|jpe?g|gif|svg|webp|avif)$/.test(assetInfo.name)) {
              return `assets/images/[name]-[hash].${ext}`;
            }
            if (/\.(woff2?|ttf|eot)$/.test(assetInfo.name)) {
              return `assets/fonts/[name]-[hash].${ext}`;
            }
            if (/\.css$/.test(assetInfo.name)) {
              return `assets/css/[name]-[hash].${ext}`;
            }
            return `assets/[name]-[hash].${ext}`;
          },
        },
      },
      sourcemap: !isProduction,
      reportCompressedSize: true,
      chunkSizeWarningLimit: 500,
    },
    server: {
      port: 3000,
      open: true,
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    plugins: [
      placeholderPlugin(),
      compression({
        algorithms: ['gzip', 'brotliCompress'],
        exclude: [/\.(map|ico|svg)$/],
        threshold: 1024,
        deleteOriginFile: false,
      }),
      process.env.ANALYZE && visualizer({
        filename: '../bundle-report.html',
        open: true,
        gzipSize: true,
        brotliSize: true,
      }),
      preloadHintsPlugin(),
    ],
    optimizeDeps: {
      include: ['lucide'],
      exclude: [],
    },
    css: {
      devSourcemap: true,
    },
    experimental: {
      renderBuiltUrl(filename) {
        return `{BASE_PATH}${filename}`;
      },
    },
  };
});