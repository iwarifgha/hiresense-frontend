import { createContext } from 'react'
import type { LoginRequest, TokenResponse } from '../models/auth_models'
import type { ApiResult } from '../core/api/apiResult'

export interface AuthContextType {
  isAuthenticated: boolean
  login: (data: LoginRequest) => Promise<ApiResult<TokenResponse>>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)
