import test from 'node:test'
import assert from 'node:assert/strict'
import { requireAdmin } from '../src/middleware/requireAdmin.js'

test('returns 401 without an authenticated session', async () => {
  const response = { status(code) { this.code = code; return this }, json(body) { this.body = body; return this } }
  await requireAdmin({ session: {} }, response, () => assert.fail('next should not run'))
  assert.equal(response.code, 401)
})

test('returns 403 when the session role is not administrator', async () => {
  const response = { status(code) { this.code = code; return this }, json(body) { this.body = body; return this } }
  await requireAdmin({ session: { adminId: 99, adminRole: 'viewer' } }, response, () => assert.fail('next should not run'))
  assert.equal(response.code, 403)
})
