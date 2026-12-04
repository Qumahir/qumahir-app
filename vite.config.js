import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  build: { rollupOptions: { input: { main: 'index.html', admin: 'admin.html', wali: 'wali.html' } } },
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['assets/*.png', 'assets/*.webp'],
      manifest: {
        name: 'Qumahir',
        short_name: 'Qumahir',
        description: 'Aplikasi Qumahir untuk Ustadz/Ustadzah dan Wali',
        lang: 'id',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#02494F',
        theme_color: '#02494F',
        icons: [
          { src: 'assets/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,png,webp}'] },
    }),
  ],
});
