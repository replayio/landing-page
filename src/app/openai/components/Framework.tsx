import Image from 'next/image'
import { ArrowUpRight, Check } from 'lucide-react'
import { Container } from '~/components/Container'
import { Reveal } from './Reveal'
import { Replay } from './Replay'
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
    text: 'Replay.io is galaxy brain tooling. Real gamechanger.',
    who: 'Dan Abramov',
    role: 'React maintainer'
  },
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
      <section id="premise" className="scroll-mt-24 border-t border-gray-100">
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
      <section id="how-it-works" className="scroll-mt-24 border-t border-gray-100 bg-[#FCFCFC]">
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
      <section id="one-bug" className="scroll-mt-24 border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>The difference, on one bug</Eyebrow>
              <H2>
                Codex tested PDF import and passed it. With Replay QA, it would have seen the bug.
              </H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                Level Up is one of the two apps we built with Codex + Astra. PR #2 added handbook
                import. Here is what Codex wrote about its own verification, next to the report
                Replay QA filed against the same preview.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <figcaption className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
                  <span className="text-sm font-semibold text-gray-900">Codex, on its own</span>
                  <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-xs font-medium text-gray-600">
                    Verified the route it built
                  </span>
                </figcaption>
                <blockquote className="border-b border-gray-200 bg-[#f7f7f8] px-5 py-4 text-sm leading-relaxed text-gray-700">
                  “A fresh browser workspace completed generation, text PDF segmentation, scan OCR,
                  editing after reload and printing. The deployed revision passed the same browser
                  workflow using a new owner account. The import covered a two-section text PDF and
                  an English scan with a selectable footer. The production build and all three
                  database integration tests passed.”
                  <footer className="mt-2 text-xs text-gray-500">
                    Codex, in the PR #2 description
                  </footer>
                </blockquote>
                <div className="border-b border-gray-200 bg-[#f7f7f8] p-4">
                  <Replay
                    recording={{ slug: 'levelup-pdf-upload-pr2', window: [9000, 24000] }}
                    title="Level Up: import a handbook section from a PDF, PR #2 preview"
                  />
                </div>
                <p className="border-t border-gray-200 px-5 py-4 text-sm leading-relaxed text-gray-700">
                  Every check asserted an outcome on the Handbook page, and every one passed. The
                  dialog a manager reaches from <em>Create new → Handbook section</em> was never
                  opened, so nobody saw that it has no file picker.
                </p>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-accent/30 bg-white">
                <figcaption className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
                  <span className="text-sm font-semibold text-gray-900">Codex with Replay QA</span>
                  <span className="rounded-full border border-accent/20 bg-accent/5 px-2 py-0.5 text-xs font-medium text-accent">
                    Names the cause
                  </span>
                </figcaption>
                <div className="grid gap-4 p-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-red-200 bg-red-50/50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                      Actual
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-700">
                      The New handbook section dialog renders only the template select, Title,
                      Category and Content fields. The recorded page has 0{' '}
                      <code className="text-xs">input[type=file]</code> elements and 0 occurrences
                      of the word “upload”.
                    </p>
                  </div>
                  <div className="rounded-xl border border-green-200 bg-green-50/50 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-green-700">
                      Expected
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-700">
                      The dialog should present the “Upload handbook PDF” control the app already
                      implements, so a user can attach a PDF and start the import.
                    </p>
                  </div>
                </div>
                <div className="border-t border-gray-200 px-5 py-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Root cause
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">
                    The app’s own source, <code className="text-xs">src/dialogs.tsx</code> line 201,
                    gates the upload control behind{' '}
                    <code className="text-xs">{'kind === "handbook" && item'}</code>, an edit-only
                    condition, so it never renders in the New dialog.
                  </p>
                </div>
                <Image
                  src="/openai/frames/pdf-dialog-pr3.webp"
                  alt="The same dialog on the PR #3 preview, now with Upload handbook PDF and an imported document"
                  width={2568}
                  height={1448}
                  className="block h-auto w-full border-t border-gray-200"
                />{' '}
                <p className="border-t border-gray-200 px-5 py-4 text-sm leading-relaxed text-gray-700">
                  Replay mapped that route as one of 69 journeys, ran it, and pointed Codex at the
                  one condition to change. Codex fixed it in a +15 −5 patch and Replay reran the
                  journey on PR #3 to confirm. The full loop is in Part 2 below.
                </p>
                <p className="border-t border-gray-200 px-5 py-4 text-sm">
                  <a
                    href="https://qa.replay.io/projects/proj-level-up-mx3sgovs/bugs/bug-mx3x6f8b-l047"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent hover:opacity-80"
                  >
                    View the bug report in the Replay QA project
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </p>
              </figure>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Proof so far */}
      <section id="proof" className="scroll-mt-24 border-t border-gray-100 bg-[#FCFCFC]">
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
              <QuoteGallery quotes={QUOTES} />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
