const API_BASE_URL = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, '')

async function readPayload(response) {
  const payload = await response.json().catch(() => null)
  if (!response.ok) throw new Error(payload?.error?.message ?? `API request failed (${response.status})`)
  if (!payload || !Object.prototype.hasOwnProperty.call(payload, 'data')) throw new Error('API returned an invalid response format')
  return payload.data
}

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options)
  return readPayload(response)
}

export function getApiHealth() { return apiRequest('/health') }
export function getProducts(options = {}) {
  const params = new URLSearchParams()
  if (options.category) params.set('category', options.category)
  if (options.q) params.set('q', options.q)
  const query = params.toString()
  return apiRequest(`/products${query ? `?${query}` : ''}`, { signal: options.signal })
}
export function getProduct(id, options = {}) { return apiRequest(`/products/${encodeURIComponent(id)}`, { signal: options.signal }) }
export function getFaqs(options = {}) { return apiRequest('/faqs', { signal: options.signal }) }
export function getPosts(options = {}) { return apiRequest('/posts', { signal: options.signal }) }
export function getRules(options = {}) { return apiRequest('/rules', { signal: options.signal }) }
export function getTeam(options = {}) { return apiRequest('/team', { signal: options.signal }) }
