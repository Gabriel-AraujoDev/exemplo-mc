import test from 'node:test'
import assert from 'node:assert/strict'
import { getProductById, listProducts } from '../src/services/productService.js'

const sample = { id: 'vip-rank', name: 'VIP Rank', category: 'vip', price: 'R$ 14,90', perks: [], tier: 'verde', highlight: false }

test('lists products from PostgreSQL', async () => {
  const database = { query: async (sql, values) => { assert.match(sql, /FROM products/); assert.deepEqual(values, []); return { rows: [sample] } } }
  assert.deepEqual(await listProducts({}, database), [sample])
})

test('filters products by category and search term', async () => {
  const database = { query: async (sql, values) => { assert.match(sql, /category = \$1/); assert.match(sql, /ILIKE \$2/); assert.deepEqual(values, ['vip', '%supremo%']); return { rows: [sample] } } }
  assert.deepEqual(await listProducts({ category: 'vip', q: 'supremo' }, database), [sample])
})

test('rejects invalid categories', async () => {
  await assert.rejects(() => listProducts({ category: 'invalid' }, { query: async () => ({ rows: [] }) }), { status: 400 })
})

test('returns null when a product does not exist', async () => {
  const database = { query: async (_sql, values) => { assert.deepEqual(values, ['missing']); return { rows: [] } } }
  assert.equal(await getProductById('missing', database), null)
})
