import {
  PrivatePage,
  privatePageMetadata,
  privatePageViewport
} from '~/components/private/PrivatePage'
import { ComingSoon } from '~/components/private/ComingSoon'

// Private pitch page for Anthropic: password in ANTHROPIC_PAGE_PASSWORD, never indexed.
export const dynamic = 'force-dynamic'
export const metadata = privatePageMetadata('anthropic')
export const viewport = privatePageViewport

export default function Page() {
  return (
    <PrivatePage slug="anthropic">
      <ComingSoon company="Anthropic" />
    </PrivatePage>
  )
}
