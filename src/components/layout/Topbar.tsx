import { useLocation } from 'react-router-dom'
import { Bell, ChevronDown } from 'lucide-react'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Overview',
  '/jobs': 'Jobs',
  '/job_form': 'Job form',
  '/applications': 'Applications',
}

export default function Topbar() {
  const location = useLocation()
  const path = location.pathname
  const title =
    pageTitles[path] ??
    (path.endsWith('/apply')
      ? 'Apply for job'
      : path.endsWith('/application-success')
        ? 'Application result'
        : /^\/jobs\/[^/]+$/.test(path)
          ? 'Job overview'
          : 'HireSense')

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          {title}
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Manage your recruitment workspace
        </p>
      </div>

      <div className="flex items-center gap-5">
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-600" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
            R
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Recruiter
            </p>
            <p className="text-xs text-slate-500">
              Workspace account
            </p>
          </div>

          <ChevronDown size={16} className="text-slate-400" />
        </div>
      </div>
    </header>
  )
}