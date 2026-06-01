import { z } from 'zod'

export const pizzaMadeBodySchema = z.object({
  pizzaType: z.string().min(1),
  amount: z.number().int().positive(),
})

export const orderParamsSchema = z.object({
  orderId: z.string().uuid(),
})

export const orderResponseSchema = z.object({
  id: z.string().uuid(),
  pizzaType: z.string(),
  amount: z.number().int(),
  status: z.enum(['pending', 'ready']),
  createdAt: z.string(),
})

export const receivePizzasMadeContract = {
  method: 'POST',
  path: '/orders',
  requestBodySchema: pizzaMadeBodySchema,
  responseBodySchema: orderResponseSchema,
}

export const markOrderReadyContract = {
  method: 'PUT',
  path: '/orders/:orderId/ready',
  paramsSchema: orderParamsSchema,
  responseBodySchema: orderResponseSchema,
}
