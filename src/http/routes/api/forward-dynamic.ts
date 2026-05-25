import { Elysia } from 'elysia'
import { z } from 'zod'

export const forwardDynamicRoute = new Elysia().all(
  '/*',
  ({ set }) => {
    set.status = 502

    return { error: 'Bad Gateway' }
  },
  {
    detail: {
      tags: ['Proxy'],
      summary: 'Dynamic proxy',
      description:
        'Catch-all route that forwards traffic to internal services.',
    },
    response: {
      502: z.object({
        error: z.string(),
      }),
    },
  }
)
