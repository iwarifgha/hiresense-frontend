import { useState, type FormEvent } from 'react'

import type {
  JobResponse,
  JobCreateRequest,
} from '../../models/job_models'

interface JobFormProps {
  job?: JobResponse | null
  onSubmit: (data: JobCreateRequest) => Promise<void>
  onCancel: () => void
}

export default function JobForm({
  job,
  onSubmit,
  onCancel,
}: JobFormProps) {
  const [title, setTitle] = useState(job?.title ?? '')
  const [description, setDescription] = useState(
    job?.description ?? '',
  )

  const [skills, setSkills] = useState(
    job?.requirements?.skills.join(', ') ?? '',
  )

  const [experience, setExperience] = useState(
    String(job?.requirements?.minimum_experience ?? 0),
  )

  const [education, setEducation] = useState(
    job?.requirements?.education ?? '',
  )

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setLoading(true)
    setError('')

    const data: JobCreateRequest = {
      title: title.trim(),
      description: description.trim(),
      status: 'open',
      requirements: {
        skills: skills
          .split(',')
          .map((skill) => skill.trim())
          .filter(Boolean),

        minimum_experience: Number(experience),
        education: education.trim(),
        
      },
    }

    try {
      await onSubmit(data)
    } catch {
      setError('Unable to save this job. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Job title
        </label>

        <input
          required
          minLength={3}
          maxLength={255}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="e.g. Senior Flutter Developer"
          className={inputClass}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Job description
        </label>

        <textarea
          required
          minLength={20}
          rows={5}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Describe the role and responsibilities..."
          className={inputClass}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Required skills
        </label>

        <input
          value={skills}
          onChange={(event) => setSkills(event.target.value)}
          placeholder="Flutter, Dart, Firebase, REST APIs"
          className={inputClass}
        />

        <p className="mt-1 text-xs text-slate-400">
          Separate skills with commas.
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Minimum years of experience
        </label>

        <input
          type="number"
          min="0"
          required
          value={experience}
          onChange={(event) => setExperience(event.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Education requirements
        </label>

        <input
          value={education}
          onChange={(event) => setEducation(event.target.value)}
          placeholder="e.g. Computer Science or related field"
          className={inputClass}
        />
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 disabled:opacity-60"
        >
          {loading
            ? 'Saving...'
            : job
              ? 'Save changes'
              : 'Create job'}
        </button>
      </div>
    </form>
  )
}