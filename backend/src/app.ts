import express from 'express'
import cors from 'cors'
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

// central error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err)
  if (err?.name === 'ZodError') {
    return res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: err.message } })
  }
  res.status(500).json({ success: false, error: { code: 'INTERNAL_ERROR', message: 'Internal server error' } })
})

export default app
