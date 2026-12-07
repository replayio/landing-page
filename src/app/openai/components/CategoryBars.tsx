'use client'

import { useEffect, useRef, useState } from 'react'

/** Horizontal bars that grow to their width, top to bottom, the first time they scroll into view. */
export function CategoryBars({ rows }: { rows: ReadonlyArray<readonly [string, number]> }) {
  const ref = useRef<HTMLUListElement>(null)
  const [on, setOn] = useState(false)
  const max = rows[0]?.[1] ?? 1

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || typeof IntersectionObserver === 'undefined') {
      const t = window.setTimeout(() => setOn(true), 0)
      return () => window.clearTimeout(t)
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setOn(true)
          io.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <ul ref={ref} className="mt-5 grid gap-3">
      {rows.map(([name, n], i) => (
        <li key={name} className="grid grid-cols-[150px_1fr_auto] items-center gap-3 text-sm">
          <span className="text-gray-700">{name}</span>
          <span className="h-2.5 overflow-hidden rounded-full bg-gray-100">
            <span
              className="oa-bar block h-full rounded-full bg-gray-900"
              style={{
                width: on ? `${Math.max(2, (n / max) * 100)}%` : '0%',
                transitionDelay: `${i * 70}ms`
              }}
            />
          </span>
          <span className="w-10 text-right font-semibold tabular-nums text-gray-900">{n}</span>
        </li>
      ))}
    </ul>
  )
}
