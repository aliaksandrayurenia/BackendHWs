import Fastify from 'fastify'
import healthRoute from './routes/health.js'
import stockRoute from './routes/stock.js'

const app = Fastify()

app.register(healthRoute)
app.register(stockRoute)

export default app