import { useState } from 'react'
import type { RequestStatus } from '../../core/const/types'
import type { JobResponse } from '../../models/job_models'

export interface JobForm {
  title: string
  description: string
  skills: string
  experience: string
  education: string
  status: RequestStatus
}

const fillFormFromJob = (job?: JobResponse): JobForm => ({
  title: job?.title ?? '',
  description: job?.description ?? '',
  skills: job?.requirements?.skills?.join(', ') ?? '',
  experience: String(job?.requirements?.minimum_experience ?? ''),
  education: job?.requirements?.education ?? '',
  status: job?.status ?? 'open',
})

// Usage: <JobFormScreen key={job?.id} job={job} /> so the form resets when the job changes.
export function useJobForm(job?: JobResponse) {
  const [form, setForm] = useState(() => fillFormFromJob(job))

  const setField = <K extends keyof JobForm>(key: K, value: JobForm[K]) =>
    setForm((current) => ({ ...current, [key]: value }))

  const reset = () => setForm(fillFormFromJob(job))

  return { form, setField, reset }
}