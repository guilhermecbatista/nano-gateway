import { Elysia } from 'elysia'

import { getHealthRoute } from '@/http/routes/public/get-health'

export const publicRoutes = new Elysia({ prefix: '/public' }).use(
  getHealthRoute
)
