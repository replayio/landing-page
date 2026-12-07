'use client'

import dynamic from 'next/dynamic'
/** A journey recording under public/openai/recordings, and the moment in it that matters. */
export type Recording = {
  slug: string
  /** `[start, end]` in ms. Omitted: play the whole journey. */
  window?: readonly [number, number]
  /** A phone-sized recording: shown narrower so the player is not a page tall. */
  portrait?: boolean
  /** A rendered frame from the recording, shown as the card thumbnail. */
  frame?: string
  frameAlt?: string
}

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
