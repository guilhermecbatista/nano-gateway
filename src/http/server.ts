import { Elysia } from 'elysia'

import { env } from '@/env'

const app = new Elysia().listen({
  hostname: 'localhost',
  port: env.PORT,
})

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
)
