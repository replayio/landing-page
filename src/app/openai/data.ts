// The story's evidence: Replay QA bug reports, test runs and the recordings copied under public/openai.
// Sources: qa.replay.io projects proj-level-up-mx3sgovs and proj-stemwork-mx3iqwht (Nov 30 – Dec 1, 2026).

export type App = 'Level Up' | 'Stemwork'

export type Recording = {
  slug: string
  /** `[start, end]` in ms, the moment that matters. Omitted: play the whole journey. */
  window?: readonly [number, number]
  /** A phone-sized recording: shown narrower so the player is not a page tall. */
  portrait?: boolean
  /** A rendered frame from the recording, shown beside the player. */
  frame?: string
  frameAlt?: string
}

export type Finding = {
  id: string
  /** The bug report's own title, category and dates on qa.replay.io. */
  title: string
  category: string
  discovered: string
  actual: string
  expected: string
  app: App
  workflow: string
  /** The bug report's severity on qa.replay.io */
  severity: 'high' | 'medium' | 'low'
  status: 'open' | 'fixed'
  /** What Codex's own checks established. */
  codex: string
  /** What the recording added. */
  recording: string
  /** The measurement that made the finding concrete. */
  measure?: string
  journey: string
  report: string
  recordingAsset?: Recording
}

const LU = 'https://qa.replay.io/projects/proj-level-up-mx3sgovs'
const SW = 'https://qa.replay.io/projects/proj-stemwork-mx3iqwht'

export const LINKS = {
  levelUp: {
    app: 'https://level-up-training.netlify.app/',
    repo: 'https://github.com/replayio/level-up',
    project: LU,
    sweep: `${LU}/test-runs/ts-mx4rkrmo-yk0k`,
    pr3Verification: `${LU}/test-runs/github-pr-ver-mx4rl1wv-qws10wzz`,
    pr1: 'https://github.com/replayio/level-up/pull/1',
    pr2: 'https://github.com/replayio/level-up/pull/2',
    pr3: 'https://github.com/replayio/level-up/pull/3',
    preview2: 'https://deploy-preview-2--level-up-training.netlify.app/',
    preview3: 'https://deploy-preview-3--level-up-training.netlify.app/'
  },
  stemwork: {
    app: 'https://stemwork-studio.netlify.app/',
    repo: 'https://github.com/replayio/stemwork',
    project: SW,
    roadmap: 'https://github.com/replayio/stemwork/issues/4',
    pr6: 'https://github.com/replayio/stemwork/pull/6',
    pr8: 'https://github.com/replayio/stemwork/pull/8',
    splitCommit:
      'https://github.com/replayio/stemwork/commit/eefbff5d2d0b9fcb92e5bea229990f3080c0c057'
  }
}

export const findings: Finding[] = [
  {
    id: 'mobile-checklist',
    title:
      'Sidebar nav panel clips its last items behind a redundant inner scrollbar while the page already scrolls',
    category: 'Visual glitch',
    discovered: '2026-12-01',
    actual:
      'The nav panel renders at a fixed 389px height with overflow-y:auto while its content needs 436px, so 47px of nav content is hidden behind an inner vertical scrollbar and the last visible item ("Checklists") is cut off mid-row. At the same time the document already scrolls vertically (scrollHeight 1086px > clientHeight 812px), so the user faces two vertical scroll regions \u2014 the page\'s scrollbar and the panel\'s redundant inner one \u2014 for content that could simply flow into the page.',
    expected:
      "The nav links (WORKSPACE and TRAINING TOOLS sections) should be fully readable: either the panel shows all its items, or the page's own scrollbar is the single scroll affordance and the panel's content flows into it \u2014 not both at once, with the panel's inner scrollbar hiding the last ~47px of links behind a second scroll region.",
    app: 'Level Up',
    workflow: 'Mobile checklist',
    severity: 'low',
    status: 'open',
    codex: 'Staff could complete a step and reopen saved progress. The integration test passed.',
    recording:
      'The mobile menu held 436 px of links in a 389 px panel, so "Checklists" was cut mid-row while the page itself still scrolled. A partly visible row still accepts a click, so a functional check cannot see it.',
    measure: '436 px of nav in a 389 px panel',
    journey: 'Mobile sweep: Shift checklists library',
    report: `${LU}/bugs/bug-mx4se2tn-tyr7`,
    recordingAsset: {
      slug: 'levelup-mobile-nav',
      window: [130000, 162000],
      portrait: true,
      frame: '/openai/frames/mobile-nav-160.webp',
      frameAlt: 'The Level Up mobile navigation panel with the Checklists link cut off mid-row'
    }
  },
  {
    id: 'workspace-signup',
    title:
      'Signup POST /api/workspace takes 3115ms, leaving the Create-workspace dialog stuck on a disabled "Saving\u2026" button',
    category: 'Network & performance',
    discovered: '2026-12-01',
    actual:
      'After the user clicks "Create workspace", the POST to /api/workspace is issued at 48433ms with body {"action":"signup",...} and only returns at 51551ms \u2014 the pass measured 3115ms against the 2000ms threshold, and it is the recording\'s only slow request. For that entire interval the dialog\'s submit button is disabled and labelled "Saving\u2026"; only after the response does the dialog close and the workspace overview render.',
    expected:
      'Submitting the completed signup form should create the workspace and move the user into it promptly \u2014 the POST /api/workspace signup call should respond well under the 2000ms threshold so the dialog does not hold the user on a disabled "Saving\u2026" state.',
    app: 'Level Up',
    workflow: 'Workspace signup',
    severity: 'medium',
    status: 'open',
    codex: 'The signup request succeeded and a workspace was created.',
    recording:
      'One signup request took 3,115 ms against a 2,000 ms threshold. The button stayed disabled on "Saving…" for the whole wait. More traces are needed to know how often it happens.',
    measure: 'POST /api/workspace: 3,115 ms',
    journey: 'Fill and submit the workspace creation signup form',
    report: `${LU}/bugs/bug-mx4siuag-wd35`,
    recordingAsset: {
      slug: 'levelup-signup',
      window: [44000, 55000],
      frame: '/openai/frames/signup-saving.webp',
      frameAlt: 'The Level Up Create a workspace dialog filled in, about to submit'
    }
  },
  {
    id: 'navigation',
    title:
      'Account dropdown (div.dropdown, position:absolute, z-index:12) paints over and intercepts clicks on the sidebar\'s "Knowledge base" nav button',
    category: 'Visual glitch',
    discovered: '2026-11-30',
    actual:
      'The dropdown div.dropdown (position: absolute, z-index: 12, background rgb(255,255,255)) covers the lower 19px of the 41px-tall button.navitem "Knowledge base" (rect x16,y435 209\u00d741 vs dropdown rect x16,y457 224\u00d7184; overlap 209\u00d719px, centroid 121,466). document.elementFromPoint at that centroid returns the dropdown\'s <b> ("Demo workspace") \u2014 a descendant of the dropdown \u2014 not the button, so pointer clicks in that region are intercepted by the overlay while it is open.',
    expected:
      'The sidebar nav buttons (e.g. "Knowledge base") should remain clickable wherever they are visible. A dropdown that does not fully clear in-flow nav content must not paint over and intercept clicks on the control beneath it; here the dropdown should either open without overlapping the nav item\'s clickable area, or the nav item should stay on top at the overlap.',
    app: 'Level Up',
    workflow: 'Navigation',
    severity: 'medium',
    status: 'fixed',
    codex: 'Navigation worked with the account menu closed.',
    recording:
      'With the menu open, it covered 19 px of the 41 px "Knowledge base" button, and a hit test at the overlap returned the menu. Clicks there went to the menu, not the button. Fixed in PR #1.',
    measure: 'Menu covers 19 px of a 41 px button',
    journey: 'Take a training quiz and see the result',
    report: `${LU}/bugs/bug-mx3szx67-4ijk`,
    recordingAsset: {
      slug: 'levelup-menu-overlap',
      window: [8000, 18000],
      frame: '/openai/frames/menu-overlap.webp',
      frameAlt: 'The Level Up workspace menu open over the Knowledge base navigation button'
    }
  },
  {
    id: 'contrast',
    title:
      'Section-number text in the "Review handbook sections" dialog fails WCAG AA: number "1" renders at 4.28:1 (rgb(89,115,91) on the selected item\'s rgb(227,235,224) fill)',
    category: 'Accessibility',
    discovered: '2026-11-30',
    actual:
      'The number "1" in the selected section list item renders at 4.28:1 \u2014 foreground rgb(89,115,91) over the button\'s rgb(227,235,224) background \u2014 which is below the 4.5:1 AA minimum for 13px text; the sibling numbers "2" and "3" measure the same 4.28:1.',
    expected:
      'The section numbers ("1", "2", "3") in the dialog\'s section list should be readable against the background actually painted beneath them \u2014 for 13px text WCAG AA (1.4.3) requires a contrast ratio of at least 4.5:1.',
    app: 'Level Up',
    workflow: 'Handbook contrast',
    severity: 'low',
    status: 'open',
    codex: 'Editing and printing checks validated content, ordering and output.',
    recording:
      'The selected section number rendered at 4.28:1 against its mint fill, below the 4.5:1 AA threshold for 13 px text. The checks had no contrast assertion for the selected row.',
    measure: '4.28:1, AA needs 4.5:1',
    journey: 'Create, edit and print a business handbook',
    report: `${LU}/bugs/bug-mx3va7ge-5ak9`,
    recordingAsset: {
      slug: 'levelup-contrast',
      window: [30000, 125000],
      frame: '/openai/frames/contrast-60.webp',
      frameAlt: 'The Level Up Review handbook sections dialog with the selected section number'
    }
  },
  {
    id: 'video-detail',
    title:
      'Video gallery record detail opens via state only \u2014 URL hash and history never change, so the opened video has no shareable or restorable route',
    category: 'User experience',
    discovered: '2026-11-30',
    actual:
      'The record detail dialog opens and renders correctly, but location.hash remains #video-gallery and history.length remains 2 \u2014 identical to before the click. The selected video exists only in React state: no URL identifies it, the selection is lost on reload, and Back/Forward never return to or from the detail view.',
    expected:
      'Opening a specific record from a record collection should give that record its own distinct, addressable URL \u2014 e.g. pushing a route like /#video-gallery/setup-the-espresso-station or a query parameter identifying the item onto history \u2014 so the detail can be linked, bookmarked, reopened in a new tab, restored on reload, and reached with Back/Forward.',
    app: 'Level Up',
    workflow: 'Video detail',
    severity: 'medium',
    status: 'fixed',
    codex: 'Playback worked.',
    recording:
      'Opening a video changed the view but not the URL or history. The hash stayed at #video-gallery and history.length stayed at 2, so sharing, reload and Back all lose the video. Fixed in PR #1.',
    measure: 'location.hash unchanged, history.length 2',
    journey: 'Find and watch a knowledge-base video',
    report: `${LU}/bugs/bug-mx3srwg5-j24e`,
    recordingAsset: {
      slug: 'levelup-video-url',
      window: [16000, 21400],
      frame: '/openai/frames/video-21.webp',
      frameAlt: 'The Level Up video gallery with a video opened'
    }
  },
  {
    id: 'duplicate-booking',
    title:
      'Duplicate-event error banner in event editor dialog inserts above rendered content, pushing the event lines section down 48px',
    category: 'Layout shift',
    discovered: '2026-11-30',
    actual:
      'While the user is filling the New event dialog, the keystrokes "m-a-r-k-e-t" of the client-field type run (t=61835\u201361868ms) complete the duplicate name/date/client match. React inserts a 558\u00d748px static in-flow div.error between the form\'s DIV.cols field row and the already-rendered div.event-line-head with no space reserved for it, pushing the head from y=323 down to y=371 and displacing all lower form content by 48px; the centered dialog grows 551\u2192615px as it re-centers. No network request, console error or exception accompanies the insertion (C23, C24) \u2014 it is a pure synchronous React state update caused by the banner being conditionally rendered with no reserved space.',
    expected:
      "When the duplicate-event validation message appears, already-rendered form content must not be displaced: the banner's space should be reserved (min-height/placeholder) or the banner rendered out of flow, so div.event-line-head, the lines list, the cost panel and the form footer keep their positions.",
    app: 'Stemwork',
    workflow: 'Duplicate booking',
    severity: 'medium',
    status: 'open',
    codex: 'Save was disabled and only one booking survived a two-tab race.',
    recording:
      'As the florist typed the matching client name, React inserted a 48 px warning above Arrangement with no reserved space. The form moved while the florist was still typing, with no console error.',
    measure: 'Form shifted 48 px while typing',
    journey: 'Prevent accidental duplicate event bookings',
    report: `${SW}/bugs/bug-mx3rh4wi-41yu`,
    recordingAsset: {
      slug: 'stemwork-duplicate-booking',
      window: [52000, 72000],
      frame: '/openai/frames/booking-63.webp',
      frameAlt:
        'The Stemwork New event dialog with the duplicate-event warning inserted above Arrangement'
    }
  },
  {
    id: 'add-stem',
    title:
      '"Demo studio" dropdown panel (div.dropdown, z-index 5) paints over and intercepts the "New stem" button on the Stem library page',
    category: 'Visual glitch',
    discovered: '2026-11-30',
    actual:
      'The open dropdown (div.dropdown, position: absolute, z-index 5) paints its opaque panel over the "New stem" button: their rects overlap over the button\'s entire 127\u00d742px area, and document.elementFromPoint at the overlap centroid (1161,173) returns the dropdown\'s "Open a studio" item (a dropdown descendant), not the button \u2014 confirming the overlay is on top and intercepts pointer events. The button is fully visible before the menu opens (frame at 17000ms) and completely hidden underneath the panel once it opens (frame at 18116ms).',
    expected:
      'Opening the "Demo studio" menu should not hide the page\'s primary "New stem" action: the button should remain visible, or the dropdown should be positioned/stacked so it does not paint over and intercept clicks meant for it.',
    app: 'Stemwork',
    workflow: 'Add a stem',
    severity: 'medium',
    status: 'open',
    codex: 'A stem was created and saved with the studio menu closed.',
    recording:
      'With the menu open, it covered the whole 127 × 42 px "New stem" button and a hit test at its centre returned "Open a studio". Codex adjusted the menu and Replay verified the same click on the PR preview.',
    measure: 'Button fully covered: 127 × 42 px',
    journey: 'Expand and collapse all expandable sections at #stems',
    report: `${SW}/bugs/bug-mx3jdj2j-fsye`,
    recordingAsset: {
      slug: 'stemwork-new-stem',
      window: [28000, 52000],
      frame: '/openai/frames/new-stem-covered.webp',
      frameAlt: 'The Stemwork Demo studio menu open over the New stem button'
    }
  },
  {
    id: 'first-load',
    title:
      'Stemwork ships the entire app \u2014 React runtime plus all three tab views and dialogs \u2014 as one eager 251KB script (index-C5_S2GI6.js) with no code-splitting boundary',
    category: 'Network & performance',
    discovered: '2026-11-30',
    actual:
      "One 251KB-decoded script (76KB br-compressed on the wire, request at 233ms, response-body at 288ms) is the page's only script and is loaded eagerly at initial load. It statically contains every view of the app: the React runtime (bundle lines ~1-12,900), 20 icon components created via Hl() (lines ~13,135-13,397), and the app components for Overview, Recipe book, Stem library and the Studio settings dialog, ending at the root render call at line 15,303. No dynamic import() or React.lazy() exists in the bundle, so nothing is deferred.",
    expected:
      'The entry bundle should ship only the code the first paint needs (the Overview view plus the framework runtime), with the other views \u2014 Recipe book, Stem library, and the Studio settings dialog \u2014 split into their own lazily-fetched chunks via React.lazy()/dynamic import() so their bytes are only downloaded when the user opens them.',
    app: 'Stemwork',
    workflow: 'First load',
    severity: 'low',
    status: 'fixed',
    codex: 'The production build succeeded and the overview displayed recipe margins.',
    recording:
      'The first visit loaded one 251 KB script holding every view and dialog, with no lazy boundary. Codex moved the other views to on-demand loading and verified the requests in production.',
    measure: '251 KB eager entry bundle',
    journey: 'Load the main page',
    report: `${SW}/bugs/bug-mx3iv5mc-ftly`
  }
]

export type ShowcaseApp = {
  name: string
  blurb: string
  live: string
  showcase: string
  credit: string
  shot?: string
}

/** The showcase apps we have screenshots and live URLs for. The other five come from Brian's project list. */
export const showcaseApps: ShowcaseApp[] = [
  {
    name: 'Event Planning Hub',
    blurb:
      'An event operations hub for requests, templates, upcoming dates and readiness tracking.',
    live: 'https://openai-sites-demos.vercel.app/event-planning-hub',
    showcase: 'https://developers.openai.com/showcase/event-planning-hub',
    credit: 'Sites in Codex · gpt-5.5',
    shot: '/openai/apps/showcase-event-planning-hub.webp'
  },
  {
    name: 'Launch Cal',
    blurb: 'A product launch calendar with planning filters, risk signals and launch checklists.',
    live: 'https://openai-sites-demos.vercel.app/launch-cal',
    showcase: 'https://developers.openai.com/showcase/launch-cal',
    credit: 'Sites in Codex · gpt-5.5',
    shot: '/openai/apps/showcase-launch-cal.webp'
  },
  {
    name: 'Lumen',
    blurb: 'Find accessibility issues in a page, apply selected fixes and compare the result.',
    live: 'https://lumen-accessibility-api.openai.chatgpt.site/',
    showcase: 'https://developers.openai.com/showcase/lumen',
    credit: 'Sites · GPT-6 Astra',
    shot: '/openai/apps/showcase-lumen.webp'
  },
  {
    name: 'Architecture Studio',
    blurb: 'A room planner with a 2D floor plan and a synchronized 3D view.',
    live: 'https://architecture-studio.openai.chatgpt.site/',
    showcase: 'https://developers.openai.com/showcase/architecture-studio',
    credit: 'Codex · GPT-6 Astra',
    shot: '/openai/apps/showcase-architecture-studio.webp'
  }
]

export type ShowcaseFinding = {
  app: string
  title: string
  evidence: string
  kind: 'Dead control' | 'Timeout' | 'Payload'
}

export const showcaseFindings: ShowcaseFinding[] = [
  {
    app: 'Event Planning Hub',
    title: 'The Post button on owner updates has no click handler, so updates never post.',
    evidence:
      'The report names the element, shows the click in the recording and points at the source where no handler is attached.',
    kind: 'Dead control'
  },
  {
    app: 'Launch Cal',
    title: 'Next month has no click handler, so the calendar stays on June 2026.',
    evidence:
      'The recording shows the click landing with no state change and no request. The report cites the control and its source.',
    kind: 'Dead control'
  },
  {
    app: 'Lumen',
    title:
      'The bundled sample review times out after about 20 seconds, blocking the core workflow.',
    evidence:
      'The network timeline shows the request that never returns, with its timing, next to the frame the user was left on.',
    kind: 'Timeout'
  },
  {
    app: 'Architecture Studio',
    title: 'The 2D editor loads about 756 KB of decoded 3D code on every first visit.',
    evidence:
      'The report lists the script request, its decoded size and the modules inside it that the 2D view never calls.',
    kind: 'Payload'
  }
]

/** What Codex established with its own checks, taken from the pull request descriptions it wrote. */
export const codexChecks = {
  levelUp: [
    'Production build and the PostgreSQL integration suite passed on every PR.',
    'On the PR #1 preview, disposable accounts completed signup, invitation redemption, shared checklist progress and multi-workspace isolation.',
    'A browser import of a text-based handbook PDF produced editable text. PR #2 added a two-section text PDF and an English scan with a selectable footer, then editing after reload and printing.',
    'Socket dependency review: 16 of 20 blocking alerts removed, 36 packages with verified registry signatures, 20 with build attestations, zero published advisories.'
  ],
  stemwork: [
    'npm test and npm run build passed on every PR, from six tests on PR #3 to nine on PR #8.',
    'PR #1: a browser test created 12 Garden Party and 4 After Hours arrangements and checked the worksheet: $1,640 in sales, $779.90 in direct costs, 72 garden roses from four bunches with eight stems spare.',
    'PR #2: froze a $1,640 quote, raised Garden Party from $95 to $105, and confirmed the live worksheet rose to $1,760 while the reopened quote held at $1,640.',
    'PR #7: two demo tabs racing to save the same event produced one worksheet. A private studio rejected the duplicate without changing the stored document or its revision.'
  ]
}

import type { BugCardData } from './components/OpenAIBugCards'

const SHOWCASE_SHOT: Record<string, string> = Object.fromEntries(
  showcaseApps.filter((a) => a.shot).map((a) => [a.name, a.shot as string])
)

/** The Part 2 findings as bug cards, in the format /bugs uses. */
export const findingCards: BugCardData[] = findings.map((f) => ({
  id: f.id,
  title: f.title,
  severity: f.severity,
  category: f.category,
  why: f.recording,
  project: `${f.app} · ${f.workflow}`,
  discovered: f.discovered,
  thumbnail:
    f.recordingAsset?.frame ??
    (f.app === 'Stemwork'
      ? '/openai/apps/stemwork-overview.webp'
      : '/openai/apps/levelup-overview.webp'),
  thumbnailAlt: f.recordingAsset?.frameAlt ?? `${f.app} overview`,
  recording: f.recordingAsset,
  codex: f.codex,
  finding: f.recording,
  actual: f.actual,
  expected: f.expected,
  report: f.report
}))

/** The showcase findings as bug cards. Severity, recordings and report links arrive with the projects. */
export const showcaseCards: BugCardData[] = showcaseFindings.map((f, i) => ({
  id: `showcase-${i}`,
  title: f.title,
  category: f.kind,
  why: f.evidence,
  project: f.app,
  thumbnail: SHOWCASE_SHOT[f.app],
  thumbnailAlt: `${f.app} on OpenAI's showcase`,
  finding: f.evidence
}))
