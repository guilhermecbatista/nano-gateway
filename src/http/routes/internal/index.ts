import { Elysia } from 'elysia'

import { flushCacheRoute } from '@/http/routes/internal/flush-cache'
import { getMetricsRoute } from '@/http/routes/internal/get-metrics'

export const internalRoutes = new Elysia({ prefix: '/' })
  .use(getMetricsRoute)
  .use(flushCacheRoute)
