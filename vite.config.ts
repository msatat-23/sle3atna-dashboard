import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // 3000 is the NestJS default, so the dashboard uses 5173.
  // strictPort keeps the origin stable for the backend CORS list.
  server: { port: 5173, strictPort: true },
  preview: { port: 5173, strictPort: true },
});
