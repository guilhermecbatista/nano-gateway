import { describe, expect, it } from 'bun:test'

import { env } from '@/env'
import { app } from '@/http/server'

describe('Internal: Management Routes', () => {
  describe('Authentication', () => {
    it('should return 401 if token is missing', async () => {
      const response = await app.handle(new Request('http://localhost/metrics'))

      expect(response.status).toBe(401)
    })

    it('should return 401 if token is invalid', async () => {
      const response = await app.handle(
        new Request('http://localhost/metrics', {
          headers: {
            Authorization: 'Bearer invalid-token',
          },
        })
      )

      expect(response.status).toBe(401)
    })
  })

  describe('GET /metrics', () => {
    it('should return 200 and metrics when authenticated', async () => {
      const response = await app.handle(
        new Request('http://localhost/metrics', {
          headers: {
            Authorization: `Bearer ${env.GATEWAY_TOKEN}`,
          },
        })
      )

      expect(response.status).toBe(200)
      const body = await response.json()
      expect(body).toHaveProperty('activeConnections')
    })
  })

  describe('POST /cache/flush', () => {
    it('should return 200 and success status when authenticated', async () => {
      const response = await app.handle(
        new Request('http://localhost/cache/flush', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.GATEWAY_TOKEN}`,
          },
        })
      )

      expect(response.status).toBe(200)
      const body = await response.json()
      expect(body).toEqual({ success: true })
    })
  })
})
