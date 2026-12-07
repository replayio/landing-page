'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { OpenAIBugCards, type BugCardData } from './OpenAIBugCards'

export type FindingTab = { title: string; cards: BugCardData[] }

/** The bug cards behind a row of tabs, one per group, with the first group open. */
export function FindingTabs({ tabs }: { tabs: FindingTab[] }) {
  const [active, setActive] = useState(0)
  const current = tabs[active] ?? tabs[0]
  return (
    <div className="mt-10">
      <div role="tablist" aria-label="Finding groups" className="flex flex-wrap gap-2">
        {tabs.map((tab, i) => (
          <button
            key={tab.title}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`finding-tab-${i}`}
            onClick={() => setActive(i)}
            className={clsx(
              'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition',
              i === active
                ? 'border-gray-900 bg-gray-900 text-white'
                : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
            )}
          >
            {tab.title}
            <span
              className={clsx(
                'rounded-full px-1.5 text-xs tabular-nums',
                i === active ? 'bg-white/15 text-white' : 'bg-gray-100 text-gray-500'
              )}
            >
              {tab.cards.length}
            </span>
          </button>
        ))}
      </div>
      <div key={current.title} id={`finding-tab-${active}`} role="tabpanel" className="mt-6">
        <OpenAIBugCards bugs={current.cards} />
      </div>
    </div>
  )
}
