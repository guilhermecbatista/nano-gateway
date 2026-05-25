import { describe, expect, it } from 'bun:test'

import { app } from '@/http/server'

describe('Public: Health Check', () => {
  it('should return 200 and operational status', async () => {
    const response = await app.handle(
      new Request('http://localhost/public/health')
    )

    expect(response.status).toBe(200)

    const body = await response.json()
    expect(body).toHaveProperty('status', 'operational')
    expect(body).toHaveProperty('environment', 'test')
    expect(body).toHaveProperty('timestamp')
  })
})
