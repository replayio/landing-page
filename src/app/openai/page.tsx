import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { Header } from '~/components/layout/header'
import { Footer } from '~/components/Footer'
import { OPENAI_COOKIE, isConfigured, isValidToken } from './auth'
import { PasswordGate } from './components/PasswordGate'
import { Story } from './components/Story'
import './openai.css'

// Private pitch page: never indexed, never cached, no markdown twin or sitemap entry.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Replay QA gives Codex eyes on the runtime',
  description: 'The recording behind every preview check. Prepared for OpenAI.',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } }
}

export const viewport: Viewport = {
  themeColor: '#FFF'
}

export default async function OpenAIPage() {
  const jar = await cookies()
  const unlocked = isValidToken(jar.get(OPENAI_COOKIE)?.value)
  return (
    <>
      <Header />
      {unlocked ? <Story /> : <PasswordGate configured={isConfigured()} />}
      <Footer />
    </>
  )
}
