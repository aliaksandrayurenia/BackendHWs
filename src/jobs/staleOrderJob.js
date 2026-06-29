import { Queue, Worker } from 'bullmq'

const connection = { host: 'localhost', port: 6379 }

const QUEUE_NAME = 'stale-orders'
const TWO_HOURS_MS = 2 * 60 * 60 * 1000

export function startStaleOrderWorker(repository) {
  const queue = new Queue(QUEUE_NAME, { connection })

  const worker = new Worker(
    QUEUE_NAME,
    async (job) => {
      const { orderId } = job.data
      const order = repository.getOrderById(orderId)
      if (order && order.status !== 'ready') {
        repository.markAsStale(orderId)
      }
    },
    { connection }
  )

  return { queue, worker }
}

export async function scheduleStaleOrderCheck(queue, orderId) {
  await queue.add(
    'check-stale',
    { orderId },
    { delay: TWO_HOURS_MS }
  )
}
