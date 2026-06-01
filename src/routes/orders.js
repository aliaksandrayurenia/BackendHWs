import {
  receivePizzasMadeContract,
  markOrderReadyContract,
} from '../contracts/pizzaOrderContract.js'

export default async function ordersRoute(app) {
  app.post(receivePizzasMadeContract.path, async (request, reply) => {
    const result = receivePizzasMadeContract.requestBodySchema.safeParse(request.body)

    if (!result.success) {
      return reply.status(400).send({ error: result.error.flatten() })
    }

    const outcome = app.orderService.receiveOrder(result.data)
    return reply.status(201).send({ order: outcome.order })
  })

  app.put(markOrderReadyContract.path, async (request, reply) => {
    const paramsResult = markOrderReadyContract.paramsSchema.safeParse(request.params)

    if (!paramsResult.success) {
      return reply.status(400).send({ error: paramsResult.error.flatten() })
    }

    const outcome = app.orderService.markOrderReady(paramsResult.data.orderId)

    if (!outcome.success) {
      return reply.status(404).send({ error: outcome.reason })
    }

    return reply.status(200).send({ order: outcome.order })
  })
}
