'use client'

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'

export type Quote = { text: string; who: string; role: string }

const INTERVAL = 6000

/** One quote at a time, cross-fading to the next on a loop. Dots jump to a quote; hover pauses. */
export function QuoteGallery({ quotes }: { quotes: Quote[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      inView.current = true
      return
    }
    const io = new IntersectionObserver(([e]) => (inView.current = e.isIntersecting), {
      threshold: 0.3
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (paused || quotes.length < 2) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const t = window.setInterval(() => {
      if (inView.current) setActive((i) => (i + 1) % quotes.length)
    }, INTERVAL)
    return () => window.clearInterval(t)
  }, [paused, quotes.length])

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="rounded-2xl border border-gray-200 bg-white p-6 text-center sm:p-8"
    >
      <div className="relative grid">
        {quotes.map((q, i) => (
          <figure
            key={q.who}
            aria-hidden={i !== active}
            className={clsx(
              'col-start-1 row-start-1 transition-opacity duration-700 ease-out',
              i === active ? 'opacity-100' : 'pointer-events-none opacity-0'
            )}
          >
            <blockquote className="mx-auto max-w-3xl text-balance text-lg leading-relaxed text-gray-900 sm:text-xl">
              “{q.text}”
            </blockquote>
            <figcaption className="mt-4 text-sm text-gray-500">
              <span className="font-semibold text-gray-800">{q.who}</span>, {q.role}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Quotes">
        {quotes.map((q, i) => (
          <button
            key={q.who}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Quote from ${q.who}`}
            onClick={() => setActive(i)}
            className={clsx(
              'h-1.5 rounded-full transition-all duration-300',
              i === active ? 'w-6 bg-gray-900' : 'w-1.5 bg-gray-300 hover:bg-gray-400'
            )}
          />
        ))}
      </div>
    </div>
  )
}
