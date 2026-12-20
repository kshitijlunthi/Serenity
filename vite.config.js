import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative asset paths, so the site works at https://<user>.github.io/<repo>/
  base: './',
  plugins: [react(), tailwindcss()],
})
