import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BriefcaseBusiness, BrainCircuit, Users } from 'lucide-react'
import type { ReviewStatus, Application, MatchAnalysis } from '../../models/application_models'
import type { Candidate } from '../../models/candidate_model'
import { applicationService } from '../../services/application_service'
import { candidateService } from '../../services/candidate_service'
import { jobService } from '../../services/job_services'
import type { JobResponse } from '../../models/job_models'




const reviewStatuses: ReviewStatus[] = [
  'pending',
  'reviewing',
  'shortlisted',
  'rejected',
  'hired',
]

export default function ApplicationsPage() {
  const navigate = useNavigate()
  const [jobs, setJobs] = useState<JobResponse[]>([])
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [applications, setApplications] = useState<Application[]>([])

  const [selectedJob, setSelectedJob] = useState('')
  const [selectedCandidate, setSelectedCandidate] = useState('')

  const [latestMatch, setLatestMatch] = useState<MatchAnalysis | null>(null)

  const [loading, setLoading] = useState(true)
  const [matching, setMatching] = useState(false)
  const [error, setError] = useState('')

  // filter and search states
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [minimumScore, setMinimumScore] = useState('')
  const [filtering, setFiltering] = useState(false)

  // Load jobs and candidates when the page opens.
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        setError('')

        const [jobsData, candidatesData] = await Promise.all([
          jobService.testgetJobs(0, 100),
          candidateService.getCandidates(0, 100),
        ])

        setJobs(jobsData)
        setCandidates(candidatesData)
      } catch (err: any) {
        setError(
          err.response?.data?.detail || 'Unable to load jobs and candidates.'
        )
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Load applications whenever the selected job changes.
  useEffect(() => {
    if (!selectedJob) {
      setApplications([])
      return
    }

    async function loadApplications() {
      try {
        setError('')

        const data = await applicationService.getJobApplications(
          selectedJob,
          { skip: 0, limit: 100 }
        )

        setApplications(data)
      } catch (err: any) {
        setError(
          err.response?.data?.detail || 'Unable to load applications.'
        )
      }
    }

    loadApplications()
  }, [selectedJob])

  // Run AI matching.
  async function handleMatch() {
    if (!selectedJob || !selectedCandidate) {
      setError('Please select a job and a candidate.')
      return
    }

    try {
      setMatching(true)
      setError('')
      setLatestMatch(null)

      const result = await applicationService.runMatch(
        selectedJob,
        selectedCandidate
      )

      setLatestMatch(result)

      // Refresh the saved applications after matching.
      const updatedApplications =
        await applicationService.getJobApplications(
          selectedJob,
          { skip: 0, limit: 100 }
        )

      setApplications(updatedApplications)
    } catch (err: any) {
      setError(
        err.response?.data?.detail ||
        'AI matching failed. Check that the candidate has a successfully processed CV.'
      )
    } finally {
      setMatching(false)
    }
  }

  // Update an application's review status.
  async function handleStatusChange(
    applicationId: string,
    status: ReviewStatus
  ) {
    try {
      await applicationService.updateReviewStatus(applicationId, {
        review_status: status,
      })

      setApplications((current) =>
        current.map((application) =>
          application.id === applicationId
            ? { ...application, review_status: status }
            : application
        )
      )
    } catch (err: any) {
      setError(
        err.response?.data?.detail || 'Unable to update application status.'
      )
    }
  }

  if (loading) {
    return <div className="p-8 text-slate-500">Loading applications...</div>
  }

  async function handleApplyFilters() {
    if (!selectedJob) return

    try {
      setFiltering(true)
      setError('')

      const data = await applicationService.getJobApplications(
        selectedJob,
        {
          skip: 0,
          limit: 100,
          q: searchQuery.trim() || undefined,
          review_status: statusFilter || undefined,
          min_score: minimumScore
            ? Number(minimumScore)
            : undefined,
        }
      )

      setApplications(data)
    } catch (err: any) {
      setError(
        err.response?.data?.detail || 'Unable to filter applications.'
      )
    } finally {
      setFiltering(false)
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Applications
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Match candidates against your jobs and manage their applications.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* AI matching section */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-lg bg-purple-100 p-3 text-purple-700">
            <BrainCircuit size={22} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              AI Candidate Matching
            </h2>
            <p className="text-sm text-slate-500">
              Compare a candidate's CV with a job's requirements.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Select job
            </label>

            <select
              value={selectedJob}
              onChange={(e) => {
                setSelectedJob(e.target.value)
                setLatestMatch(null)
              }}
              className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-purple-500"
            >
              <option value="">Choose a job</option>

              {jobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Select candidate
            </label>

            <select
              value={selectedCandidate}
              onChange={(e) => {
                setSelectedCandidate(e.target.value)
                setLatestMatch(null)
              }}
              className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-purple-500"
            >
              <option value="">Choose a candidate</option>

              {candidates.map((candidate) => (
                <option key={candidate.id} value={candidate.id}>
                  {candidate.full_name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleMatch}
          disabled={!selectedJob || !selectedCandidate || matching}
          className="mt-5 flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-3 text-sm font-medium text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <BrainCircuit size={18} />
          {matching ? 'Analysing candidate...' : 'Run AI Match'}
        </button>
      </section>

      {/* Latest AI result */}
      {latestMatch && (
        <section className="rounded-xl border border-purple-200 bg-purple-50 p-6">
          <h2 className="font-semibold text-slate-900">
            Latest Match Result
          </h2>

          <div className="my-5">
            <p className="text-sm text-slate-500">Match score</p>
            <p className="text-4xl font-bold text-purple-700">
              {latestMatch.match_score}%
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-medium text-slate-800">
                Matching skills
              </h3>

              {latestMatch.matching_skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {latestMatch.matching_skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">No matching skills listed.</p>
              )}
            </div>

            <div>
              <h3 className="mb-2 font-medium text-slate-800">
                Missing requirements
              </h3>

              {latestMatch.missing_requirements.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {latestMatch.missing_requirements.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  No missing requirements identified.
                </p>
              )}
            </div>
          </div>

          <div className="mt-5 space-y-3 text-sm text-slate-700">
            {/* <p>
              <strong>Experience:</strong>{' '}
              {latestMatch.ai_analysis}
            </p> */}

            {/* <p>
              <strong>Education:</strong>{' '}
              {latestMatch.education_analysis}
            </p> */}

            {/* <p>
              <strong>Strengths:</strong>{' '}
              {latestMatch.strengths.join(', ') || 'None listed'}
            </p> */}

            {/* <p>
              <strong>Concerns:</strong>{' '}
              {latestMatch.concerns.join(', ') || 'None listed'}
            </p> */}
          </div>

          <p className="mt-5 text-xs text-slate-500">
            AI-generated assessment. Review the candidate's actual qualifications
            before making a hiring decision.
          </p>
        </section>
      )}

      {/* Existing applications */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Job Applications
            </h2>
            <p className="text-sm text-slate-500">
              {selectedJob
                ? `${applications.length} applications found`
                : 'Select a job to view its applications.'}
            </p>
          </div>
        </div>

        {selectedJob && (
          <div className="mb-5 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-4">
            <input
              type="text"
              placeholder="Search candidate..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-purple-500"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-300 p-3 text-sm"
            >
              <option value="">All statuses</option>
              {reviewStatuses.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>

            <input
              type="number"
              min="0"
              max="100"
              placeholder="Minimum score (%)"
              value={minimumScore}
              onChange={(e) => setMinimumScore(e.target.value)}
              className="rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-purple-500"
            />

            <button
              onClick={handleApplyFilters}
              disabled={filtering}
              className="rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
            >
              {filtering ? 'Filtering...' : 'Apply Filters'}
            </button>
          </div>
        )}

        {!selectedJob ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            <BriefcaseBusiness className="mx-auto mb-3" size={30} />
            Select a job above to see its applications.
          </div>
        ) : applications.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            <Users className="mx-auto mb-3" size={30} />
            No applications found for this job yet.
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((application) => (
              <div
                key={application.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <button
                      onClick={() => navigate(`/applications/${application.id}`)}
                      className="text-left font-semibold text-slate-900 hover:text-purple-700"
                    >
                      {application.candidate?.full_name ||
                        `Candidate ${application.candidate_id.slice(0, 8)}`}
                    </button>

                    <p className="mt-1 text-sm text-slate-500">
                      {application.candidate?.email || 'Email unavailable'}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs text-slate-500">Match score</p>
                      <p className="text-xl font-bold text-purple-700">
                        {application.match_score}%
                      </p>
                    </div>

                    <select
                      value={application.review_status}
                      onChange={(e) =>
                        handleStatusChange(
                          application.id,
                          e.target.value as ReviewStatus
                        )
                      }
                      className="rounded-lg border border-slate-300 p-2 text-sm"
                    >
                      {reviewStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {application.matching_skills?.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}