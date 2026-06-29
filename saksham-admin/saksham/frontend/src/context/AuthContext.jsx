import { createContext, useContext, useState, useCallback } from 'react'
import { login as loginApi } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [username, setUsername] = useState(() => localStorage.getItem('admin_username'))
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const isAuthenticated = Boolean(localStorage.getItem('admin_token'))

  const login = useCallback(async (user, pass) => {
    setLoading(true)
    setError('')
    try {
      const data = await loginApi(user, pass)
      localStorage.setItem('admin_token', data.token)
      localStorage.setItem('admin_username', data.username)
      setUsername(data.username)
      return true
    } catch (e) {
      setError(e?.response?.data?.message || 'Invalid username or password')
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_username')
    setUsername(null)
  }, [])

  return (
    <AuthContext.Provider value={{ username, isAuthenticated, login, logout, error, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
