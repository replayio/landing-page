'use client'

import { useActionState } from 'react'
import { useRouter } from 'next/navigation'
import { Lock } from 'lucide-react'
import { unlock, type UnlockState } from '../actions'

export function PasswordGate({ configured }: { configured: boolean }) {
  const router = useRouter()
  const [state, action, pending] = useActionState<UnlockState, FormData>(unlock, {})

  // The action sets the cookie; a refresh re-renders the server page with the story.
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#FCFCFC] px-4 pb-24 pt-[140px]">
      <form
        action={async (fd) => {
          await action(fd)
          router.refresh()
        }}
        className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-[0_18px_48px_rgba(15,23,42,0.08)]"
      >
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-accent/10 text-accent">
          <Lock className="h-5 w-5" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Private</p>
        <h1 className="mt-1 text-2xl font-bold text-gray-900">Replay QA for Codex</h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          This page was prepared for OpenAI. Enter the password you were given to open it.
        </p>
        <label htmlFor="openai-password" className="mt-6 block text-sm font-medium text-gray-900">
          Password
        </label>
        <input
          id="openai-password"
          name="password"
          type="password"
          autoComplete="current-password"
          autoFocus
          required
          className="mt-2 block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-gray-900 shadow-sm focus:border-accent focus:ring-accent"
        />
        {!configured && (
          <p role="alert" className="mt-2 text-sm text-amber-700">
            No password is configured. Set OPENAI_PAGE_PASSWORD in the environment.
          </p>
        )}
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
