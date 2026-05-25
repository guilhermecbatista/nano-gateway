import { Elysia } from 'elysia'

import { authPlugin } from '@/http/plugins/auth'
import { flushCacheRoute } from '@/http/routes/internal/flush-cache'
import { getMetricsRoute } from '@/http/routes/internal/get-metrics'

export const internalRoutes = new Elysia()
  .use(authPlugin)
  .use(getMetricsRoute)
  .use(flushCacheRoute)
