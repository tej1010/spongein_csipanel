const safeJSONParse = (value) => {
  try {
    return JSON.parse(value)
  } catch {
    return null // fallback when invalid JSON
  }
}

export const authUtils = {
  // Get token from localStorage
  getToken: () => {
    // Check if we're in browser environment
    if (typeof window === 'undefined') return null

    const token = localStorage.getItem('token')
    if (!token) return null
    return safeJSONParse(token)
  },
  setToken: (token) => {
    // Check if we're in browser environment
    if (typeof window === 'undefined') return
    if (!token) return
    localStorage.setItem('token', JSON.stringify(token))
  },
  removeToken: () => {
    // Check if we're in browser environment
    if (typeof window === 'undefined') return
    localStorage.removeItem('token')
  },
  isLoggedIn: () => {
    const token = authUtils.getToken()
    return !!token
  }
}
