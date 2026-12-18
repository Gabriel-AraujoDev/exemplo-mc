import { getProductById, listProducts } from '../services/productService.js'

export async function getProducts(request, response, next) {
  try {
    const allowed = new Set(['category', 'q'])
    if (Object.keys(request.query).some((key) => !allowed.has(key))) return response.status(400).json({ error: { message: 'Invalid query parameters' } })
    const { category, q } = request.query
    if ((category !== undefined && (typeof category !== 'string' || !category)) || (q !== undefined && (typeof q !== 'string' || !q.trim() || q.length > 100))) return response.status(400).json({ error: { message: 'Invalid query parameters' } })
    return response.json({ data: await listProducts({ category, q }) })
  } catch (error) { return next(error) }
}

export async function getProduct(request, response, next) {
  try {
    const { id } = request.params
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) return response.status(400).json({ error: { message: 'Invalid product id' } })
    const product = await getProductById(id)
    if (!product) return response.status(404).json({ error: { message: 'Product not found' } })
    return response.json({ data: product })
  } catch (error) { return next(error) }
}
