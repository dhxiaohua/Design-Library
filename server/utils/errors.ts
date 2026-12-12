/** 统一的应用错误：携带稳定错误码与 HTTP 状态码，供错误处理器输出 */
export class AppError extends Error {
  readonly code: string
  readonly statusCode: number

  constructor(code: string, message: string, statusCode = 400) {
    super(message)
    this.name = 'AppError'
    this.code = code
    this.statusCode = statusCode
  }
}

export function badRequest(code: string, message: string): AppError {
  return new AppError(code, message, 400)
}

export function notFound(message: string): AppError {
  return new AppError('NOT_FOUND', message, 404)
}
