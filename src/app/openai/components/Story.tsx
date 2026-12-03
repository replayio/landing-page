import Image from 'next/image'
import { ArrowUpRight, Check, GitPullRequest } from 'lucide-react'
import { Container } from '~/components/Container'
import { Button } from '~/components/Button'
import { Window } from './Window'
import { FindingCard } from './FindingCard'
import { Replay } from './Replay'
import {
  LINKS,
  codexChecks,
  findings,
  showcaseApps,
  showcaseFindings,
  type ShowcaseApp
} from '../data'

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
      {app.shot ? (
        <Image
          src={app.shot}
          alt={`${app.name} on OpenAI's showcase`}
          width={2880}
          height={1800}
          className="block aspect-[16/10] h-auto w-full border-b border-gray-200 object-cover object-top"
        />
      ) : (
        <div className="aspect-[16/10] w-full border-b border-dashed border-gray-300 bg-[#f7f7f8]" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-gray-900">{app.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-700">{app.blurb}</p>
        <p className="mt-3 text-xs text-gray-500">{app.credit}</p>
        <p className="mt-auto flex flex-wrap gap-x-4 pt-4 text-sm">
          <Ext href={app.live}>Open the app</Ext>
          <Ext href={app.showcase}>Showcase entry</Ext>
        </p>
      </div>
    </article>
  )
}

export function Story() {
  return (
    <main className="oa-prose bg-white">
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
              What Replay QA sees in apps that Codex builds.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-gray-700">
              Our team did two things. We ran Replay QA against nine apps from OpenAI’s public
              showcase. Then we built two SaaS apps from scratch with Codex and GPT‑6.2 Astra, let
              Codex test its own work, and ran Replay QA on every pull request.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
            <a
              href="#part-1"
              className="group rounded-2xl border border-gray-200 bg-white p-7 transition hover:border-gray-900"
            >
              <p className="font-display text-4xl font-bold text-accent">1</p>
              <h2 className="mt-3 text-xl font-bold text-gray-900">Nine showcase apps</h2>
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
              <p className="font-display text-4xl font-bold text-accent">2</p>
              <h2 className="mt-3 text-xl font-bold text-gray-900">
                Two SaaS apps built with Codex
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">
                Codex’s own checks passed on every PR. One sweep of 35 journeys passed too. The
                recordings of that passing sweep still held five findings.
              </p>
              <p className="mt-4 text-sm font-medium text-gray-900 group-hover:text-accent">
                Read part 2 ↓
              </p>
            </a>
          </div>
        </Container>
      </section>

      {/* Part 1 */}
      <PartHeader
        n="1"
        id="part-1"
        title="Testing nine apps from OpenAI’s public showcase"
        lede="Each app on developers.openai.com/showcase was built with Codex or Sites. We pointed Replay QA at the live demos with no source access and no instructions beyond the URL."
      />

      <section>
        <Container className="py-20 lg:py-24">
          <div className="max-w-2xl">
            <Eyebrow>The apps</Eyebrow>
            <H2>What we tested.</H2>
            <p className="mt-5 leading-relaxed text-gray-700">
              Four of the nine, with their live URLs. Each is a working demo OpenAI publishes as an
              example of what Codex and Sites can build.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {showcaseApps.map((app) => (
              <ShowcaseCard key={app.name} app={app} />
            ))}
          </div>
          <p className="mt-6 rounded-xl border border-dashed border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Five more apps from the same run still need their names, screenshots and project links
            added here.
          </p>
        </Container>
      </section>

      <section className="border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <Eyebrow>What Replay QA found</Eyebrow>
              <H2>181 issues across nine apps, each with its evidence attached.</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                Replay QA does not stop at “the button did nothing”. Every report carries the
                recording of the journey, the frame where the behavior appeared, the DOM state and
                hit test at that frame, the network requests with their timing, and the source that
                produced it. A reviewer can open the exact moment and check the claim.
              </p>
              <p className="mt-4 leading-relaxed text-gray-700">
                The four below are representative. The full set lives in the Replay QA projects for
                each app.
              </p>
            </div>
            <ul className="grid gap-4">
              {showcaseFindings.map((f) => (
                <li
                  key={f.title}
                  className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 font-medium text-gray-700">
                      {f.app}
                    </span>
                    <span className="rounded-full border border-accent/20 bg-accent/5 px-2 py-0.5 font-medium text-accent">
                      {f.kind}
                    </span>
                  </div>
                  <p className="mt-3 font-semibold leading-snug text-gray-900">{f.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{f.evidence}</p>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 rounded-xl border border-dashed border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Recordings and bug-report links for these findings are still to be pulled from the
            showcase Replay QA projects.
          </p>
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
      <section>
        <Container className="py-20 lg:py-24">
          <div className="max-w-2xl">
            <Eyebrow>The apps</Eyebrow>
            <H2>Two working SaaS apps, one for cafés and one for florists.</H2>
            <p className="mt-5 leading-relaxed text-gray-700">
              Each runs on Netlify with an isolated Postgres branch per preview. Codex opened a pull
              request per feature; Replay QA listened for the preview status on GitHub and ran its
              journeys against that exact commit.
            </p>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <div className="flex flex-col">
              <Window
                src="/openai/apps/levelup-overview.webp"
                alt="Level Up workspace overview for Juniper Coffee"
                url="level-up-training.netlify.app"
                width={2880}
                height={1800}
              />
              <div className="mt-6 flex gap-5">
                <Image
                  src="/openai/apps/levelup-mobile-checklists.webp"
                  alt="Level Up checklists on a phone"
                  width={780}
                  height={1688}
                  className="w-[88px] flex-none rounded-lg border border-gray-200 shadow-sm"
                />
                <div>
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
                </div>
              </div>
            </div>
            <div className="flex flex-col">
              <Window
                src="/openai/apps/stemwork-overview.webp"
                alt="Stemwork studio overview"
                url="stemwork-studio.netlify.app"
                width={2880}
                height={1800}
              />
              <div className="mt-6 flex gap-5">
                <Image
                  src="/openai/apps/stemwork-mobile-overview.webp"
                  alt="Stemwork overview on a phone"
                  width={780}
                  height={1688}
                  className="w-[88px] flex-none rounded-lg border border-gray-200 shadow-sm"
                />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Stemwork</h3>
                  <p className="mt-2 leading-relaxed text-gray-700">
                    Florists price arrangements from wholesale stems, supplies and labor, with event
                    worksheets, frozen quotes and actual-cost tracking.
                  </p>
                  <p className="mt-3 text-sm text-gray-500">
                    8 pull requests on a roadmap · <Ext href={LINKS.stemwork.app}>Open the app</Ext>{' '}
                    · <Ext href={LINKS.stemwork.roadmap}>Roadmap</Ext> ·{' '}
                    <Ext href={LINKS.stemwork.project}>Replay QA project</Ext>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Window
              src="/openai/apps/levelup-handbook.webp"
              alt="Level Up employee handbook page with Import PDF, Generate and Add section"
              width={2880}
              height={1800}
            />
            <Window
              src="/openai/apps/stemwork-recipes.webp"
              alt="Stemwork recipe book with three priced arrangements"
              width={2880}
              height={1800}
            />
            <Window
              src="/openai/apps/stemwork-stems.webp"
              alt="Stemwork stem library with wholesale bunch prices"
              width={2880}
              height={1800}
            />
          </div>
        </Container>
      </section>

      {/* 2.2 What Codex found */}
      <section className="border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <div className="max-w-2xl">
            <Eyebrow>What Codex found with its own QA</Eyebrow>
            <H2>Codex tested outcomes, and the outcomes were right.</H2>
            <p className="mt-5 leading-relaxed text-gray-700">
              Every pull request description below was written by Codex. Its checks were real and
              specific: builds, integration suites, dependency review and browser runs against the
              deployed preview with concrete numbers. All of them passed.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {(
              [
                ['Level Up', codexChecks.levelUp, LINKS.levelUp.pr1],
                [
                  'Stemwork',
                  codexChecks.stemwork,
                  'https://github.com/replayio/stemwork/pulls?q=is%3Apr'
                ]
              ] as const
            ).map(([app, checks, href]) => (
              <div key={app} className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">{app}</h3>
                  <Ext href={href}>
                    <span className="inline-flex items-center gap-1 text-sm">
                      <GitPullRequest className="h-4 w-4" /> Pull requests
                    </span>
                  </Ext>
                </div>
                <ul className="mt-5 space-y-3">
                  {checks.map((c) => (
                    <li key={c} className="flex gap-3 text-sm leading-relaxed text-gray-700">
                      <Check className="mt-1 h-4 w-4 flex-none text-green-600" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <p className="leading-relaxed text-gray-700">
              Replay QA agreed with Codex. In one Level Up sweep it executed 35 of the project’s 69
              journeys and all 35 passed. Codex’s checks and Replay’s journeys were asking the same
              question, and both got the same answer.
            </p>
            <Window
              src="/openai/doc/run-report.webp"
              alt="Replay QA run report: 35 of 69 journeys covered, 35 passed, 5 new bugs"
              url="qa.replay.io · Level Up sweep, Dec 1"
              width={957}
              height={388}
            />
          </div>
        </Container>
      </section>

      {/* 2.3 What Replay QA found */}
      <section className="border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <Eyebrow>What Replay QA found</Eyebrow>
              <H2>The same passing sweep held five findings.</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                Codex’s checks asserted outcomes such as a saved row, an HTTP success or a completed
                checklist. The recording also holds the frame, the DOM and the request timing at the
                moment each outcome was produced, which is where the five findings came from: four
                visual issues and a 3.1-second signup.
              </p>
              <p className="mt-4 leading-relaxed text-gray-700">
                Across all runs on both apps, Replay filed 18 reports, seven now marked fixed. Some
                describe the same behavior on different screens or builds, and a few need design
                judgment.
              </p>
              <p className="mt-6 text-sm text-gray-500">
                <Ext href={LINKS.levelUp.sweep}>Run report</Ext> ·{' '}
                <Ext href={`${LINKS.levelUp.project}/bugs`}>Level Up reports</Ext> ·{' '}
                <Ext href={`${LINKS.stemwork.project}/bugs`}>Stemwork reports</Ext>
              </p>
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
              Each card plays the Replay QA journey recording, rebuilt from the DOM Replay captured,
              with the agent’s steps as captions. The player opens at the moment the finding
              describes. The bug report on qa.replay.io holds the full evidence.
            </p>
          </div>
          <div className="mt-10">
            {findings.map((f, i) => (
              <FindingCard key={f.id} finding={f} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* Fix loop */}
      <section className="border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <div className="max-w-2xl">
            <Eyebrow>From finding to verified fix</Eyebrow>
            <H2>
              Replay found it on PR #2, Codex patched it in PR #3, and Replay verified the patch on
              the PR #3 preview.
            </H2>
            <p className="mt-5 leading-relaxed text-gray-700">
              Codex tested PDF import from the Handbook page, and it passed. A manager starting from{' '}
              <em>Create new → Handbook section</em> reaches a different editor. Replay tried that
              route and found no file picker: the upload control only rendered when a section
              already existed.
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

          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Not every report is a defect.</h3>
              <p className="mt-3 leading-relaxed text-gray-700">
                Two dropdown-arrow reports and a green checked box in Level Up need a design call;
                the green matches the app’s own accent and may be intentional. One Stemwork “missing
                CSV button” came from a preview branch without the CSV change. The pilot should
                track dismissed findings separately.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <Image
                src="/openai/frames/csv-120.webp"
                alt="Stemwork event detail on the PR #8 preview showing only a Print buy list button"
                width={2568}
                height={1448}
                className="block h-auto w-full"
              />
              <p className="p-5 text-sm leading-relaxed text-gray-700">
                Codex downloaded the buy list on the CSV branch,{' '}
                <Ext href={LINKS.stemwork.pr6}>PR #6</Ext>. Replay found no download button on the
                event-copy preview, <Ext href={LINKS.stemwork.pr8}>PR #8</Ext>, which lacked that
                change. Count it as a preview-scope mismatch rather than a product defect.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 2.4 Codex with Replay QA */}
      <section className="border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <div className="max-w-2xl">
            <Eyebrow>Codex with Replay QA in the loop</Eyebrow>
            <H2>How Codex builds better apps with the recording behind each check.</H2>
            <p className="mt-5 leading-relaxed text-gray-700">
              Codex could reproduce every finding above once it knew what to inspect. Its original
              checks focused on outcomes. Replay QA gives it the execution those outcomes came from,
              and a journey it can rerun after the fix.
            </p>
          </div>
          <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                What to build
              </p>
              <ol className="mt-6 space-y-6">
                {[
                  [
                    'Attach the recording to the commit',
                    'Each Replay recording and its findings attach to the exact preview commit the pull request produced.'
                  ],
                  [
                    'Open the evidence from a finding',
                    'From a finding, Codex opens the relevant frame, DOM state and network timing instead of reproducing from a description.'
                  ],
                  [
                    'Rerun the journey on the fix',
                    'Codex reruns the original journey on the fix commit, so a reviewer sees the patch next to evidence that the behavior changed.'
                  ]
                ].map(([title, body], i) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-gray-700">{body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-500">
                How to judge the pilot
              </p>
              <p className="mt-6 leading-relaxed text-gray-700">
                Give fresh Codex sessions the same preview commit, task, and time and compute
                budget. Engineers judge unique, in-scope findings blind to their source and test the
                proposed fixes.
              </p>
              <div className="mt-6 grid gap-3">
                {[
                  ['A', 'Codex alone'],
                  ['B', 'Codex with Replay’s checklist'],
                  ['C', 'Codex with the checklist plus recordings']
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-center gap-4 rounded-xl border border-gray-200 bg-[#f7f7f8] px-4 py-3"
                  >
                    <span className="font-mono text-sm font-semibold text-accent">{k}</span>
                    <span className="text-sm font-medium text-gray-900">{v}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-gray-600">
                Expand if more genuine defects reach verified fixes per PR at comparable cost and
                review time. The two builds above are case studies, not a measured detection rate. A
                pilot would produce that number.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 text-center lg:py-24">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Let’s run the pilot on your pull requests.
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-gray-700">
            Everything on this page is live: the apps, the repositories, the Replay QA projects and
            every recording. We can start with the same three PRs.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/contact" size="base">
              Talk to us
            </Button>
            <Button href={LINKS.levelUp.project} target="_blank" variant="outline" size="base">
              Open the Level Up project <ArrowUpRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>
    </main>
  )
}
