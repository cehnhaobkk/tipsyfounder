import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { submitSignupToAirtable } from './server/airtableSubmit.js'

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = ''
    req.on('data', (chunk) => {
      data += chunk
    })
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {})
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      {
        name: 'signup-api-dev',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            if (req.url !== '/api/submit-signup' || req.method !== 'POST') {
              return next()
            }

            try {
              const body = await readJsonBody(req)
              const { name, email, building, referral } = body

              if (!name?.trim() || !email?.trim()) {
                res.statusCode = 400
                res.setHeader('Content-Type', 'application/json')
                res.end(JSON.stringify({ error: 'Name and email are required' }))
                return
              }

              await submitSignupToAirtable(
                {
                  name: name.trim(),
                  email: email.trim(),
                  building: building?.trim() || '',
                  referral: referral || '',
                },
                env
              )

              res.statusCode = 200
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ ok: true }))
            } catch (err) {
              console.error('Signup submission failed:', err)
              res.statusCode = 500
              res.setHeader('Content-Type', 'application/json')
              res.end(
                JSON.stringify({
                  error: 'Failed to save signup. Please try again.',
                })
              )
            }
          })
        },
      },
    ],
  }
})
