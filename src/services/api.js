const API_BASE_URL = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, '')

async function readPayload(response) {
  const body = await response.text()

  if (!body) {
    return null
  }

  const contentType = response.headers.get('content-type') ?? ''
  if (!contentType.includes('json')) {
    return body
  }

  try {
    return JSON.parse(body)
  } catch {
    if (!response.ok) {
      return null
    }

    throw new Error('API returned invalid JSON')
  }
}

export async function apiRequest(path, options) {
  const response = await fetch(`${API_BASE_URL}${path}`, options)
  const payload = await readPayload(response)

  if (!response.ok) {
    const message = typeof payload?.error?.message === 'string'
      ? payload.error.message
      : `API request failed (${response.status})`
    throw new Error(message)
  }

  if (
    !payload
    || typeof payload !== 'object'
    || !Object.prototype.hasOwnProperty.call(payload, 'data')
  ) {
    throw new Error('API returned an invalid response format')
  }

  return payload.data
}

export function getApiHealth() {
  return apiRequest('/health')
}
