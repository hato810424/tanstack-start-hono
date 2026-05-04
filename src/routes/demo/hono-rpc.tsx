import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { createHonoRpcClient } from '#/lib/hono-client'

const helloRpcQueryKey = ['hono-rpc', 'hello'] as const

async function fetchHelloRpc() {
  const client = await createHonoRpcClient()
  const res = await client.api.hello.$get()
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`)
  }
  return res.json()
}

export const Route = createFileRoute('/demo/hono-rpc')({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData({
      queryKey: helloRpcQueryKey,
      queryFn: fetchHelloRpc,
    })
  },
  component: HonoRpcDemo,
})

function HonoRpcDemo() {
  const { data } = useQuery({
    queryKey: helloRpcQueryKey,
    queryFn: fetchHelloRpc,
    // SSR で hydrate 済みのため初回はネットワーク不要。再訪・戻る時もしばらくキャッシュを使う
    staleTime: 30_000,
  })

  if (!data) {
    return null
  }

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <section className="island-shell rounded-2xl p-6">
        <p className="island-kicker mb-2">Hono RPC · TanStack Query (SSR)</p>
        <h1 className="mb-4 text-2xl font-bold text-[var(--sea-ink)]">
          {data.message}
        </h1>
        <p className="text-sm text-[var(--sea-ink-soft)]">
          サーバー時刻（ISO）:{' '}
          <code className="rounded bg-[var(--link-bg-hover)] px-1.5 py-0.5">
            {data.time}
          </code>
        </p>
        <p className="mt-4 text-sm text-[var(--sea-ink-soft)]">
          loader で <code>ensureQueryData</code> し、
          <code>@tanstack/react-router-ssr-query</code> が QueryClient を
          dehydrate / hydrate。クライアント遷移後も同じ queryKey
          でキャッシュが効きます。
        </p>
      </section>
    </main>
  )
}
