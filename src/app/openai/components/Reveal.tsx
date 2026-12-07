'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import clsx from 'clsx'

/**
 * Fades its children up a few pixels the first time they scroll into view. One per section is
 * enough; `delay` (ms) staggers siblings. Reduced-motion users see no movement (openai.css).
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = 'div'
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'section'
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-in')
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('is-in')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag
      // @ts-expect-error the ref type follows the chosen tag
      ref={ref}
      className={clsx('oa-reveal', className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
