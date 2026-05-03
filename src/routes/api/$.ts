import { createFileRoute } from '@tanstack/react-router'
import { honoApp } from '#/server/hono-app'

async function serve({ request }: { request: Request }) {
  return honoApp.fetch(request)
}

export const Route = createFileRoute('/api/$')({
  server: {
    handlers: {
      GET: serve,
      POST: serve,
      PUT: serve,
      PATCH: serve,
      DELETE: serve,
      OPTIONS: serve,
      HEAD: serve,
    },
  },
})
