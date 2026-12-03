'use client'

import dynamic from 'next/dynamic'
import type { Recording } from '../data'

// The player and its styles load only on the client, once a recording nears the viewport.
const Player = dynamic(() => import('~/app/bugs/components/BugReplay').then((m) => m.BugReplay), {
  ssr: false,
  loading: () => <div className="aspect-video w-full animate-pulse rounded-xl bg-gray-100" />
})

/** A Replay QA journey recording, reconstructed from its rrweb events, with the agent's steps as captions. */
export function Replay({ recording, title }: { recording: Recording; title: string }) {
  const base = `/openai/recordings/${recording.slug}`
  const window = recording.window
    ? `#t=${(recording.window[0] / 1000).toFixed(1)},${(recording.window[1] / 1000).toFixed(1)}`
    : ''
  return (
    <div className="oa-replay replay-host">
      <Player
        key={recording.slug}
        url={`${base}/recording.json${window}`}
        captions={`${base}/captions.vtt`}
        title={title}
        markers
      />
    </div>
  )
}
