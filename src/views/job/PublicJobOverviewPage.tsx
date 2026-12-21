import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { JobResponse } from '../../models/job_models'
import { jobService } from '../../services/job_services'
import { toFailure } from '../../util/functions'

export default function PublicJobOverviewPage() {
  const { publicLinkToken = '' } = useParams()
  const [job, setJob] = useState<JobResponse | null>(null)
  const [loadedToken, setLoadedToken] = useState('')
  const [error, setError] = useState('')
  const loading = loadedToken !== publicLinkToken

  useEffect(() => {
    let active = true
    jobService.getPublicJob(publicLinkToken)
      .then((result) => {
        if (active) {
          setJob(result)
          setError('')
          setLoadedToken(publicLinkToken)
        }
      })
      .catch((requestError: unknown) => {
        if (active) {
          setJob(null)
          setError(toFailure(requestError, 'Unable to load this job.').message)
          setLoadedToken(publicLinkToken)
        }
      })

    return () => {
      active = false
    }
  }, [publicLinkToken])

  if (loading) {
    return <main className="mx-auto max-w-3xl p-8 text-slate-500">Loading job...</main>
  }

  if (error || !job) {
    return (
      <main className="mx-auto max-w-3xl p-8">
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
          {error || 'This job could not be found.'}
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6 sm:p-10">
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-violet-700">
          Job opportunity
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">{job.title}</h1>
        <p className="mt-5 whitespace-pre-wrap leading-7 text-slate-600">
          {job.description}
        </p>

        <div className="mt-8 space-y-6 border-t border-slate-100 pt-6">
          <div>
            <h2 className="font-semibold text-slate-900">Required skills</h2>
            {job.requirements.skills.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {job.requirements.skills.map((skill) => (
                  <span key={skill} className="rounded-full bg-violet-50 px-3 py-1 text-sm text-violet-800">
                    {skill}
                  </span>
                ))}
              </div>
            ) : <p className="mt-2 text-sm text-slate-500">Not specified</p>}
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Experience</h2>
            <p className="mt-2 text-sm text-slate-600">
              {job.requirements.minimum_experience} years minimum experience
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Education</h2>
            <p className="mt-2 text-sm text-slate-600">
              {job.requirements.education || 'Not specified'}
            </p>
          </div>
        </div>

        <Link
          to={`/jobs/public/${encodeURIComponent(publicLinkToken)}/apply`}
          className="mt-8 inline-flex rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700"
        >
          Apply for this job
        </Link>
      </section>
    </main>
  )
}
