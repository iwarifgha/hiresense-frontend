import { useState } from 'react'
import type { JobState } from './job_state'
import type { JobCreateRequest, JobResponse, UpdateJobRequest } from '../../models/job_models'
import { jobRepository } from '../../repositories/job_repository'

const initialRequirements = {
    skills: [] as string[],
    minimum_experience: 0,
    education: '',
}

// job_vm.ts
function formFromJob(job?: JobResponse): JobState {
  return {
    title: job?.title ?? '',
    description: job?.description ?? '',
    skills: job?.requirements?.skills?.join(', ') ?? '',
    experience: job ? String(job.requirements.minimum_experience) : '',
    education: job?.requirements?.education ?? '',
    viewState: 'none',
    viewMessage: '',
    status: job?.status ?? 'open',
    jobs: [],
    selectedJob: null
  }
}

// {
//     viewState: 'none',
//     viewMessage: '',
//     jobs: [],
//     selectedJob: null,
//     title: '',
//     description: '',
//     requirements: initialRequirements,
//     status: 'open',
//     skills: '',
//     education: '',
//     experience: 0
// }

export function useJobViewModel(job?: JobResponse) {
    const [state, setState] = useState<JobState>(()=>formFromJob(job))

    function setTitle(title: string) {
        setState((current) => ({ ...current, title }))
    }

    function setDescription(description: string) {
        setState((current) => ({ ...current, description }))
    }

    function setStatus(status: JobState['status']) {
        setState((current) => ({ ...current, status }))
    }

    function setSkills(skill: string){
        setState((current)=>({...current, skills: skill}))
    }

    function setExperience(exp: string){
        setState((current)=>({...current, experience: exp }))
    }

    function setEducation(education: string){
        setState((current)=>({...current, education }))
    }

    // function setForm(job: JobResponse){
    //     setState((current) => ({
    //         ...current,
    //         title: job.title,
    //         description: job.description,
    //         skills: job.requirements.skills.join(', '),
    //         experience: job.requirements.minimum_experience,
    //         education: job.requirements.education,
    //         status: job.status,

    //     }))
    // }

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

    async function createJob(data: JobCreateRequest): Promise<boolean> {
        setState((current) => ({ ...current, viewState: 'busy', viewMessage: '' }))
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
