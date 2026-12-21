import api from "../core/api/httpClient"
import type { Application, ApplicationReviewUpdate } from "../models/application_models"

 

export const applicationService = {
  // Get applications belonging to a job
  async getJobApplications(
    jobId: string,
    params?: {
      skip?: number
      limit?: number
      review_status?: string
      min_score?: number
      q?: string
    }
  ): Promise<Application[]> {
    const response = await api.get(
        `/applications/${jobId}/jobs`,
      { params }
    )
    //   `/jobs/${jobId}/applications`,

    // /api/v1/applications/{job_id}/jobs

    return response.data
  },

  // Get one application
  async getApplication(
    applicationId: string
  ): Promise<Application> {
    const response = await api.get(
      `/applications/${applicationId}`
    )

    return response.data
  },

  // Update application review status
  async updateReviewStatus(
    applicationId: string,
    data: ApplicationReviewUpdate
  ): Promise<Application> {
    const response = await api.patch(
      `/applications/${applicationId}/review`,
      data
    )

    return response.data
  },
}