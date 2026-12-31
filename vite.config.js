import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// En ligne, Vercel exécute api/griot.js. En local, ce plugin fait la même chose.
function apiLocale() {
  return {
    name: 'api-locale',
    configureServer(server) {
      // loadEnv donne la priorité à process.env : on efface la valeur du
      // démarrage précédent pour relire .env.local.
      delete process.env.GEMINI_API_KEY
      const env = loadEnv(server.config.mode, server.config.root, '')
      process.env.GEMINI_API_KEY = env.GEMINI_API_KEY ?? ''

      server.middlewares.use('/api/griot', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          return res.end()
        }
        try {
          const morceaux = []
          for await (const morceau of req) morceaux.push(morceau)
          const { POST } = await server.ssrLoadModule('/api/griot.js')
          const reponse = await POST(
            new Request('http://localhost/api/griot', {
              method: 'POST',
              body: Buffer.concat(morceaux),
            }),
          )
          res.statusCode = reponse.status
          res.setHeader('Content-Type', 'application/json')
          res.end(await reponse.text())
        } catch (e) {
          console.error(e)
          res.statusCode = 500
          res.end()
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), apiLocale()],
})
