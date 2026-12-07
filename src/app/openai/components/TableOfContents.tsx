'use client'

import { useEffect, useState } from 'react'
import clsx from 'clsx'

const ITEMS: Array<{ id: string; label: string; group?: boolean }> = [
  { id: 'premise', label: 'The premise' },
  { id: 'how-it-works', label: 'How Replay works' },
  { id: 'showcase', label: 'OpenAI showcase', group: true },
  { id: 'showcase-apps', label: 'The apps' },
  { id: 'findings', label: 'What Replay QA found' },
  { id: 'layout-shift', label: 'One bug, start to finish' },
  { id: 'wall', label: 'The observability wall' },
  { id: 'root-cause', label: 'Through the wall' },
  { id: 'more-findings', label: 'More findings' },
  { id: 'integration', label: 'Codex integration', group: true },
  { id: 'capabilities', label: 'What Codex gets' }
]

/**
 * A floating table of contents on the right edge. Minimized it is a column of ticks, one per
 * section, with the current one highlighted; hover or keyboard focus expands it to the labels.
 * Hidden below lg and until the reader scrolls past the hero.
 */
export function TableOfContents() {
  const [active, setActive] = useState<string | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const ids = ITEMS.map((i) => i.id)
    const update = () => {
      const marker = window.innerHeight * 0.35
      let current: string | null = null
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= marker) current = id
      }
      setActive(current)
      setShown(window.scrollY > 300)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <nav
      aria-label="On this page"
      className={clsx(
        'oa-toc group fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 lg:block',
        shown ? 'opacity-100' : 'pointer-events-none opacity-0'
      )}
    >
      <ol className="oa-toc-panel rounded-2xl border border-gray-200 bg-white/95 py-2 shadow-[0_12px_32px_rgba(15,23,42,0.12)] backdrop-blur">
        {ITEMS.map((item) => {
          const on = item.id === active
          return (
            <li key={item.id} className={clsx(item.group && 'mt-1 border-t border-gray-100 pt-1')}>
              <a
                href={`#${item.id}`}
                aria-current={on ? 'location' : undefined}
                className="flex items-center gap-3 px-3 py-1.5 text-sm outline-none focus-visible:bg-gray-50"
              >
                <span
                  aria-hidden
                  className={clsx(
                    'oa-toc-tick h-0.5 flex-none rounded-full transition-all duration-300',
                    on ? 'w-5 bg-accent' : 'w-3 bg-gray-300 group-hover:bg-gray-400'
                  )}
                />
                <span
                  className={clsx(
                    'oa-toc-label whitespace-nowrap',
                    on ? 'font-semibold text-gray-900' : 'text-gray-600',
                    item.group && 'text-[11px] font-semibold uppercase tracking-wider text-gray-500'
                  )}
                >
                  {item.label}
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
