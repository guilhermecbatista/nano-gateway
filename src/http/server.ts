import { Elysia } from 'elysia'

import { env } from '@/env'

import { corsPlugin } from './plugins/cors'
import { errorHandlerPlugin } from './plugins/error-handler'
import { openapiPlugin } from './plugins/openapi'
import { apiRoutes } from './routes/api'
import { internalRoutes } from './routes/internal'
import { publicRoutes } from './routes/public'

const app = new Elysia()
  .use(corsPlugin)
  .use(openapiPlugin)
  .use(errorHandlerPlugin)
  .use(internalRoutes)
  .use(apiRoutes)
  .use(publicRoutes)
  .listen({
    hostname: 'localhost',
    port: env.PORT,
  })

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
)
