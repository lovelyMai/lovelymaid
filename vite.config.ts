import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'

const root = new URL('./test', import.meta.url).pathname
const src = new URL('./src', import.meta.url).pathname
const dist = new URL('./dist', import.meta.url).pathname

export default defineConfig({
  root,
  plugins: [
    vue(),
    viteStaticCopy({
      targets: [
        {
          src: `${src}/assets/icons/iconfont.ttf`,
          dest: './assets/icons',
          rename: { stripBase: 3 },
        },
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': src,
    },
  },
  server: {
    host: true,
    open: true,
  },
  build: {
    outDir: dist,
    emptyOutDir: true,
    lib: {
      entry: `${src}/index.ts`,
      fileName: () => `lovelymaid.js`,
      formats: ['es'],
    },
    rollupOptions: {
      external: ['vue'],
    },
  },
})
