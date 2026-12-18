import { pool } from '../config/database.js'
export async function requireAdmin(request, response, next) {
  try {
    if (!request.session?.adminId) return response.status(401).json({ error: { message: 'Authentication required' } })
    if (request.session.adminRole !== 'admin') return response.status(403).json({ error: { message: 'Administrator access required' } })
    const result = await pool.query('SELECT id, username, email, role FROM admin_users WHERE id = $1', [request.session.adminId])
    const admin = result.rows[0]
    if (!admin) {
      request.session.destroy(() => {})
      return response.status(401).json({ error: { message: 'Authentication required' } })
    }
    if (admin.role !== 'admin') return response.status(403).json({ error: { message: 'Administrator access required' } })
    request.admin = { id: admin.id, username: admin.username, email: admin.email, role: admin.role }
    next()
  } catch (error) { next(error) }
}
