'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { ArrowUpRight, Bug as BugIcon, X } from 'lucide-react'
import { Button } from '~/components/Button'
import type { Recording } from '../data'
import { Replay } from './Replay'
import { Reveal } from './Reveal'
// The bug gallery's card and modal styles (src/app/bugs), so these read the same as /bugs.
import '~/app/bugs/bugs.css'

export type BugCardData = {
  id: string
  title: string
  /** The bug report's severity, when the report is linked. */
  severity?: 'critical' | 'high' | 'medium' | 'low'
  category: string
  /** The one-paragraph summary the card shows. */
  why: string
  project: string
  discovered?: string
  thumbnail?: string
  thumbnailAlt?: string
  /** The journey recording, played in the modal. */
  recording?: Recording
  /** What the other checks established, shown above the finding. */
  codex?: string
  finding?: string
  actual?: string
  expected?: string
  /** The full report on qa.replay.io. Missing while the project is not yet shared. */
  report?: string
}

const severityClass = (severity: string) =>
  severity === 'critical' || severity === 'high'
    ? 'border-accent/30 bg-accent/5 text-accent'
    : 'border-amber-200 bg-amber-50 text-amber-700'

function Meta({ bug }: { bug: BugCardData }) {
  return (
    <span className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
      {bug.severity && (
        <span
          className={clsx(
            'rounded-full border px-2 py-0.5 capitalize',
            severityClass(bug.severity)
          )}
        >
          {bug.severity}
        </span>
      )}
      <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-gray-700">
        {bug.category}
      </span>
    </span>
  )
}

/** A bug card as on /bugs. It links to the full report; a plain click opens the modal instead. */
function Card({ bug, onOpen }: { bug: BugCardData; onOpen: () => void }) {
  const Tag = bug.report ? 'a' : 'button'
  return (
    <Tag
      {...(bug.report
        ? { href: bug.report, target: '_blank', rel: 'noreferrer' }
        : { type: 'button' })}
      onClick={(e: React.MouseEvent) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        onOpen()
      }}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white text-left transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg focus-visible:border-accent focus-visible:outline-none"
    >
      <span className="relative block aspect-[16/10] w-full overflow-hidden border-b border-gray-200 bg-gray-50">
        {bug.thumbnail ? (
          <Image
            src={bug.thumbnail}
            alt=""
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <span className="flex h-full items-center justify-center text-gray-300">
            <BugIcon className="h-10 w-10" />
          </span>
        )}
      </span>
      <span className="flex flex-1 flex-col gap-2 p-5">
        <Meta bug={bug} />
        <span className="font-semibold leading-snug text-gray-900 group-hover:text-accent">
          {bug.title}
        </span>
        <span className="line-clamp-3 text-sm leading-relaxed text-gray-600">{bug.why}</span>
        <span className="mt-auto pt-1 text-xs text-gray-500">{bug.project}</span>
      </span>
    </Tag>
  )
}

/** The bug's summary, recording and finding over the page, with a link to the full report. */
function Modal({ bug, onClose }: { bug: BugCardData | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (bug && !dialog.open) {
      dialog.showModal()
      dialog.scrollTop = 0
    } else if (!bug && dialog.open) {
      dialog.close()
    }
  }, [bug])

  // Replayed focus events pull keyboard focus into the replay frame, which would swallow Escape.
  useEffect(() => {
    const onBlur = () =>
      window.setTimeout(() => {
        if (dialogRef.current?.open && document.activeElement?.closest('.bug-replay'))
          closeRef.current?.focus({ preventScroll: true })
      })
    window.addEventListener('blur', onBlur)
    return () => window.removeEventListener('blur', onBlur)
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="oa-bug-modal-title"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
      className="bug-modal"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={() => dialogRef.current?.close()}
        aria-label="Close"
        className="sticky top-3 z-10 float-right mr-3 mt-3 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-900 transition hover:border-accent hover:text-accent"
      >
        <X className="h-4 w-4" />
      </button>
      {bug && (
        <div className="px-5 pb-8 pt-7 sm:px-9">
          <header className="border-b border-gray-200 pb-6">
            <Meta bug={bug} />
            <h2
              id="oa-bug-modal-title"
              className="mt-3 text-balance text-2xl font-bold leading-tight text-gray-900"
            >
              {bug.title}
            </h2>
            <p className="mt-3 leading-relaxed text-gray-600">{bug.why}</p>
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
              <span>{bug.project}</span>
              {bug.discovered && (
                <>
                  <span aria-hidden>·</span>
                  <span>Found {bug.discovered}</span>
                </>
              )}
            </p>
          </header>

          {bug.recording ? (
            <section className="mt-7">
              <h3 className="text-sm font-bold text-gray-900">Session replay</h3>
              <div
                className={clsx(
                  'bug-replay mt-3',
                  bug.recording.portrait && 'mx-auto max-w-[360px]'
                )}
              >
                <Replay key={bug.id} recording={bug.recording} title={bug.title} />
              </div>
            </section>
          ) : (
            bug.thumbnail && (
              <section className="mt-7">
                <h3 className="text-sm font-bold text-gray-900">Screenshot</h3>
                <Image
                  src={bug.thumbnail}
                  alt={bug.thumbnailAlt ?? ''}
                  width={1440}
                  height={900}
                  className="mt-3 block h-auto w-full rounded-xl border border-gray-200"
                />
              </section>
            )
          )}

          {bug.codex && (
            <div className="mt-7 rounded-xl border border-gray-200 bg-gray-50 px-5 py-4">
              <p className="text-sm font-bold text-gray-900">What Codex verified</p>
              <p className="bug-prose mt-1">{bug.codex}</p>
            </div>
          )}

          {bug.finding && (
            <div className="mt-5 rounded-r-xl border-l-4 border-accent bg-accent/5 px-5 py-4">
              <p className="text-sm font-bold text-gray-900">What the recording showed</p>
              <p className="bug-prose mt-1">{bug.finding}</p>
            </div>
          )}

          {(bug.actual || bug.expected) && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-red-200 bg-red-50/50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-red-700">Actual</p>
                <p className="bug-prose mt-2">{bug.actual}</p>
              </div>
              <div className="rounded-xl border border-green-200 bg-green-50/50 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                  Expected
                </p>
                <p className="bug-prose mt-2">{bug.expected}</p>
              </div>
            </div>
          )}

          <div className="mt-8 text-center">
            {bug.report ? (
              <Button href={bug.report} target="_blank" size="sm">
                View full report on qa.replay.io <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Button>
            ) : (
              <p className="text-sm text-gray-500">
                The full report lives in a Replay QA project that is not shared yet.
              </p>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

/** A grid of bug cards, as on /bugs; clicking one opens it in a modal. */
export function OpenAIBugCards({ bugs }: { bugs: BugCardData[] }) {
  const [open, setOpen] = useState<BugCardData | null>(null)
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bugs.map((bug, i) => (
          <Reveal key={bug.id} delay={Math.min(i, 5) * 70}>
            <Card bug={bug} onOpen={() => setOpen(bug)} />
          </Reveal>
        ))}
      </div>
      <Modal bug={open} onClose={() => setOpen(null)} />
    </>
  )
}
