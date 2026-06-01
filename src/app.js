import Fastify from 'fastify'
import healthRoute from './routes/health.js'
import stockRoute from './routes/stock.js'
import ordersRoute from './routes/orders.js'
import { ShipmentService } from './services/shipmentService.js'
import { WorkingHoursStrategy } from './services/strategies/workingHoursStrategy.js'
import { InMemoryShipmentRepository } from './repositories/shipmentRepository.js'
import { OrderService } from './services/orderService.js'
import { InMemoryOrderRepository } from './repositories/orderRepository.js'

export function buildApp({ shipmentService, orderService } = {}) {
  const app = Fastify()

  const service =
    shipmentService ??
    new ShipmentService({
      repository: new InMemoryShipmentRepository(),
      strategies: [new WorkingHoursStrategy()],
    })

  const orders =
    orderService ??
    new OrderService({
      repository: new InMemoryOrderRepository(),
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
