import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { env } from './config/env.js'
import { sessionMiddleware } from './auth/session.js'
import { errorHandler } from './middleware/errorHandler.js'
import { notFound } from './middleware/notFound.js'
import { requireCsrf, validateRequestOrigin } from './middleware/security.js'
import apiRoutes from './routes/index.js'

const app = express()
if (env.isProduction) app.set('trust proxy', 1)
app.use((request, response, next) => {
  if (env.isProduction && !request.secure) return response.status(400).json({ error: { message: 'HTTPS is required' } })
  next()
})
app.use(helmet())
app.use(cors({ origin: env.clientOrigin, credentials: true, methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'], allowedHeaders: ['Content-Type', 'X-CSRF-Token'] }))
app.use(express.json({ limit: '32kb' }))
app.use('/api', sessionMiddleware)
app.use('/api', validateRequestOrigin)
app.use('/api', requireCsrf)
app.use('/api', apiRoutes)
app.use(notFound)
app.use(errorHandler)
export default app
