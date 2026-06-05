import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      injectRegister: 'auto',
      registerType: 'autoUpdate',
      manifest: {
        name: '\u4e2d\u56fd\u4f20\u7edf\u65e5\u5386\u5907\u5fd8\u5f55',
        short_name: '\u534e\u5386\u5907\u5fd8',
        description:
          '\u652f\u6301\u519c\u5386\u3001\u8282\u65e5\u3001\u8282\u6c14\u3001\u7b14\u8bb0\u3001\u5012\u6570\u65e5\u548c\u672c\u5730\u5907\u4efd\u7684\u65e5\u5386\u5de5\u5177',
        theme_color: '#8b1e1e',
        background_color: '#f7f3ec',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        lang: 'zh-CN',
        icons: [
          {
            src: '/icons/pwa-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable',
          },
          {
            src: '/icons/pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,ico,webp}'],
        globIgnores: ['**/Overall preview.png'],
      },
    }),
  ],
})
