import { createFileRoute } from '@tanstack/react-router'
import { createHonoRpcClient } from '#/lib/hono-client'

export const Route = createFileRoute('/demo/hono-rpc')({
  loader: async () => {
    const client = await createHonoRpcClient()
    const res = await client.hello.$get()
    if (!res.ok) {
      throw new Error(`API error: ${res.status}`)
    }
    return res.json()
  },
  component: HonoRpcDemo,
})

function HonoRpcDemo() {
  const data = Route.useLoaderData()

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <section className="island-shell rounded-2xl p-6">
        <p className="island-kicker mb-2">Hono RPC · loader (SSR)</p>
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
          初回レスポンスでは loader が SSR 済み。このページへクライアント遷移すると
          同じ RPC がブラウザから <code>/api/hello</code> に向けられます。
        </p>
      </section>
    </main>
  )
}
