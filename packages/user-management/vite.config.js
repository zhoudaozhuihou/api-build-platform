import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.js'),
      name: 'UserManagement',
      fileName: (format) => `user-management.${format}.js`
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'antd', '@ant-design/icons', '@reduxjs/toolkit', 'react-redux', 'axios'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          antd: 'antd',
          '@ant-design/icons': 'AntdIcons',
          '@reduxjs/toolkit': 'RTK',
          'react-redux': 'ReactRedux',
          axios: 'axios'
        }
      }
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  }
});