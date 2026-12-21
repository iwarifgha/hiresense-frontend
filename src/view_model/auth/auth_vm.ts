import { create } from 'zustand'
import { authRepository } from '../../repositories/auth_repository'
import { useAuth } from '../../providers/useAuth'
import type { AuthContextType } from '../../providers/authContext'

interface AuthViewModelState {
  viewState: 'none' | 'busy' | 'done' | 'error'
  viewMessage: string
  fullName: string
  email: string
  password: string
}

interface AuthViewModelStore {
  state: AuthViewModelState
  setFullName: (fullName: string) => void
  setEmail: (email: string) => void
  setPassword: (password: string) => void
  resetForm: () => void
  loginUser: (login: AuthContextType['login']) => Promise<boolean>
  registerUser: () => Promise<boolean>
}

const initialState: AuthViewModelState = {
  viewState: 'none',
  viewMessage: '',
  fullName: '',
  email: '',
  password: '',
}

export const useAuthViewModelStore = create<AuthViewModelStore>((set, get) => ({
  state: initialState,

  setFullName: (fullName) =>
    set(({ state }) => ({ state: { ...state, fullName } })),
  setEmail: (email) =>
    set(({ state }) => ({ state: { ...state, email } })),
  setPassword: (password) =>
    set(({ state }) => ({ state: { ...state, password } })),
  resetForm: () => set({ state: initialState }),

  loginUser: async (login) => {
    const { email, password } = get().state
    set(({ state }) => ({
      state: { ...state, viewState: 'busy', viewMessage: '' },
    }))

    const result = await login({ email, password })

    if (!result.ok_status) {
      set(({ state }) => ({
        state: { ...state, viewState: 'error', viewMessage: result.message },
      }))
      return false
    }

    set(({ state }) => ({
      state: { ...state, viewState: 'done', viewMessage: '' },
    }))
    return true
  },

  registerUser: async () => {
    const { state } = get()
    set(({ state: current }) => ({
      state: { ...current, viewState: 'busy', viewMessage: '' },
    }))

    const result = await authRepository.register({
      full_name: state.fullName,
      email: state.email,
      password: state.password,
    })

    if (!result.ok_status) {
      set(({ state: current }) => ({
        state: {
          ...current,
          viewState: 'error',
          viewMessage: result.message,
        },
      }))
      return false
    }

    set(({ state: current }) => ({
      state: { ...current, viewState: 'done', viewMessage: '' },
    }))
    return true
  },
}))

export function useAuthViewModel() {
  const { login } = useAuth()
  const state = useAuthViewModelStore((store) => store.state)
  const setFullName = useAuthViewModelStore((store) => store.setFullName)
  const setEmail = useAuthViewModelStore((store) => store.setEmail)
  const setPassword = useAuthViewModelStore((store) => store.setPassword)
  const submitLogin = useAuthViewModelStore((store) => store.loginUser)
  const registerUser = useAuthViewModelStore((store) => store.registerUser)
  const resetForm = useAuthViewModelStore((store) => store.resetForm)
  const loginUser = () => submitLogin(login)

  return {
    state,
    setFullName,
    setEmail,
    setPassword,
    loginUser,
    registerUser,
    resetForm,
  }
}
