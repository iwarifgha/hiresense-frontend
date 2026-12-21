import { create } from 'zustand'
import type {
  Application,
  MatchAnalysis,
  ReviewStatus,
} from '../../models/application_models'
import type { Candidate } from '../../models/candidate_model'
import type { JobResponse } from '../../models/job_models'
import { applicationService } from '../../services/application_service'
import { candidateService } from '../../services/candidate_service'
import { jobService } from '../../services/job_services'
import { getResumeAccessUrl } from '../../services/resume_service'
import { toFailure } from '../../util/functions'

interface ApplicationsViewModel {
  jobs: JobResponse[]
  candidates: Candidate[]
  applications: Application[]
  selectedJob: string
  selectedCandidate: string
  latestMatch: MatchAnalysis | null
  loading: boolean
  matching: boolean
  error: string
  searchQuery: string
  statusFilter: string
  minimumScore: string
  filtering: boolean
  detail: Application | null
  detailRequestId: string | null
  detailLoading: boolean
  detailError: string
  updatingStatus: boolean
  statusMessage: string
  loadOptions: () => Promise<void>
  setSelectedJob: (jobId: string) => Promise<void>
  setSelectedCandidate: (candidateId: string) => void
  setSearchQuery: (query: string) => void
  setStatusFilter: (status: string) => void
  setMinimumScore: (score: string) => void
  runMatch: () => Promise<void>
  updateApplicationStatus: (
    applicationId: string,
    status: ReviewStatus,
  ) => Promise<void>
  applyFilters: () => Promise<void>
  loadApplication: (applicationId: string) => Promise<void>
  updateDetailStatus: (status: ReviewStatus) => Promise<void>
  getResumeUrl: (resumeId: string) => Promise<string>
}

export const useApplicationsViewModel = create<ApplicationsViewModel>((set, get) => ({
  jobs: [],
  candidates: [],
  applications: [],
  selectedJob: '',
  selectedCandidate: '',
  latestMatch: null,
  loading: true,
  matching: false,
  error: '',
  searchQuery: '',
  statusFilter: '',
  minimumScore: '',
  filtering: false,
  detail: null,
  detailRequestId: null,
  detailLoading: true,
  detailError: '',
  updatingStatus: false,
  statusMessage: '',

  loadOptions: async () => {
    set({
      loading: true,
      error: '',
      selectedJob: '',
      selectedCandidate: '',
      latestMatch: null,
      applications: [],
      searchQuery: '',
      statusFilter: '',
      minimumScore: '',
    })
    try {
      const [jobs, candidates] = await Promise.all([
        jobService.testgetJobs(0, 100),
        candidateService.getCandidates(0, 100),
      ])
      set({ jobs, candidates, loading: false })
    } catch (error) {
      set({
        error: toFailure(error, 'Unable to load jobs and candidates.').message,
        loading: false,
      })
    }
  },

  setSelectedJob: async (jobId) => {
    set({
      selectedJob: jobId,
      latestMatch: null,
      applications: [],
      error: '',
    })
    if (!jobId) return

    try {
      const applications = await applicationService.getJobApplications(
        jobId,
        { skip: 0, limit: 100 },
      )
      if (get().selectedJob === jobId) set({ applications })
    } catch (error) {
      if (get().selectedJob === jobId) {
        set({ error: toFailure(error, 'Unable to load applications.').message })
      }
    }
  },

  setSelectedCandidate: (selectedCandidate) =>
    set({ selectedCandidate, latestMatch: null }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setMinimumScore: (minimumScore) => set({ minimumScore }),

  runMatch: async () => {
    const { selectedJob, selectedCandidate } = get()
    if (!selectedJob || !selectedCandidate) {
      set({ error: 'Please select a job and a candidate.' })
      return
    }

    set({ matching: true, error: '', latestMatch: null })
    try {
      const latestMatch = await applicationService.runMatch(
        selectedJob,
        selectedCandidate,
      )
      const applications = await applicationService.getJobApplications(
        selectedJob,
        { skip: 0, limit: 100 },
      )
      if (get().selectedJob === selectedJob) set({ latestMatch, applications })
    } catch (error) {
      set({
        error: toFailure(
          error,
          'AI matching failed. Check that the candidate has a successfully processed CV.',
        ).message,
      })
    } finally {
      set({ matching: false })
    }
  },

  updateApplicationStatus: async (applicationId, status) => {
    set({ error: '' })
    try {
      const updated = await applicationService.updateReviewStatus(applicationId, {
        review_status: status,
      })
      set((current) => ({
        applications: current.applications.map((application) =>
          application.id === applicationId ? updated : application,
        ),
      }))
    } catch (error) {
      set({ error: toFailure(error, 'Unable to update application status.').message })
    }
  },

  applyFilters: async () => {
    const { selectedJob, searchQuery, statusFilter, minimumScore } = get()
    if (!selectedJob) return

    set({ filtering: true, error: '' })
    try {
      const applications = await applicationService.getJobApplications(
        selectedJob,
        {
          skip: 0,
          limit: 100,
          q: searchQuery.trim() || undefined,
          review_status: statusFilter || undefined,
          min_score: minimumScore ? Number(minimumScore) : undefined,
        },
      )
      if (get().selectedJob === selectedJob) set({ applications })
    } catch (error) {
      set({ error: toFailure(error, 'Unable to filter applications.').message })
    } finally {
      set({ filtering: false })
    }
  },

  loadApplication: async (applicationId) => {
    set({
      detailRequestId: applicationId,
      detailLoading: true,
      detailError: '',
      statusMessage: '',
      updatingStatus: false,
    })
    try {
      const detail = await applicationService.getApplication(applicationId)
      if (get().detailRequestId === applicationId) {
        set({ detail, detailLoading: false })
      }
    } catch (error) {
      if (get().detailRequestId === applicationId) {
        set({
          detail: null,
          detailError: toFailure(error, 'Unable to load application details.').message,
          detailLoading: false,
        })
      }
    }
  },

  updateDetailStatus: async (status) => {
    const { detail } = get()
    if (!detail) return

    set({ updatingStatus: true, statusMessage: '', detailError: '' })
    try {
      const updated = await applicationService.updateReviewStatus(detail.id, {
        review_status: status,
      })
      if (get().detailRequestId === detail.id) {
        set({
          detail: updated,
          statusMessage: 'Application status updated successfully.',
        })
      }
    } catch (error) {
      if (get().detailRequestId === detail.id) {
        set({
          detailError: toFailure(error, 'Unable to update application status.').message,
        })
      }
    } finally {
      if (get().detailRequestId === detail.id) set({ updatingStatus: false })
    }
  },

  getResumeUrl: async (resumeId) => {
    const { url } = await getResumeAccessUrl(resumeId)
    return url
  },
}))
