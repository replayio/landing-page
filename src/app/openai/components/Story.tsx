import Image from 'next/image'
import { GitPullRequest } from 'lucide-react'
import { Container } from '~/components/Container'
import { Window } from './Window'
import { OpenAIBugCards } from './OpenAIBugCards'
import { Replay } from './Replay'
import { Framework } from './Framework'
import { Reveal } from './Reveal'
import { TableOfContents } from './TableOfContents'
import { LINKS, findingCards } from '../data'
import {
  SHOWCASE_BUG_TOTAL,
  showcaseApps,
  showcaseCards,
  showcaseGroupSummaries,
  showcaseGroups,
  type ShowcaseApp
} from '../showcase'

const GROUP_TITLES: Record<(typeof showcaseGroups)[number], string> = {
  'Functional failure': 'Functional failures',
  Performance: 'Performance',
  'UI polish': 'UI polish'
}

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

/** A part divider: the big number and title that splits the page in two. */
function PartHeader({
  n,
  title,
  lede,
  id
}: {
  n: string
  title: string
  lede: string
  id: string
}) {
  return (
    <div id={id} className="scroll-mt-24 border-t border-gray-900 bg-gray-950 text-white">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:gap-12">
          <span className="font-display text-7xl font-bold leading-none text-accent sm:text-8xl">
            {n}
          </span>
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-gray-300">{lede}</p>
          </div>
        </div>
      </Container>
    </div>
  )
}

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
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-gray-900">{app.name}</h3>
          <span className="flex-none rounded-full border border-accent/20 bg-accent/5 px-2 py-0.5 text-xs font-semibold text-accent">
            {app.bugs} bugs
          </span>
        </div>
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
              With Replay, Codex can find the bugs its own tests pass, trace each one to the line
              that caused it, and prove the fix on the next preview.
            </p>
          </div>
        </Container>
      </section>

      <Framework />

      {/* Divider: the experiments */}
      <section id="experiments" className="scroll-mt-24 bg-[#0b1736] text-white">
        <Container className="py-24 lg:py-36">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">
              Put to the test
            </p>
            <h2 className="mt-4 max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Running Replay QA against Codex-built apps.
            </h2>
          </Reveal>
        </Container>
      </section>

      {/* What we did */}
      <section id="what-we-did" className="scroll-mt-24 border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <p className="mx-auto max-w-5xl text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
              What we did
            </p>
            <div className="mx-auto mt-4 grid max-w-5xl gap-5 md:grid-cols-2">
              <a
                href="#part-1"
                className="group rounded-2xl border border-gray-200 bg-white p-7 transition hover:border-gray-900"
              >
                <p className="font-display text-xl font-bold text-accent">1</p>
                <h2 className="mt-2 text-xl font-bold text-gray-900">
                  We tested nine OpenAI showcase apps
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  Replay QA explored each app the way a user would and filed 181 issues, each with a
                  recording, the frame, the DOM and the request behind it.
                </p>
                <p className="mt-4 text-sm font-medium text-gray-900 group-hover:text-accent">
                  Read part 1 ↓
                </p>
              </a>
              <a
                href="#part-2"
                className="group rounded-2xl border border-gray-200 bg-white p-7 transition hover:border-gray-900"
              >
                <p className="font-display text-xl font-bold text-accent">2</p>
                <h2 className="mt-2 text-xl font-bold text-gray-900">
                  We built two SaaS apps with Codex
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  Codex’s own checks passed on every PR. Replay QA found 18 bugs in the same two
                  apps, with the recording behind each one.
                </p>
                <p className="mt-4 text-sm font-medium text-gray-900 group-hover:text-accent">
                  Read part 2 ↓
                </p>
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Part 1 */}
      <PartHeader
        n="1"
        id="part-1"
        title="Testing nine apps from OpenAI’s public showcase"
        lede="Each app on developers.openai.com/showcase was built with Codex or Sites. We pointed Replay QA at the live demos with no source access and no instructions beyond the URL."
      />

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

      <section
        id="showcase-findings"
        className="scroll-mt-24 border-t border-gray-100 bg-[#FCFCFC]"
      >
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-3xl">
              <div>
                <Eyebrow>What Replay QA found</Eyebrow>
                <H2>We found {SHOWCASE_BUG_TOTAL} issues across nine apps.</H2>
                <p className="mt-5 leading-relaxed text-gray-700">
                  Every report carries the recording of the journey, the frame where the behavior
                  appeared, the DOM state and hit test at that frame, the network requests with
                  their timing, and the source that produced it. A reviewer can open the exact
                  moment and check the claim.
                </p>
                <p className="mt-4 leading-relaxed text-gray-700">
                  Sixteen of them are below, grouped the way the QA team reported them. Click one
                  for the summary, the recording and the report. The full set lives in the Replay QA
                  project for each app.
                </p>
              </div>
            </div>
            {showcaseGroups.map((group) => (
              <div key={group} className="mt-12">
                <h3 className="text-xl font-bold text-gray-900">
                  {GROUP_TITLES[group]}
                  <span className="ml-2 text-base font-medium text-gray-500">
                    {showcaseCards.filter((c) => c.category === group).length}
                  </span>
                </h3>
                <p className="mb-6 mt-3 max-w-3xl leading-relaxed text-gray-700">
                  {showcaseGroupSummaries[group]}
                </p>
                <OpenAIBugCards bugs={showcaseCards.filter((c) => c.category === group)} />
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Part 2 */}
      <PartHeader
        n="2"
        id="part-2"
        title="Building two SaaS apps from scratch with Codex and GPT‑6.2 Astra"
        lede="Codex wrote the code, opened a pull request per feature, and tested its own work with builds, integration tests and browser checks. Replay QA ran its journeys against each Netlify preview. Here is what each of them found."
      />

      {/* 2.1 The two apps */}
      <section id="codex-apps" className="scroll-mt-24">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>The apps</Eyebrow>
              <H2>Two working SaaS apps, one for cafés and one for florists.</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                Each runs on Netlify with an isolated Postgres branch per preview. Codex opened a
                pull request per feature; Replay QA listened for the preview status on GitHub and
                ran its journeys against that exact commit.
              </p>
            </div>

            <div className="mt-14 grid gap-10 lg:grid-cols-2">
              <div className="flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900">Level Up</h3>
                <p className="mt-2 leading-relaxed text-gray-700">
                  Café and restaurant managers turn PDFs into staff handbooks, publish lessons and
                  run shift checklists. Staff progress persists between visits.
                </p>
                <p className="mt-3 text-sm text-gray-500">
                  3 pull requests · <Ext href={LINKS.levelUp.app}>Open the app</Ext> ·{' '}
                  <Ext href={LINKS.levelUp.repo}>Repository</Ext> ·{' '}
                  <Ext href={LINKS.levelUp.project}>Replay QA project</Ext>
                </p>
                <Window
                  className="mt-6"
                  src="/openai/apps/levelup-overview.webp"
                  alt="Level Up workspace overview for Juniper Coffee"
                  url="level-up-training.netlify.app"
                  width={2880}
                  height={1800}
                />
              </div>
              <div className="flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900">Stemwork</h3>
                <p className="mt-2 leading-relaxed text-gray-700">
                  Florists price arrangements from wholesale stems, supplies and labor, with event
                  worksheets, frozen quotes and actual-cost tracking.
                </p>
                <p className="mt-3 text-sm text-gray-500">
                  8 pull requests on a roadmap · <Ext href={LINKS.stemwork.app}>Open the app</Ext> ·{' '}
                  <Ext href={LINKS.stemwork.roadmap}>Roadmap</Ext> ·{' '}
                  <Ext href={LINKS.stemwork.project}>Replay QA project</Ext>
                </p>
                <Window
                  className="mt-6"
                  src="/openai/apps/stemwork-overview.webp"
                  alt="Stemwork studio overview"
                  url="stemwork-studio.netlify.app"
                  width={2880}
                  height={1800}
                />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 2.3 What Replay QA found */}
      <section id="codex-findings" className="scroll-mt-24 border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
              <div>
                <Eyebrow>What Replay QA found</Eyebrow>
                <H2>Codex’s own tests passed. Replay QA found bugs in the same workflows.</H2>
                <p className="mt-5 leading-relaxed text-gray-700">
                  Codex’s checks asserted outcomes such as a saved row, an HTTP success or a
                  completed checklist, and every one of them passed. Replay QA’s recording also
                  holds the frame, the DOM and the request timing at the moment each outcome was
                  produced. In one Level Up run over 35 journeys, that is where five bugs came from:
                  four visual issues and a 3.1-second signup.
                </p>
                <p className="mt-4 leading-relaxed text-gray-700">
                  Across all runs on both apps, Replay filed 18 reports, seven now marked fixed.
                  Some describe the same behavior on different screens or builds, and a few need
                  design judgment.
                </p>
                <p className="mt-6 text-sm text-gray-500">
                  <Ext href={LINKS.levelUp.sweep}>Run report</Ext> ·{' '}
                  <Ext href={`${LINKS.levelUp.project}/bugs`}>Level Up reports</Ext> ·{' '}
                  <Ext href={`${LINKS.stemwork.project}/bugs`}>Stemwork reports</Ext>
                </p>
                <Window
                  className="mt-8"
                  src="/openai/doc/run-report.webp"
                  alt="Replay QA run report: 35 of 69 journeys covered, 35 passed, 5 new bugs"
                  url="qa.replay.io · Level Up sweep, Dec 1"
                  width={957}
                  height={388}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-start">
                <div className="rounded-2xl border border-gray-200 bg-[#f7f7f8] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    What the recording held at 164 s
                  </p>
                  <ul className="mt-4 space-y-4 text-sm leading-relaxed text-gray-700">
                    <li>
                      <strong className="text-gray-900">The frame.</strong> The mobile menu ends
                      halfway through “Checklists”. The account row below it is visible.
                    </li>
                    <li>
                      <strong className="text-gray-900">The geometry.</strong> Replay measured the
                      panel and the page in that frame: 389 px of panel for 436 px of content, with
                      the page already scrolling. The panel clipped the link, not the viewport.
                    </li>
                    <li>
                      <strong className="text-gray-900">The check.</strong> Codex’s checklist test
                      verified saved progress. A partly visible row still accepts a click, so it
                      passed.
                    </li>
                  </ul>
                </div>
                <figure className="mx-auto w-[150px] sm:mx-0">
                  <Image
                    src="/openai/frames/mobile-nav-160.webp"
                    alt="The Level Up mobile menu with the Checklists link cut off mid-row"
                    width={750}
                    height={1624}
                    className="rounded-xl border border-gray-200 shadow-md"
                  />
                  <figcaption className="mt-2 text-center text-xs text-gray-500">
                    Rendered from the recording
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="mt-20 max-w-2xl">
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">
                Eight workflows that passed Codex’s checks, and what the recordings showed.
              </h3>
              <p className="mt-4 leading-relaxed text-gray-700">
                Click a card for the summary, the journey recording rebuilt from the DOM Replay
                captured, and what Codex’s checks had established. Each links to the full report on
                qa.replay.io.
              </p>
            </div>
            <div className="mt-10">
              <OpenAIBugCards bugs={findingCards} />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Fix loop */}
      <section id="fix-loop" className="scroll-mt-24 border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>From finding to verified fix</Eyebrow>
              <H2>
                Replay QA maps the journeys first, then tests them. Codex tested the one route it
                knew about.
              </H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                Before it runs a single test, Replay QA explores the app and builds a map of the
                journeys a user can take. It found 69 in Level Up. Codex tested PDF import from the
                Handbook page, and it passed, because that is the route Codex built. A manager
                starting from <em>Create new → Handbook section</em> reaches a different editor.
                That route was on Replay’s map, and the test it wrote for it found no file picker:
                the upload control only rendered when a section already existed. Codex fixed it in
                one patch, and Replay reran the same journey on the fix to confirm.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <GitPullRequest className="h-4 w-4 text-red-600" /> PR #2 · original dialog
                  </span>
                  <span className="rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700">
                    Bug found
                  </span>
                </div>
                <Image
                  src="/openai/frames/pdf-dialog-pr2.webp"
                  alt="The New handbook section dialog on the PR #2 preview with no upload control"
                  width={2568}
                  height={1448}
                  className="block h-auto w-full"
                />
                <div className="p-5">
                  <p className="text-sm leading-relaxed text-gray-700">
                    The template selector led straight to Title. The recorded page had zero file
                    inputs and zero occurrences of “upload”.
                  </p>
                  <div className="mt-4">
                    <Replay
                      recording={{ slug: 'levelup-pdf-upload-pr2', window: [9000, 24000] }}
                      title="Level Up: import a handbook section from a PDF, PR #2 preview"
                    />
                  </div>
                  <p className="mt-3 text-xs text-gray-500">
                    <Ext href={`${LINKS.levelUp.project}/bugs/bug-mx3x6f8b-l047`}>Bug report</Ext> ·{' '}
                    <Ext href={LINKS.levelUp.preview2}>PR #2 preview</Ext>
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <GitPullRequest className="h-4 w-4 text-green-600" /> PR #3 · patched dialog
                  </span>
                  <span className="rounded-full border border-green-200 bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
                    Journey passed
                  </span>
                </div>
                <Image
                  src="/openai/frames/pdf-dialog-pr3.webp"
                  alt="The New handbook section dialog on the PR #3 preview with Upload handbook PDF and an imported document"
                  width={2568}
                  height={1448}
                  className="block h-auto w-full"
                />
                <div className="p-5">
                  <p className="text-sm leading-relaxed text-gray-700">
                    Codex changed the render condition in a 2-file, +15 −5 patch. Replay reran the
                    original 14-step import-and-save journey on the PR #3 preview and marked the bug
                    passed. Its own report notes that title and category prefill were only partly
                    verified.
                  </p>
                  <div className="mt-4">
                    <Replay
                      recording={{ slug: 'levelup-pdf-upload-pr3', window: [8000, 36000] }}
                      title="Level Up: the same journey rerun on the PR #3 preview"
                    />
                  </div>
                  <p className="mt-3 text-xs text-gray-500">
                    <Ext href={LINKS.levelUp.pr3}>Fix PR</Ext> ·{' '}
                    <Ext href={LINKS.levelUp.pr3Verification}>Verification run</Ext> ·{' '}
                    <Ext href={LINKS.levelUp.preview3}>PR #3 preview</Ext>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 2.4 Codex with Replay QA */}
      <section id="closing" className="scroll-mt-24 border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>Codex with Replay QA in the loop</Eyebrow>
              <H2>Codex builds the app. Replay QA shows it the app it built.</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                Codex tests what it meant to build. Replay QA tests what a user can reach, and
                brings back the runtime evidence Codex needs to fix what it finds. Every example on
                this page is that loop running on a real app.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {[
                [
                  'Coverage Codex cannot plan for',
                  'Replay QA mapped 69 journeys in Level Up before it ran one. Codex’s checks covered the routes it built. The missing PDF upload sat on a route Codex never planned for, and rerunning Codex’s own tests would never have reached it.'
                ],
                [
                  'Bugs inside passing outcomes',
                  'Codex asserts outcomes. Replay QA records the execution that produced them. Four visual bugs and a 3.1-second signup sat inside outcomes that passed. On the showcase apps, dead buttons, a 20-second timeout and a 756 KB payload sat behind pages that loaded fine.'
                ],
                [
                  'Evidence Codex can act on',
                  'Each report names the element, the frame, the hit test, the request timing and the source that produced it. Codex restored the upload control in a two-file, +15 −5 patch because the report told it exactly which condition gated the control.'
                ],
                [
                  'Fixes that are verified, not assumed',
                  'Replay reran the original journey on the fix commit and marked it passed, so a reviewer sees the patch beside proof the behavior changed. Seven of the 18 reports on the two builds are already marked fixed this way.'
                ]
              ].map(([title, body]) => (
                <div key={title} className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                  <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                  <p className="mt-3 leading-relaxed text-gray-700">{body}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 max-w-2xl leading-relaxed text-gray-700">
              None of this changed how Codex works. Replay QA listened for each pull request’s
              preview on GitHub, ran its journeys against that commit, and filed what it found where
              Codex could read it. With Replay QA inside Codex’s own testing step, every pull
              request Codex opens would carry that evidence from the start.
            </p>
          </Reveal>
        </Container>
      </section>
    </main>
  )
}
