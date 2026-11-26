import { useState, type SubmitEvent } from 'react'
import type { CreateCandidateRequest } from '../../models/candidate_model'
 
interface CandidateFormProps {
  onSubmit: (data: CreateCandidateRequest) => Promise<void>
  onCancel: () => void
}

export default function CandidateForm({
  onSubmit,
  onCancel,
}: CandidateFormProps) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [summary, setSummary] = useState('')
  const [experience, setExperience] = useState('0')
  const [skills, setSkills] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError('')

    const data: CreateCandidateRequest = {
      full_name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      summary: summary.trim() || undefined,
      years_of_experience: Number(experience),
      skills: skills
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean),
    }

    try {
      await onSubmit(data)
    } catch {
      setError('Unable to create candidate. Please try again.')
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
          Full name
        </label>

        <input
          required
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          placeholder="Candidate's full name"
          className={inputClass}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Email address
          </label>

          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="candidate@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Phone number
          </label>

          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+234..."
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Professional summary
        </label>

        <textarea
          rows={3}
          value={summary}
          onChange={(event) => setSummary(event.target.value)}
          placeholder="Briefly describe the candidate..."
          className={inputClass}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Years of experience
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
          Skills
        </label>

        <input
          value={skills}
          onChange={(event) => setSkills(event.target.value)}
          placeholder="React, Python, FastAPI"
          className={inputClass}
        />

        <p className="mt-1 text-xs text-slate-400">
          Separate skills with commas.
        </p>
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
          {loading ? 'Creating...' : 'Create candidate'}
        </button>
      </div>
    </form>
  )
}