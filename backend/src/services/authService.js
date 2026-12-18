import argon2 from 'argon2'
import { pool } from '../config/database.js'

const DUMMY_HASH = '$argon2id$v=19$m=65536,t=3,p=1$iMktY7dY2zelhgQTWTC8Mg$YX8GzCNqUA7Ec7wxT7WhGX2PpuuLdlWh6R/YxT2t+xM'
export async function authenticateAdmin(identifier, password, database = pool) {
  const result = await database.query(
    'SELECT id, username, email, role, password_hash FROM admin_users WHERE lower(username) = lower($1) OR lower(email) = lower($1) LIMIT 1',
    [identifier],
  )
  const admin = result.rows[0]
  let valid = false
  try { valid = await argon2.verify(admin?.password_hash ?? DUMMY_HASH, password) } catch { valid = false }
  if (!admin || !valid) return null
  const { password_hash: _passwordHash, ...safeAdmin } = admin
  return safeAdmin
}
