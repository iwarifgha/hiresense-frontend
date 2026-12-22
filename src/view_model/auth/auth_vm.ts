import { create } from 'zustand'
import { authRepository } from '../../repositories/auth_repository'
import { TOKEN } from '../../core/const/config'

interface AuthViewModelState {
  viewState: 'none' | 'busy' | 'done' | 'error'
  viewMessage: string
  token: string | null
  fullName: string
  email: string
  password: string
}

interface AuthViewModelActions {
  setFullName: (fullName: string) => void
  setEmail: (email: string) => void
  setPassword: (password: string) => void
  resetForm: () => void
  loginUser: () => Promise<boolean>
  logout: () => void
  registerUser: () => Promise<boolean>
}

const initialState: AuthViewModelState = {
  viewState: 'none',
  viewMessage: '',
  token: null,
  fullName: '',
  email: '',
  password: '',
}

export const useAuthViewModelStore = create<
  AuthViewModelState & AuthViewModelActions
>((set, get) => ({
  ...initialState,
  token: typeof window === 'undefined' ? null : localStorage.getItem(TOKEN),

  setFullName: (fullName) => set({ fullName }),
  setEmail: (email) => set({ email }),
  setPassword: (password) => set({ password }),
  resetForm: () => set((state) => ({ ...initialState, token: state.token })),

  loginUser: async () => {
    const { email, password } = get()
    set({ viewState: 'busy', viewMessage: '' })

    const result = await authRepository.login({ email, password })

    if (!result.ok_status) {
      set({ viewState: 'error', viewMessage: result.message })
      return false
    }

    localStorage.setItem(TOKEN, result.data.access_token)
    set({
      token: result.data.access_token,
      viewState: 'done',
      viewMessage: '',
    })
    return true
  },

  registerUser: async () => {
    const { fullName, email, password } = get()
    set({ viewState: 'busy', viewMessage: '' })

    const result = await authRepository.register({
      full_name: fullName,
      email,
      password,
    })

    if (!result.ok_status) {
      set({ viewState: 'error', viewMessage: result.message })
      return false
    }

    set({ viewState: 'done', viewMessage: '' })
    return true
  },
  logout: () => {
    authRepository.logout()
    set({ token: null })
  },
}))
