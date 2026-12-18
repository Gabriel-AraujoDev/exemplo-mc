import { rateLimit } from 'express-rate-limit'
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: { message: 'Too many login attempts. Try again later.' } },
  skipSuccessfulRequests: true,
})
