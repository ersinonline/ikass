// API client using native fetch (no external dependencies)
const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api'

// Helper function to get auth token
function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('accessToken')
}

// Helper function to handle token refresh
async function refreshAccessToken(): Promise<string | null> {
  // SSR safety check
  if (typeof window === 'undefined') return null

  const refreshToken = localStorage.getItem('refreshToken')
  if (!refreshToken) return null

  try {
    const response = await fetch(`${API_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })

    if (!response.ok) return null

    const data = await response.json()
    localStorage.setItem('accessToken', data.accessToken)
    return data.accessToken
  } catch {
    return null
  }
}

// Main API request function with automatic token refresh
async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
): Promise<any> {
  const url = `${API_URL}${endpoint}`
  const token = getAuthToken()

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  try {
    let response = await fetch(url, {
      ...options,
      headers,
    })

    // Handle 401 - Try to refresh token
    if (response.status === 401 && !endpoint.includes('/auth/')) {
      const newToken = await refreshAccessToken()

      if (newToken) {
        // Retry with new token
        headers['Authorization'] = `Bearer ${newToken}`
        response = await fetch(url, {
          ...options,
          headers,
        })
      } else {
        // Refresh failed - logout
        if (typeof window !== 'undefined') {
          localStorage.removeItem('accessToken')
          localStorage.removeItem('refreshToken')
          window.location.href = '/auth/login'
        }
        throw new Error('Authentication failed')
      }
    }

    // Parse response
    const data = await response.json()

    if (!response.ok) {
      throw {
        response: {
          status: response.status,
          data,
        },
      }
    }

    return { data }
  } catch (error) {
    throw error
  }
}

// API object mimicking axios interface
export const api = {
  get: (url: string) => apiRequest(url, { method: 'GET' }),

  post: (url: string, data?: any) =>
    apiRequest(url, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    }),

  patch: (url: string, data?: any) =>
    apiRequest(url, {
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    }),

  put: (url: string, data?: any) =>
    apiRequest(url, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    }),

  delete: (url: string) => apiRequest(url, { method: 'DELETE' }),
}

export default api
