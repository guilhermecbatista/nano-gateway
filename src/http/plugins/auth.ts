import { Elysia } from 'elysia'

import { env } from '@/env'
import { AppError } from '@/http/plugins/error-handler'
import { logger } from '@/lib/logger'

export const authPlugin = new Elysia({
  name: 'plugin.management-auth',
}).onBeforeHandle(({ request }) => {
  logger.debug('Authenticating request...')
  const authHeader = request.headers.get('Authorization')
...
  if (!authHeader?.startsWith('Bearer ')) {
    throw new AppError('Missing or malformed authorization header', 401)
  }

  const token = authHeader.split(' ')[1]

  if (token !== env.GATEWAY_TOKEN) {
    throw new AppError('Unauthorized access to management plane', 401)
  }
})
