import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Elimina el atributo crossorigin de los assets del build.
// Con file:// (Electron producción) crossorigin activa CORS y bloquea la carga.
const removeCrossOrigin = {
  name: 'remove-crossorigin',
  transformIndexHtml(html) {
    // Elimina crossorigin con valor (crossorigin="...") y sin valor (boolean)
    return html.replace(/ crossorigin(?:="[^"]*")?/g, '')
  },
}

export default defineConfig({
  plugins: [react(), removeCrossOrigin],
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    modulePreload: { polyfill: false },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
})
