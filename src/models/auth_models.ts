
//requests and response contract
export interface RegisterRequest {
    full_name: string
    email: string
    password: string
  }
  
  export interface LoginRequest {
    email: string
    password: string
  }
  
  export interface UserResponse {
    id: string
    full_name: string
    email: string
    role: string
  }
  
  export interface TokenResponse {
    access_token: string
    token_type: string
  }