import { defineConfig } from 'vite';
import path from 'path';
import fs from 'fs';
import { compression } from 'vite-plugin-compression2';
import { visualizer } from 'rollup-plugin-visualizer';

// Get base path from env (GitHub Pages: /repo-name/, custom domain: /, subdirectory: /subdir/)
const getBasePath = () => {
  // Priority: VITE_BASE_PATH > GITHUB_PAGES_BASE_PATH > default
  return process.env.VITE_BASE_PATH || process.env.GITHUB_PAGES_BASE_PATH || '/rmotion/';
};

const BASE_PATH = getBasePath();

// Ensure base path ends with /
const normalizeBasePath = (p) => (p.endsWith('/') ? p : p + '/');

const normalizedBasePath = normalizeBasePath(BASE_PATH);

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
      return html
        .replace(/%BASE_PATH%/g, normalizedBasePath)
        .replace(/%CRITICAL_CSS%/g, criticalCss)
        .replace(/%BASE_PATH_RAW%/g, BASE_PATH);
    }
  };
}

// Plugin for generating preload hints
function preloadHintsPlugin() {
  return {
    name: 'preload-hints',
    transformIndexHtml(html) {
      const preloadHints = `
  <link rel="preload" as="style" href="${normalizedBasePath}assets/main-[hash].css" crossorigin>
  <link rel="preload" as="script" href="${normalizedBasePath}assets/main-[hash].js" crossorigin>`;
      return html.replace('</head>', `${preloadHints}\n</head>`);
    }
  };
}

// Plugin to generate 404.html for GitHub Pages SPA routing
function githubPages404Plugin() {
  return {
    name: 'github-pages-404',
    writeBundle(options) {
      const distDir = options.dir || path.resolve(__dirname, '../dist');
      const indexPath = path.join(distDir, 'index.html');
      const notFoundPath = path.join(distDir, '404.html');
      
      if (fs.existsSync(indexPath)) {
        // GitHub Pages 404.html with SPA redirect
        const notFoundHtml = `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#0a1620">
  <meta name="color-scheme" content="dark">
  <title>Seite nicht gefunden – Rinormotion</title>
  <style>
    *{box-sizing:border-box}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,sans-serif;background:#0a1620;color:#f1f5f9;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;text-align:center}
    .container{max-width:400px}.icon{width:80px;height:80px;margin:0 auto 24px;background:linear-gradient(135deg,#34D399,#10B981);border-radius:50%;display:flex;align-items:center;justify-content:center}
    h1{font-size:2rem;font-weight:800;margin:0 0 12px;background:linear-gradient(135deg,#34D399,#22D3EE);-webkit-background-clip:text;background-clip:text;color:transparent}
    p{color:#94a3b8;margin:0 0 24px;line-height:1.6}
    a{display:inline-block;padding:14px 28px;background:linear-gradient(135deg,#34D399,#059669);color:#0a1620;font-weight:800;border-radius:9999px;text-decoration:none;transition:transform .2s}
    a:hover{transform:translateY(-2px)}
    script{display:none}
  </style>
</head>
<body>
  <div class="container">
    <div class="icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg></div>
    <h1>Seite nicht gefunden</h1>
    <p>Die angeforderte Seite existiert nicht. Du wirst zur Startseite weitergeleitet.</p>
    <a href="${BASE_PATH}">Zur Startseite</a>
  </div>
  <script>
    // SPA redirect for GitHub Pages
    (function() {
      var path = window.location.pathname;
      var basePath = "${BASE_PATH}";
      if (path !== basePath && path !== basePath + '404.html') {
        // Redirect to index.html with the path as hash for SPA routing
        window.location.href = basePath + '404.html?redirect=' + encodeURIComponent(path.replace(basePath, ''));
      }
    })();
  </script>
</body>
</html>`;
        const notFoundPath = path.join(distDir, '404.html');
        fs.writeFileSync(notFoundPath, notFoundHtml);
        console.log(`✅ Generated 404.html for GitHub Pages at ${notFoundPath}`);
      }
    }
  };
}

export default defineConfig(({ command, mode }) => {
  const isProduction = mode === 'production';
  
  return {
    root: 'src',
    publicDir: '../public',
    base: './', // Relative paths for maximum portability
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
      githubPages404Plugin(),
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