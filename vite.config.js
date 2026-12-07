import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes the build work at any address, including
// https://moutseam.github.io/portfolio.github.io/
export default defineConfig({
  plugins: [react()],
  base: './',
});
