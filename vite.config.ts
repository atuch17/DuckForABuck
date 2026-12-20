import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' para que los assets funcionen servidos desde cualquier subruta,
// como https://atuch17.github.io/DuckForABuck/
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
});
