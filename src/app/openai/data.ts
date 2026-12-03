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
    recordingAsset: { slug: 'levelup-contrast' }
  },
  {
    id: 'video-detail',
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
    recordingAsset: { slug: 'levelup-video-url', window: [16000, 21400] }
  },
  {
    id: 'duplicate-booking',
    app: 'Stemwork',
    workflow: 'Duplicate booking',
    severity: 'medium',
    status: 'open',
    codex: 'Save was disabled and only one booking survived a two-tab race.',
    recording:
      'As the florist typed the matching client name, React inserted a 48 px warning above Arrangement with no reserved space. The form moved under their hands with no console error.',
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
