import { useEffect, type SubmitEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { useAuthViewModelStore } from '../../view_model/auth/auth_vm'
  
export default function RegisterPage() {
  const navigate = useNavigate()
  const viewState = useAuthViewModelStore((store) => store.viewState)
  const viewMessage = useAuthViewModelStore((store) => store.viewMessage)
  const fullName = useAuthViewModelStore((store) => store.fullName)
  const email = useAuthViewModelStore((store) => store.email)
  const password = useAuthViewModelStore((store) => store.password)
  const setFullName = useAuthViewModelStore((store) => store.setFullName)
  const setEmail = useAuthViewModelStore((store) => store.setEmail)
  const setPassword = useAuthViewModelStore((store) => store.setPassword)
  const registerUser = useAuthViewModelStore((store) => store.registerUser)
  const resetForm = useAuthViewModelStore((store) => store.resetForm)
  
  const loading = viewState === 'busy'

  useEffect(() => {
    resetForm()
  }, [resetForm])

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const success = await registerUser();
    if(success){
      navigate('/login', {replace: true})
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 text-white">
            <Sparkles size={25} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Create your account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Get started with smarter recruitment.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Full name
            </label>

            <input
              type="text"
              required
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Your full name"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email address
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </label>

            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />
          </div>

          {viewState === 'error' && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {viewMessage}
              </p>
            )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-violet-600 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-violet-600 hover:text-violet-700"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}