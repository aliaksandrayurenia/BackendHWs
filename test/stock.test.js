import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import app from '../src/app.js'

beforeAll(() => app.ready())
afterAll(() => app.close())

describe('POST /stock', () => {
  it('returns 400 for invalid request', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/stock',
      payload: {},
    })
    expect(res.statusCode).toBe(400)
  })

  it('returns 200 for valid request', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/stock',
      payload: { ingredient: 'flour', quantity: 10, unit: 'kg' },
    })
    expect(res.statusCode).toBe(200)
  })
})