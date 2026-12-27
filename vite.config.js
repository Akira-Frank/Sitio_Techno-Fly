import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// En desarrollo/preview, Vite responde con la portada del sitio a cualquier URL
// sin extensión. Este plugin hace que /demos/erp-N/ (y subrutas, p. ej. las de
// React Router en erp-2) sirvan el index.html de su propia demo.
function demosFallback() {
  const middleware = (req, _res, next) => {
    const [path, query = ''] = (req.url || '').split('?')
    const match = path.match(/^\/demos\/(erp-\d+)(\/.*)?$/)
    if (match) {
      const [, demo, rest = ''] = match
      const hasExtension = /\.[a-zA-Z0-9]+$/.test(rest)
      if (!hasExtension) {
        req.url = `/demos/${demo}/index.html${query ? `?${query}` : ''}`
      }
    }
    next()
  }

  return {
    name: 'demos-fallback',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), demosFallback()],
})
