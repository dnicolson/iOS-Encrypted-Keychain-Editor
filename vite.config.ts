import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// Serves the backend API from the Vite dev server under /api
function backend(): Plugin {
  return {
    name: 'backend',
    apply: 'serve',
    async configureServer(server) {
      const { default: app } = await import('./backend/api.js')
      server.middlewares.use('/api', app)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), backend()],
})
