import api from "../core/api/httpClient"
import type { Candidate, CreateCandidateRequest, Resume } from "../models/candidate_model"

 

export const candidateService = {
    
  async getCandidates(
    skip = 0,
    limit = 20,
  ): Promise<Candidate[]> {
    const response = await api.get<Candidate[]>('/candidates/', {
      params: { skip, limit },
    })

    return response.data
  },

  async getCandidate(candidateId: string): Promise<Candidate> {
    const response = await api.get<Candidate>(
      `/candidates/${candidateId}`,
    )

    return response.data
  },

  async createCandidate(
    data: CreateCandidateRequest,
  ): Promise<Candidate> {
    const response = await api.post<Candidate>(
      '/candidates/',
      data,
    )

    return response.data
  },

  async uploadResume(
    candidateId: string,
    file: File,
  ): Promise<Resume> {
    const formData = new FormData()
    formData.append('file', file)

    const response = await api.post<Resume>(
      `/candidates/${candidateId}/resumes`,
      formData,
    )

    return response.data
  },
}