import { z } from 'zod'

const shipmentSchema = z.object({
  ingredient: z.string().min(1),
  quantity:   z.number().positive(),
  unit:       z.string().min(1),
})

export default async function stockRoute(app) {
  app.post('/stock', async (request, reply) => {
    const result = shipmentSchema.safeParse(request.body)

    if (!result.success) {
      return reply.status(400).send({ error: result.error.flatten() })
    }

    return reply.status(200).send({ received: result.data })
  })
}