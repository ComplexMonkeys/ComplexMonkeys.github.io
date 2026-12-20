import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { posts } from './plugins/posts.ts';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), posts()],
  // the map is published from its own repo
  server: {
    proxy: { '/chizu': { target: 'https://verkko.dev', changeOrigin: true } },
  },
});
