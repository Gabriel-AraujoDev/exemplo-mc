import { pool } from '../config/database.js'

const CATEGORIES = new Set(['vip', 'kit', 'gemas'])
const TIERS = new Set(['verde', 'lendario', 'mitico'])
const FIELDS = new Set(['id', 'name', 'category', 'price', 'perks', 'tier', 'highlight'])

function invalid(message) { const error = new Error(message); error.status = 400; return error }
function normalizePrice(value) {
  if (typeof value !== 'string' || !/^\d{1,10}(?:\.\d{1,2})?$/.test(value.trim())) throw invalid('Invalid product price')
  const [whole, fraction = ''] = value.trim().split('.')
  const normalizedWhole = BigInt(whole).toString()
  const normalizedFraction = fraction.padEnd(2, '0')
  if (BigInt(normalizedWhole) > 9999999999n) throw invalid('Invalid product price')
  return `${normalizedWhole}.${normalizedFraction}`
}
function validateProduct(input, { partial = false } = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw invalid('Invalid product data')
  const keys = Object.keys(input)
  if (keys.some((key) => !FIELDS.has(key))) throw invalid('Unknown product fields')
  const required = ['name', 'category', 'price', 'perks', 'tier', 'highlight']
  if (!partial && (keys.includes('id') === false || required.some((key) => !Object.hasOwn(input, key)))) throw invalid('Missing required product fields')
  if (Object.hasOwn(input, 'id') && (typeof input.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.id) || input.id.length > 80)) throw invalid('Invalid product id')
  if (Object.hasOwn(input, 'name') && (typeof input.name !== 'string' || input.name.trim().length < 2 || input.name.trim().length > 100)) throw invalid('Invalid product name')
  if (Object.hasOwn(input, 'category') && (typeof input.category !== 'string' || !CATEGORIES.has(input.category))) throw invalid('Invalid product category')
  if (Object.hasOwn(input, 'price')) input = { ...input, price: normalizePrice(input.price) }
  if (Object.hasOwn(input, 'perks') && (!Array.isArray(input.perks) || input.perks.length > 30 || input.perks.some((perk) => typeof perk !== 'string' || !perk.trim() || perk.length > 180))) throw invalid('Invalid product perks')
  if (Object.hasOwn(input, 'tier') && input.tier !== null && (typeof input.tier !== 'string' || !TIERS.has(input.tier))) throw invalid('Invalid product tier')
  if (Object.hasOwn(input, 'highlight') && typeof input.highlight !== 'boolean') throw invalid('Invalid highlight value')
  return Object.fromEntries(keys.map((key) => [key, typeof input[key] === 'string' ? input[key].trim() : input[key]]))
}

const columns = ['id', 'name', 'category', 'price', 'perks', 'tier', 'highlight']
export async function listAdminProducts(database = pool) {
  const result = await database.query('SELECT id, name, category, price, perks, tier, highlight FROM products ORDER BY category, id')
  return result.rows
}
export async function createAdminProduct(input, database = pool) {
  const product = validateProduct(input)
  try {
    const result = await database.query(
      `INSERT INTO products (${columns.join(', ')}) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING ${columns.join(', ')}`,
      columns.map((column) => product[column]),
    )
    return result.rows[0]
  } catch (error) {
    if (error.code === '23505') { const conflict = new Error('A product with this id already exists'); conflict.status = 409; throw conflict }
    throw error
  }
}
export async function updateAdminProduct(id, input, database = pool) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw invalid('Invalid product id')
  const product = validateProduct(input, { partial: true })
  if (Object.hasOwn(product, 'id')) throw invalid('Product id cannot be changed')
  const keys = Object.keys(product)
  if (!keys.length) throw invalid('No fields to update')
  const values = keys.map((key) => product[key])
  values.push(id)
  const assignments = keys.map((key, index) => `${key} = $${index + 1}`)
  const result = await database.query(`UPDATE products SET ${assignments.join(', ')} WHERE id = $${values.length} RETURNING ${columns.join(', ')}`, values)
  return result.rows[0] ?? null
}
export async function deleteAdminProduct(id, database = pool) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw invalid('Invalid product id')
  const result = await database.query('DELETE FROM products WHERE id = $1 RETURNING id', [id])
  return Boolean(result.rowCount)
}
