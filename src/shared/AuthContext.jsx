import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export const DEMO_ACCOUNTS = {
  student: { email: 'student@smit.edu.pk', password: 'student123' },
  teacher: { email: 'teacher@smit.edu.pk', password: 'teacher123' },
}

export function AuthProvider({ children }) {
  const [role, setRole] = useState(null) // 'student' | 'teacher' | null

  const login = (r) => setRole(r)
  const logout = () => setRole(null)

  return (
    <AuthContext.Provider value={{ role, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
