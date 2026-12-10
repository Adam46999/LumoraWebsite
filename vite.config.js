import { resolve as resolveStoreEntry } from "node:path";
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolveStoreEntry(process.cwd(), "index.html"),
        store: resolveStoreEntry(process.cwd(), "store-preview.html")
      }
    }
  },
  plugins: [react()],
})
