import type { ApiResult } from "../core/api/apiResult"
import api from "../core/api/httpClient"
import type {
  JobCreateRequest,
  JobMatchResponse,
  JobResponse,
  UpdateJobRequest,
} from "../models/job_models"




export const jobService = {

  async getJobs(skip = 0, limit = 20): Promise<ApiResult<JobResponse[]>> {
    const response = await api.get<JobResponse[]>('/jobs/', {
      params: { skip, limit },
    })

    return { ok_status: true, data: response.data }

  },

  async testgetJobs(skip = 0, limit = 20): Promise<JobResponse[]> {
    const response = await api.get<JobResponse[]>('/jobs/', {
      params: { skip, limit },
    })

    return response.data
  },

  async getJob(jobId: string): Promise<ApiResult<JobResponse>> {
    const response = await api.get<JobResponse>(`/jobs/${jobId}`)

    return { ok_status: true, data: response.data }
  },

  async getPublicJob(publicLinkToken: string): Promise<JobResponse> {
    const response = await api.get<JobResponse>(
      `/jobs/public/${encodeURIComponent(publicLinkToken)}`,
    )
    return response.data
  },

  async applyToPublicJob(
    publicLinkToken: string,
    fullName: string,
    email: string,
    file: File,
  ): Promise<JobMatchResponse> {
    const formData = new FormData()
    formData.append('full_name', fullName)
    formData.append('email', email)
    formData.append('file', file)

    const response = await api.post<JobMatchResponse>(
      `/jobs/public/${encodeURIComponent(publicLinkToken)}/apply`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } },
    )
    return response.data
  },

  async createJob(data: JobCreateRequest): Promise<ApiResult<JobResponse>> {
    const response = await api.post<JobResponse>('/jobs/', data)

    return { ok_status: true, data: response.data }
  },

  async updateJob(
    jobId: string,
    data: UpdateJobRequest,
  ): Promise<ApiResult<JobResponse>> {
    const response = await api.patch<JobResponse>(
      `/jobs/${jobId}`,
      data,
    )

    return { ok_status: true, data: response.data }
  },

  async closeJob(jobId: string): Promise<ApiResult<JobResponse>> {
    const response = await api.patch<JobResponse>(
      `/jobs/${jobId}/close`,
    )

    return { ok_status: true, data: response.data }
  },
}