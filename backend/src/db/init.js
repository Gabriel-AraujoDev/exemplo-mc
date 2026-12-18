import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { pool } from '../config/database.js'
import { runMigrations } from './migrate.js'

const schemaUrl = new URL('./schema.sql', import.meta.url)
const seedUrl = new URL('./seed.sql', import.meta.url)
export async function initializeDatabase() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required. Configure it in backend/.env')
  const schema = await readFile(fileURLToPath(schemaUrl), 'utf8')
  const seed = await readFile(fileURLToPath(seedUrl), 'utf8')
  await pool.query(schema)
  await runMigrations()
  await pool.query(seed)
  console.log('PostgreSQL schema, migrations and initial data are ready.')
}
