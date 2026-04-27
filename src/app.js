import Fastify from 'fastify'
import healthRoute from './routes/health.js'
import stockRoute from './routes/stock.js'
import { ShipmentService } from './services/shipmentService.js'
import { WorkingHoursStrategy } from './services/strategies/workingHoursStrategy.js'
import { InMemoryShipmentRepository } from './repositories/shipmentRepository.js'

export function buildApp({ shipmentService } = {}) {
  const app = Fastify()

  const service =
    shipmentService ??
    new ShipmentService({
      repository: new InMemoryShipmentRepository(),
      strategies: [new WorkingHoursStrategy()],
    })

  app.decorate('shipmentService', service)

  app.register(healthRoute)
  app.register(stockRoute)

  return app
}

const app = buildApp()
export default app
