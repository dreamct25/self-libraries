import { defineConfig } from 'vite'

export default defineConfig({
  publicDir: false,
  build: {
    target: 'es2015',
    emptyOutDir: true,
    minify: true,
    lib: {
      entry: './lib/index.ts',
      formats: ['es', 'cjs'],
      fileName: format => `index.${format === 'es' ? 'mjs' : 'cjs'}`
    },
  },
  server: {
    port: 10990
  }
})
