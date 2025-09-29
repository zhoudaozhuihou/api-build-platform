import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.js',
      name: 'StateManagement',
      fileName: (format) => `index.${format}.js`
    },
    rollupOptions: {
      external: ['react', 'react-redux', '@reduxjs/toolkit'],
      output: {
        globals: {
          react: 'React',
          'react-redux': 'ReactRedux'
        }
      }
    }
  }
});
