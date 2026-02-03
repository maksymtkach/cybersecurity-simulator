import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';

// Check if SSL certs exist
const certsPath = path.resolve(__dirname, '../../certs');
const certExists = fs.existsSync(path.join(certsPath, 'cert.pem'));
const keyExists = fs.existsSync(path.join(certsPath, 'key.pem'));
const useHttps = certExists && keyExists;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    https: useHttps
      ? {
          key: fs.readFileSync(path.join(certsPath, 'key.pem')),
          cert: fs.readFileSync(path.join(certsPath, 'cert.pem')),
        }
      : undefined,
    proxy: {
      '/api': {
        target: useHttps ? 'https://localhost:3001' : 'http://localhost:3001',
        changeOrigin: true,
        secure: false, // Allow self-signed certificates
      },
    },
  },
});
