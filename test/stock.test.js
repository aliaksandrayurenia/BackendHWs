import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { buildApp } from '../src/app.js'
import { ShipmentService } from '../src/services/shipmentService.js'
import { InMemoryShipmentRepository } from '../src/repositories/shipmentRepository.js'

const testService = new ShipmentService({
  repository: new InMemoryShipmentRepository(),
  strategies: [],
})
const app = buildApp({ shipmentService: testService })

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
      payload: {
        targetWarehouse: 'main',
        ingredients: [{ id: 'flour', units: 50 }],
      },
    })
    expect(res.statusCode).toBe(200)
    expect(res.json().shipment).toMatchObject({
      targetWarehouse: 'main',
      ingredients: [{ id: 'flour', units: 50 }],
    })
  })
})
