import test, { after } from 'node:test'
import assert from 'node:assert/strict'

const testDatabaseName = process.env.TEST_DATABASE_URL ? new URL(process.env.TEST_DATABASE_URL).pathname.replace(/^\//, '') : ''
const enabled = Boolean(process.env.TEST_DATABASE_URL)
if (enabled && !/_test$/i.test(testDatabaseName)) throw new Error('TEST_DATABASE_URL must point to a dedicated database ending in _test; this suite clears test administrator/session rows.')
let app, pool, initializeDatabase, argon2, request
let agent, csrfToken

test('admin authentication and protected API integration', { skip: !enabled }, async (t) => {
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL
  process.env.SESSION_SECRET = 'test-only-session-secret-with-more-than-32-characters'
  process.env.CLIENT_ORIGIN = 'http://localhost:5173'
  process.env.NODE_ENV = 'test'
  ;({ default: app } = await import('../src/app.js'))
  ;({ pool } = await import('../src/config/database.js'))
  ;({ initializeDatabase } = await import('../src/db/init.js'))
  ;({ default: argon2 } = await import('argon2'))
  ;({ default: request } = await import('supertest'))
  await initializeDatabase()
  await pool.query('DELETE FROM sessions')
  await pool.query('DELETE FROM admin_users')
  await pool.query("DELETE FROM products WHERE id = 'test-admin-product'")
  const hash = await argon2.hash('Integration-test-password-2026!', { type: argon2.argon2id })
  await pool.query('INSERT INTO admin_users (username, email, password_hash) VALUES ($1, $2, $3)', ['integration-admin', 'integration@example.test', hash])
  agent = request.agent(app)

  await t.test('blocks unauthenticated direct API access', async () => {
    const response = await agent.get('/api/admin/products')
    assert.equal(response.status, 401)
    const csrf = await agent.get('/api/auth/csrf')
    const create = await agent.post('/api/admin/products').set('Origin', 'http://localhost:5173').set('X-CSRF-Token', csrf.body.data.csrfToken).send({})
    assert.equal(create.status, 401)
  })
  await t.test('rejects invalid credentials generically', async () => {
    const csrf = await agent.get('/api/auth/csrf')
    const response = await agent.post('/api/auth/login').set('Origin', 'http://localhost:5173').set('X-CSRF-Token', csrf.body.data.csrfToken).send({ identifier: 'missing-user', password: 'wrong-password' })
    assert.equal(response.status, 401)
    assert.equal(response.body.error.message, 'Invalid credentials')
  })
  await t.test('requires CSRF token for state-changing requests', async () => {
    const response = await agent.post('/api/auth/login').set('Origin', 'http://localhost:5173').send({ identifier: 'integration-admin', password: 'Integration-test-password-2026!' })
    assert.equal(response.status, 403)
  })
  await t.test('authenticates, persists session and returns safe admin data', async () => {
    const csrf = await agent.get('/api/auth/csrf')
    const beforeCookie = csrf.headers['set-cookie']?.[0]?.split(';')[0]
    assert.ok(beforeCookie, 'initial session cookie should be issued')
    const login = await agent.post('/api/auth/login').set('Origin', 'http://localhost:5173').set('X-CSRF-Token', csrf.body.data.csrfToken).send({ identifier: 'integration-admin', password: 'Integration-test-password-2026!' })
    assert.equal(login.status, 200)
    const afterCookie = login.headers['set-cookie']?.[0]?.split(';')[0]
    assert.ok(afterCookie, 'authenticated session cookie should be issued')
    assert.notEqual(beforeCookie, afterCookie, 'session id must rotate after login')
    assert.equal(login.body.data.admin.username, 'integration-admin')
    assert.equal(Object.hasOwn(login.body.data.admin, 'password_hash'), false)
    const me = await agent.get('/api/auth/me')
    assert.equal(me.status, 200)
    assert.equal(me.body.data.admin.email, 'integration@example.test')
  })
  await t.test('creates, edits and deletes a product through the admin API', async () => {
    const csrf = await agent.get('/api/auth/csrf')
    csrfToken = csrf.body.data.csrfToken
    const product = { id: 'test-admin-product', name: 'Test Product', category: 'kit', price: 'R$ 9,90', perks: ['Test perk'], tier: null, highlight: false }
    const created = await agent.post('/api/admin/products').set('Origin', 'http://localhost:5173').set('X-CSRF-Token', csrfToken).send(product)
    assert.equal(created.status, 201)
    const invalid = await agent.post('/api/admin/products').set('Origin', 'http://localhost:5173').set('X-CSRF-Token', csrfToken).send({ ...product, id: 'bad-product', category: 'invalid' })
    assert.equal(invalid.status, 400)
    const edited = await agent.patch('/api/admin/products/test-admin-product').set('Origin', 'http://localhost:5173').set('X-CSRF-Token', csrfToken).send({ name: 'Edited Product' })
    assert.equal(edited.status, 200)
    assert.equal(edited.body.data.name, 'Edited Product')
    const deleted = await agent.delete('/api/admin/products/test-admin-product').set('Origin', 'http://localhost:5173').set('X-CSRF-Token', csrfToken)
    assert.equal(deleted.status, 200)
  })
  await t.test('keeps public product endpoints available', async () => {
    const response = await agent.get('/api/products')
    assert.equal(response.status, 200)
    assert.ok(Array.isArray(response.body.data))
  })
  await t.test('destroys server-side session on logout', async () => {
    const csrf = await agent.get('/api/auth/csrf')
    const logout = await agent.post('/api/auth/logout').set('Origin', 'http://localhost:5173').set('X-CSRF-Token', csrf.body.data.csrfToken)
    assert.equal(logout.status, 200)
    const me = await agent.get('/api/auth/me')
    assert.equal(me.status, 401)
  })
  await t.test('rejects state changes from an untrusted origin', async () => {
    const response = await agent.post('/api/auth/login').set('Origin', 'https://attacker.example').send({ identifier: 'x', password: 'x' })
    assert.equal(response.status, 403)
  })
  await t.test('rate limits repeated login failures', async () => {
    const csrf = await agent.get('/api/auth/csrf')
    for (let i = 0; i < 7; i += 1) {
      const failed = await agent.post('/api/auth/login').set('Origin', 'http://localhost:5173').set('X-CSRF-Token', csrf.body.data.csrfToken).send({ identifier: 'integration-admin', password: 'incorrect-password' })
      assert.equal(failed.status, 401)
    }
    const limited = await agent.post('/api/auth/login').set('Origin', 'http://localhost:5173').set('X-CSRF-Token', csrf.body.data.csrfToken).send({ identifier: 'integration-admin', password: 'incorrect-password' })
    assert.equal(limited.status, 429)
  })
})

after(async () => { if (pool) await pool.end() })
