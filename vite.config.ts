import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { API_TARGET } = loadEnv(mode, process.cwd(), 'API_TARGET')

  return {
    plugins: [react()],
    server: {
      proxy: API_TARGET ? {
        '/api': { target: API_TARGET, changeOrigin: true },
      } : undefined,
    },
  }
})
