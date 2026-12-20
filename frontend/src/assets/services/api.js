const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  let body
  try {
    body = await response.json()
  } catch {
    throw new Error('The server returned an invalid response.')
  }
  if (!response.ok) {
    throw new Error(body?.error || `Request failed with status ${response.status}.`)
  }
  return body
}
