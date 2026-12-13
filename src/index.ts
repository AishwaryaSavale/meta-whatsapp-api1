import express from 'express'
import dotenv from 'dotenv'
import webhookRoutes from './routes/webhook.routes'
import flowRoutes from './routes/flow.routes'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// Simple request logger so we can see every incoming request in the console
app.use((req, _res, next) => {
  console.log(`➡️  ${req.method} ${req.originalUrl}`)
  next()
})

app.use(express.json())

// Log important env values at startup for debugging (do NOT log secrets in production)
console.log('ENV PORT:', PORT)
console.log(
  'ENV WEBHOOK_VERIFY_TOKEN loaded:',
  process.env.WEBHOOK_VERIFY_TOKEN ? '[SET]' : '[NOT SET]',
)

app.use('/webhook', webhookRoutes)
app.use('/flow/data-exchange', flowRoutes)


// app.get('/health', (_req, res) => {
//   res.json({ status: 'ok' })
// })

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})


