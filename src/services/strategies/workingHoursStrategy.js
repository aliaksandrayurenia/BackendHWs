import { ValidationStrategy } from './validationStrategy.js'

export class WorkingHoursStrategy extends ValidationStrategy {
  constructor(now = () => new Date()) {
    super()
    this.now = now
  }

  validate(_shipment, warehouse) {
    const hour = this.now().getHours()
    const { start, end } = warehouse.workingHours

    if (hour < start || hour >= end) {
      return {
        valid: false,
        reason: `Warehouse ${warehouse.id} is closed (working hours ${start}-${end})`,
      }
    }
    return { valid: true }
  }
}
