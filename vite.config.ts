import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'fix-container-assets',
      enforce: 'pre',
      transform(code, id) {
        if (id.endsWith('App.tsx')) {
          return code.replaceAll(
            'container:///mnt/data/src/assets/',
            './assets/'
          )
        }
      }
    }
  ]
})
