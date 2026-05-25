import { Elysia } from 'elysia'

import { env } from '@/env'
import { AppError } from '@/http/plugins/error-handler'
import { logger } from '@/lib/logger'

export const forwardDynamicRoute = new Elysia().all(
  '/*',
  async ({ request, params }) => {
    try {
      const routePath = params['*'] || ''
      const url = new URL(request.url)

      const targetUrl = `${env.UPSTREAM_URL}/api/${routePath}${url.search}`

      const headers = new Headers(request.headers)
      headers.delete('host')

      const response = await fetch(targetUrl, {
        method: request.method,
        headers,
        body: request.body,
        duplex: 'half',
      })

      return new Response(response.body, {
        status: response.status,
        headers: response.headers,
      })
    } catch (error) {
      logger.error({ error }, 'Proxy error')
      throw new AppError('Failed to route request to upstream server', 502)
    }
  },
  {
    detail: {
      tags: ['Proxy'],
      summary: 'Dynamic proxy',
      description:
        'Catch-all route that forwards traffic to internal services transparently.',
    },
  }
)
