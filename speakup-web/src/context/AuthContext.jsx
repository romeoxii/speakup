import { useCallback, useEffect, useState } from 'react'
import { setToken as storeToken } from '../lib/api'
import { authApi } from '../lib/authApi'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }
    try {
      const response = await authApi.getCurrentUser()
      setUser(response.data)
    } catch {
      storeToken(null)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    queueMicrotask(() => refreshUser())
    const onLogout = () => {
      setUser(null)
      setLoading(false)
    }
    window.addEventListener('auth:logout', onLogout)
    return () => window.removeEventListener('auth:logout', onLogout)
  }, [refreshUser])

  const login = useCallback(async (email, password) => {
    const response = await authApi.login(email, password)
    storeToken(response.token)
    setUser(response.user)
    return response.user
  }, [])

  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } catch {
      // clear local state regardless
    }
    storeToken(null)
    setUser(null)
  }, [])

  const value = {
    user,
    loading,
    login,
    logout,
    refreshUser,
    isHr: user?.role === 'hr',
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
