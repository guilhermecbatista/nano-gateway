import { Elysia } from 'elysia'

import { rateLimiterPlugin } from '@/http/plugins/rate-limiter'
import { forwardDynamicRoute } from '@/http/routes/api/forward-dynamic'

export const apiRoutes = new Elysia({ prefix: '/api' })
  .use(rateLimiterPlugin)
  .use(forwardDynamicRoute)
