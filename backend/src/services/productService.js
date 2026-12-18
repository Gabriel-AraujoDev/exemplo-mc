import { pool } from '../config/database.js'

const categories = new Set(['vip', 'kit', 'gemas'])

export async function listProducts({ category, q } = {}, database = pool) {
  if (category && !categories.has(category)) {
    const error = new Error('Invalid category query parameter')
    error.status = 400
    throw error
  }
  const values = []
  const filters = []
  if (category) { values.push(category); filters.push(`category = $${values.length}`) }
  if (q) { values.push(`%${q.trim()}%`); filters.push(`(name ILIKE $${values.length} OR array_to_string(perks, ' ') ILIKE $${values.length})`) }
  const result = await database.query(`SELECT id, name, category, price, perks, tier, highlight FROM products ${filters.length ? `WHERE ${filters.join(' AND ')}` : ''} ORDER BY category, id`, values)
  return result.rows
}

export async function getProductById(id, database = pool) {
  const result = await database.query('SELECT id, name, category, price, perks, tier, highlight FROM products WHERE id = $1', [id])
  return result.rows[0] ?? null
}
