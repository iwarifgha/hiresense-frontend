import axios from "axios"

export function toFailure(
  error: unknown,
  fallback = 'Something went wrong. Please try again.',
): { ok_status: false; message: string } {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail
    if (typeof detail === 'string') {
      return { ok_status: false, message: detail }
    }
  }

  return { ok_status: false, message: fallback }
}

export function formatDate(date: string) {
    return new Intl.DateTimeFormat('en', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(date))
  }