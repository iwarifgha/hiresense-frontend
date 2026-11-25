import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'

import { TOKEN } from '../core/const/config'
import type { LoginRequest, TokenResponse } from '../models/auth_models'
import { authRepository } from '../repositories/auth_repository'
import type { ApiResult } from '../core/api/apiResult'

interface AuthContextType {
  isAuthenticated: boolean
  login: (data: LoginRequest) => Promise<ApiResult<TokenResponse>>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
)

export function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem(TOKEN),
  )

  const [, setError] = useState('')

  async function login(data: LoginRequest): Promise<ApiResult<TokenResponse>> {
    const response = await authRepository.login(data)

    if (response.ok_status == true) {

      localStorage.setItem(
        TOKEN,
        response.data.access_token
      )
      setToken(response.data.access_token)
    } else {
      setError(response.message)
    }
    return response;
  }

  function logout() {
    authRepository.logout()
    setToken(null)
  }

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

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}