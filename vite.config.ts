import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'shell',
      remotes: {},
      shared: ['vue', 'vue-router', 'pinia']
    })
  ],
  resolve: {
    alias: {
      '@': '/src',
      // Resolve shell-sdk from source during dev — no separate build step needed
      '@plate/shell-sdk': resolve(__dirname, '../shell-sdk/src/index.ts'),
    }
  },
  server: { port: 3000 },
  preview: { port: 3000 },
  build: {
    target: 'esnext',
    modulePreload: false,
    minify: false,
    cssCodeSplit: false
  }
})
