import { Elysia } from 'elysia'

import { AppError } from '@/http/plugins/error-handler'

const rateLimitCache = new Map<string, { count: number; resetAt: number }>()

const MAX_REQUESTS = 100
const WINDOW_MS = 60 * 1000

export const rateLimiterPlugin = new Elysia({
  name: 'plugin.rate-limiter',
}).onBeforeHandle(({ request, server }) => {
  const ip = server?.requestIP(request)?.address || 'unknown_ip'
  const now = Date.now()

  const record = rateLimitCache.get(ip)

  if (!record) {
    rateLimitCache.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return
  }

  if (now > record.resetAt) {
    rateLimitCache.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return
  }

  if (record.count >= MAX_REQUESTS) {
    throw new AppError('Too many requests. Please slow down.', 429)
  }

  record.count += 1
  rateLimitCache.set(ip, record)
})
