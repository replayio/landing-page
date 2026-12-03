'use server'

import { cookies } from 'next/headers'
import { accessToken, cookieName, isPrivatePageSlug, passwordMatches } from './private-pages'

export type UnlockState = { error?: string }

/** Checks the password for the page named by the form's `page` field and sets its access cookie. */
export async function unlockPrivatePage(
  _prev: UnlockState,
  formData: FormData
): Promise<UnlockState> {
  const slug = String(formData.get('page') ?? '')
  const given = String(formData.get('password') ?? '').trim()
  if (!isPrivatePageSlug(slug) || !given || !passwordMatches(slug, given)) {
    return { error: 'That password is not right. Try again.' }
  }
  const jar = await cookies()
  jar.set({
    name: cookieName(slug),
    value: accessToken(slug),
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: `/${slug}`,
    maxAge: 60 * 60 * 24 * 30
  })
  return {}
}
