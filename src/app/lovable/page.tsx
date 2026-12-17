import {
  PrivatePage,
  privatePageMetadata,
  privatePageViewport
} from '~/components/private/PrivatePage'
import { Story } from './components/Story'
import '../openai/openai.css'
import './lovable.css'

export const dynamic = 'force-dynamic'
export const metadata = privatePageMetadata(
  'lovable',
  'Lovable ships fast. Replay QA catches what it misses.'
)
export const viewport = privatePageViewport

export default function LovablePage() {
  return (
    <PrivatePage slug="lovable">
      <Story />
    </PrivatePage>
  )
}
