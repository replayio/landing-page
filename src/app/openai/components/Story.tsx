import Image from 'next/image'
import { ArrowUpRight, Globe, Plug } from 'lucide-react'
import { Container } from '~/components/Container'
import { FindingTabs } from './FindingTabs'
import { Replay } from './Replay'
import { Framework } from './Framework'
import { Reveal } from './Reveal'
import { ObservabilityWall } from './ObservabilityWall'
import { CategoryBars } from './CategoryBars'
import { TableOfContents } from './TableOfContents'
import {
  DECK_BUG_TOTAL,
  cardById,
  deckCategories,
  moreFindingGroups,
  showcaseApps,
  type ShowcaseApp
} from '../showcase'

const LAYOUT_SHIFT_REPORT =
  'https://qa.replay.io/projects/proj-openai-event-planning-hub-nov-30-rerun-mx3h67pm/bugs/bug-mx3hgvom-v7ge'

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{children}</p>
)

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-3 text-balance text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
    {children}
  </h2>
)

const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="font-medium text-accent hover:opacity-80"
  >
    {children}
  </a>
)

function ShowcaseCard({ app }: { app: ShowcaseApp }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <Image
        src={app.shot}
        alt={`${app.name} on OpenAI's showcase`}
        width={2880}
        height={1800}
        className="block aspect-[16/10] h-auto w-full border-b border-gray-200 object-cover object-top"
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-gray-900">{app.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-700">{app.blurb}</p>
        <p className="mt-3 text-xs text-gray-500">{app.credit}</p>
        <p className="mt-auto flex flex-wrap gap-x-4 pt-4 text-sm">
          <Ext href={app.live}>Open the app</Ext>
          <Ext href={app.showcase}>Showcase entry</Ext>
          <Ext href={app.project}>QA results</Ext>
        </p>
      </div>
    </article>
  )
}

export function Story() {
  const layoutShift = cardById('bug-mx3hgvom-v7ge')
  return (
    <main className="oa-prose bg-white">
      <TableOfContents />
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#FCFCFC]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(240,45,94,0.10),transparent_70%)]"
        />
        <Container className="relative pb-16 pt-[120px] lg:pb-24 lg:pt-[150px]">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent/5 px-3 py-1 text-sm text-slate-700">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Prepared for OpenAI · December 2026
            </span>
            <h1 className="text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 sm:text-6xl">
              Codex can’t see what the app did. Replay can.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-gray-700">
              With Replay, Codex can see everything that happened in the frontend, trace each
              finding to the code that caused it, and fix it without guessing.
            </p>
          </div>
        </Container>
      </section>

      <Framework />

      {/* Divider: the showcase */}
      <section id="showcase" className="scroll-mt-24 bg-[#0b1736] text-white">
        <Container className="py-24 lg:py-36">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">
              OpenAI showcase
            </p>
            <h2 className="mt-4 max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Running Replay QA against nine OpenAI showcase apps.
            </h2>
            <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-gray-300">
              Each app on developers.openai.com/showcase was built with Codex or Sites. We pointed
              Replay QA at the live demos and let it explore, test and record.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* The apps */}
      <section id="showcase-apps" className="scroll-mt-24">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>The apps</Eyebrow>
              <H2>What we tested.</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                All nine, with their live URLs and the Replay QA results for each. Every one is a
                working demo OpenAI publishes as an example of what Codex and Sites can build.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {showcaseApps.map((app) => (
                <ShowcaseCard key={app.name} app={app} />
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* The findings, by category */}
      <section id="findings" className="scroll-mt-24 border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
              <div>
                <Eyebrow>What Replay QA found</Eyebrow>
                <H2>{DECK_BUG_TOTAL} bugs across nine apps, each with execution evidence.</H2>
                <p className="mt-5 leading-relaxed text-gray-700">
                  Every one of them comes with the recording of the journey, the frame where the
                  behavior appeared, the DOM and network state at that frame, and the source that
                  produced it. A reviewer, or an agent, can open the exact moment and check the
                  claim.
                </p>
                <p className="mt-4 leading-relaxed text-gray-700">
                  Functional failures lead the list. The rest are the kinds of bug a passing test
                  does not catch: navigation that goes nowhere, performance paid on every visit,
                  layout that moves while the user works.
                </p>
              </div>
              <figure className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <figcaption className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Bugs by category
                  </span>
                  <span className="text-xs text-gray-500">{DECK_BUG_TOTAL} reviewed</span>
                </figcaption>
                <CategoryBars rows={deckCategories} />
              </figure>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Layout shift example: the symptom */}
      <section id="layout-shift" className="scroll-mt-24 border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>One bug, start to finish</Eyebrow>
              <H2>Layout shift example</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                In Event Planning Hub, clicking Accept moves the dashboard controls down 49 px. A
                confirmation banner is inserted above the workspace, and the event rows, the
                calendar and the template controls all shift while the user is working. A screenshot
                shows the jump. It does not say which code caused it, or what an agent should
                change.
              </p>
            </div>
            <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <p className="border-b border-gray-200 px-5 py-3 text-sm font-semibold text-gray-900">
                The Replay QA session, at the moment of the click
              </p>
              <div className="bg-[#f7f7f8] p-4">
                {layoutShift?.recording && (
                  <Replay
                    recording={layoutShift.recording}
                    title="Event Planning Hub: accept an event request"
                  />
                )}
              </div>
              <p className="border-t border-gray-200 px-5 py-4 text-sm leading-relaxed text-gray-700">
                Press play to watch Accept insert the banner and push every control below it down.
                Scrub back to see the page before the click.
              </p>
              <p className="border-t border-gray-200 px-5 py-4 text-sm">
                <a
                  href={LAYOUT_SHIFT_REPORT}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-accent hover:opacity-80"
                >
                  View the full Replay QA bug report
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* The wall */}
      <section id="wall" className="scroll-mt-24 border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div>
                <Eyebrow>The observability wall</Eyebrow>
                <H2>Which code caused the jump? Most agents can’t see past this point.</H2>
                <p className="mt-5 leading-relaxed text-gray-700">
                  An agent with limited observability has limited understanding. Logs, metrics,
                  network traces and screen recordings all stop at the edge of the program. This is
                  where the whole industry is stuck.
                </p>
                <p className="mt-4 leading-relaxed text-gray-700">
                  To fix anything behind the wall, the agent has to read the source and start
                  guessing. Once it guesses wrong, things go downhill quickly. Replay QA was built
                  to break through.
                </p>
              </div>
              <figure className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <figcaption className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  What the agent gets, and what it needs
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

      {/* Root cause */}
      <section id="root-cause" className="scroll-mt-24 border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>Through the wall</Eyebrow>
              <H2>Replay QA traces the shift to the confirmation banner.</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                The recording holds the Accept click, the React commit it triggered, and the DOM
                before and after. Replay QA evaluated the page geometry at both moments and read the
                component that rendered the banner. The root cause names the element, the lines, and
                the handler.
              </p>
            </div>
            <div className="mx-auto mt-12 max-w-4xl">
              <figure className="overflow-hidden rounded-2xl border border-accent/30 bg-white">
                <figcaption className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
                  <span className="text-sm font-semibold text-gray-900">The report</span>
                  <span className="rounded-full border border-accent/20 bg-accent/5 px-2 py-0.5 text-xs font-medium text-accent">
                    Names the cause
                  </span>
                </figcaption>
                <Image
                  src="/openai/deck/accept-root-cause.webp"
                  alt="Replay QA root cause: the notice is rendered in-flow between the topbar and the page body with no reserved space, so the body moves 49 px"
                  width={882}
                  height={446}
                  className="block h-auto w-full"
                />
                <p className="border-t border-gray-200 px-5 py-4 text-sm leading-relaxed text-gray-700">
                  The workspace component renders the notice as a plain in-flow element between the
                  topbar and the page view, with no reserved space. The Accept handler flips the
                  event to active and sets the notice, React mounts the banner in the same commit,
                  and the page body below it moves 49 px. An agent can change exactly that.
                </p>
                <p className="border-t border-gray-200 px-5 py-4 text-sm">
                  <a
                    href={LAYOUT_SHIFT_REPORT}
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

      {/* More findings */}
      <section id="more-findings" className="scroll-mt-24 border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>More findings</Eyebrow>
              <H2>More findings in OpenAI showcase apps</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                Pick a group, then click a card for the summary, the journey recording and the full
                report on qa.replay.io.
              </p>
            </div>
          </Reveal>
          <FindingTabs
            tabs={moreFindingGroups.map((group) => ({
              title: group.title,
              cards: group.ids.flatMap((id) => cardById(id) ?? [])
            }))}
          />
        </Container>
      </section>

      {/* Codex integration */}
      <section id="integration" className="scroll-mt-24 bg-[#0b1736] text-white">
        <Container className="py-24 lg:py-32">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">
              Codex integration
            </p>
            <h2 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              Integrate Replay with a drop-in browser replacement.
            </h2>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {[
                {
                  icon: Globe,
                  title: 'Switch the browser',
                  items: [
                    'Use Replay Browser instead of Codex’s default browser',
                    'A drop-in replacement for Chrome',
                    'Record frontend execution as Codex tests the app'
                  ]
                },
                {
                  icon: Plug,
                  title: 'Connect Replay’s tools',
                  items: [
                    'Give Codex access through Replay MCP',
                    'Inspect the recorded execution at any moment',
                    'Query code, runtime values, DOM and network activity'
                  ]
                }
              ].map(({ icon: Icon, title, items }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-accent/15 text-accent-light">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="text-xl font-bold">{title}</h3>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-gray-200">
                        <span
                          aria-hidden
                          className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-accent-light"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* What Codex gets */}
      <section id="capabilities" className="scroll-mt-24 border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>What Codex gets</Eyebrow>
              <H2>See everything that happened in the frontend.</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                Perfect observability is what makes both of these possible. Each finding on this
                page is one of them in use.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <h3 className="text-lg font-bold text-gray-900">
                  Findings from automated analysis
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
                  <li>Program analysis flags issues that agents typically miss.</li>
                  <li>
                    Codex gets each finding with measurements and execution evidence to investigate:
                    a 49 px shift, 24 remounts in 2.2 seconds, a 344 KB font.
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-accent/30 bg-accent/[0.03] p-6 sm:p-8">
                <h3 className="text-lg font-bold text-gray-900">Grounded root causes</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
                  <li>Inspect source, call stacks and runtime values at any point.</li>
                  <li>Add logpoints to trace state changes through the recording.</li>
                  <li>Evaluate expressions to test explanations against the recorded execution.</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  )
}
