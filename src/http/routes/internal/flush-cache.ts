import { Elysia } from 'elysia'
import { z } from 'zod'

export const flushCacheRoute = new Elysia().post(
  '/cache/flush',
  ({ set }) => {
    set.status = 200

    return { success: true }
  },
  {
    detail: {
      tags: ['System'],
      summary: 'Flush cache',
      description: 'Clears the internal routing and response cache.',
    },
    response: {
      200: z.object({
        success: z.boolean(),
      }),
    },
  }
)
