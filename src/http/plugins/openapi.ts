import openapi from '@elysia/openapi'
import { z } from 'zod'

export const openapiPlugin = openapi({
  mapJsonSchema: {
    zod: z.toJSONSchema,
  },
  documentation: {
    info: {
      title: 'Nano Gateway API',
      version: '1.0.0',
      description:
        'High-performance edge routing and management API. Handles dynamic traffic proxying, rate limiting, and edge security.',
      contact: {
        name: 'Guilherme Batista',
        email: 'guilhermebatista.dev@gmail.com',
      },
      license: {
        name: 'MIT',
      },
    },
    servers: [
      {
        url: 'http://localhost:3333',
        description: 'Development Server',
      },
    ],
  },
})
