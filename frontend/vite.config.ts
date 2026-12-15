import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const server = {
    port: 3000,
    strictPort: true,
    host: true, // lets a phone on the same Wi-Fi open the site
    proxy: { '/api': { target: env.BACKEND_URL || 'http://localhost:9000', changeOrigin: true } },
  };
  return { plugins: [react()], server, preview: server };
});
