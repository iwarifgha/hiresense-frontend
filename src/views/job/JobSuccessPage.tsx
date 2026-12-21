import { useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import type { JobResponse } from '../../models/job_models'

export default function JobSuccessPage() {
  const location = useLocation()
  const job = (location.state as { job?: JobResponse } | null)?.job
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')

  if (!job) return <Navigate to="/jobs" replace />

  const publicLink = `${window.location.origin}/jobs/public/${encodeURIComponent(job.public_link_token)}`

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(publicLink)
      setCopied(true)
      setCopyError('')
    } catch {
      setCopied(false)
      setCopyError('Unable to copy the link. Select and copy it manually.')
    }
  }

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6 sm:p-10">
      <section className="rounded-2xl border border-green-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
          <Check size={26} />
        </div>
        <p className="text-sm font-semibold text-green-700">Job created</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">{job.title}</h1>
        <p className="mt-4 whitespace-pre-wrap text-slate-600">{job.description}</p>

        <div className="mt-6 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-800">Required skills</h2>
            <p className="mt-2 text-sm text-slate-600">
              {job.requirements.skills.length
                ? job.requirements.skills.join(', ')
                : 'Not specified'}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-800">Experience</h2>
            <p className="mt-2 text-sm text-slate-600">
              {job.requirements.minimum_experience} years minimum
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-800">Education</h2>
            <p className="mt-2 text-sm text-slate-600">
              {job.requirements.education || 'Not specified'}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Share this job</h2>
        <p className="mt-1 text-sm text-slate-500">
          Send this link to job seekers so they can review the role and apply.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            aria-label="Public job link"
            readOnly
            value={publicLink}
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-700"
          />
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700"
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied ? 'Copied' : 'Copy link'}
          </button>
        </div>
        {copyError && (
          <p role="alert" className="mt-2 text-sm text-red-600">{copyError}</p>
        )}
        <Link
          to="/jobs"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-violet-700 hover:text-violet-900"
        >
          <ExternalLink size={16} />
          Return to jobs
        </Link>
      </section>
    </main>
  )
}
