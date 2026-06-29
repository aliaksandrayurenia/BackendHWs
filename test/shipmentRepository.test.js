import { describe, it, expect, beforeEach } from 'vitest'
import { InMemoryShipmentRepository } from '../src/repositories/shipmentRepository.js'

describe('InMemoryShipmentRepository', () => {
  let repo

  beforeEach(() => {
    repo = new InMemoryShipmentRepository()
  })

  it('createShipment assigns id and stores the record', () => {
    const created = repo.createShipment({
      targetWarehouse: 'main',
      ingredients: [{ id: 'flour', units: 100 }],
    })

    expect(created.id).toBeTruthy()
    expect(created.targetWarehouse).toBe('main')
    expect(created.createdAt).toBeTruthy()
  })

  it('getShipmentById returns the stored shipment', () => {
    const created = repo.createShipment({
      targetWarehouse: 'main',
      ingredients: [{ id: 'flour', units: 50 }],
    })

    const found = repo.getShipmentById(created.id)
    expect(found).toEqual(created)
  })

  it('getShipmentById returns null for missing id', () => {
    expect(repo.getShipmentById('nope')).toBeNull()
  })

  it('getAllShipments returns every stored shipment', () => {
    repo.createShipment({ targetWarehouse: 'main', ingredients: [] })
    repo.createShipment({ targetWarehouse: 'north', ingredients: [] })

    expect(repo.getAllShipments()).toHaveLength(2)
  })

  it('deleteShipment removes the record and returns true', () => {
    const created = repo.createShipment({
      targetWarehouse: 'main',
      ingredients: [{ id: 'flour', units: 50 }],
    })

    expect(repo.deleteShipment(created.id)).toBe(true)
    expect(repo.getShipmentById(created.id)).toBeNull()
    expect(repo.getAllShipments()).toHaveLength(0)
  })

  it('deleteShipment returns false for missing id', () => {
    expect(repo.deleteShipment('nope')).toBe(false)
  })
})
