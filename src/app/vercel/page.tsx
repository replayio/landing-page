import {
  PrivatePage,
  privatePageMetadata,
  privatePageViewport
} from '~/components/private/PrivatePage'
import { ComingSoon } from '~/components/private/ComingSoon'

// Private pitch page for Vercel: password in VERCEL_PAGE_PASSWORD, never indexed.
export const dynamic = 'force-dynamic'
export const metadata = privatePageMetadata('vercel')
export const viewport = privatePageViewport

export default function Page() {
  return (
    <PrivatePage slug="vercel">
      <ComingSoon company="Vercel" />
    </PrivatePage>
  )
}
