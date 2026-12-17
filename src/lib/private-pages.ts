import { createHash, timingSafeEqual } from 'node:crypto'

/**
 * Password-protected pitch pages, one per company, each with its own password in a Vercel
 * environment variable. This repository is public, so no password ever lives in source.
 */
export const PRIVATE_PAGES = {
  openai: { company: 'OpenAI', env: 'OPENAI_PAGE_PASSWORD' },
  anthropic: { company: 'Anthropic', env: 'ANTHROPIC_PAGE_PASSWORD' },
  cloudflare: { company: 'Cloudflare', env: 'CLOUDFLARE_PAGE_PASSWORD' },
  netlify: { company: 'Netlify', env: 'NETLIFY_PAGE_PASSWORD' },
  vercel: { company: 'Vercel', env: 'VERCEL_PAGE_PASSWORD' },
  replit: { company: 'Replit', env: 'REPLIT_PAGE_PASSWORD' },
  lovable: { company: 'Lovable', env: 'LOVABLE_PAGE_PASSWORD' }
} as const

export type PrivatePageSlug = keyof typeof PRIVATE_PAGES

export const isPrivatePageSlug = (slug: string): slug is PrivatePageSlug => slug in PRIVATE_PAGES

/** The pathnames these pages live at, for the proxy's case-folding redirect. */
export const PRIVATE_PAGE_PATHS = Object.keys(PRIVATE_PAGES).map((slug) => `/${slug}`)

const COOKIE_SALT = 'private-page-v1'

export const cookieName = (slug: PrivatePageSlug) => `${slug}-access`

const password = (slug: PrivatePageSlug) => process.env[PRIVATE_PAGES[slug].env] ?? ''

/** The cookie value that proves the password was entered: a hash, so the password itself never travels. */
export const accessToken = (slug: PrivatePageSlug) =>
  createHash('sha256')
    .update(`${slug}|${password(slug)}|${COOKIE_SALT}`)
    .digest('hex')

const sameString = (a: string, b: string) => {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

export const isValidToken = (slug: PrivatePageSlug, token: string | undefined) =>
  Boolean(token) && password(slug).length > 0 && sameString(token as string, accessToken(slug))

export const passwordMatches = (slug: PrivatePageSlug, given: string) =>
  password(slug).length > 0 && sameString(given, password(slug))
