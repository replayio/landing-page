'use client'

import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'

const ROWS: [left: string, right: string][] = [
  ['Logs', 'Which statement ran'],
  ['Metrics', 'What every value was'],
  ['Network traces', 'What caused what'],
  ['Screen recordings', 'Why the handler never fired']
]

/**
 * The observability wall. When it scrolls into view, each row builds in order: the left item
 * first, then its counterpart on the right. The wall itself is always visible, with its stripes
 * drifting so it reads as a barrier. Reduced-motion users see the finished state at once.
 */
export function ObservabilityWall() {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0) // half-steps: 1 = first left, 2 = first right, ...

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const total = ROWS.length * 2
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let timer: number | undefined
    if (reduce || typeof IntersectionObserver === 'undefined') {
      // Deferred so the first render stays pure; reduced-motion users get the finished state at once.
      timer = window.setTimeout(() => setShown(total), 0)
      return () => window.clearTimeout(timer)
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        let n = 0
        const tick = () => {
          n += 1
          setShown(n)
          if (n < total) timer = window.setTimeout(tick, n % 2 ? 260 : 420)
        }
        timer = window.setTimeout(tick, 350)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (timer) window.clearTimeout(timer)
    }
  }, [])

  return (
    <div ref={ref} className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
      <ul className="grid gap-2">
        {ROWS.map(([left], i) => (
          <li
            key={left}
            className={clsx(
              'oa-wall-item rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700',
              shown >= i * 2 + 1 && 'is-in'
            )}
          >
            {left}
          </li>
        ))}
      </ul>
      <div aria-hidden className="oa-wall hidden w-3 rounded-full sm:block" />
      <ul className="grid gap-2">
        {ROWS.map(([, right], i) => (
          <li
            key={right}
            className={clsx(
              'oa-wall-item oa-wall-blocked rounded-lg border border-dashed border-accent/50 bg-accent/[0.03] px-3 py-2 text-sm text-gray-500',
              shown >= i * 2 + 2 && 'is-in'
            )}
          >
            {right}
          </li>
        ))}
      </ul>
    </div>
  )
}
