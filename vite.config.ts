import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

function heroPreloadPlugin(): Plugin {
  return {
    name: 'hero-preload-index-only',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        // Somente no index.html principal (nunca no o-que-fazer.html nem no admin/index.html)
        if (!ctx.bundle || ctx.path !== '/index.html') {
          return html;
        }
        const assetKeys = Object.keys(ctx.bundle);
        const h640 = assetKeys.find((k) => /hero-fachada-640w-.*\.webp$/.test(k));
        const h1024 = assetKeys.find((k) => /hero-fachada-1024w-.*\.webp$/.test(k));
        const h1600 = assetKeys.find((k) => /hero-fachada-1600w-.*\.webp$/.test(k));
        if (!h640 || !h1024 || !h1600) {
          return html;
        }
        const imagesrcset = `/${h640} 640w, /${h1024} 1024w, /${h1600} 1600w`;
        return {
          html,
          tags: [
            {
              tag: 'link',
              attrs: {
                rel: 'preload',
                as: 'image',
                fetchpriority: 'high',
                imagesrcset,
                imagesizes: '100vw',
              },
              injectTo: 'head',
            },
          ],
        };
      },
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), heroPreloadPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(import.meta.dirname, 'index.html'),
          'o-que-fazer': path.resolve(import.meta.dirname, 'o-que-fazer.html'),
          admin: path.resolve(import.meta.dirname, 'admin/index.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
