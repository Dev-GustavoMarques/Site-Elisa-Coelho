import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' gera caminhos relativos: o site funciona na raiz do domínio ou em subpasta.
export default defineConfig({
  base: './',
  plugins: [react()],
});
