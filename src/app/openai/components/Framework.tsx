import { Check } from 'lucide-react'
import { Container } from '~/components/Container'
import { Reveal } from './Reveal'
import { StepVideoPlayer, type Step } from '~/app/components/StepVideoPlayer'

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{children}</p>
)

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
    {children}
  </h2>
)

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

/**
 * The opening of the OpenAI deck (slides 2 to 5): why agents need runtime observability, the
 * mission, and how Replay and Replay QA work.
 */
export function Framework() {
  return (
    <>
      {/* Premise and mission */}
      <section id="premise" className="scroll-mt-24 border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div>
                <Eyebrow>The premise</Eyebrow>
                <H2>Observability is key to the AI-powered SDLC.</H2>
                <p className="mt-5 leading-relaxed text-gray-700">
                  Agents need context to thrive, and the context that matters most is what the app
                  did at runtime. It is needed for building, testing, optimizing and maintaining an
                  app, and better observability drives better results at every one of those steps.
                </p>
                <p className="mt-4 leading-relaxed text-gray-700">
                  Our mission is to rid the world of buggy web apps: broken features, glitches,
                  security holes, poor performance, confusing UX. That is possible today with three
                  things together: modern agents, the right harness, and perfect observability.
                </p>
              </div>
              <div className="grid gap-4">
                <div className="rounded-2xl border border-gray-200 bg-[#f7f7f8] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    With better observability, agents
                  </p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {[
                      'See problems more easily',
                      'Stop guessing',
                      'Make fewer mistakes',
                      'Cost less and behave more predictably',
                      'Provide stronger evidence for human review',
                      'Write and land the right fix'
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gray-800">
                        <Check className="mt-1 h-4 w-4 flex-none text-green-600" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <ol className="grid gap-3 sm:grid-cols-3">
                  {[
                    ['Modern agents', 'Codex and the models behind it.'],
                    ['The right harness', 'A loop that tests, reports and verifies.'],
                    ['Perfect observability', 'A recording of everything the app did.']
                  ].map(([title, body], i) => (
                    <li key={title} className="rounded-xl border border-gray-200 bg-white p-4">
                      <span className="font-mono text-xs font-semibold text-accent">0{i + 1}</span>
                      <p className="mt-1 text-sm font-semibold text-gray-900">{title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-gray-600">{body}</p>
                    </li>
                  ))}
                </ol>
              </div>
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
                  Perfect observability for the web, turned into a QA agent.
                </h2>
                <p className="mt-6 leading-relaxed text-gray-600">
                  Time travel debuggers provide the best possible execution observability, and
                  Replay has the only production-ready one for the web. Replay QA is the drop-in QA
                  built on top of it. Every finding on this page went through the four steps below.
                </p>
              </div>
              <StepVideoPlayer steps={HOW_STEPS} />
              <div className="mt-10 grid gap-6 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 lg:grid-cols-[1fr_1.3fr] lg:items-center">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    A report has to be exhaustive, accurate and efficient.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">
                    That is the bar, because the report is handed to a software factory, not a
                    person. An agent that gets the root cause and the evidence behind it can write
                    and land the right fix. An agent that gets a symptom starts guessing.
                  </p>
                </div>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    'Forked Chromium and Node runtimes record every source of non-determinism',
                    'Compact recordings with low overhead',
                    'Every statement that executed, with the state at any point in time',
                    'All control and data dependencies, with no loss of detail',
                    'Agentic and traditional program analysis, together',
                    'Real user sessions reproduced into recordings too'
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
    </>
  )
}
