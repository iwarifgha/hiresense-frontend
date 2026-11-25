import { useState } from "react"
import type { AuthState } from "./authState"
import { authRepository } from "../../repositories/auth_repository"
import { useAuth } from "../../providers/Auth"

export function useAuthViewModel() {
  const { login } = useAuth()
  const [state, setState] = useState<AuthState>({
    viewState: 'none',
    viewMessage: '',
    fullName: '',
    email: '',
    password: '',
  })

  function setFullName(fullName: string) {
    setState((current) => ({ ...current, fullName }))
  }

  function setEmail(email: string) {
    setState((current) => ({ ...current, email }))
  }

  function setPassword(password: string) {
    setState((current) => ({ ...current, password }))
  }

  async function loginUser(): Promise<boolean> {
    setState((current) => ({ ...current, viewState: 'busy', viewMessage: '' }))

    const result = await login({
      email: state.email,
      password: state.password,
    })

    if (result.ok_status == false) {
      setState((current) => ({
        ...current,
        viewState: 'error',
        viewMessage: result.message
        // message,
      }))
      return false
    }

    setState((current) => ({ ...current, viewState: 'done', viewMessage: '' }))
    return true
  }

  async function registerUser(): Promise<boolean> {
    setState((current) => ({ ...current, viewState: 'busy', viewMessage: '' }))
    const result = await authRepository.register({
      full_name: state.fullName,
      email: state.email,
      password: state.password,
    })

    if (result.ok_status == false) {
      setState((current) => ({
        ...current,
        viewState: 'error',
        viewMessage: result.message,
      }))
      return false
    }

    setState((current) => ({ ...current, viewState: 'done', viewMessage: '' }))
    return true
  }

  return { state, setFullName, setEmail, setPassword, loginUser, registerUser }
}

