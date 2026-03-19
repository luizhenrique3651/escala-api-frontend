import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      // Durante desenvolvimento, redireciona /auth e /crescer-aprender para o backend
      '/auth': { target: 'http://localhost:8080', changeOrigin: true },
      '/crescer-aprender': { target: 'http://localhost:8080', changeOrigin: true },
    },
  },
});
