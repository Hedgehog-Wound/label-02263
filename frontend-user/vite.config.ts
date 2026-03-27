import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import AutoImport from 'unplugin-auto-import/vite'
import { ArcoResolver } from 'unplugin-vue-components/resolvers'
import { VarletImportResolver } from '@varlet/import-resolver'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'

export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [
        ArcoResolver(),
      ],
    }),
    Components({
      resolvers: [
        ArcoResolver({ sideEffect: true }),
        VarletImportResolver(),
        NaiveUiResolver(),
      ],
    }),
  ],
  server: {
    port: 8080,
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})
