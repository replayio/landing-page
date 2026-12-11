/**
 * Forwards replay.io/rootcauser to the Rootcauser worker on Fly. The worker owns the base path, so
 * the path and query pass through unchanged; the bearer stays server-side.
 */
const UPSTREAM_ORIGIN = 'https://replay-tl-worker.fly.dev'
const TOKEN = process.env.ROOTCAUSER_WORKER_TOKEN

export const dynamic = 'force-dynamic'
export const maxDuration = 300

// Ends the exchange before the platform does. Before the response head, a hung worker gets our 503
// rather than a 504; after it, the body is truncated.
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
  'x-worker-booting'
] as const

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

/** Aborts on the client's disconnect or at the timeout. TypeScript 5.4 lacks `AbortSignal.any`. */
function upstreamSignal(client: AbortSignal): AbortSignal {
  const controller = new AbortController()
  const abort = () => controller.abort()
  if (client.aborted) abort()
  client.addEventListener('abort', abort)
  AbortSignal.timeout(UPSTREAM_TIMEOUT_MS).addEventListener('abort', abort)
  return controller.signal
}

async function forward(request: Request): Promise<Response> {
  if (!TOKEN) {
    return Response.json(
      { error: 'Rootcauser forwarding is not configured', code: 'proxy-misconfigured' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  const { pathname, search } = new URL(request.url)
  const headers = pick(request.headers, REQUEST_HEADERS)
  headers.set('Authorization', `Bearer ${TOKEN}`)
  const init: StreamingRequestInit = {
    method: request.method,
    headers,
    body: request.body,
    duplex: 'half',
    redirect: 'manual',
    signal: upstreamSignal(request.signal)
  }

  let upstream: Response
  try {
    upstream = await fetch(new URL(pathname + search, UPSTREAM_ORIGIN), init)
  } catch (error) {
    console.error('Rootcauser worker unreachable:', error)
    // The UI maps this code: next-js-demo1 threadline/packages/http/request-failure.ts
    return Response.json(
      { error: 'The Rootcauser worker is unreachable', code: 'worker-unavailable' },
      { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '5' } }
    )
  }
  return new Response(upstream.body, {
    status: upstream.status,
    headers: pick(upstream.headers, RESPONSE_HEADERS)
  })
}

export const GET = forward
export const HEAD = forward
export const POST = forward
