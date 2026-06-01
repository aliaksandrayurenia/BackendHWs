export default async function healthRoute(app) {
  app.get('/health', async () => 'OK')
}