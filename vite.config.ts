import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        "employer-access": resolve(root, 'pages/employer-access/index.html'),
        "home": resolve(root, 'pages/home/index.html'),
        "imrff": resolve(root, 'pages/imrff/index.html'),
        "member-login": resolve(root, 'pages/member-login/index.html'),
      },
    },
  },
})
