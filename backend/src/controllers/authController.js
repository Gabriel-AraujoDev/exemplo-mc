import { authenticateAdmin } from '../services/authService.js'

export async function login(request, response, next) {
  try {
    const { identifier, password } = request.body ?? {}
    if (typeof identifier !== 'string' || identifier.trim().length < 1 || identifier.length > 254 || typeof password !== 'string' || password.length < 1 || password.length > 256) {
      return response.status(400).json({ error: { message: 'Invalid login data' } })
    }
    const admin = await authenticateAdmin(identifier.trim(), password)
    if (!admin) return response.status(401).json({ error: { message: 'Invalid credentials' } })
    await new Promise((resolve, reject) => request.session.regenerate((error) => error ? reject(error) : resolve()))
    request.session.adminId = admin.id
    request.session.adminRole = admin.role
    request.session.csrfToken = (await import('node:crypto')).randomBytes(32).toString('hex')
    await new Promise((resolve, reject) => request.session.save((error) => error ? reject(error) : resolve()))
    return response.json({ data: { admin: { id: admin.id, username: admin.username, email: admin.email } } })
  } catch (error) { next(error) }
}

export function logout(request, response, next) {
  request.session.destroy((error) => {
    if (error) return next(error)
    response.clearCookie('rede_mc_admin_sid', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/api' })
    response.json({ data: { success: true } })
  })
}

export function getCurrentAdmin(request, response) {
  response.json({ data: { admin: request.admin } })
}
