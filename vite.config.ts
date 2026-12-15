import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    target: ['chrome87', 'edge88', 'firefox78', 'safari14'],
  },
});
