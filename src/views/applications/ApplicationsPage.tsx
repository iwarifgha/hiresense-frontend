import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { BriefcaseBusiness, Users } from 'lucide-react'
import type { ReviewStatus } from '../../models/application_models'
import { useApplicationsViewModel } from '../../view_model/applications/applications_vm'

const reviewStatuses: ReviewStatus[] = [
  'pending',
  'reviewing',
  'shortlisted',
  'rejected',
  'hired',
]

export default function ApplicationsPage() {
  const navigate = useNavigate()
  const jobs = useApplicationsViewModel((state) => state.jobs)
  const applications = useApplicationsViewModel((state) => state.applications)
  const selectedJob = useApplicationsViewModel((state) => state.selectedJob)
  const loading = useApplicationsViewModel((state) => state.loading)
  const error = useApplicationsViewModel((state) => state.error)
  const searchQuery = useApplicationsViewModel((state) => state.searchQuery)
  const statusFilter = useApplicationsViewModel((state) => state.statusFilter)
  const minimumScore = useApplicationsViewModel((state) => state.minimumScore)
  const filtering = useApplicationsViewModel((state) => state.filtering)
  const loadOptions = useApplicationsViewModel((state) => state.loadOptions)
  const setSelectedJob = useApplicationsViewModel((state) => state.setSelectedJob)
  const setSearchQuery = useApplicationsViewModel((state) => state.setSearchQuery)
  const setStatusFilter = useApplicationsViewModel((state) => state.setStatusFilter)
  const setMinimumScore = useApplicationsViewModel((state) => state.setMinimumScore)
  const updateApplicationStatus = useApplicationsViewModel((state) => state.updateApplicationStatus)
  const applyFilters = useApplicationsViewModel((state) => state.applyFilters)

  useEffect(() => {
    loadOptions()
  }, [loadOptions])

  if (loading) {
    return <div className="p-8 text-slate-500">Loading applications...</div>
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Applications
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Review candidate applications and track their progress.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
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
              onClick={applyFilters}
              disabled={filtering}
              className="rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
            >
              {filtering ? 'Filtering...' : 'Apply Filters'}
            </button>
          </div>
        )}

        <div className="mb-5 max-w-sm">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Select job
          </label>
          <select
            value={selectedJob}
            onChange={(e) => setSelectedJob(e.target.value)}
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
                        updateApplicationStatus(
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