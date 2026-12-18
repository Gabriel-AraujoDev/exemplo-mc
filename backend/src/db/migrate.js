import { readFile, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { pool } from '../config/database.js'

const migrationsUrl = new URL('./migrations/', import.meta.url)
export async function runMigrations(database = pool) {
  const client = await database.connect()
  try {
    await client.query("SELECT pg_advisory_lock(hashtext('rede_mc_schema_migrations'))")
    await client.query('CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW())')
    const directory = fileURLToPath(migrationsUrl)
    const files = (await readdir(directory)).filter((file) => file.endsWith('.sql')).sort()
    for (const file of files) {
      const alreadyApplied = await client.query('SELECT 1 FROM schema_migrations WHERE name = $1', [file])
      if (alreadyApplied.rowCount) continue
      const sql = await readFile(new URL(file, migrationsUrl), 'utf8')
      await client.query('BEGIN')
      try {
        await client.query(sql)
        await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file])
        await client.query('COMMIT')
      } catch (error) {
        await client.query('ROLLBACK')
        throw error
      }
    }
  } finally {
    try { await client.query("SELECT pg_advisory_unlock(hashtext('rede_mc_schema_migrations'))") } finally { client.release() }
  }
}
