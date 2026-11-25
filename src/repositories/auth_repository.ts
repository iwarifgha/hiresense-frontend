import type { ApiResult } from '../core/api/apiResult'
import { TOKEN } from '../core/const/config'
import type { LoginRequest, TokenResponse, RegisterRequest, UserResponse } from '../models/auth_models'
import { AuthService } from '../services/auth_service'
 

 
export const authRepository = {
  async login(data: LoginRequest): Promise<ApiResult<TokenResponse>> {
    return AuthService.login(data)
  },

  async register(data: RegisterRequest): Promise<ApiResult<UserResponse>> {
    return AuthService.register(data)
  },

  logout() {
    localStorage.removeItem(TOKEN)
  },
}
