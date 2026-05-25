import { Elysia } from 'elysia'
import { z } from 'zod'

import { env } from '@/env'

export const getHealthRoute = new Elysia().get(
  '/health',
  ({ set }) => {
    set.status = 200

    return {
      status: 'operational',
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    }
  },
  {
    detail: {
      tags: ['Public'],
      summary: 'Health check',
      description: 'Verifies if the edge gateway is running and operational.',
    },
    response: {
      200: z.object({
        status: z.string(),
        environment: z.string(),

        timestamp: z.iso.datetime(),
      }),
    },
  }
)
