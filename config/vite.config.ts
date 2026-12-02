import path from 'path';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig } from 'vite';
import mkcert from 'vite-plugin-mkcert';
import svgr from 'vite-plugin-svgr';
import tsconfigPaths from 'vite-tsconfig-paths';

import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const isAnalyze = mode === 'analyze';
  const isDevelopment = mode === 'development';

  return {
    plugins: [
      react(),
      tsconfigPaths(),
      svgr({
        svgrOptions: {
          exportType: 'named',
          ref: true,
          titleProp: true,
        },
      }),
      ...(isDevelopment ? [mkcert()] : []),
      ...(isAnalyze
        ? [
            visualizer({
              open: true,
              gzipSize: true,
              brotliSize: true,
              template: 'treemap',
            }),
          ]
        : []),
    ],
    resolve: {
      alias: {
        '@styles': path.resolve(__dirname, '../src/shared/styles'),
      },
    },
    css: {
      modules: {
        localsConvention: 'camelCaseOnly',
      },
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler',
          loadPaths: [path.resolve(__dirname, '../src/common/theme/styles')],
          additionalData: (content: string, filename: string) => {
            if (
              filename.includes('theme/styles') ||
              filename.includes('theme\\styles')
            ) {
              return content;
            }

            return `@use "index" as *;\n${content}`;
          },
        },
      },
    },
    server: {
      port: 3001,
      open: true,
      strictPort: true,
    },
    build: {
      minify: 'terser',
      sourcemap: false,
      terserOptions: {
        compress: true,
        mangle: true,
        format: {
          comments: false,
          beautify: false,
        },
      },
      commonjsOptions: {
        include: [/node_modules/],
      },
      rollupOptions: {
        external: [],
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('antd')) return 'antd';
              if (id.includes('date-fns')) return 'date-fns';

              return 'vendor';
            }
          },
        },
      },
    },
  };
});
