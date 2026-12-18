import { Router } from 'express'
import { getAdminProducts, patchAdminProduct, postAdminProduct, removeAdminProduct } from '../controllers/adminProductController.js'
import { requireAdmin } from '../middleware/requireAdmin.js'
const router = Router()
router.use(requireAdmin)
router.get('/products', getAdminProducts)
router.post('/products', postAdminProduct)
router.put('/products/:id', patchAdminProduct)
router.patch('/products/:id', patchAdminProduct)
router.delete('/products/:id', removeAdminProduct)
export default router
