import { useEffect } from 'react'
import {
  BriefcaseBusiness,
  Users,
  FileText,
  UserCheck,
  RefreshCw,
} from 'lucide-react'
import { RecentApplications } from '../../components/layout/RecentApplications'
// import { useDashboardVm } from '../../view_model/dashboard/dashboard_vm'
import { useNavigate } from 'react-router-dom'
import { useAuthViewModelStore } from '../../view_model/auth/auth_vm'
import { useDashboardVmStore } from '../../view_model/dashboard/dashboard_vm'
import { useShallow } from 'zustand/shallow'


const statsConfig = [
  {
    label: 'Total Jobs',
    key: 'total_jobs',
    icon: BriefcaseBusiness,
  },
  {
    label: 'Candidates',
    key: 'total_candidates',
    icon: Users,
  },
  {
    label: 'Applications',
    key: 'total_applications',
    icon: FileText,
  },
  {
    label: 'Shortlisted',
    key: 'shortlisted_applications',
    icon: UserCheck,
  },
] as const


export default function DashboardPage() {
  const navigate = useNavigate()
  const logout = useAuthViewModelStore((store) => store.logout)

  const { getDashboard } = useDashboardVmStore()
  const state = useDashboardVmStore(useShallow((state)=>({
        viewState: state.viewState,
        viewMessage: state.viewMessage,
        dashboard: state.dashboard
  })))

  const loading = state.viewState === 'busy'
  const error = state.viewState === 'error'
  const isExpiredTokenError =
    state.viewMessage === 'Invalid or expired authentication token'

  function handleErrorAction() {
    if (isExpiredTokenError) {
      logout()
      navigate('/login', { replace: true })
      return
    }

    getDashboard()
  }

  useEffect(() => {
    getDashboard()
  }, [getDashboard])

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <div className="text-center">
          <RefreshCw
            size={25}
            className="mx-auto animate-spin text-violet-600"
          />

          <p className="mt-3 text-sm text-slate-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-100 bg-white p-8 text-center">
        <p className="text-sm text-red-600">
          {state.viewMessage || 'Dashboard data is unavailable.'}
        </p>
        <button
          onClick={handleErrorAction}
          className="mt-4 rounded-lg bg-violet-600 px-5 py-2 text-sm font-medium text-white hover:bg-violet-700"
        >
          {isExpiredTokenError ? 'Sign in' : 'Try again'}
        </button>
      </div>
    )
  }

  if (!state.dashboard) {
    return null
  }

  const { stats, recent_applications } = state.dashboard

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <section>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome to HireSense 👋
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Here's an overview of your recruitment activities.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statsConfig.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.key}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>

                <div className="rounded-lg bg-violet-50 p-2 text-violet-600">
                  <Icon size={20} />
                </div>
              </div>

              <p className="mt-5 text-3xl font-bold text-slate-900">
                {stats[stat.key]}
              </p>
            </div>
          )
        })}
      </section>

      {/* Additional statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Open Jobs</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {stats.open_jobs}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Pending Applications</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {stats.pending_applications}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Average Match Score</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {stats.average_match_score.toFixed(1)}%
          </p>
        </div>
      </section>

      {/* Recent applications */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Applications
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            The latest candidates evaluated in your workspace.
          </p>
        </div>

        <RecentApplications applications={recent_applications} />
      </section>
    </div>
  )
}