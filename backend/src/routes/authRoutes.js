import { Router } from 'express'
import { getCurrentAdmin, login, logout } from '../controllers/authController.js'
import { loginLimiter } from '../middleware/rateLimit.js'
import { requireAdmin } from '../middleware/requireAdmin.js'
import { issueCsrfToken } from '../middleware/security.js'
const router = Router()
router.get('/csrf', issueCsrfToken)
router.post('/login', loginLimiter, login)
router.post('/logout', requireAdmin, logout)
router.get('/me', requireAdmin, getCurrentAdmin)
export default router
