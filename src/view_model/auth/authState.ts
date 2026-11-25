import type { ViewState } from "../../core/const/types"

 
export interface AuthState {
    viewState: ViewState
    viewMessage: string
    fullName: string
    email: string
    password: string
  }