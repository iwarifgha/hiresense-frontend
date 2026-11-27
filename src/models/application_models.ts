export type ReviewStatus =
  | 'pending'
  | 'reviewing'
  | 'shortlisted'
  | 'rejected'
  | 'hired'

export interface CandidateSummary {
  id: string
  full_name: string
  email: string
  phone?: string | null
  years_of_experience?: number | null
  skills?: string[] | null
  resume: {
    id: string;
  } | null;
}

export interface Application {
  id: string
  candidate_id: string
  job_id: string
  match_score: number
  matching_skills: string[]
  missing_requirements: string[]
  ai_analysis: Record<string, unknown>
  review_status: ReviewStatus
  created_at: string
  candidate?: CandidateSummary
}

export interface ApplicationReviewUpdate {
  review_status: ReviewStatus
}

export interface MatchAnalysis {
  match_score: number
  matching_skills: string[]
  missing_requirements: string[]
  //   experience_analysis: string
  //   education_analysis: string
  //   strengths: string[]
  //   concerns: string[]
  ai_analysis: Record<string, unknown>
}