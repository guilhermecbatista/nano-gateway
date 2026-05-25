import { Elysia } from 'elysia'

import { logger } from '@/lib/logger'

export const loggerPlugin = new Elysia({
  name: 'plugin.logger',
})
  .onBeforeHandle(({ request }) => {
    const { method, url } = request
    logger.info({ method, url }, 'Incoming request')
  })
  .onAfterHandle(({ request, set }) => {
    const { method, url } = request
    logger.info({ method, url, status: set.status }, 'Request processed')
  })
  .onError(({ request, error, code }) => {
    const { method, url } = request
    logger.error(
      { method, url, error: error.message, code },
      'Request failed'
    )
  })
