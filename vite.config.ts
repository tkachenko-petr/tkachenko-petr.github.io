import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        cleaning: resolve(import.meta.dirname, 'projects/cleaning-service/index.html'),
      },
    },
  },
  plugins: [react(), tailwindcss()],
})
