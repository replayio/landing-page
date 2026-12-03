import { createHash, timingSafeEqual } from 'node:crypto'

// /openai is a private pitch page for OpenAI. The password lives only in OPENAI_PAGE_PASSWORD
// (Vercel env, or .env.local for `next dev`); this repository is public, so there is no fallback.
export const OPENAI_COOKIE = 'openai-access'
const COOKIE_SALT = 'openai-story-v1'

export const openaiPassword = () => process.env.OPENAI_PAGE_PASSWORD ?? ''
export const isConfigured = () => openaiPassword().length > 0

/** The cookie value that proves the password was entered: a hash, so the password itself never travels. */
export const accessToken = (password = openaiPassword()) =>
  createHash('sha256').update(`${password}|${COOKIE_SALT}`).digest('hex')

export const isValidToken = (token: string | undefined) => {
  if (!token || !isConfigured()) return false
  const expected = Buffer.from(accessToken())
  const given = Buffer.from(token)
  return given.length === expected.length && timingSafeEqual(given, expected)
}

export const passwordMatches = (given: string) => {
  if (!isConfigured()) return false
  const a = Buffer.from(given)
  const b = Buffer.from(openaiPassword())
  return a.length === b.length && timingSafeEqual(a, b)
}
