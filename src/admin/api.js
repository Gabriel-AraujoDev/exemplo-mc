const API_BASE = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, '')
let csrfToken = null

const messages = {
  400: 'Confira os dados informados e tente novamente.',
  401: 'Sua sessão expirou. Entre novamente para continuar.',
  403: 'Você não tem permissão para realizar esta ação.',
  404: 'O conteúdo solicitado não foi encontrado.',
  409: 'Já existe um produto com esse identificador.',
  413: 'Os dados enviados são muito grandes.',
  429: 'Muitas tentativas. Aguarde alguns minutos e tente novamente.',
}

function apiError(status, payload, path) {
  const message = status === 401 && path === '/auth/login'
    ? 'Usuário/e-mail ou senha inválidos.'
    : messages[status] ?? (status >= 500 ? 'Não foi possível concluir a operação. Tente novamente mais tarde.' : 'Ocorreu um erro inesperado.')
  const error = new Error(message)
  error.status = status
  console.error('[Rede MC admin API]', { path, status, serverError: payload?.error })
  return error
}

async function readResponse(response, path) {
  const payload = await response.json().catch(() => null)
  if (!response.ok) throw apiError(response.status, payload, path)
  if (!payload || !Object.hasOwn(payload, 'data')) throw new Error('Resposta inválida do servidor.')
  return payload.data
}

async function request(path, options = {}) {
  const method = (options.method ?? 'GET').toUpperCase()
  const headers = new Headers(options.headers ?? {})
  if (options.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    if (!csrfToken) await refreshCsrfToken()
    headers.set('X-CSRF-Token', csrfToken)
  }

  let response
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, method, headers, credentials: 'include' })
  } catch (cause) {
    console.error('[Rede MC admin network error]', { path, cause })
    const error = new Error('Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.')
    error.category = 'network'
    throw error
  }
  return readResponse(response, path)
}

export async function refreshCsrfToken() {
  let response
  try {
    response = await fetch(`${API_BASE}/auth/csrf`, { credentials: 'include' })
  } catch (cause) {
    console.error('[Rede MC admin CSRF network error]', cause)
    const error = new Error('Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.')
    error.category = 'network'
    throw error
  }
  const data = await readResponse(response, '/auth/csrf')
  if (typeof data?.csrfToken !== 'string') throw new Error('Não foi possível iniciar a sessão segura. Atualize a página e tente novamente.')
  csrfToken = data.csrfToken
  return csrfToken
}

export function adminRequest(path, options) { return request(path, options) }
export async function adminLogin(identifier, password) {
  await refreshCsrfToken()
  const result = await request('/auth/login', { method: 'POST', body: JSON.stringify({ identifier, password }) })
  await refreshCsrfToken()
  return result.admin
}
export async function adminLogout() {
  const result = await request('/auth/logout', { method: 'POST' })
  csrfToken = null
  return result
}
export async function getCurrentAdmin() {
  try { return (await request('/auth/me')).admin } catch (error) {
    if (error.status === 401) return null
    throw error
  }
}
