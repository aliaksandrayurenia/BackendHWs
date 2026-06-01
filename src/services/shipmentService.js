import { getWarehouse } from '../warehouses/warehouses.js'

export class ShipmentService {
  constructor({ repository, strategies = [] }) {
    this.repository = repository
    this.strategies = strategies
  }

  registerShipment({ targetWarehouse, ingredients }) {
    const warehouse = getWarehouse(targetWarehouse)
    if (!warehouse) {
      return {
        success: false,
        reason: `Unknown warehouse: ${targetWarehouse}`,
      }
    }

    const shipment = { targetWarehouse, ingredients }

    for (const strategy of this.strategies) {
      const result = strategy.validate(shipment, warehouse)
      if (!result.valid) {
        return { success: false, reason: result.reason }
      }
    }

    const created = this.repository.createShipment(shipment)
    return { success: true, shipment: created }
  }
}
