import { useEffect, useRef, useState } from 'react'
import {
  Plus,
  Users,
  Upload,
  FileText,
  RefreshCw,
  XCircle,
} from 'lucide-react'
import type { Candidate, CreateCandidateRequest } from '../../models/candidate_model'
import { candidateService } from '../../services/candidate_service'
import CandidateForm from './CandidateFormPage'

 

 
function CandidateCard({
  candidate,
  onUpload,
  uploading,
}: {
  candidate: Candidate
  onUpload: (candidate: Candidate, file: File) => void
  uploading: boolean
}) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0]

    if (file) {
      onUpload(candidate, file)
    }

    // Allow selecting the same file again if needed.
    event.target.value = ''
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
            {candidate.full_name.charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-semibold text-slate-900">
              {candidate.full_name}
            </h3>

            <p className="truncate text-sm text-slate-500">
              {candidate.email}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-2 text-sm text-slate-500">
        {candidate.phone && (
          <p>Phone: {candidate.phone}</p>
        )}

        <p>
          Experience:{' '}
          {candidate.years_of_experience ?? 0} years
        </p>

        {candidate.summary && (
          <p className="line-clamp-2 pt-1">
            {candidate.summary}
          </p>
        )}
      </div>

      {candidate.skills && candidate.skills.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {candidate.skills.slice(0, 5).map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-violet-50 px-2.5 py-1 text-xs text-violet-700"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 border-t border-slate-100 pt-4">
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="hidden"
          onChange={handleFileChange}
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-violet-200 px-4 py-2.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-50 disabled:opacity-60"
        >
          {uploading ? (
            <RefreshCw size={16} className="animate-spin" />
          ) : (
            <Upload size={16} />
          )}

          {uploading ? 'Uploading CV...' : 'Upload CV'}
        </button>
      </div>
    </div>
  )
}

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [uploadingCandidateId, setUploadingCandidateId] = useState<
    string | null
  >(null)

  async function loadCandidates() {
    setLoading(true)
    setError('')

    try {
      const data = await candidateService.getCandidates()
      setCandidates(data)
    } catch {
      setError('Unable to load candidates. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCandidates()
  }, [])

  async function handleCreate(data: CreateCandidateRequest) {
    await candidateService.createCandidate(data)

    setShowForm(false)
    setNotice('Candidate created successfully.')

    await loadCandidates()
  }

  async function handleUpload(candidate: Candidate, file: File) {
    setError('')
    setNotice('')

    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]

    const extension = file.name.split('.').pop()?.toLowerCase()
    const validExtension = ['pdf', 'docx'].includes(extension ?? '')

    if (!validExtension || !allowedTypes.includes(file.type)) {
      setError('Please select a valid PDF or DOCX file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('The CV must not exceed 5 MB.')
      return
    }

    setUploadingCandidateId(candidate.id)

    try {
      const resume = await candidateService.uploadResume(
        candidate.id,
        file,
      )

      setNotice(
        `CV uploaded. AI extraction status: ${resume.ai_extraction_status}.`,
      )

      await loadCandidates()
    } catch {
      setError(
        `Unable to upload the CV for ${candidate.full_name}. Please try again.`,
      )
    } finally {
      setUploadingCandidateId(null)
    }
  }

  return (
    <div className="space-y-8">
      {/* Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Candidates
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage candidate profiles and upload their CVs.
          </p>
        </div>

        <button
          onClick={() => setShowForm((current) => !current)}
          className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
        >
          <Plus size={18} />
          Add candidate
        </button>
      </section>

      {/* Feedback */}
      {error && (
        <div className="flex items-center justify-between rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}

          <button onClick={() => setError('')}>
            <XCircle size={18} />
          </button>
        </div>
      )}

      {notice && (
        <div className="flex items-center justify-between rounded-lg bg-green-50 p-4 text-sm text-green-700">
          {notice}

          <button onClick={() => setNotice('')}>
            <XCircle size={18} />
          </button>
        </div>
      )}

      {/* Candidate form */}
      {showForm && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-slate-900">
            Add a candidate
          </h2>

          <CandidateForm
            onSubmit={handleCreate}
            onCancel={() => setShowForm(false)}
          />
        </section>
      )}

      {/* Candidate list */}
      <section>
        <div className="mb-5">
          <h2 className="font-semibold text-slate-900">
            Your candidates
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {candidates.length} candidates loaded
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-48 items-center justify-center">
            <RefreshCw
              size={24}
              className="animate-spin text-violet-600"
            />
          </div>
        ) : candidates.length === 0 ? (
          <div className="flex min-h-56 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-6 text-center">
            <Users size={35} className="text-slate-300" />

            <p className="mt-3 font-medium text-slate-700">
              No candidates yet
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Add your first candidate to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {candidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                onUpload={handleUpload}
                uploading={uploadingCandidateId === candidate.id}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}