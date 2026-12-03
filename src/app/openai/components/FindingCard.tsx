import Image from 'next/image'
import { ArrowUpRight, Check, Circle } from 'lucide-react'
import clsx from 'clsx'
import type { Finding } from '../data'
import { Replay } from './Replay'

const SEVERITY = {
  high: 'bg-red-50 text-red-700 border-red-200',
  medium: 'bg-amber-50 text-amber-800 border-amber-200',
  low: 'bg-gray-100 text-gray-700 border-gray-200'
}

export function FindingCard({ finding, index }: { finding: Finding; index: number }) {
  const rec = finding.recordingAsset
  return (
    <article
      id={finding.id}
      className="oa-finding overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <div
        className={clsx('grid gap-0', rec ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]' : '')}
      >
        <div className="min-w-0 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-gray-400">{String(index + 1).padStart(2, '0')}</span>
            <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 font-medium text-gray-700">
              {finding.app}
            </span>
            <span
              className={clsx(
                'rounded-full border px-2 py-0.5 font-medium capitalize',
                SEVERITY[finding.severity]
              )}
            >
              {finding.severity}
            </span>
            <span
              className={clsx(
                'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-medium',
                finding.status === 'fixed'
                  ? 'border-green-200 bg-green-50 text-green-700'
                  : 'border-gray-200 bg-white text-gray-600'
              )}
            >
              {finding.status === 'fixed' ? (
                <Check className="h-3 w-3" />
              ) : (
                <Circle className="h-2.5 w-2.5" />
              )}
              {finding.status === 'fixed' ? 'Fixed' : 'Open'}
            </span>
          </div>
          <h3 className="mt-4 text-2xl font-bold leading-tight text-gray-900">
            {finding.workflow}
          </h3>

          <dl className="mt-6 space-y-5">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                What Codex verified
              </dt>
              <dd className="mt-1.5 leading-relaxed text-gray-700">{finding.codex}</dd>
            </div>
            <div className="rounded-r-xl border-l-4 border-accent bg-accent/5 py-3 pl-4 pr-3">
              <dt className="text-xs font-semibold uppercase tracking-wider text-accent">
                What the recording added
              </dt>
              <dd className="mt-1.5 leading-relaxed text-gray-800">{finding.recording}</dd>
              {finding.measure && (
                <dd className="mt-3">
                  <span className="oa-measure">{finding.measure}</span>
                </dd>
              )}
            </div>
          </dl>

          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
            <span>Journey: {finding.journey}</span>
            <a
              href={finding.report}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-gray-900 hover:text-accent"
            >
              Bug report on qa.replay.io <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </p>
        </div>

        {rec && (
          <div className="min-w-0 border-t border-gray-200 bg-[#f7f7f8] p-4 sm:p-6 lg:border-l lg:border-t-0">
            <div className={clsx(rec.portrait && 'mx-auto max-w-[360px]')}>
              <Replay recording={rec} title={`${finding.app}: ${finding.workflow}`} />
            </div>
            {rec.frame && (
              <figure className="mt-4 flex items-start gap-4">
                <Image
                  src={rec.frame}
                  alt={rec.frameAlt ?? ''}
                  width={rec.slug === 'levelup-mobile-nav' ? 90 : 220}
                  height={rec.slug === 'levelup-mobile-nav' ? 195 : 124}
                  className="flex-none rounded-lg border border-gray-200 bg-white object-cover"
                />
                <figcaption className="text-xs leading-relaxed text-gray-500">
                  Frame from the same recording, rendered from the DOM Replay captured. The player
                  opens at the moment the finding describes. Scrub back to see the whole journey.
                </figcaption>
              </figure>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
