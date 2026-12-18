import 'dotenv/config'

const port = Number(process.env.PORT ?? 3000)
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be an integer between 1 and 65535')

const configuredClientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173'
let parsedClientOrigin
try { parsedClientOrigin = new URL(configuredClientOrigin) } catch { throw new Error('CLIENT_ORIGIN must be a valid HTTP or HTTPS origin') }
if (!['http:', 'https:'].includes(parsedClientOrigin.protocol) || parsedClientOrigin.origin !== configuredClientOrigin.replace(/\/$/, '') || parsedClientOrigin.username || parsedClientOrigin.password) {
  throw new Error('CLIENT_ORIGIN must be a valid HTTP or HTTPS origin')
}

const isProduction = process.env.NODE_ENV === 'production'
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required')
if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) throw new Error('SESSION_SECRET must contain at least 32 characters')
if (isProduction && parsedClientOrigin.protocol !== 'https:') throw new Error('CLIENT_ORIGIN must use HTTPS in production')

export const env = {
  port,
  clientOrigin: parsedClientOrigin.origin,
  isProduction,
  sessionSecret: process.env.SESSION_SECRET,
  sessionMaxAgeMs: 30 * 60 * 1000,
}
