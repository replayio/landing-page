/**
 * Forwards replay.io/rootcauser to the Rootcauser worker on Fly. The worker owns the base path, so
 * the path and query pass through unchanged; the bearer stays server-side.
 */
const UPSTREAM_ORIGIN = 'https://replay-tl-worker.fly.dev'
const TOKEN = process.env.ROOTCAUSER_WORKER_TOKEN

export const dynamic = 'force-dynamic'
export const maxDuration = 300

// Ends the exchange before the platform does, so a hung worker gets our 503 rather than a 504.
const UPSTREAM_TIMEOUT_MS = (maxDuration - 5) * 1000

/** Browser headers the worker reads. Cookies, Authorization and Vercel's own stay here. */
const REQUEST_HEADERS = ['accept', 'content-type', 'if-none-match', 'origin', 'prefer'] as const

/** Worker headers the browser gets. Never Set-Cookie: it would stop the CDN caching assets. */
const RESPONSE_HEADERS = [
  'cache-control',
  'cdn-cache-control',
  'content-security-policy',
  'content-type',
  'etag',
  'preference-applied',
  'referrer-policy',
  'retry-after',
  'x-content-type-options',
  'x-frame-options',
  'x-threadline-ui',
  'x-worker-booting'
] as const

// Codes the UI's failure mapping reads (next-js-demo1 threadline/packages/http/request-failure.ts).
const MISCONFIGURED = {
  status: 500,
  body: { error: 'Rootcauser forwarding is not configured', code: 'proxy-misconfigured' },
  headers: { 'Cache-Control': 'no-store' }
}
const UNAVAILABLE = {
  status: 503,
  body: { error: 'The Rootcauser worker is unreachable', code: 'worker-unavailable' },
  headers: { 'Cache-Control': 'no-store', 'Retry-After': '5' }
}

type Failure = typeof MISCONFIGURED | typeof UNAVAILABLE

// Node's fetch requires `duplex` for a streamed body; TypeScript's RequestInit predates it.
type StreamingRequestInit = RequestInit & { duplex: 'half' }

function pick(from: Headers, names: readonly string[]): Headers {
  const picked = new Headers()
  for (const name of names) {
    const value = from.get(name)
    if (value !== null) picked.set(name, value)
  }
  return picked
}

const answer = ({ status, body, headers }: Failure) => Response.json(body, { status, headers })

async function forward(request: Request): Promise<Response> {
  if (!TOKEN) return answer(MISCONFIGURED)

  const { pathname, search } = new URL(request.url)
  const headers = pick(request.headers, REQUEST_HEADERS)
  headers.set('Authorization', `Bearer ${TOKEN}`)
  const init: StreamingRequestInit = {
    method: request.method,
    headers,
    body: request.body,
    duplex: 'half',
    redirect: 'manual',
    cache: 'no-store',
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)
  }

  let upstream: Response
  try {
    upstream = await fetch(new URL(pathname + search, UPSTREAM_ORIGIN), init)
  } catch (error) {
    console.error('Rootcauser worker unreachable:', error)
    return answer(UNAVAILABLE)
  }
  return new Response(upstream.body, {
    status: upstream.status,
    headers: pick(upstream.headers, RESPONSE_HEADERS)
  })
}

export const GET = forward
export const HEAD = forward
export const POST = forward
