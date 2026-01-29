import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/stores': 'http://localhost:3000',
      '/products': 'http://localhost:3000',
      '/health': 'http://localhost:3000'
    }
  }
});
