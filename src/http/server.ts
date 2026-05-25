import { Elysia } from 'elysia'

import { env } from '@/env'

import { corsPlugin } from './plugins/cors'

const app = new Elysia().use(corsPlugin).listen({
  hostname: 'localhost',
  port: env.PORT,
})

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
)
