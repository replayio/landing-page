import {
  PrivatePage,
  privatePageMetadata,
  privatePageViewport
} from '~/components/private/PrivatePage'
import { ComingSoon } from '~/components/private/ComingSoon'

// Private pitch page for Replit: password in REPLIT_PAGE_PASSWORD, never indexed.
export const dynamic = 'force-dynamic'
export const metadata = privatePageMetadata('replit')
export const viewport = privatePageViewport

export default function Page() {
  return (
    <PrivatePage slug="replit">
      <ComingSoon company="Replit" />
    </PrivatePage>
  )
}
