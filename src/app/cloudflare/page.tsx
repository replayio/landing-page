import {
  PrivatePage,
  privatePageMetadata,
  privatePageViewport
} from '~/components/private/PrivatePage'
import { ComingSoon } from '~/components/private/ComingSoon'

// Private pitch page for Cloudflare: password in CLOUDFLARE_PAGE_PASSWORD, never indexed.
export const dynamic = 'force-dynamic'
export const metadata = privatePageMetadata('cloudflare')
export const viewport = privatePageViewport

export default function Page() {
  return (
    <PrivatePage slug="cloudflare">
      <ComingSoon company="Cloudflare" />
    </PrivatePage>
  )
}
