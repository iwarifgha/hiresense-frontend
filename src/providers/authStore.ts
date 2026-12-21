import { create } from 'zustand'
import type { LoginRequest, TokenResponse } from '../models/auth_models'
import type { ApiResult } from '../core/api/apiResult'
import { TOKEN } from '../core/const/config'
import { authRepository } from '../repositories/auth_repository'

interface AuthStore {
  token: string | null
  login: (data: LoginRequest) => Promise<ApiResult<TokenResponse>>
  logout: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  token: typeof window === 'undefined' ? null : localStorage.getItem(TOKEN),

  login: async (data) => {
    const result = await authRepository.login(data)

    if (result.ok_status) {
      localStorage.setItem(TOKEN, result.data.access_token)
      set({ token: result.data.access_token })
    }

    return result
  },

  logout: () => {
    authRepository.logout()
    set({ token: null })
  },
}))
