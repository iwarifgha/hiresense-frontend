import { useEffect } from 'react'
import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'
import type { ViewState, RequestStatus } from '../../core/const/types'
import type { JobCreateRequest, JobResponse, UpdateJobRequest } from '../../models/job_models'
import { jobRepository } from '../../repositories/job_repository'

interface JobViewModelState {
    viewState: ViewState
    viewMessage: string
    jobs: JobResponse[]
    selectedJob: JobResponse | null
    title: string
    description: string
    status: RequestStatus
    skills: string
    experience: string
    education: string
}

function formFromJob(job?: JobResponse): Pick<JobViewModelState, 'title' | 'description' | 'skills' | 'experience' | 'education' | 'status'> {
  return {
    title: job?.title ?? '',
    description: job?.description ?? '',
    skills: job?.requirements?.skills?.join(', ') ?? '',
    experience: job ? String(job.requirements.minimum_experience) : '',
    education: job?.requirements?.education ?? '',
    status: job?.status ?? 'open',
  }
}

interface JobViewModelStore extends JobViewModelState {
    initializeForm: (job?: JobResponse) => void
    setTitle: (title: string) => void
    setDescription: (description: string) => void
    setStatus: (status: JobViewModelState['status']) => void
    setSkills: (skills: string) => void
    setExperience: (experience: string) => void
    setEducation: (education: string) => void
    resetForm: () => void
    getJobs: (skip?: number, limit?: number) => Promise<boolean>
    getJob: (jobId: string) => Promise<boolean>
    createJob: (data: JobCreateRequest) => Promise<JobResponse | null>
    updateJob: (jobId: string, data: UpdateJobRequest) => Promise<boolean>
    closeJob: (jobId: string) => Promise<boolean>
}

const initialState: JobViewModelState = {
    viewState: 'none',
    viewMessage: '',
    jobs: [],
    selectedJob: null,
    ...formFromJob(),
}

export const useJobViewModelStore = create<JobViewModelStore>((set) => ({
    ...initialState,
    initializeForm: (job) => set(formFromJob(job)),
    setTitle: (title) => set({ title }),
    setDescription: (description) => set({ description }),
    setStatus: (status) => set({ status }),
    setSkills: (skills) => set({ skills }),
    setExperience: (experience) => set({ experience }),
    setEducation: (education) => set({ education }),
    resetForm: () => set(formFromJob()),

    getJobs: async (skip = 0, limit = 20) => {
        set({ viewState: 'busy', viewMessage: '' })
        const result = await jobRepository.getJobs(skip, limit)

        if (result.ok_status === false) {
            set({
                viewState: 'error',
                viewMessage: result.message,
                jobs: [],
            })
            return false
        }

        set({
            viewState: 'done',
            viewMessage: '',
            jobs: result.data,
        })
        return true
    },

    getJob: async (jobId) => {
        set({ viewState: 'busy', viewMessage: '' })
        const result = await jobRepository.getJob(jobId)

        if (result.ok_status === false) {
            set({
                viewState: 'error',
                viewMessage: result.message,
                selectedJob: null,
            })
            return false
        }

        set({
            viewState: 'done',
            viewMessage: '',
            selectedJob: result.data,
            ...formFromJob(result.data),
        })
        return true
    },

    createJob: async (data) => {
        set({ viewState: 'busy', viewMessage: '' })
        const result = await jobRepository.createJob(data)

        if (result.ok_status === false) {
            set({
                viewState: 'error',
                viewMessage: result.message,
            })
            return null
        }

        set((current) => ({
            viewState: 'done',
            viewMessage: '',
            selectedJob: result.data,
            jobs: [result.data, ...current.jobs],
            ...formFromJob(),
        }))
        return result.data
    },

    updateJob: async (jobId, data) => {
        set({ viewState: 'busy', viewMessage: '' })
        const result = await jobRepository.updateJob(jobId, data)

        if (result.ok_status === false) {
            set({
                viewState: 'error',
                viewMessage: result.message,
            })
            return false
        }

        set((current) => ({
            viewState: 'done',
            viewMessage: '',
            selectedJob: result.data,
            jobs: current.jobs.map((job) => job.id === jobId ? result.data : job),
            ...formFromJob(result.data),
        }))
        return true
    },

    closeJob: async (jobId) => {
        set({ viewState: 'busy', viewMessage: '' })
        const result = await jobRepository.closeJob(jobId)

        if (result.ok_status === false) {
            set({
                viewState: 'error',
                viewMessage: result.message,
            })
            return false
        }

        set((current) => ({
            viewState: 'done',
            viewMessage: '',
            selectedJob: result.data,
            jobs: current.jobs.map((job) => job.id === jobId ? result.data : job),
        }))
        return true
    },
}))

export function useJobViewModel(job?: JobResponse) {
    const state = useJobViewModelStore(useShallow((store) => ({
        viewState: store.viewState,
        viewMessage: store.viewMessage,
        jobs: store.jobs,
        selectedJob: store.selectedJob,
        title: store.title,
        description: store.description,
        skills: store.skills,
        experience: store.experience,
        education: store.education,
        status: store.status,
    })))
    const initializeForm = useJobViewModelStore((store) => store.initializeForm)
    const setTitle = useJobViewModelStore((store) => store.setTitle)
    const setDescription = useJobViewModelStore((store) => store.setDescription)
    const setStatus = useJobViewModelStore((store) => store.setStatus)
    const setSkills = useJobViewModelStore((store) => store.setSkills)
    const setExperience = useJobViewModelStore((store) => store.setExperience)
    const setEducation = useJobViewModelStore((store) => store.setEducation)
    const resetForm = useJobViewModelStore((store) => store.resetForm)
    const getJobs = useJobViewModelStore((store) => store.getJobs)
    const getJob = useJobViewModelStore((store) => store.getJob)
    const createJob = useJobViewModelStore((store) => store.createJob)
    const updateJob = useJobViewModelStore((store) => store.updateJob)
    const closeJob = useJobViewModelStore((store) => store.closeJob)

    useEffect(() => {
        initializeForm(job)
    }, [initializeForm, job])

    return {
        state,
        setTitle,
        setDescription,
        setStatus,
        setEducation,
        setSkills,
        setExperience,
        // setForm,
        resetForm,
        getJobs,
        getJob,
        createJob,
        updateJob,
        closeJob,
    }
}

export const useJobVm = useJobViewModel
// http://localhost:5173/jobs/public/a3121c7aef8146419ab6dfd6fa6df139