import Image from 'next/image'
import { Check } from 'lucide-react'
import { Container } from '~/components/Container'
import { Reveal } from './Reveal'
import { ObservabilityWall } from './ObservabilityWall'
import { CategoryBars } from './CategoryBars'
import { QuoteGallery, type Quote } from './QuoteGallery'
import { StepVideoPlayer, type Step } from '~/app/components/StepVideoPlayer'

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{children}</p>
)

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
    {children}
  </h2>
)

/** The October 29 experiment: 40 apps from app builders, findings reviewed by Astra. */
const EXPERIMENT = {
  apps: 40,
  findings: 926,
  categories: [
    ['Accessibility', 433],
    ['Network performance', 205],
    ['User experience', 81],
    ['SEO', 47],
    ['Glitches', 46],
    ['Testing', 44],
    ['React rendering', 37],
    ['Layout shift', 33]
  ] as const
}

/** The four how-it-works clips, captioned with the time-travel-debugger framing from the deck. */
const HOW_STEPS: Step[] = [
  {
    title: 'Explores',
    body: 'A browser agent maps every journey a user can take, including ones nobody specified.',
    src: '/02-Exploration-v2-Light.mp4',
    mobileSrc: '/02-Exploration-v2-Light_mobile.mp4',
    poster: '/posters/02-Exploration-v2-Light.webp',
    label:
      'Replay QA agents exploring an app, mapping pages and user journeys as a growing web of connections'
  },
  {
    title: 'Tests and records',
    body: 'Runs its own tests in a forked Chromium that records the app’s whole behavior, not a picture of it.',
    src: '/03-Testing-Light.mp4',
    mobileSrc: '/03-Testing-Light_mobile.mp4',
    poster: '/posters/03-Testing-Light.webp',
    label:
      'Parallel agent sessions running user journeys while every DOM mutation, network call, and JavaScript frame is recorded'
  },
  {
    title: 'Unpacks and analyzes',
    body: 'Each recording becomes a database of the execution: every statement, all state, every dependency.',
    src: '/04-Analysis-Light.mp4',
    mobileSrc: '/04-Analysis-Light_mobile.mp4',
    poster: '/posters/04-Analysis-Light.webp',
    label:
      'An agent scrubbing a Replay Recording timeline, flagging a broken button, a slow network call, and a contrast warning'
  },
  {
    title: 'Reports',
    body: 'Writes a bug report with the root cause and its evidence, ready for a coding agent.',
    src: '/05-Reports-Light.mp4',
    mobileSrc: '/05-Reports-Light_mobile.mp4',
    poster: '/posters/05-Reports-Light.webp',
    label:
      'A bug report card assembling itself: video thumbnail, annotated screenshot, severity badge, and root-cause text'
  }
]

const QUOTES: Quote[] = [
  {
    text: 'Of all the technologies I’ve seen this year, Replay QA makes me the most excited. This is a product I would insist on having before writing a single line of code.',
    who: 'Dave Monk',
    role: 'QA engineer, formerly Apple and Microsoft'
  },
  {
    text: 'I didn’t have to block out eight hours of my day and just be clicking through everything to make sure everything works.',
    who: 'Natacha Grey',
    role: 'Swoon.ai'
  },
  {
    text: 'Replay became the foundational back end of an agent in our agent store called QA Guru, which offers agentic QA to our entrepreneurs.',
    who: 'Andres Zubillaga',
    role: 'Founding engineer, Audos'
  }
]

/**
 * The Replay framing from the core deck, folded into the page: why agents need runtime
 * observability, what Replay records and how Replay QA reads it, and the proof so far.
 */
export function Framework() {
  return (
    <>
      {/* The premise and the wall */}
      <section className="border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div>
                <Eyebrow>The premise</Eyebrow>
                <H2>Agents need to see what the app did. Most of them can’t.</H2>
                <p className="mt-5 leading-relaxed text-gray-700">
                  A coding agent is only as good as its context. For building, testing, optimizing
                  and maintaining an app, the context that matters most is what the app did at
                  runtime: which code ran, with what state, in what order.
                </p>
                <p className="mt-4 leading-relaxed text-gray-700">
                  Today an agent gets logs, metrics, network traces and screen recordings. Those
                  stop at the edge of the program. When a button does nothing, they show that it did
                  nothing. To find out why, the agent reads the source and guesses. Once it guesses
                  wrong, the fix goes downhill fast. This is the wall the whole industry is stuck
                  behind, and Replay QA was built to get past it.
                </p>
              </div>
              <figure className="rounded-2xl border border-gray-200 bg-[#f7f7f8] p-6 sm:p-8">
                <figcaption className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  The observability wall
                </figcaption>
                <ObservabilityWall />
                <p className="mt-5 text-sm leading-relaxed text-gray-600">
                  Left of the wall is what an agent usually gets. Right of it is what it needs to
                  fix the bug without guessing. Replay records the right side.
                </p>
              </figure>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* What Replay records, and what Replay QA does with it */}
      <section className="border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="mx-auto max-w-5xl">
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-sm font-bold uppercase tracking-wider text-accent">
                  How Replay works
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl md:text-4xl">
                  A time travel debugger for the web, turned into a QA agent.
                </h2>
                <p className="mt-6 leading-relaxed text-gray-600">
                  Replay has the only production-ready time travel debugger for the web. Replay QA
                  is the drop-in QA built on top of it. Every bug report on this page went through
                  the four steps below.
                </p>
              </div>
              <StepVideoPlayer steps={HOW_STEPS} />
              <div className="mt-10 grid gap-6 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 lg:grid-cols-[1fr_1.3fr] lg:items-center">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    A report has to be exhaustive, accurate and efficient.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">
                    That is the bar, because the report is handed to a coding agent, not a person.
                    An agent that gets the root cause and the evidence behind it can write and land
                    the right fix. An agent that gets a symptom starts guessing.
                  </p>
                </div>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    'Sees the problems users actually hit',
                    'Stops guessing at causes',
                    'Makes fewer mistakes',
                    'Costs less and behaves more predictably',
                    'Hands reviewers stronger evidence',
                    'Writes and lands the right fix'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-gray-800">
                      <Check className="mt-1 h-4 w-4 flex-none text-green-600" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* The same bug, two reports */}
      <section className="border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>The difference, on one bug</Eyebrow>
              <H2>Two QA tools saw the same dead button. Only one could say why.</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                CallVance won a Bolt.new $1M contest. We ran it through Replay QA and other QA
                tools. Both found that Download Data in Settings does nothing. The reports are where
                they part ways.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <figcaption className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
                  <span className="text-sm font-semibold text-gray-900">QA Wolf</span>
                  <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-xs font-medium text-gray-600">
                    Sees the symptom
                  </span>
                </figcaption>
                <Image
                  src="/openai/deck/qawolf-dead-button.webp"
                  alt="QA Wolf report: Download Data produces no export or visible result, with steps to reproduce"
                  width={958}
                  height={752}
                  className="block h-auto w-full"
                />
                <p className="border-t border-gray-200 px-5 py-4 text-sm leading-relaxed text-gray-700">
                  Steps to reproduce, expected, actual. The Network panel is empty after the click.
                  Nothing about what is causing it.
                </p>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-accent/30 bg-white">
                <figcaption className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
                  <span className="text-sm font-semibold text-gray-900">Replay QA</span>
                  <span className="rounded-full border border-accent/20 bg-accent/5 px-2 py-0.5 text-xs font-medium text-accent">
                    Names the cause
                  </span>
                </figcaption>
                <Image
                  src="/openai/deck/replay-dead-button.webp"
                  alt="Replay QA report: the Download Data button is rendered with no onClick prop, with the source lines and evidence"
                  width={1588}
                  height={1204}
                  className="block h-auto w-full"
                />
                <p className="border-t border-gray-200 px-5 py-4 text-sm leading-relaxed text-gray-700">
                  The button is created with no onClick prop at lines 32494 to 32515 of the bundle,
                  unlike its sibling Reset Password button just above it. The evidence is the
                  rendering code for the component, with hit counts from the recording. An agent can
                  fix this without guessing.
                </p>
              </figure>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:items-start">
              <figure className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <Image
                  src="/openai/deck/layout-shift-chronology.webp"
                  alt="Replay QA chronology: before the shift div.card is 384 by 138 px, after it has grown by 287 px"
                  width={928}
                  height={936}
                  className="block h-auto w-full"
                />
              </figure>
              <figure className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <Image
                  src="/openai/deck/layout-shift-root-cause.webp"
                  alt="Replay QA root cause for the CallVance layout shift, citing the component, the React commit and a logpoint"
                  width={1814}
                  height={1312}
                  className="block h-auto w-full"
                />
                <p className="border-t border-gray-200 px-5 py-4 text-sm leading-relaxed text-gray-700">
                  The same app has a layout shift while it loads: a card grows by 287 px and pushes
                  the form below it. Layout shifts, glitches and performance bugs are the class
                  other QA tools miss entirely. Replay QA finds them by analyzing the recording,
                  then traces this one to a loading skeleton that reserves no height, down to the
                  React commit and the state change that swapped it.
                </p>
              </figure>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Proof so far */}
      <section className="border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
              <div>
                <Eyebrow>Proof so far</Eyebrow>
                <H2>
                  {EXPERIMENT.findings} supported findings across {EXPERIMENT.apps} apps built with
                  app builders.
                </H2>
                <p className="mt-5 leading-relaxed text-gray-700">
                  On October 29 we ran Replay QA over 40 apps that builders had shared from Lovable,
                  Replit, Base44 and Bolt.new, and had Astra review every finding. Security was left
                  out, since these were not our apps to pentest. Replay QA launched on July 20 and
                  reached number four on Product Hunt.
                </p>
              </div>
              <figure className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <figcaption className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Findings by category
                  </span>
                  <span className="text-xs text-gray-500">Reviewed by Astra</span>
                </figcaption>
                <CategoryBars rows={EXPERIMENT.categories} />
                <p className="mt-5 text-xs leading-relaxed text-gray-500">
                  Replay QA’s own runs are recorded too. Every browsing task and every analysis is a
                  recording, so problems in the pipeline are debugged the same way, and their root
                  causes feed the software factory that generates the fixes.
                </p>
              </figure>
            </div>
            <div className="mt-12">
              <p className="text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                What people say
              </p>
              <div className="mt-4">
                <QuoteGallery quotes={QUOTES} />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
