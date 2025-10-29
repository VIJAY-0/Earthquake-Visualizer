import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Listen on all addresses
    cors: true,
    origin: 'https://earthquake-visualizer-8w9d.onrender.com',
  },
  preview: {
    host: true,
    cors: true,
    origin: 'https://earthquake-visualizer-8w9d.onrender.com',
  },
  // Add allowed hosts for production
  build: {
    target: 'esnext',
  },
  optimizeDeps: {
    include: ['leaflet'],
  },
})
