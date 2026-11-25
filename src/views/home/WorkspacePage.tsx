import { useLocation } from 'react-router-dom'
import {
  BriefcaseBusiness,
  Users,
  FileText,
} from 'lucide-react'

const pageContent: Record<
  string,
  { title: string; description: string; icon: typeof BriefcaseBusiness }
> = {
  '/jobs': {
    title: 'Job Management',
    description: 'Create jobs and manage your recruitment openings.',
    icon: BriefcaseBusiness,
  },
  '/candidates': {
    title: 'Candidate Management',
    description: 'Upload CVs and manage your candidate database.',
    icon: Users,
  },
  '/applications': {
    title: 'Application Management',
    description: 'Review applications and track candidate progress.',
    icon: FileText,
  },
}

export default function WorkspacePage() {
  const location = useLocation()
  const page = pageContent[location.pathname]
  const Icon = page.icon

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-violet-50 p-3 text-violet-600">
          <Icon size={24} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-slate-900">
            {page.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {page.description}
          </p>
        </div>
      </div>

      <p className="mt-10 text-sm text-slate-400">
        This section is under development.
      </p>
    </div>
  )
}