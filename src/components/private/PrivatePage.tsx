import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import type { ReactNode } from 'react'
import { Header } from '~/components/layout/header'
import { Footer } from '~/components/Footer'
import { PRIVATE_PAGES, cookieName, isValidToken, type PrivatePageSlug } from '~/lib/private-pages'
import { PrivateGate } from './PrivateGate'

/** Metadata every private page shares: a "Replay + {company}" title, never indexed. */
export const privatePageMetadata = (slug: PrivatePageSlug, title?: string): Metadata => ({
  title: title ?? `Replay + ${PRIVATE_PAGES[slug].company}`,
  description: `Prepared for ${PRIVATE_PAGES[slug].company}.`,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } }
})

export const privatePageViewport: Viewport = { themeColor: '#FFF' }

/** Renders the gate until the page's access cookie checks out, then the content. */
export async function PrivatePage({
  slug,
  children
}: {
  slug: PrivatePageSlug
  children: ReactNode
}) {
  const jar = await cookies()
  const unlocked = isValidToken(slug, jar.get(cookieName(slug))?.value)
  return (
    <>
      <Header />
      {unlocked ? children : <PrivateGate slug={slug} company={PRIVATE_PAGES[slug].company} />}
      <Footer />
    </>
  )
}
