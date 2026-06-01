export class OrderService {
  constructor({ repository }) {
    this.repository = repository
  }

  receiveOrder({ pizzaType, amount }) {
    const order = this.repository.createOrder({ pizzaType, amount })
    return { success: true, order }
  }

  markOrderReady(orderId) {
    const order = this.repository.markAsReady(orderId)
    if (!order) {
      return { success: false, reason: `Order not found: ${orderId}` }
    }
    return { success: true, order }
  }
}
