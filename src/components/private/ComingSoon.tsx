import { Container } from '~/components/Container'

/** The unlocked view of a private page whose story is still being written. */
export function ComingSoon() {
  return (
    <main className="bg-[#FCFCFC]">
      <Container className="pb-24 pt-[140px] text-center lg:pb-32 lg:pt-[170px]">
        <p className="mx-auto max-w-xl text-pretty text-lg leading-relaxed text-gray-700">
          This page is being prepared. Check back soon.
        </p>
      </Container>
    </main>
  )
}
