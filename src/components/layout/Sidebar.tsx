import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  BriefcaseBusiness,
  FileText,
  LogOut,
} from 'lucide-react'

import { useAuthViewModelStore } from '../../view_model/auth/auth_vm'
import Logo from '../common/Logo'

const navigation = [
  {
    name: 'Overview',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Jobs',
    path: '/jobs',
    icon: BriefcaseBusiness,
  },
  {
    name: 'Applications',
    path: '/applications',
    icon: FileText,
  },
]



export default function Sidebar() {
  const logout = useAuthViewModelStore((store) => store.logout)
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }
  return (
    <aside className="flex min-h-screen w-64 flex-col bg-slate-950 px-5 py-6 text-white">
      {/* Brand */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5">
          <Logo className="h-full w-full object-contain" />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight">
            HireSense
          </h1>
          <p className="text-xs text-slate-400">AI Recruitment</p>
        </div>
      </div>

      {/* Navigation */}
      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Workspace
      </p>

      <nav className="flex flex-col gap-2">
        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${isActive
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          )
        })}
      </nav>

      {/* Sidebar footer */}
      <div className="mt-auto border-t border-slate-800 pt-5">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 transition hover:bg-slate-800 hover:text-white"
        >
          <LogOut size={18} />
          Sign out
        </button>

        <p className="mt-4 px-2 text-xs text-slate-500">
          HireSense AI · MVP
        </p>
      </div>
    </aside>
  )
}