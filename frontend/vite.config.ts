import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy pour Maze
      '/action': {
        target: 'http://localhost:3000',
        changeOrigin: true
      },
      // Proxy pour ton UI
      '/setdir': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
})
