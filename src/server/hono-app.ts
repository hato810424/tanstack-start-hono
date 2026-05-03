import { Hono } from 'hono'

export const honoApp = new Hono()
  .basePath('/api')
  .get('/hello', (c) =>
    c.json({
      message: 'Hello from Hono RPC',
      time: new Date().toISOString(),
    }),
  )

export type AppType = typeof honoApp
