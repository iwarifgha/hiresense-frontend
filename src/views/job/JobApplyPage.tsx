import { type FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import type { JobResponse } from '../../models/job_models'
import { jobService } from '../../services/job_services'
import { toFailure } from '../../util/functions'

const inputClass =
  'w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100'

export default function JobApplyPage() {
  const { publicLinkToken = '' } = useParams()
  const navigate = useNavigate()
  const [job, setJob] = useState<JobResponse | null>(null)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [loadedToken, setLoadedToken] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const loadingJob = loadedToken !== publicLinkToken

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

  function selectFile(selected: File | undefined) {
    setError('')
    if (!selected) {
      setFile(null)
      return
    }

    if (!/\.(pdf|docx)$/i.test(selected.name)) {
      setFile(null)
      setError('Upload your CV as a PDF or DOCX file.')
      return
    }
    setFile(selected)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!file) {
      setError('Please upload your CV as a PDF or DOCX file.')
      return
    }

    setSubmitting(true)
    setError('')
    try {
      const match = await jobService.applyToPublicJob(
        publicLinkToken,
        fullName.trim(),
        email.trim(),
        file,
      )
      navigate(
        `/jobs/public/${encodeURIComponent(publicLinkToken)}/application-success`,
        { state: { match } },
      )
    } catch (requestError) {
      setError(toFailure(requestError, 'Unable to submit your application. Please try again.').message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loadingJob) {
    return <main className="mx-auto max-w-2xl p-8 text-slate-500">Loading application form...</main>
  }

  if (!job) {
    return (
      <main className="mx-auto max-w-2xl p-8">
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
          {error || 'This job could not be found.'}
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6 sm:p-10">
      <Link
        to={`/jobs/public/${encodeURIComponent(publicLinkToken)}`}
        className="text-sm font-medium text-violet-700 hover:text-violet-900"
      >
        Back to job
      </Link>
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Apply for {job.title}</h1>
        <p className="mt-2 text-sm text-slate-500">Complete the form and upload your CV.</p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label htmlFor="full-name" className="mb-2 block text-sm font-medium text-slate-700">
              Full name
            </label>
            <input
              id="full-name"
              name="full_name"
              required
              autoComplete="name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="cv" className="mb-2 block text-sm font-medium text-slate-700">
              CV (PDF or DOCX)
            </label>
            <input
              id="cv"
              name="file"
              type="file"
              required
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={(event) => selectFile(event.target.files?.[0])}
              className="w-full rounded-lg border border-slate-300 p-3 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-violet-50 file:px-3 file:py-2 file:font-medium file:text-violet-700"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Submitting application...' : 'Submit application'}
          </button>
        </form>
      </section>
    </main>
  )
}
