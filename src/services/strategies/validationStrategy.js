export class ValidationStrategy {
  validate(shipment, warehouse) {
    throw new Error('validate() must be implemented by subclass')
  }
}
