import { randomBytes, timingSafeEqual } from 'node:crypto'
import { env } from '../config/env.js'

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS'])
export function validateRequestOrigin(request, response, next) {
  if (SAFE_METHODS.has(request.method)) return next()
  const origin = request.get('origin')
  const referer = request.get('referer')
  let suppliedOrigin = origin
  if (!suppliedOrigin && referer) {
    try { suppliedOrigin = new URL(referer).origin } catch { suppliedOrigin = '' }
  }
  if (suppliedOrigin !== env.clientOrigin) return response.status(403).json({ error: { message: 'Request origin is not allowed' } })
  next()
}

export function issueCsrfToken(request, response) {
  if (!request.session.csrfToken) request.session.csrfToken = randomBytes(32).toString('hex')
  request.session.save((error) => {
    if (error) return response.status(500).json({ error: { message: 'Unable to initialize security token' } })
    response.json({ data: { csrfToken: request.session.csrfToken } })
  })
}

export function requireCsrf(request, response, next) {
  if (SAFE_METHODS.has(request.method)) return next()
  const expected = request.session?.csrfToken
  const supplied = request.get('x-csrf-token')
  if (typeof expected !== 'string' || typeof supplied !== 'string') return response.status(403).json({ error: { message: 'Invalid CSRF token' } })
  const a = Buffer.from(expected)
  const b = Buffer.from(supplied)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return response.status(403).json({ error: { message: 'Invalid CSRF token' } })
  next()
}
