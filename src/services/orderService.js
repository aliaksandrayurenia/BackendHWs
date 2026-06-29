import { scheduleStaleOrderCheck } from '../jobs/staleOrderJob.js'

export class OrderService {
  constructor({ repository, staleOrderQueue = null }) {
    this.repository = repository
    this.staleOrderQueue = staleOrderQueue
  }

  async receiveOrder({ pizzaType, amount }) {
    const order = this.repository.createOrder({ pizzaType, amount })
    if (this.staleOrderQueue) {
      await scheduleStaleOrderCheck(this.staleOrderQueue, order.id)
    }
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
