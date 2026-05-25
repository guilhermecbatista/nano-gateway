import { Elysia } from 'elysia'

import { env } from '@/env'
import { logger } from '@/lib/logger'

import { corsPlugin } from './plugins/cors'
import { errorHandlerPlugin } from './plugins/error-handler'
import { loggerPlugin } from './plugins/logger'
import { openapiPlugin } from './plugins/openapi'
import { apiRoutes } from './routes/api'
import { internalRoutes } from './routes/internal'
import { publicRoutes } from './routes/public'

export const app = new Elysia()
  .use(loggerPlugin)
  .use(corsPlugin)
  .use(openapiPlugin)
  .use(errorHandlerPlugin)
  .use(internalRoutes)
  .use(apiRoutes)
  .use(publicRoutes)

app.listen({
  hostname: '0.0.0.0',
  port: env.PORT,
})

logger.info(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
)
