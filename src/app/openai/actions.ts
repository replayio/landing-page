'use server'

import { cookies } from 'next/headers'
import { OPENAI_COOKIE, accessToken, passwordMatches } from './auth'

export type UnlockState = { error?: string }

export async function unlock(_prev: UnlockState, formData: FormData): Promise<UnlockState> {
  const password = String(formData.get('password') ?? '').trim()
  if (!password || !passwordMatches(password)) {
    return { error: 'That password is not right. Try again.' }
  }
  const jar = await cookies()
  jar.set({
    name: OPENAI_COOKIE,
    value: accessToken(),
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/openai',
    maxAge: 60 * 60 * 24 * 30
  })
  return {}
}
