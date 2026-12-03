'use client'

import { useActionState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock } from 'lucide-react'
import { unlockPrivatePage, type UnlockState } from '~/lib/private-pages-actions'

/** The password screen for a private pitch page, titled "Replay + {company}". */
export function PrivateGate({ slug, company }: { slug: string; company: string }) {
  const router = useRouter()
  const [state, action, pending] = useActionState<UnlockState, FormData>(unlockPrivatePage, {})

  // The action sets the cookie; a refresh re-renders the server page with the content.
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#FCFCFC] px-4 pb-24 pt-[140px]">
      <form
        action={async (fd) => {
          await action(fd)
          router.refresh()
        }}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-[0_18px_48px_rgba(15,23,42,0.08)]"
      >
        <input type="hidden" name="page" value={slug} />
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
          <Lock className="h-5 w-5" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Private</p>
        <h1 className="mt-1 text-2xl font-bold text-gray-900">Replay + {company}</h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          This page was prepared for {company}. Enter the password you were given to open it.
        </p>
        <label
          htmlFor={`${slug}-password`}
          className="mt-6 block text-sm font-medium text-gray-900"
        >
          Password
        </label>
        <input
          id={`${slug}-password`}
          name="password"
          type="password"
          autoComplete="current-password"
          autoFocus
          required
          className="mt-2 block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 shadow-sm focus:border-accent focus:ring-accent"
        />
        {state?.error && (
          <p role="alert" className="mt-2 text-sm text-red-600">
            {state.error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:opacity-60"
        >
          {pending ? 'Checking…' : 'Open the page'}
        </button>
      </form>
    </main>
  )
}
