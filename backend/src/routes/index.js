import { Router } from 'express'
import healthRoutes from './healthRoutes.js'
import productRoutes from './productRoutes.js'
import contentRoutes from './contentRoutes.js'
import authRoutes from './authRoutes.js'
import adminRoutes from './adminRoutes.js'
const router = Router()
router.use('/health', healthRoutes)
router.use('/products', productRoutes)
router.use('/auth', authRoutes)
router.use('/admin', adminRoutes)
router.use('/', contentRoutes)
export default router
