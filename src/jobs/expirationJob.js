import { Queue, Worker } from 'bullmq'

const connection = { host: 'localhost', port: 6379 }

const QUEUE_NAME = 'shipment-expiration'
const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000

export function startExpirationJob(repository) {
  const queue = new Queue(QUEUE_NAME, { connection })

  queue.add(
    'expire-shipments',
    {},
    {
      repeat: { pattern: '0 0 * * *' },
    }
  )

  const worker = new Worker(
    QUEUE_NAME,
    async () => {
      const now = Date.now()
      const shipments = repository.getAllShipments()
      for (const shipment of shipments) {
        if (now - new Date(shipment.createdAt).getTime() > ONE_WEEK_MS) {
          repository.deleteShipment(shipment.id)
        }
      }
    },
    { connection }
  )

  return { queue, worker }
}
