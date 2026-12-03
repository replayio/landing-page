import { Container } from '~/components/Container'

/** The unlocked view of a private page whose story is still being written. */
export function ComingSoon({ company }: { company: string }) {
  return (
    <main className="bg-[#FCFCFC]">
      <Container className="pb-24 pt-[140px] text-center lg:pb-32 lg:pt-[170px]">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent/5 px-3 py-1 text-sm text-slate-700">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Prepared for {company}
        </span>
        <h1 className="text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 sm:text-6xl">
          Replay + {company}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-gray-700">
          This page is being prepared. Check back soon.
        </p>
      </Container>
    </main>
  )
}
