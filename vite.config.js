/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configurazione di Vite + Vitest (i test vivono nello stesso file di config)
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, // describe / it / expect senza import
    environment: 'jsdom', // simula il browser (DOM) dentro Node
    setupFiles: './src/test/setup.js',
    css: false,
  },
})
