import type { ViewState, RequestStatus } from '../../core/const/types'
import type { JobResponse, Requirements } from '../../models/job_models'

export interface JobState {
    viewState: ViewState
    viewMessage: string
    jobs: JobResponse[]
    selectedJob: JobResponse | null
    title: string
    description: string
    // requirements: Requirements
    status: RequestStatus
    skills: string
    experience: string
    education: string
}
