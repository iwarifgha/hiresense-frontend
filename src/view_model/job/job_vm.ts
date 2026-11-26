import { useState } from 'react'
import type { JobState } from './job_state'
import type { JobCreateRequest, UpdateJobRequest } from '../../models/job_models'
import { jobRepository } from '../../repositories/job_repository'

const initialRequirements = {
    skills: [] as string[],
    minimum_experience: 0,
    education: '',
}

export function useJobViewModel() {
    const [state, setState] = useState<JobState>({
        viewState: 'none',
        viewMessage: '',
        jobs: [],
        selectedJob: null,
        title: '',
        description: '',
        requirements: initialRequirements,
        status: 'open',
    })

    function setTitle(title: string) {
        setState((current) => ({ ...current, title }))
    }

    function setDescription(description: string) {
        setState((current) => ({ ...current, description }))
    }

    function setRequirements(requirements: JobState['requirements']) {
        setState((current) => ({ ...current, requirements }))
    }

    function setStatus(status: JobState['status']) {
        setState((current) => ({ ...current, status }))
    }

    function resetForm() {
        setState((current) => ({
            ...current,
            title: '',
            description: '',
            requirements: initialRequirements,
            status: 'open',
        }))
    }

    async function getJobs(skip = 0, limit = 20): Promise<boolean> {
        setState((current) => ({ ...current, viewState: 'busy', viewMessage: '' }))
        const result = await jobRepository.getJobs(skip, limit)

        if (result.ok_status === false) {
            setState((current) => ({
                ...current,
                viewState: 'error',
                viewMessage: result.message,
                jobs: [],
            }))
            return false
        }

        setState((current) => ({
            ...current,
            viewState: 'done',
            viewMessage: '',
            jobs: result.data,
        }))
        return true
    }

    async function getJob(jobId: string): Promise<boolean> {
        setState((current) => ({ ...current, viewState: 'busy', viewMessage: '' }))
        const result = await jobRepository.getJob(jobId)

        if (result.ok_status === false) {
            setState((current) => ({
                ...current,
                viewState: 'error',
                viewMessage: result.message,
                selectedJob: null,
            }))
            return false
        }

        setState((current) => ({
            ...current,
            viewState: 'done',
            viewMessage: '',
            selectedJob: result.data,
            title: result.data.title,
            description: result.data.description,
            requirements: result.data.requirements,
            status: result.data.status === 'close' ? 'close' : 'open',
        }))
        return true
    }

    async function createJob(): Promise<boolean> {
        setState((current) => ({ ...current, viewState: 'busy', viewMessage: '' }))

        const data: JobCreateRequest = {
            title: state.title,
            description: state.description,
            requirements: state.requirements,
            status: state.status,
        }
        const result = await jobRepository.createJob(data)

        if (result.ok_status === false) {
            setState((current) => ({
                ...current,
                viewState: 'error',
                viewMessage: result.message,
            }))
            return false
        }

        setState((current) => ({
            ...current,
            viewState: 'done',
            viewMessage: '',
            selectedJob: result.data,
            jobs: [result.data, ...current.jobs],
        }))
        resetForm()
        return true
    }

    async function updateJob(jobId: string, data: UpdateJobRequest): Promise<boolean> {
        setState((current) => ({ ...current, viewState: 'busy', viewMessage: '' }))
        const result = await jobRepository.updateJob(jobId, data)

        if (result.ok_status === false) {
            setState((current) => ({
                ...current,
                viewState: 'error',
                viewMessage: result.message,
            }))
            return false
        }

        setState((current) => ({
            ...current,
            viewState: 'done',
            viewMessage: '',
            selectedJob: result.data,
            jobs: current.jobs.map((job) => job.id === jobId ? result.data : job),
        }))
        return true
    }

    async function closeJob(jobId: string): Promise<boolean> {
        setState((current) => ({ ...current, viewState: 'busy', viewMessage: '' }))
        const result = await jobRepository.closeJob(jobId)

        if (result.ok_status === false) {
            setState((current) => ({
                ...current,
                viewState: 'error',
                viewMessage: result.message,
            }))
            return false
        }

        setState((current) => ({
            ...current,
            viewState: 'done',
            viewMessage: '',
            selectedJob: result.data,
            jobs: current.jobs.map((job) => job.id === jobId ? result.data : job),
        }))
        return true
    }

    return {
        state,
        setTitle,
        setDescription,
        setRequirements,
        setStatus,
        resetForm,
        getJobs,
        getJob,
        createJob,
        updateJob,
        closeJob,
    }
}

export const useJobVm = useJobViewModel
