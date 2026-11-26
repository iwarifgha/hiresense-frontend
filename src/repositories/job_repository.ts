import type { ApiResult } from "../core/api/apiResult"
import type { JobCreateRequest, JobResponse, UpdateJobRequest } from "../models/job_models"
import { jobService } from "../services/job_services"

export const jobRepository = {
    async getJobs(skip = 0, limit = 20): Promise<ApiResult<JobResponse[]>> {
        return jobService.getJobs(skip, limit)
    },

    async getJob(jobId: string): Promise<ApiResult<JobResponse>> {
        return jobService.getJob(jobId)
    },

    async createJob(data: JobCreateRequest): Promise<ApiResult<JobResponse>> {
        return jobService.createJob(data)
    },

    async updateJob(
        jobId: string,
        data: UpdateJobRequest,
    ): Promise<ApiResult<JobResponse>> {
        return jobService.updateJob(jobId, data)
    },

    async closeJob(jobId: string): Promise<ApiResult<JobResponse>> {
        return jobService.closeJob(jobId)
    },
}
