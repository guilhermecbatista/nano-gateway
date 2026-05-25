import { Elysia } from 'elysia'

import { logger } from '@/lib/logger'

export class AppError extends Error {
  public statusCode: number

  constructor(message: string, statusCode: number = 400) {
    super(message)
    this.name = 'AppError'
    this.statusCode = statusCode
  }
}

export const errorHandlerPlugin = new Elysia({
  name: 'plugin.error-handler',
}).onError(({ code, error, set }) => {
  if (
    error instanceof AppError ||
    (error instanceof Error && error.name === 'AppError')
  ) {
    const statusCode = (error as AppError).statusCode || 400
    set.status = statusCode
    return {
      success: false,
      code: 'APP_ERROR',
      message: error.message,
    }
  }

  switch (code) {
    case 'VALIDATION':
      set.status = 400
      return {
        success: false,
        code,
        message: 'Validation failed',
        errors: error.all,
      }
    case 'NOT_FOUND':
      set.status = 404
      return {
        success: false,
        code,
        message: 'Route or resource not found',
      }
    case 'PARSE':
      set.status = 400
      return {
        success: false,
        code,
        message: 'Invalid payload format',
      }
    default: {
      set.status = 500

      const errorName = error instanceof Error ? error.name : 'UnknownError'
      const errorMessage =
        error instanceof Error ? error.message : String(error)

      logger.error({ errorName, errorMessage }, 'Unhandled error')

      return {
        success: false,
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected error occurred',
      }
    }
  }
})
