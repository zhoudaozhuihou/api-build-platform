import react from '@vitejs/plugin-react';

export default {
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.js',
      name: '@api-build-example/login',
      fileName: (format) => `index.${format}.js`
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react-redux',
        'react-router-dom',
        '@material-ui/core',
        '@material-ui/icons',
        '@api-build-example/state-management'
      ],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react-redux': 'ReactRedux',
          'react-router-dom': 'ReactRouterDOM',
          '@material-ui/core': 'MaterialUI',
          '@material-ui/icons': 'MaterialUIIcons'
        }
      }
    }
  }
};