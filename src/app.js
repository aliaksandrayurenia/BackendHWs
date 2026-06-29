import Fastify from 'fastify'
import healthRoute from './routes/health.js'
import stockRoute from './routes/stock.js'
import ordersRoute from './routes/orders.js'
import { ShipmentService } from './services/shipmentService.js'
import { WorkingHoursStrategy } from './services/strategies/workingHoursStrategy.js'
import { InMemoryShipmentRepository } from './repositories/shipmentRepository.js'
import { OrderService } from './services/orderService.js'
import { InMemoryOrderRepository } from './repositories/orderRepository.js'
import { startExpirationJob } from './jobs/expirationJob.js'
import { startStaleOrderWorker } from './jobs/staleOrderJob.js'

export function buildApp({ shipmentService, orderService } = {}) {
  const app = Fastify()

  const shipmentRepo = new InMemoryShipmentRepository()
  const orderRepo = new InMemoryOrderRepository()

  const { queue: staleOrderQueue } = startStaleOrderWorker(orderRepo)
  startExpirationJob(shipmentRepo)

  const service =
    shipmentService ??
    new ShipmentService({
      repository: shipmentRepo,
      strategies: [new WorkingHoursStrategy()],
    })

  const orders =
    orderService ??
    new OrderService({
      repository: orderRepo,
      staleOrderQueue,
    })

  app.decorate('shipmentService', service)
  app.decorate('orderService', orders)

  app.register(healthRoute)
  app.register(stockRoute)
  app.register(ordersRoute)

  return app
}

const app = buildApp()
export default app
