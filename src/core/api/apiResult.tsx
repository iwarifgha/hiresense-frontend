export type ApiResult<T> =
  | { ok_status: true; data: T }
  | { ok_status: false; message: string }


//   export type Failure = { ok: false; message: string }
// export type Success<T> = { ok: true; data: T }
// export type ApiResult<T> = Success<T> | Failure

// export function isFailure<T>(result: ApiResult<T>): result is Failure {
//   return !result.ok
// }