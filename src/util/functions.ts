import axios from "axios"
import type { ApiResult } from "../core/api/apiResult"

export function toFailure(error: unknown): ApiResult<never> {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail
    if (typeof detail === 'string') {
      return { ok_status: false, message: detail }
    }
  }

  return { ok_status: false, message: 'Something went wrong. Please try again.' }
}

export function formatDate(date: string) {
    return new Intl.DateTimeFormat('en', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(date))
  }