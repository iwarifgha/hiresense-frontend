import api from '../core/api/httpClient'
import type { ApiResult } from '../core/api/apiResult'
import type { RegisterRequest, UserResponse, LoginRequest, TokenResponse } from '../models/auth_models'
import { toFailure } from '../util/functions'




export const AuthService = {
  async register(data: RegisterRequest): Promise<ApiResult<UserResponse>> {
    try {
      const response = await api.post<UserResponse>('/auth/register', data)
      return { ok_status: true, data: response.data }
    } catch (error) {
      return toFailure(error)
    }
  },

  async login(data: LoginRequest): Promise<ApiResult<TokenResponse>> {
    try {
      const response = await api.post<TokenResponse>('/auth/login', data)
      return { ok_status: true, data: response.data }
    } catch (error) {
      // return { ok: false, message: 'Something went wrong. Please try again.' }

      return toFailure(error)
    }
  },
}
