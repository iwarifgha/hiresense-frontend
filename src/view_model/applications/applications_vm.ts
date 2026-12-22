import { create } from 'zustand'
import type {
  Application,
  ReviewStatus,
} from '../../models/application_models'
import type { JobResponse } from '../../models/job_models'
import { applicationService } from '../../services/application_service'
import { jobService } from '../../services/job_services'
import { getResumeAccessUrl } from '../../services/resume_service'
import { toFailure } from '../../util/functions'

interface ApplicationsViewModelState {
  jobs: JobResponse[]
  applications: Application[]
  selectedJob: string
  loading: boolean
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
}

interface ApplicationsViewModelActions {
  loadOptions: () => Promise<void>
  setSelectedJob: (jobId: string) => Promise<void>
  setSearchQuery: (query: string) => void
  setStatusFilter: (status: string) => void
  setMinimumScore: (score: string) => void
  updateApplicationStatus: (
    applicationId: string,
    status: ReviewStatus,
  ) => Promise<void>
  applyFilters: () => Promise<void>
  loadApplication: (applicationId: string) => Promise<void>
  updateDetailStatus: (status: ReviewStatus) => Promise<void>
  getResumeUrl: (resumeId: string) => Promise<string>
}

export const useApplicationsViewModel = create<
  ApplicationsViewModelState & ApplicationsViewModelActions
>((set, get) => ({
  jobs: [],
  applications: [],
  selectedJob: '',
  loading: true,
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
      applications: [],
      searchQuery: '',
      statusFilter: '',
      minimumScore: '',
    })
    try {
      const jobs = await jobService.testgetJobs(0, 100)
      set({ jobs, loading: false })
    } catch (error) {
      set({
        error: toFailure(error, 'Unable to load jobs.').message,
        loading: false,
      })
    }
  },

  setSelectedJob: async (jobId) => {
    set({
      selectedJob: jobId,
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

  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setMinimumScore: (minimumScore) => set({ minimumScore }),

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
