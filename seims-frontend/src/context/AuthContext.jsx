import { createContext, useCallback, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('seims_user')) } catch { return null }
  })
  const [token, setToken] = useState(() => localStorage.getItem('seims_token'))

  const login = useCallback((data) => {
    localStorage.setItem('seims_token', data.token)
    localStorage.setItem('seims_user', JSON.stringify({
      username: data.username,
      email: data.email,
      role: data.role,
    }))
    setToken(data.token)
    setUser({ username: data.username, email: data.email, role: data.role })
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('seims_token')
    localStorage.removeItem('seims_user')
    setToken(null)
    setUser(null)
  }, [])

  const isAdmin = user?.role === 'ADMIN'

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!token, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
