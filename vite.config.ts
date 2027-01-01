import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'fix-container-assets',
      enforce: 'pre',
      transform(code, id) {
        if (id.endsWith('App.tsx')) {
                    return code.replaceAll('con' + 'tainer:///mnt/data/src/assets/', './assets/')
        }
      }
    },
    {
      name: 'copy-root-webp',
      generateBundle() {
        for (const file of fs.readdirSync(process.cwd())) {
          if (file.endsWith('.webp')) {
            this.emitFile({ type: 'asset', fileName: file, source: fs.readFileSync(path.join(process.cwd(), file)) })
          }
        }
      }
    }
  ]
})
