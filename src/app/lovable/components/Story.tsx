import Image from 'next/image'
import { ArrowUpRight, Globe, Plug, Smartphone, Bug as BugIcon } from 'lucide-react'
import { Container } from '~/components/Container'
import Hyperspace from '~/app/components/hero/hyperspace'
import { Reveal } from '~/app/openai/components/Reveal'
import { ObservabilityWall } from '~/app/openai/components/ObservabilityWall'
import { CategoryBars } from '~/app/openai/components/CategoryBars'
import { LovableFindings } from './LovableFindings'
import { LovableTableOfContents } from './LovableTableOfContents'
import { LovableFramework } from './LovableFramework'
import {
  DECK_BUG_TOTAL,
  cardById,
  deckCategories,
  moreFindingGroups,
  lovableApps,
  type LovableApp
} from '../showcase'

const TRACKMYINFLUENCER_PROJECT =
  'https://qa.replay.io/p/proj-lovable-trackmyinfluencer-mvv57ao0/overview'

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

function ShowcaseCard({ app }: { app: LovableApp }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <span className="relative block aspect-[16/10] w-full overflow-hidden border-b border-gray-200 bg-gray-50">
        {app.shot && !app.shot.includes('placeholder') ? (
          <Image
            src={app.shot}
            alt={`${app.name} — built with Lovable`}
            width={2880}
            height={1800}
            className="block aspect-[16/10] h-auto w-full border-b border-gray-200 object-cover object-top"
          />
        ) : (
          <span className="flex h-full items-center justify-center text-gray-300">
            <BugIcon className="h-10 w-10" />
          </span>
        )}
      </span>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-gray-900">{app.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-700">{app.blurb}</p>
        <p className="mt-auto flex flex-wrap gap-x-4 pt-4 text-sm">
          <Ext href={app.live}>Open the app</Ext>
          <Ext href={app.project}>QA results</Ext>
        </p>
      </div>
    </article>
  )
}

export function Story() {
  const staleSub = cardById('bug-mvve64wo-n921')
  return (
    <main className="lv-prose bg-white">
      <LovableTableOfContents />
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#FCFCFC]">
        <div className="absolute inset-0 animate-fadeIn">
          <Hyperspace className="opacity-10" />
        </div>
        <Container className="relative z-10 pb-16 pt-[120px] lg:pb-24 lg:pt-[150px]">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent/5 px-3 py-1 text-sm text-slate-700">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Prepared for Lovable · December 2026
            </span>
            <h1 className="text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 sm:text-6xl">
              Lovable ships fast.{' '}
              <span className="text-accent">Replay&nbsp;QA catches what it misses.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-gray-700">
              We pointed Replay QA at eight apps from Lovable&rsquo;s builder spotlight and
              community. It found nine functional bugs, four oversized bundles, and unresized
              images in six of eight apps &mdash; the same problems, repeated across different
              creators.
            </p>
          </div>
        </Container>
      </section>

      <LovableFramework />

      {/* Divider: the showcase */}
      <section id="showcase" className="scroll-mt-24 bg-[#0b1736] text-white">
        <Container className="py-24 lg:py-36">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">
              Lovable apps
            </p>
            <h2 className="mt-4 max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Running Replay QA against eight Lovable&#8209;built apps.
            </h2>
            <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-gray-300">
              Every app is a working product built with Lovable, either spotlighted by Lovable or
              shared by its creator. We pointed Replay QA at the live apps and let it explore, test
              and record.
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
                Eight apps built with Lovable, ranging from e-commerce and dashboards to booking
                flows and form builders. Each was tested live with no source code access.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {lovableApps.map((app) => (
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
                <H2>{DECK_BUG_TOTAL} findings across eight apps, each with execution evidence.</H2>
                <p className="mt-5 leading-relaxed text-gray-700">
                  Nine functional bugs, four oversized bundles, six apps with unresized images,
                  three layout shifts, and four redundant request patterns. Every finding comes
                  with the recording that shows it, the DOM state at the moment, and the source
                  that caused it.
                </p>
                <p className="mt-4 leading-relaxed text-gray-700">
                  Functional failures lead the list. Several block a core flow: a paying user
                  locked out by stale state, mobile visitors trapped between dialogs, and a
                  sign-in page that mobile users cannot reach.
                </p>
              </div>
              <figure className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <figcaption className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Findings by category
                  </span>
                  <span className="text-xs text-gray-500">{DECK_BUG_TOTAL} reviewed</span>
                </figcaption>
                <CategoryBars rows={deckCategories} />
              </figure>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Deep dive: stale subscription bug */}
      <section id="deep-dive" className="scroll-mt-24 border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>One bug, start to finish</Eyebrow>
              <H2>Stale state blocks a paying user</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                In TrackMyInfluencer, deleting the only influencer succeeds &mdash; the list
                empties and the UI confirms the action. But the Starter plan count stays cached at
                one. Clicking &ldquo;Add Influencer&rdquo; immediately shows &ldquo;Subscription
                Limit Reached.&rdquo; The user&rsquo;s only escape is a manual page refresh.
              </p>
            </div>
            <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <p className="border-b border-gray-200 px-5 py-3 text-sm font-semibold text-gray-900">
                The Replay QA session
              </p>
              <div className="bg-[#f7f7f8] p-4">
                <div className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-xl">
                  <Image
                    src="/lovable/frames/trackmyinfluencer-stale-sub.jpg"
                    alt="TrackMyInfluencer — 'Subscription Limit Reached' toast shown after deleting the only influencer, with the form still filled and the empty list visible behind the rejection modal"
                    width={1280}
                    height={720}
                    className="w-full"
                  />
                  <a
                    href={TRACKMYINFLUENCER_PROJECT}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity hover:opacity-100"
                  >
                    <span className="rounded-full bg-white/90 px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-lg">
                      Open in Replay QA ↗
                    </span>
                  </a>
                </div>
              </div>
              <p className="border-t border-gray-200 px-5 py-4 text-sm leading-relaxed text-gray-700">
                The recording shows the delete succeeding, the list clearing, and then
                &ldquo;Add Influencer&rdquo; being rejected &mdash; all in the same session, with
                the stale cache visible in the React state.
              </p>
              <p className="border-t border-gray-200 px-5 py-4 text-sm">
                <a
                  href={TRACKMYINFLUENCER_PROJECT}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-accent hover:opacity-80"
                >
                  View TrackMyInfluencer in Replay QA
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
                <H2>Which code caused the stale cache? Lovable&rsquo;s testing can&rsquo;t see past this point.</H2>
                <p className="mt-5 leading-relaxed text-gray-700">
                  Lovable&rsquo;s browser testing captures the screenshot and the console log. It
                  sees that the modal appeared. But it cannot say why the count is wrong, which
                  cache key is stale, or which handler the builder should change.
                </p>
                <p className="mt-4 leading-relaxed text-gray-700">
                  Replay records what happened inside the app: every statement, every React state
                  update, every cache read. The root cause names the query key, the stale value,
                  and the delete handler that skipped the invalidation.
                </p>
              </div>
              <figure className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <figcaption className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  What the tool gets, and what it needs
                </figcaption>
                <ObservabilityWall />
                <p className="mt-5 text-sm leading-relaxed text-gray-600">
                  Left of the wall is what Lovable&rsquo;s testing already captures. Right of
                  it is what the builder needs to fix the generated code. Replay records the
                  right side.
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
              <H2>Replay QA traces the rejection to a stale query cache.</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                The recording holds the delete request, the cache state before and after, and the
                submit guard that reads the stale count. The root cause names the React Query key,
                the value that was never invalidated, and the delete handler that should have
                cleared it.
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
                  src="/lovable/deck/trackmyinfluencer-root-cause.png"
                  alt="Replay QA root cause report showing the stale TanStack Query cache key, the cached count value, and the delete handler that never invalidated it"
                  width={2048}
                  height={1024}
                  className="w-full"
                />
                <p className="border-t border-gray-200 px-5 py-4 text-sm leading-relaxed text-gray-700">
                  The delete handler calls the remove mutation but never invalidates the
                  influencer-count query. The submit guard reads the stale cached count and
                  rejects the add. An agent &mdash; or Lovable&rsquo;s builder &mdash; can add the
                  missing cache invalidation.
                </p>
                <p className="border-t border-gray-200 px-5 py-4 text-sm">
                  <a
                    href={TRACKMYINFLUENCER_PROJECT}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent hover:opacity-80"
                  >
                    View the project in Replay QA
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </p>
              </figure>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Cross-app patterns — the platform argument */}
      <section id="patterns" className="scroll-mt-24 border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>Cross-app patterns</Eyebrow>
              <H2>The same problems repeat across apps built by different people.</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                When the same performance issue appears in four or six out of eight apps, it
                is not a creator mistake &mdash; it is a pattern in how the code is generated. A
                QA step inside the builder could catch these before an app ships.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  stat: '4 of 8',
                  label: 'apps ship oversized bundles',
                  detail:
                    'Kbag: 4.4 MB, TrackMyInfluencer: 2.4 MB, MagiCan: 2.26 MB, Lumoo Air: 1.67 MB. Admin, PDF, wallet and editor code loads on every page with no route splitting.'
                },
                {
                  stat: '6 of 8',
                  label: 'apps serve unresized images',
                  detail:
                    'A 4.2 MB JPEG for an 864 px slot, 10 MB of gallery PNGs, a 1.35 MB product tile, a 912 KB avatar at 24 px. Full originals served regardless of display size.'
                },
                {
                  stat: '3',
                  label: 'layout shifts from async content',
                  detail:
                    'Dashboard rows jump 188 px and 92 px in TrackMyInfluencer, the Sign In button moves 71 px in Lumoo Air. All caused by content inserted with no reserved space.'
                }
              ].map(({ stat, label, detail }) => (
                <div
                  key={label}
                  className="lv-pattern-card rounded-2xl border border-gray-200 bg-white p-6"
                >
                  <p className="text-3xl font-bold tracking-tight text-accent">{stat}</p>
                  <p className="mt-1 text-sm font-semibold text-gray-900">{label}</p>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* More findings */}
      <section id="more-findings" className="scroll-mt-24 border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>Functional bugs</Eyebrow>
              <H2>Nine functional bugs found across eight apps</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                Each bug is a real user-facing problem discovered by Replay QA with no source code
                access. Click any card to see the finding details.
              </p>
            </div>
          </Reveal>
          <LovableFindings />
        </Container>
      </section>

      {/* Performance findings tabs */}
      <section id="perf-findings" className="scroll-mt-24 border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>Performance patterns</Eyebrow>
              <H2>Bundles, images and layout shift across apps</H2>
              <p className="mt-5 leading-relaxed text-gray-700">
                These are the findings that support a platform-level argument: the same problem
                appears in apps built by different people.
              </p>
            </div>
          </Reveal>
          <PerfFindingTabs />
        </Container>
      </section>

      {/* Builder integration */}
      <section id="integration" className="scroll-mt-24 bg-[#0b1736] text-white">
        <Container className="py-24 lg:py-32">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">
              Lovable integration
            </p>
            <h2 className="mt-4 max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              Add runtime depth to the testing Lovable already does.
            </h2>
            <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-gray-300">
              Lovable already runs browser tests, captures screenshots and reads console logs.
              Replay adds the layer underneath: a recording of every statement, every state
              change, every dependency. The builder gets root causes it can act on, not symptoms
              it has to guess at.
            </p>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {[
                {
                  icon: Globe,
                  title: 'Deeper than screenshots and logs',
                  items: [
                    'Lovable\u2019s browser testing captures the surface; Replay records the runtime',
                    'Every React state update, cache read and handler execution is captured',
                    'Performance issues like unresized images and missing code splitting are measured, not guessed',
                    'Runs alongside Lovable\u2019s existing Vitest and edge function tests'
                  ]
                },
                {
                  icon: Plug,
                  title: 'Root causes the builder can act on',
                  items: [
                    'Every finding names the source: the query key, the handler, the import path',
                    'The builder can fix bugs automatically instead of guessing from a screenshot',
                    'Cross-app patterns become builder-level improvements, not per-app patches',
                    'Each discovered pattern makes future generated apps better'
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

      {/* React Native */}
      <section id="react-native" className="scroll-mt-24 border-t border-gray-100 bg-[#FCFCFC]">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
              <div>
                <Eyebrow>Coming soon</Eyebrow>
                <H2>React Native debugging, same depth.</H2>
                <p className="mt-5 leading-relaxed text-gray-700">
                  Lovable already tests mobile apps in iPhone and Android simulators. Replay is
                  bringing the same runtime recording to React Native &mdash; currently in
                  pre-release beta.
                </p>
                <p className="mt-4 leading-relaxed text-gray-700">
                  The same observability that traces a stale cache on the web will trace a
                  navigation bug in a React Native app. When Lovable&rsquo;s mobile testing meets
                  Replay&rsquo;s runtime recording, every generated app gets the same depth of
                  analysis regardless of platform.
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Smartphone className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">React Native recording</h3>
                    <p className="text-sm text-gray-500">Pre-release beta</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-gray-700">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden />
                    Record the full React Native runtime, not just screenshots
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden />
                    Trace state, navigation and bridge calls across JS and native
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden />
                    Same root-cause reports, same builder-ready evidence
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden />
                    Works with Lovable&rsquo;s existing mobile simulator testing
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* What Lovable gets */}
      <section id="capabilities" className="scroll-mt-24 border-t border-gray-100">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <Eyebrow>What Lovable gets</Eyebrow>
              <H2>See everything that happened in the generated app.</H2>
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
                  <li>Program analysis flags issues that typical QA tools miss.</li>
                  <li>
                    Lovable gets each finding with measurements and execution evidence: a stale
                    cache, a 4.4 MB bundle, a 188 px layout shift.
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-accent/30 bg-accent/[0.03] p-6 sm:p-8">
                <h3 className="text-lg font-bold text-gray-900">Grounded root causes</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
                  <li>Inspect source, call stacks and runtime values at any point.</li>
                  <li>The builder can use root causes to fix the generated code automatically.</li>
                  <li>
                    Cross-app patterns become builder improvements, not per-app patches.
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  )
}

/** Lazy import of FindingTabs so its client‐side code doesn't block the outer server render. */
function PerfFindingTabs() {
  // moreFindingGroups already holds the card arrays directly.
  return (
    <LovableFindings
      tabs={moreFindingGroups.map((g) => ({ title: g.title, cards: g.cards }))}
    />
  )
}
