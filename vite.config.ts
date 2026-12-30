import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { siteHtml } from './build/site-html.ts'

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss(), siteHtml()],
  resolve: {
    alias: { '@': path('./src') },
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      // One page per language: "/" is English, "/az/" is Azerbaijani.
      input: {
        en: path('./index.html'),
        az: path('./az/index.html'),
      },
    },
  },
})
