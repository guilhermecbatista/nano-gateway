import { cors } from '@elysiajs/cors'

import { env } from '@/env'

export const corsPlugin = cors({
  origin:
    env.NODE_ENV === 'development'
      ? ['http://localhost:3000', 'http://localhost:1420']
      : env.ALLOWED_ORIGINS,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization'],
})
