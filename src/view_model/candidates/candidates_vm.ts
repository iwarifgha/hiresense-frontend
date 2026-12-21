import { create } from 'zustand'
import type { Candidate, CreateCandidateRequest } from '../../models/candidate_model'
import { candidateService } from '../../services/candidate_service'

interface CandidatesViewModel {
  candidates: Candidate[]
  loading: boolean
  error: string
  notice: string
  uploadingCandidateId: string | null
  loadCandidates: () => Promise<void>
  createCandidate: (data: CreateCandidateRequest) => Promise<boolean>
  uploadResume: (candidate: Candidate, file: File) => Promise<void>
  clearError: () => void
  clearNotice: () => void
}

export const useCandidatesViewModel = create<CandidatesViewModel>((set, get) => ({
  candidates: [],
  loading: true,
  error: '',
  notice: '',
  uploadingCandidateId: null,

  loadCandidates: async () => {
    set({ loading: true, error: '' })
    try {
      const candidates = await candidateService.getCandidates()
      set({ candidates, loading: false })
    } catch {
      set({
        loading: false,
        error: 'Unable to load candidates. Please try again.',
      })
    }
  },

  createCandidate: async (data) => {
    set({ error: '', notice: '' })
    try {
      await candidateService.createCandidate(data)
      set({ notice: 'Candidate created successfully.' })
      await get().loadCandidates()
      return true
    } catch {
      set({ error: 'Unable to create candidate. Please try again.' })
      return false
    }
  },

  uploadResume: async (candidate, file) => {
    set({ error: '', notice: '' })
    const allowedTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ]
    const extension = file.name.split('.').pop()?.toLowerCase()
    if (
      !['pdf', 'docx'].includes(extension ?? '') ||
      !allowedTypes.includes(file.type)
    ) {
      set({ error: 'Please select a valid PDF or DOCX file.' })
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      set({ error: 'The CV must not exceed 5 MB.' })
      return
    }

    set({ uploadingCandidateId: candidate.id })
    try {
      const resume = await candidateService.uploadResume(candidate.id, file)
      set({
        notice: `CV uploaded. AI extraction status: ${resume.ai_extraction_status}.`,
      })
      await get().loadCandidates()
    } catch {
      set({
        error: `Unable to upload the CV for ${candidate.full_name}. Please try again.`,
      })
    } finally {
      set({ uploadingCandidateId: null })
    }
  },

  clearError: () => set({ error: '' }),
  clearNotice: () => set({ notice: '' }),
}))
