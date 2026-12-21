/** Known statuses. Extend with any other values your API supports. */

import type { RequestStatus } from "../core/const/types";

/** Free-form key/value map (the `additionalProp1: {}` shape). */
// export type Requirements = Record<string, unknown>;

export interface Requirements {
    skills: string[]
    minimum_experience: number
    education: string
}

export interface JobCreateRequest {
    title: string;
    description: string;
    requirements: Requirements;
    status: RequestStatus;
}

export interface JobResponse {
    id: string;          // UUID
    title: string;
    description: string;
    requirements: Requirements;
    status: RequestStatus;      // typed as string in your sample; narrow to RequestStatus if the backend guarantees it
    created_by: string;  // UUID of the creator
    created_at: string;  // ISO 8601 timestamp, e.g. "2026-11-25T13:01:51.064Z"
    job_url: string;
    public_link_token: string;
}

export interface JobMatchResponse {
  id: string;
  candidate_id: string;
  job_id: string;
  match_score: number;
  matching_skills: string[];
  missing_requirements: string[];
  ai_analysis: Record<string, unknown>;
  review_status: string;
  created_at: string;
}

export interface UpdateJobRequest {
    title?: string
    description?: string
    requirements?: Requirements
    status?: string
}