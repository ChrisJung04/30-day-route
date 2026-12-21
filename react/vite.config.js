import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' makes the build use relative paths so it works from the
// /10/ folder on GitHub Pages instead of the site root.
export default defineConfig({
  plugins: [react()],
  base: './',
})
