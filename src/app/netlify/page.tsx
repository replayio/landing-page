import {
  PrivatePage,
  privatePageMetadata,
  privatePageViewport
} from '~/components/private/PrivatePage'
import { ComingSoon } from '~/components/private/ComingSoon'

// Private pitch page for Netlify: password in NETLIFY_PAGE_PASSWORD, never indexed.
export const dynamic = 'force-dynamic'
export const metadata = privatePageMetadata('netlify')
export const viewport = privatePageViewport

export default function Page() {
  return (
    <PrivatePage slug="netlify">
      <ComingSoon company="Netlify" />
    </PrivatePage>
  )
}
