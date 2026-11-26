import { useEffect, useState } from 'react'
import {
    Plus,
    BriefcaseBusiness,
    Pencil,
    XCircle,
    RefreshCw,
} from 'lucide-react'
import { useJobViewModel } from '../../view_model/job/job_vm'
import { Navigate } from 'react-router-dom'
import type { JobResponse } from '../../models/job_models'

// import { jobService } from '../services/job.service'
// import type {
//   Job,
//   CreateJobRequest,
// } from '../types/job'

// import JobForm from '../features/jobs/JobForm'

function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        open: 'bg-green-50 text-green-700',
        closed: 'bg-slate-100 text-slate-600',
    }

    return (
        <span
            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status] ?? 'bg-slate-100 text-slate-600'
                }`}
        >
            {status}
        </span>
    )
}

export default function JobsPage() {
    const { state, getJobs, closeJob } = useJobViewModel()
    //   const [jobs, setJobs] = useState<Job[]>([])
    //   const [loading, setLoading] = useState(true)
    //   const [error, setError] = useState('')

    //   const [showForm, setShowForm] = useState(false)
    //   const [editingJob, setEditingJob] = useState<Job | null>(null)

    //   async function loadJobs() {
    //     setLoading(true)
    //     setError('')

    //     try {
    //       const data = await jobService.getJobs()
    //       setJobs(data)
    //     } catch {
    //       setError('Unable to load jobs. Please try again.')
    //     } finally {
    //       setLoading(false)
    //     }
    //   }

    const loading = state.viewState === 'busy';
    const error = state.viewState === 'error'

    useEffect(() => {
        getJobs()
        // loadJobs()
    }, [])

    //   function openCreateForm() {
    //     setEditingJob(null)
    //     setShowForm(true)
    //   }

    //   function openEditForm(job: Job) {
    //     setEditingJob(job)
    //     setShowForm(true)
    //   }

    //   async function handleSave(data: CreateJobRequest) {
    //     if (editingJob) {
    //       await jobService.updateJob(editingJob.id, data)
    //     } else {
    //       await jobService.createJob(data)
    //     }

    //     setShowForm(false)
    //     setEditingJob(null)

    //     await loadJobs()
    //   }

    async function handleCloseJob(job: JobResponse) {
        const confirmed = window.confirm(
            `Are you sure you want to close "${job.title}"?`,
        )

        if (!confirmed) return
        await closeJob(job.id)

    }

    return (
        <div className="space-y-8">
            {/* Page heading */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Job Management
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Create and manage your recruitment openings.
                    </p>
                </div>

                <button
                    //   onClick={Navigate('/job_form',)}
                    // openCreateForm
                    className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
                >
                    <Plus size={18} />
                    Create job
                </button>
            </section>

            {/* Form */}
            {/* {showForm && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-slate-900">
            {editingJob ? 'Edit job' : 'Create a new job'}
          </h2>

          <JobForm
            job={editingJob}
            onSubmit={handleSave}
            onCancel={() => {
              setShowForm(false)
              setEditingJob(null)
            }}
          />
        </section>
      )} */}

            {/* Error */}
            {error && (
                <div className="flex items-center justify-between rounded-lg bg-red-50 p-4 text-sm text-red-600">
                    {error}

                    <button onClick={() => getJobs()}>
                        <XCircle size={18} />
                    </button>
                </div>
            )}

            {/* Jobs list */}
            <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 p-6">
                    <h2 className="font-semibold text-slate-900">
                        Your job openings
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        {state.jobs.length} jobs loaded
                    </p>
                </div>

                {loading ? (
                    <div className="flex min-h-48 items-center justify-center">
                        <RefreshCw
                            size={24}
                            className="animate-spin text-violet-600"
                        />
                    </div>
                ) : state.jobs.length === 0 ? (
                    <div className="flex min-h-56 flex-col items-center justify-center p-6 text-center">
                        <BriefcaseBusiness
                            size={35}
                            className="text-slate-300"
                        />

                        <p className="mt-3 font-medium text-slate-700">
                            No jobs created yet
                        </p>

                        <p className="mt-1 text-sm text-slate-400">
                            Create your first job opening to get started.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {state.jobs.map((job) => (
                            <div
                                key={job.id}
                                className="flex flex-col justify-between gap-5 p-6 transition hover:bg-slate-50 sm:flex-row sm:items-center"
                            >
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <h3 className="font-semibold text-slate-900">
                                            {job.title}
                                        </h3>

                                        <StatusBadge status={job.status} />
                                    </div>

                                    <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                                        {job.description}
                                    </p>

                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {job.requirements?.skills?.map((skill) => (
                                            <span
                                                key={skill}
                                                className="rounded-md bg-violet-50 px-2.5 py-1 text-xs text-violet-700"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                    <p className="mt-3 text-xs text-slate-400">
                                        Created{' '}
                                        {new Date(job.created_at).toLocaleDateString()}
                                    </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        // onClick={() => openEditForm(job)}
                                        className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-white"
                                    >
                                        <Pencil size={15} />
                                        Edit
                                    </button>

                                    {job.status === 'open' && (
                                        <button
                                            onClick={() => handleCloseJob(job)}
                                            className="flex items-center gap-2 rounded-lg border border-red-100 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                                        >
                                            <XCircle size={15} />
                                            Close
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    )
}