import 'dotenv/config'

const port = Number(process.env.PORT ?? 3000)

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535')
}

const configuredClientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173'
const originMatch = configuredClientOrigin.match(/^https?:\/\/([^/?#]+)$/i)
let parsedClientOrigin

try {
  parsedClientOrigin = new URL(configuredClientOrigin)
} catch {
  throw new Error('CLIENT_ORIGIN must be a valid HTTP or HTTPS origin')
}

if (
  !originMatch
  || !['http:', 'https:'].includes(parsedClientOrigin.protocol)
  || originMatch[1].includes('@')
  || parsedClientOrigin.username
  || parsedClientOrigin.password
  || parsedClientOrigin.pathname !== '/'
  || parsedClientOrigin.search
  || parsedClientOrigin.hash
) {
  throw new Error('CLIENT_ORIGIN must be a valid HTTP or HTTPS origin without a path')
}

export const env = {
  port,
  clientOrigin: parsedClientOrigin.origin,
}
