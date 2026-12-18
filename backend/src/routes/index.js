import { Router } from 'express'
import healthRoutes from './healthRoutes.js'
import productRoutes from './productRoutes.js'
import contentRoutes from './contentRoutes.js'
const router = Router()
router.use('/health', healthRoutes)
router.use('/products', productRoutes)
router.use('/', contentRoutes)
export default router
