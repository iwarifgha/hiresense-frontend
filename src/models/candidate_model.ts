export interface Candidate {
    id: string
    full_name: string
    email: string
    phone: string | null
    summary: string | null
    years_of_experience: number | null
    skills: string[] | null
    education: string[] | null
    certifications: string[] | null
    created_at: string
  }
  
  export interface CreateCandidateRequest {
    full_name: string
    email: string
    phone?: string
    summary?: string
    years_of_experience?: number
    skills?: string[]
    education?: string[]
    certifications?: string[]
  }
  
  export interface Resume {
    id: string
    candidate_id: string
    file_url: string
    extraction_status: string
    ai_extraction_status: string
    uploaded_at: string
  }