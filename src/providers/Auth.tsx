import type { ReactNode } from 'react'

import { AuthContext } from './authContext'
import { useAuthStore } from './authStore'

export function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const token = useAuthStore((state) => state.token)
  const login = useAuthStore((state) => state.login)
  const logout = useAuthStore((state) => state.logout)

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: Boolean(token),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}