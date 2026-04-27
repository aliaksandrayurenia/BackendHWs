import { randomUUID } from 'node:crypto'

export class InMemoryShipmentRepository {
  constructor() {
    this.shipments = new Map()
  }

  createShipment(data) {
    const id = randomUUID()
    const shipment = { id, createdAt: new Date().toISOString(), ...data }
    this.shipments.set(id, shipment)
    return shipment
  }

  getShipmentById(id) {
    return this.shipments.get(id) ?? null
  }

  getAllShipments() {
    return Array.from(this.shipments.values())
  }

  deleteShipment(id) {
    return this.shipments.delete(id)
  }
}
