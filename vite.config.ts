import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages sirve el sitio en /<repo>/: el workflow pasa VITE_BASE; en local queda '/'
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss()],
})
