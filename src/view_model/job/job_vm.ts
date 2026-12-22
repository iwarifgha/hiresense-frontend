import { create } from 'zustand'
import type { ViewState } from '../../core/const/types'
import type { JobCreateRequest, JobResponse, UpdateJobRequest } from '../../models/job_models'
import { jobRepository } from '../../repositories/job_repository'

interface JobState {
  viewState: ViewState
  viewMessage: string
  jobs: JobResponse[]
  selectedJob: JobResponse | null
}

interface JobActions {
  getJobs: (skip?: number, limit?: number) => Promise<boolean>
  getJob: (jobId: string) => Promise<boolean>
  createJob: (data: JobCreateRequest) => Promise<JobResponse | null>
  updateJob: (jobId: string, data: UpdateJobRequest) => Promise<boolean>
  closeJob: (jobId: string) => Promise<boolean>
}


export const useJobStore = create<JobState & JobActions>((set) => (
    {
  viewState: 'none',
  viewMessage: '',
  jobs: [],
  selectedJob: null,
 
  getJobs: async (skip = 0, limit = 20) => {
    set({ viewState: 'busy', viewMessage: '' })
    const result = await jobRepository.getJobs(skip, limit)

    if (!result.ok_status) {
      set({ viewState: 'error', viewMessage: result.message })
      return false
    }

    set({ viewState: 'done', jobs: result.data })
    return true
  },

  getJob: async (jobId) => {
    set({ viewState: 'busy', viewMessage: '' })
    const result = await jobRepository.getJob(jobId)

    if (!result.ok_status) {
      set({ viewState: 'error', viewMessage: result.message })
      return false
    }

    set({ viewState: 'done', selectedJob: result.data })
    return true
  },

  createJob: async (data) => {
    set({ viewState: 'busy', viewMessage: '' })
    const result = await jobRepository.createJob(data)

    if (!result.ok_status) {
      set({ viewState: 'error', viewMessage: result.message })
      return null
    }

    set((state) => ({
      viewState: 'done',
      selectedJob: result.data,
      jobs: [result.data, ...state.jobs],
    }))
    return result.data
  },

  updateJob: async (jobId, data) => {
    set({ viewState: 'busy', viewMessage: '' })
    const result = await jobRepository.updateJob(jobId, data)

    if (!result.ok_status) {
      set({ viewState: 'error', viewMessage: result.message })
      return false
    }

   set((state) => ({ 
        viewState: 'done', 
        selectedJob: result.data,
        jobs: state.jobs.map((job) => job.id === jobId ? result.data : job),
   }))  

   return true
  },

  closeJob: async (jobId) => {
    set({ viewState: 'busy', viewMessage: '' })
    const result = await jobRepository.closeJob(jobId)

    if (!result.ok_status) {
      set({ viewState: 'error', viewMessage: result.message })
      return false
    }

    set((state) => ({ 
        viewState: 'done', 
        selectedJob: result.data,
        jobs: state.jobs.map((job) => job.id === jobId ? result.data : job),

   }))
    
    return true
  },
}))