import express from 'express'
import cors from 'cors'
import path from 'path'
import routes from './routes'
import swaggerUi from 'swagger-ui-express'
import swaggerSpec from './docs/swagger'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.use('/api', routes)

// simple health
app.get('/health', (_req, res) => res.json({ ok: true }))

// serve frontend static build in production
const distDir = path.join(__dirname, '../../dist')
app.use(express.static(distDir))

// SPA fallback — serve index.html for non-API routes
app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'))
})

// central error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err)
  if (err?.name === 'ZodError') {
    return res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: err.message } })
  }
  res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Internal server error' } })
})

export default app
