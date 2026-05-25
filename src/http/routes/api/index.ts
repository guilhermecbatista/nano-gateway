import { Elysia } from 'elysia'

import { forwardDynamicRoute } from '@/http/routes/api/forward-dynamic'

export const apiRoutes = new Elysia({ prefix: '/api' }).use(forwardDynamicRoute)
