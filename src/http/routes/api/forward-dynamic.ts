import { Elysia } from 'elysia'

import { env } from '@/env'
import { AppError } from '@/http/plugins/error-handler'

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
        body: ['GET', 'HEAD'].includes(request.method)
          ? undefined
          : await request.blob(),
      })

      const responseBody = await response.text()
      let parsedBody = responseBody

      try {
        parsedBody = JSON.parse(responseBody)
      } catch {}

      return new Response(
        typeof parsedBody === 'string'
          ? parsedBody
          : JSON.stringify(parsedBody),
        {
          status: response.status,
          headers: {
            'Content-Type':
              response.headers.get('content-type') || 'application/json',
          },
        }
      )
    } catch (error) {
      console.error('[Proxy Error]:', error)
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
