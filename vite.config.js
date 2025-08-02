// @TODO - should we delete this unused file?
/* eslint-disable import/no-unresolved */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    open: true,
    port: 5000,
    host: '127.0.0.1',
    watch: {
      usePolling: true,
    },
    hmr: {
      clientPort: 80,
      protocol: 'ws',
      host: 'localhost',
    },
  },
  define: {
    // By default, Vite doesn't include shims for NodeJS/
    // necessary for segment analytics lib to work
    global: {},
  },
  plugins: [
    react({
      include: '**/*.jsx',
    }),
  ],
});
