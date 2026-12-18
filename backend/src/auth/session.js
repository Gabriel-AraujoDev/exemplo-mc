import session from 'express-session'
import { randomUUID } from 'node:crypto'
import connectPgSimple from 'connect-pg-simple'
import { pool } from '../config/database.js'
import { env } from '../config/env.js'

const PgSession = connectPgSimple(session)
export const sessionMiddleware = session({
  name: 'rede_mc_admin_sid',
  store: new PgSession({ pool, tableName: 'sessions', createTableIfMissing: false, pruneSessionInterval: 15 * 60 }),
  secret: env.sessionSecret,
  resave: false,
  saveUninitialized: false,
  rolling: true,
  genid: () => randomUUID(),
  cookie: {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'lax',
    path: '/api',
    maxAge: env.sessionMaxAgeMs,
  },
})
