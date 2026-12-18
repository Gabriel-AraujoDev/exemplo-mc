import app from './app.js'
import { env } from './config/env.js'
import { initializeDatabase } from './db/init.js'
import { pool } from './config/database.js'

try {
  await initializeDatabase()
  app.listen(env.port, () => console.log(`API listening on port ${env.port}`))
} catch (error) {
  console.error('Could not initialize PostgreSQL:', error)
  await pool.end()
  process.exit(1)
}
