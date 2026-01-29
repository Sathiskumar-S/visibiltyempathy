import { defineConfig } from 'vite';
import mkcert from 'vite-plugin-mkcert';

export default defineConfig({
  plugins: [mkcert()], // WebXR requires HTTPS
  server: {
    https: true,
    host: true
  },
  build: {
    chunkSizeWarningLimit: 1000
  }
});
