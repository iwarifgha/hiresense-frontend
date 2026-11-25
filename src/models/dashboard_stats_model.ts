export interface DashboardStats {
    total_jobs: number
    open_jobs: number
    closed_jobs: number
    total_candidates: number
    total_applications: number
    pending_applications: number
    reviewing_applications: number
    shortlisted_applications: number
    rejected_applications: number
    hired_applications: number
    average_match_score: number
  }
  
  export interface RecentApplication {
    id: string
    job_id: string
    job_title: string
    candidate_id: string
    candidate_name: string
    candidate_email: string
    match_score: number
    review_status: string
    created_at: string
  }
  
  export interface DashboardResponse {
    stats: DashboardStats
    recent_applications: RecentApplication[]
  }