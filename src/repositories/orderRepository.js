import { randomUUID } from 'node:crypto'

export class InMemoryOrderRepository {
  constructor() {
    this.orders = new Map()
  }

  createOrder({ pizzaType, amount }) {
    const id = randomUUID()
    const order = {
      id,
      pizzaType,
      amount,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    this.orders.set(id, order)
    return order
  }

  getOrderById(id) {
    return this.orders.get(id) ?? null
  }

  markAsReady(id) {
    const order = this.orders.get(id)
    if (!order) return null
    const updated = { ...order, status: 'ready' }
    this.orders.set(id, updated)
    return updated
  }

  markAsStale(id) {
    const order = this.orders.get(id)
    if (!order) return null
    const updated = { ...order, status: 'stale' }
    this.orders.set(id, updated)
    return updated
  }

  getAllOrders() {
    return Array.from(this.orders.values())
  }
}
