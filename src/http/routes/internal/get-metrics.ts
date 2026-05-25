import { Elysia } from 'elysia'
import { z } from 'zod'

export const getMetricsRoute = new Elysia().get(
  '/metrics',
  ({ set }) => {
    set.status = 200

    return { activeConnections: 0 }
  },
  {
    detail: {
      tags: ['System'],
      summary: 'Get metrics',
      description: 'Returns real-time gateway performance metrics.',
    },
    response: {
      200: z.object({
        activeConnections: z.number(),
      }),
    },
  }
)
