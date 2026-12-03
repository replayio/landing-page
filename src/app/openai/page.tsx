import {
  PrivatePage,
  privatePageMetadata,
  privatePageViewport
} from '~/components/private/PrivatePage'
import { Story } from './components/Story'
import './openai.css'

// Private pitch page for OpenAI: password in OPENAI_PAGE_PASSWORD, never indexed, no sitemap entry.
export const dynamic = 'force-dynamic'
export const metadata = privatePageMetadata('openai', 'Replay QA gives Codex eyes on the runtime')
export const viewport = privatePageViewport

export default function OpenAIPage() {
  return (
    <PrivatePage slug="openai">
      <Story />
    </PrivatePage>
  )
}
