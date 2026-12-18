import { createAdminProduct, deleteAdminProduct, listAdminProducts, updateAdminProduct } from '../services/adminProductService.js'
export async function getAdminProducts(_request, response, next) {
  try { response.json({ data: await listAdminProducts() }) } catch (error) { next(error) }
}
export async function postAdminProduct(request, response, next) {
  try { response.status(201).json({ data: await createAdminProduct(request.body) }) } catch (error) { next(error) }
}
export async function patchAdminProduct(request, response, next) {
  try {
    const product = await updateAdminProduct(request.params.id, request.body)
    if (!product) return response.status(404).json({ error: { message: 'Product not found' } })
    response.json({ data: product })
  } catch (error) { next(error) }
}
export async function removeAdminProduct(request, response, next) {
  try {
    if (!await deleteAdminProduct(request.params.id)) return response.status(404).json({ error: { message: 'Product not found' } })
    response.json({ data: { success: true } })
  } catch (error) { next(error) }
}
