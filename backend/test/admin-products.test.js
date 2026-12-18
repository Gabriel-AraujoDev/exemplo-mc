import test from 'node:test'
import assert from 'node:assert/strict'
import { createAdminProduct, deleteAdminProduct, updateAdminProduct } from '../src/services/adminProductService.js'

const valid = { id: 'kit-novo', name: 'Kit Novo', category: 'kit', price: '19.90', perks: ['Item de teste'], tier: null, highlight: false }

test('creates products using parameterized SQL', async () => {
  const database = { query: async (sql, values) => {
    assert.match(sql, /^INSERT INTO products/)
    assert.deepEqual(values, [valid.id, valid.name, valid.category, valid.price, valid.perks, valid.tier, valid.highlight])
    return { rows: [valid] }
  } }
  assert.deepEqual(await createAdminProduct(valid, database), valid)
})

test('returns conflict for duplicate product identifiers', async () => {
  await assert.rejects(() => createAdminProduct(valid, { query: async () => { const error = new Error('duplicate'); error.code = '23505'; throw error } }), { status: 409 })
})

test('rejects invalid product category before querying', async () => {
  await assert.rejects(() => createAdminProduct({ ...valid, category: 'unknown' }, { query: async () => assert.fail('must not query') }), { status: 400 })
  await assert.rejects(() => createAdminProduct({ ...valid, price: 'free' }, { query: async () => assert.fail('must not query') }), { status: 400 })
  await assert.rejects(() => createAdminProduct({ ...valid, price: '-1.00' }, { query: async () => assert.fail('must not query') }), { status: 400 })
  await assert.rejects(() => createAdminProduct({ ...valid, price: '' }, { query: async () => assert.fail('must not query') }), { status: 400 })
})

test('rejects mass assignment and attempts to change product id', async () => {
  await assert.rejects(() => createAdminProduct({ ...valid, password_hash: 'x' }, { query: async () => assert.fail('must not query') }), { status: 400 })
  await assert.rejects(() => updateAdminProduct(valid.id, { id: 'other-id' }, { query: async () => assert.fail('must not query') }), { status: 400 })
})

test('updates only supplied fields with parameterized SQL', async () => {
  const database = { query: async (sql, values) => {
    assert.match(sql, /UPDATE products SET name = \$1 WHERE id = \$2/)
    assert.deepEqual(values, ['Updated name', valid.id])
    return { rows: [{ ...valid, name: 'Updated name' }] }
  } }
  assert.equal((await updateAdminProduct(valid.id, { name: 'Updated name' }, database)).name, 'Updated name')
})

test('deletes products by parameterized id', async () => {
  const database = { query: async (sql, values) => { assert.match(sql, /^DELETE FROM products/); assert.deepEqual(values, [valid.id]); return { rowCount: 1 } } }
  assert.equal(await deleteAdminProduct(valid.id, database), true)
})

test('normalizes decimal product prices before PostgreSQL storage', async () => {
  const database = { query: async (_sql, values) => ({ rows: [{ ...valid, price: values[3] }] }) }
  assert.equal((await createAdminProduct({ ...valid, price: '40' }, database)).price, '40.00')
  assert.equal((await createAdminProduct({ ...valid, price: '40.5' }, database)).price, '40.50')
  assert.equal((await createAdminProduct({ ...valid, price: '40.00' }, database)).price, '40.00')
})
