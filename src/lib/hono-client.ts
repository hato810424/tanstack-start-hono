import { hc } from 'hono/client'
import type { AppType } from '#/server/hono-app'

export type HonoRpcClient = ReturnType<typeof hc<AppType>>

export async function createHonoRpcClient(): Promise<HonoRpcClient> {
  if (typeof window === 'undefined') {
    const { honoApp } = await import('#/server/hono-app')
    return hc<AppType>('http://ssr.invalid/api', {
      fetch: (input, init) => honoApp.fetch(new Request(input, init)),
    })
  }
  return hc<AppType>(`${window.location.origin}/api`)
}
