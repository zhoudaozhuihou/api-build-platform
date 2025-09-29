const { defineConfig, loadEnv } = require('vite');
const react = require('@vitejs/plugin-react');
const path = require('path');

// https://vitejs.dev/config/
module.exports = defineConfig(({ command, mode }) => {
  // 根据模式加载环境变量
  const env = loadEnv(mode, process.cwd(), '');
  
  // 确定API模式
  const apiMode = env.REACT_APP_API_MODE || 'mock';
  
  console.log(`🚀 启动模式: ${mode}`);
  console.log(`📡 API模式: ${apiMode}`);
  
  return {
  plugins: [
    react(),
    {
      name: 'ethereum-provider-handler',
      apply: 'serve',
      configureServer(server) {
        // Add headers to allow iframe embedding and help with CORS issues
        server.middlewares.use((req, res, next) => {
          res.setHeader('Cross-Origin-Embedder-Policy', 'unsafe-none');
          res.setHeader('Cross-Origin-Opener-Policy', 'unsafe-none');
          res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
          next();
        });
      },
      transformIndexHtml(html) {
        // Insert ethereum shim script at the beginning of head
        return html.replace(
          /<head>/,
          `<head>
            <script>
              // Inline ethereum property handling
              try {
                if (!window.ethereum) {
                  let ethereumVal = null;
                  Object.defineProperty(window, 'ethereum', {
                    configurable: true,
                    set: function(val) { ethereumVal = val; },
                    get: function() { return ethereumVal; }
                  });
                }
              } catch (e) {
                console.warn('Failed to set ethereum property', e);
              }
            </script>`
        );
      }
    },
    // Remove Vite branding from the page
    {
      name: 'remove-vite-branding',
      transformIndexHtml(html) {
        // This will remove the Vite branding from the client overlay
        return html.replace('</html>', '<style>.vite-error-overlay .overlay-bottom{display:none!important;}</style></html>');
      }
    }
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@api-build-example/state-management': path.resolve(__dirname, '../../packages/state-management/src'),
      '@api-build-example/config-utils': path.resolve(__dirname, '../../packages/config-utils/src'),
      '@api-build-example/shared-ui': path.resolve(__dirname, '../../packages/shared-ui/src'),
      '@api-build-example/dataset-management': path.resolve(__dirname, '../../packages/dataset-management/src'),
      '@api-build-example/api-management': path.resolve(__dirname, '../../packages/api-management/src'),
      '@api-build-example/join-operations': path.resolve(__dirname, '../../packages/join-operations/src'),
      '@api-platform/navigation-components': path.resolve(__dirname, '../../packages/navigation-components/src'),
    },
  },
  define: {
    'process.env.PORT': JSON.stringify(process.env.PORT || 3001),
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
    '__API_MODE__': JSON.stringify(apiMode),
    '__DEV__': JSON.stringify(command === 'serve'),
    // Ensure global is defined
    global: 'globalThis',
  },
  server: {
    port: 3001,
    open: true,
    hmr: {
      timeout: 60000
    },
    fs: {
      strict: false,
      allow: ['..', '../..'],
    },
    proxy: apiMode === 'api' ? {
      // 真实API模式下的代理配置
      '/api': {
        target: env.VITE_API_BASE_URL || 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path
      }
    } : {
      // Mock模式下的代理配置
      '/api': {
        target: env.VITE_MOCK_API_URL || 'http://localhost:3002',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path
      }
    }
  },
  publicDir: 'public',
  build: {
    outDir: 'build',
    sourcemap: true,
    commonjsOptions: {
      include: [/node_modules/],
      transformMixedEsModules: true,
    },
    rollupOptions: {
      external: ['jss-plugin-globalThis'],
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', '@material-ui/core', '@material-ui/icons', '@material-ui/lab'],
        },
      },
    },
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
      define: {
        global: 'globalThis',
      },
    },
    include: [
      'tslib', 
      'echarts-for-react',
      'react',
      'react-dom',
      '@material-ui/core',
      '@material-ui/icons',
      '@material-ui/lab',
      'draft-js',
      'mui-rte'
    ],
    exclude: ['ethereum'],
    force: true,
  },
  css: {
    devSourcemap: true,
  },
  // Remove Vite branding
  clearScreen: false,
  
  // 环境变量前缀
  envPrefix: ['VITE_', 'REACT_APP_'],
  
  // 日志级别
  logLevel: command === 'serve' ? 'info' : 'warn'
  };
});