import { describe, it, expect, beforeEach } from 'vitest'
import { ShipmentService } from '../src/services/shipmentService.js'
import { InMemoryShipmentRepository } from '../src/repositories/shipmentRepository.js'
import { WorkingHoursStrategy } from '../src/services/strategies/workingHoursStrategy.js'

function dateAtHour(hour) {
  const d = new Date('2026-01-01T00:00:00Z')
  d.setHours(hour)
  return d
}

describe('ShipmentService.registerShipment', () => {
  let repository

  beforeEach(() => {
    repository = new InMemoryShipmentRepository()
  })

  it('rejects shipment for unknown warehouse', () => {
    const service = new ShipmentService({ repository, strategies: [] })

    const result = service.registerShipment({
      targetWarehouse: 'mars',
      ingredients: [{ id: 'flour', units: 100 }],
    })

    expect(result.success).toBe(false)
    expect(result.reason).toMatch(/unknown warehouse/i)
    expect(repository.getAllShipments()).toHaveLength(0)
  })

  it('rejects shipment submitted outside working hours (working hours rule)', () => {
    const service = new ShipmentService({
      repository,
      strategies: [new WorkingHoursStrategy(() => dateAtHour(5))],
    })

    const result = service.registerShipment({
      targetWarehouse: 'main',
      ingredients: [{ id: 'flour', units: 100 }],
    })

    expect(result.success).toBe(false)
    expect(result.reason).toMatch(/closed/i)
    expect(repository.getAllShipments()).toHaveLength(0)
  })

  it('accepts shipment submitted during working hours and persists it', () => {
    const service = new ShipmentService({
      repository,
      strategies: [new WorkingHoursStrategy(() => dateAtHour(12))],
    })

    const result = service.registerShipment({
      targetWarehouse: 'main',
      ingredients: [{ id: 'flour', units: 100 }],
    })

    expect(result.success).toBe(true)
    expect(result.shipment).toMatchObject({
      targetWarehouse: 'main',
      ingredients: [{ id: 'flour', units: 100 }],
    })
    expect(result.shipment.id).toBeTruthy()
    expect(repository.getAllShipments()).toHaveLength(1)
  })

  it('rejects boundary case: hour equals end of working hours (exclusive)', () => {
    const service = new ShipmentService({
      repository,
      strategies: [new WorkingHoursStrategy(() => dateAtHour(18))],
    })

    const result = service.registerShipment({
      targetWarehouse: 'main',
      ingredients: [{ id: 'flour', units: 100 }],
    })

    expect(result.success).toBe(false)
  })
})
