import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'shell',
      remotes: {
        originMfe: 'http://localhost:3001/assets/remoteEntry.js',
        workloadsMfe: 'http://localhost:3002/assets/remoteEntry.js',
        assureMfe: 'http://localhost:3003/assets/remoteEntry.js',
        flowsMfe: 'http://localhost:3004/assets/remoteEntry.js',
        plateaiMfe: 'http://localhost:3005/assets/remoteEntry.js',
      },
      shared: ['vue', 'vue-router', 'pinia']
    })
  ],
  resolve: {
    alias: { '@': '/src' }
  },
  server: { port: 3000 },
  preview: { port: 3000 },
  build: { target: 'esnext' }
})
