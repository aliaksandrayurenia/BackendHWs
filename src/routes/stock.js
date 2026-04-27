import { z } from 'zod'

const shipmentSchema = z.object({
  targetWarehouse: z.string().min(1),
  ingredients: z
    .array(
      z.object({
        id: z.string().min(1),
        units: z.number().positive(),
      })
    )
    .min(1),
})

export default async function stockRoute(app) {
  app.post('/stock', async (request, reply) => {
    const result = shipmentSchema.safeParse(request.body)

    if (!result.success) {
      return reply.status(400).send({ error: result.error.flatten() })
    }

    const outcome = app.shipmentService.registerShipment(result.data)

    if (!outcome.success) {
      return reply.status(422).send({ error: outcome.reason })
    }

    return reply.status(200).send({ shipment: outcome.shipment })
  })
}
