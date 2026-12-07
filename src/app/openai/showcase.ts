// Generated from the showcase Replay QA projects (Nov 30 rerun) and Brian's QA findings doc.
import type { BugCardData } from './components/OpenAIBugCards'

export type ShowcaseApp = {
  name: string
  blurb: string
  live: string
  showcase: string
  credit: string
  shot: string
  bugs: number
  project: string
}

export const showcaseApps: ShowcaseApp[] = [
  {
    name: 'Event Planning Hub',
    blurb:
      'An event operations hub for requests, templates, upcoming dates and readiness tracking.',
    live: 'https://openai-sites-demos.vercel.app/event-planning-hub',
    showcase: 'https://developers.openai.com/showcase/event-planning-hub',
    credit: 'Sites in Codex \u00b7 gpt-5.5',
    shot: '/openai/apps/showcase-event-planning-hub.webp',
    bugs: 33,
    project:
      'https://qa.replay.io/projects/proj-openai-event-planning-hub-nov-30-rerun-mx3h67pm/overview'
  },
  {
    name: 'Pulse Dashboard',
    blurb: 'An executive KPI dashboard with trends, targets, metric health and lineage details.',
    live: 'https://openai-sites-demos.vercel.app/pulse-dashboard',
    showcase: 'https://developers.openai.com/showcase/pulse-dashboard',
    credit: 'Sites in Codex \u00b7 gpt-5.5',
    shot: '/openai/apps/showcase-pulse-dashboard.webp',
    bugs: 29,
    project:
      'https://qa.replay.io/projects/proj-openai-pulse-dashboard-nov-30-rerun-mx3h5no9/overview'
  },
  {
    name: 'Launch Cal',
    blurb: 'A product launch calendar with planning filters, risk signals and launch checklists.',
    live: 'https://openai-sites-demos.vercel.app/launch-cal',
    showcase: 'https://developers.openai.com/showcase/launch-cal',
    credit: 'Sites in Codex \u00b7 gpt-5.5',
    shot: '/openai/apps/showcase-launch-cal.webp',
    bugs: 18,
    project: 'https://qa.replay.io/projects/proj-openai-launch-cal-nov-30-rerun-mx3h5sl7/overview'
  },
  {
    name: 'Sparkboard',
    blurb: 'An employee idea board for sharing, voting on, filtering and ranking proposals.',
    live: 'https://openai-sites-demos.vercel.app/idea-intake',
    showcase: 'https://developers.openai.com/showcase/idea-intake',
    credit: 'Sites in Codex \u00b7 gpt-5.5',
    shot: '/openai/apps/showcase-sparkboard.webp',
    bugs: 17,
    project: 'https://qa.replay.io/projects/proj-openai-sparkboard-nov-30-rerun-mx3h5xl0/overview'
  },
  {
    name: 'Architecture Studio',
    blurb: 'A room planner with a 2D floor plan and a synchronized 3D view.',
    live: 'https://architecture-studio.openai.chatgpt.site/',
    showcase: 'https://developers.openai.com/showcase/architecture-studio',
    credit: 'Codex \u00b7 GPT-6 Astra',
    shot: '/openai/apps/showcase-architecture-studio.webp',
    bugs: 27,
    project:
      'https://qa.replay.io/projects/proj-openai-architecture-studio-nov-30-rerun-mx3h6imx/overview'
  },
  {
    name: 'Pattern Studio',
    blurb: 'A design tool for creating seamless patterns and previewing them on objects.',
    live: 'https://pattern-studio.openai.chatgpt.site/',
    showcase: 'https://developers.openai.com/showcase/pattern-studio',
    credit: 'Codex \u00b7 GPT-6 Astra',
    shot: '/openai/apps/showcase-pattern-studio.webp',
    bugs: 15,
    project:
      'https://qa.replay.io/projects/proj-openai-pattern-studio-nov-30-rerun-mx3h6spv/overview'
  },
  {
    name: 'Facet',
    blurb: 'Explore a CSV through questions, charts and computed answers.',
    live: 'https://facet-data-api.openai.chatgpt.site/',
    showcase: 'https://developers.openai.com/showcase/facet',
    credit: 'Sites \u00b7 GPT-6 Astra',
    shot: '/openai/apps/showcase-facet.webp',
    bugs: 4,
    project: 'https://qa.replay.io/projects/proj-openai-facet-nov-30-rerun-mx3h6cvo/overview'
  },
  {
    name: 'Loupe',
    blurb: 'Compare an implementation with a reference design and fix the source.',
    live: 'https://loupe-design-api.openai.chatgpt.site/',
    showcase: 'https://developers.openai.com/showcase/loupe',
    credit: 'Sites \u00b7 GPT-6 Astra',
    shot: '/openai/apps/showcase-loupe.webp',
    bugs: 36,
    project: 'https://qa.replay.io/projects/proj-openai-loupe-nov-30-rerun-mx3h72j1/overview'
  },
  {
    name: 'Lumen',
    blurb: 'Find accessibility issues in a page, apply selected fixes and compare the result.',
    live: 'https://lumen-accessibility-api.openai.chatgpt.site/',
    showcase: 'https://developers.openai.com/showcase/lumen',
    credit: 'Sites \u00b7 GPT-6 Astra',
    shot: '/openai/apps/showcase-lumen.webp',
    bugs: 2,
    project: 'https://qa.replay.io/projects/proj-openai-lumen-nov-30-rerun-mx3h6xx5/overview'
  }
]

export const SHOWCASE_BUG_TOTAL = showcaseApps.reduce((n, a) => n + a.bugs, 0)

export const showcaseGroups = ['Functional failure', 'Performance', 'UI polish'] as const

/** What sets each group apart, drawn from the sixteen reports below. */
export const showcaseGroupSummaries: Record<(typeof showcaseGroups)[number], string> = {
  'Functional failure':
    'Every one of these screens rendered and looked finished. Four controls had no handler at all: Post, two search boxes and Next month accepted input and did nothing, with no React update and no request. The rest did the wrong thing: a settings panel intercepted clicks meant for the floor plan, undo stepped back one keystroke, a project switch never reached the URL, and a review timed out after 20 seconds. Each report points at the element and the source, so none of them depend on reproducing the click.',
  Performance:
    'Nothing here is visible on screen. Replay counted React renders and network bytes: 24 remounts of a chart component in 2.2 seconds and 81 bar remounts in 434 ms, both traced to keys that change on every update, and 756 KB of three.js shipped to a 2D view that never calls it. The reports name the key expression and the static import that cause the work.',
  'UI polish':
    'These are geometry problems measured in the frame: a 49 px shift when a banner appears, a preview that shrinks 27 px after it renders, a banner over the “6.00 m” label, a field hidden below 850 px and a drawer open on first load. Three of the five appear only at 375 × 812, and none of them write a console error, so only the recording shows them.'
}

export const showcaseCards: BugCardData[] = [
  {
    id: 'bug-mx3i2j06-0eo4',
    title: 'Owner updates never post',
    severity: 'high',
    category: 'Functional failure',
    why: 'Typing an update in the Owner notes composer and clicking Post leaves the text in the input and the comments thread unchanged. QA found no click handler on Post and no state binding on the input. Event owners cannot publish planning updates to the shared record.',
    project: 'Event Planning Hub',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-owner-post.webp',
    recording: {
      slug: 'sc-owner-post',
      window: [21730, 39730],
      frame: '/openai/frames/sc-owner-post.webp'
    },
    finding:
      'Typing an update in the Owner notes composer and clicking Post leaves the text in the input and the comments thread unchanged. QA found no click handler on Post and no state binding on the input. Event owners cannot publish planning updates to the shared record.',
    actual:
      'Clicking the enabled "Post" button does nothing: no new note is added to the "Owner notes / Planning comments" thread (it still shows only Lena\'s note from 2 hours ago), the composer input keeps the full typed text "QA owner update: comms lock scheduled ahead of vendor review \u2014 posted from smoke test" instead of clearing, and no confirmation or error feedback appears. React recorded no commit at all after the click (last commit at 10.09s, click at 30.1s), and the button\'s React fiber has no onClick handler (undefined) while the input has no onChange handler (undefined).',
    expected:
      'Clicking "Post" after typing an owner update should publish the note: the new update should appear in the Owner notes / Planning comments thread and the composer input should clear. (This is a standard composer/post interaction; the app renders an enabled Post button and an input, implying this behavior.)',
    report:
      'https://qa.replay.io/projects/proj-openai-event-planning-hub-nov-30-rerun-mx3h67pm/bugs/bug-mx3i2j06-0eo4'
  },
  {
    id: 'bug-mx3i1jt4-gyh7',
    title: 'Upcoming events search does not filter',
    severity: 'medium',
    category: 'Functional failure',
    why: 'The Upcoming events search accepts text without narrowing the list. Its input has no change handler and no state binding, so coordinators must scan the list by hand.',
    project: 'Event Planning Hub',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-upcoming-search.webp',
    recording: {
      slug: 'sc-upcoming-search',
      window: [21699, 34699],
      frame: '/openai/frames/sc-upcoming-search.webp'
    },
    finding:
      'The Upcoming events search accepts text without narrowing the list. Its input has no change handler and no state binding, so coordinators must scan the list by hand.',
    actual:
      'The input accepts the text (DOM value becomes "test-tnjy79") but performs no filtering: the events list continues to show all three events exactly as before, with no narrowing and no empty-state. The app makes zero React render commits in response to the typing.',
    expected:
      'A search input placed in the toolbar of the events list is, by strong convention, a live filter: as the user types a query, the list should narrow to matching events, and a query matching nothing should show an empty state (e.g. "no results"). Typing "test-tnjy79", which matches none of the three events, should have reduced the list to zero visible events with an empty-state message.',
    report:
      'https://qa.replay.io/projects/proj-openai-event-planning-hub-nov-30-rerun-mx3h67pm/bugs/bug-mx3i1jt4-gyh7'
  },
  {
    id: 'bug-mx3hpbn2-aa4l',
    title: 'Requests search does not filter',
    severity: 'medium',
    category: 'Functional failure',
    why: 'Searching \u201cCommunity\u201d in the Requests intake queue leaves both Community design night and the non-matching Team workflow webinar visible. The query is accepted and ignored.',
    project: 'Event Planning Hub',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-requests-search.webp',
    recording: {
      slug: 'sc-requests-search',
      window: [19782, 31782],
      frame: '/openai/frames/sc-requests-search.webp'
    },
    finding:
      'Searching \u201cCommunity\u201d in the Requests intake queue leaves both Community design night and the non-matching Team workflow webinar visible. The query is accepted and ignored.',
    actual:
      'The input holds the typed value "Community" (Evaluate at Point:6: searchValue="Community"), but the queue\'s rendered rows are byte-for-byte identical to the pre-typing state (Evaluate at Point:2 vs Point:6): the non-matching "Team workflow webinar" row remains listed alongside the matching "Community design night" row, with no console error or warning. The queue never narrows to matching requests.',
    expected:
      'Typing "Community" into the "Search events" box should filter the intake queue to only requests matching the query \u2014 the "Community design night" row should remain and the non-matching "Team workflow webinar" row should be removed from the list (per the journey step\'s check and the control\'s stated purpose, placeholder "Search events").',
    report:
      'https://qa.replay.io/projects/proj-openai-event-planning-hub-nov-30-rerun-mx3h67pm/bugs/bug-mx3hpbn2-aa4l'
  },
  {
    id: 'bug-mx3hi6k6-1ddk',
    title: 'The calendar cannot advance to the next month',
    severity: 'high',
    category: 'Functional failure',
    why: 'Clicking Next month leaves the heading at June 2026 and the grid unchanged. QA recorded no React update after the click and found that the button has no click handler. Users cannot browse later launches.',
    project: 'Launch Cal',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-next-month.webp',
    recording: {
      slug: 'sc-next-month',
      window: [31660, 41660],
      frame: '/openai/frames/sc-next-month.webp'
    },
    finding:
      'Clicking Next month leaves the heading at June 2026 and the grid unchanged. QA recorded no React update after the click and found that the button has no click handler. Users cannot browse later launches.',
    actual:
      'Clicking "Next month" does nothing: the month header stays "June 2026", the grid keeps showing the same June dates and launches (Mobile app Jun 9 "In review", App server Jun 16 "Hold"), and no React re-render occurs at all \u2014 the click produced zero commits in the recording.',
    expected:
      'Clicking the "Next month" button should advance the calendar by one month: the month-switcher header should change from "June 2026" to "July 2026" and the grid should re-render with July\'s dates and that month\'s launches.',
    report:
      'https://qa.replay.io/projects/proj-openai-launch-cal-nov-30-rerun-mx3h5sl7/bugs/bug-mx3hi6k6-1ddk'
  },
  {
    id: 'bug-mx3i1zhu-wjeh',
    title: 'Room settings blocks furniture interactions',
    severity: 'medium',
    category: 'Functional failure',
    why: 'Opening Room settings places its panel over part of the floor plan\u2019s furniture controls. QA measured a 19 \u00d7 141 px overlap with the Woven rug control and confirmed that hit-testing in that strip returns the settings panel, so clicks and drags there are intercepted.',
    project: 'Architecture Studio',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-room-settings.webp',
    recording: {
      slug: 'sc-room-settings',
      window: [7567, 19567],
      frame: '/openai/frames/sc-room-settings.webp'
    },
    finding:
      'Opening Room settings places its panel over part of the floor plan\u2019s furniture controls. QA measured a 19 \u00d7 141 px overlap with the Woven rug control and confirmed that hit-testing in that strip returns the settings panel, so clicks and drags there are intercepted.',
    actual:
      'The "Room settings" panel (div.room-panel, position: absolute, z-index: 25, opaque background rgb(252, 253, 249), rect 263,131 290\u00d7465) paints over the left edge of the floor plan. The g[role="button"] "Woven rug, 0 degrees" control (rect x=534, y=332, 194\u00d7141) is covered over a 19\u00d7141 px strip, and document.elementFromPoint at the overlap centroid (544, 403) returns div.room-panel \u2014 the panel intercepts pointer events aimed at the rug control. The frame at t=11526 ms shows the panel visibly covering the left portion of the plan, including part of the rug.',
    expected:
      'The "Room settings" panel should be laid out beside or below the floor plan without covering it; the "Woven rug, 0 degrees" control (a focusable g[role="button"] with cursor:move used to select, drag and rotate the rug) should be fully hittable \u2014 document.elementFromPoint at any point inside the rug\'s rect should return the rug control (or a descendant), never the settings panel.',
    report:
      'https://qa.replay.io/projects/proj-openai-architecture-studio-nov-30-rerun-mx3h6imx/bugs/bug-mx3i1zhu-wjeh'
  },
  {
    id: 'bug-mx3i0qe1-tx1p',
    title: 'Undo reverses one character of a rename',
    severity: 'medium',
    category: 'Functional failure',
    why: 'The app records every keystroke of a project rename as a separate history entry. A single Undo removes only the last character while displaying \u201cUndone\u201d, so reversing one naming edit takes repeated undos.',
    project: 'Architecture Studio',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-undo-rename.webp',
    recording: {
      slug: 'sc-undo-rename',
      window: [7541, 19541],
      frame: '/openai/frames/sc-undo-rename.webp'
    },
    finding:
      'The app records every keystroke of a project rename as a separate history entry. A single Undo removes only the last character while displaying \u201cUndone\u201d, so reversing one naming edit takes repeated undos.',
    actual:
      'Clicking Undo removes only the last character: the Project name field goes from "QA undo rename" to "QA undo renam" instead of back to "Sunday living room", even though the status toast reports "Undone." (verified by Evaluate at the end of the recording: input value "QA undo renam", Undo still enabled). Restoring the original name would require clicking Undo 14 times, once per typed character.',
    expected:
      'Clicking the header Undo button after renaming the project from "Sunday living room" to "QA undo rename" should revert the rename as a single edit and restore the Project name field to the value it had before the edit: "Sunday living room".',
    report:
      'https://qa.replay.io/projects/proj-openai-architecture-studio-nov-30-rerun-mx3h6imx/bugs/bug-mx3i0qe1-tx1p'
  },
  {
    id: 'bug-mx3hgupr-wvqu',
    title: 'Opened projects have no shareable route',
    severity: 'medium',
    category: 'Functional failure',
    why: 'Selecting a project changes the header, canvas and layers but leaves the URL and history unchanged. Selection lives in application state, so reloading returns to the default and Back and Forward cannot move between projects.',
    project: 'Pattern Studio',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-pattern-route.webp',
    recording: {
      slug: 'sc-pattern-route',
      window: [22007, 31007],
      frame: '/openai/frames/sc-pattern-route.webp'
    },
    finding:
      'Selecting a project changes the header, canvas and layers but leaves the URL and history unchanged. Selection lives in application state, so reloading returns to the default and Back and Forward cannot move between projects.',
    actual:
      'Clicking the "Sunday garden" project row in the "Your next pattern" project dialog opens the project in the editor, but the URL does not change at all: location stays https://pattern-studio.openai.chatgpt.site/ with an empty hash and history.length stays 2 (measured at the click handler, C6/C14). The opened project therefore has no address of its own \u2014 it cannot be linked, bookmarked, or reopened by URL, and on reload the app falls back to its default state and the selection is lost.',
    expected:
      'When a specific project record is opened from the list, the app should push a distinct id-bearing URL (e.g. /project/sunday-garden or ?project=<id>) or update the hash so that the selection has its own address: the URL identifies which record is open, the selection survives a reload, and the record can be linked, bookmarked, or reopened in a new tab.',
    report:
      'https://qa.replay.io/projects/proj-openai-pattern-studio-nov-30-rerun-mx3h6spv/bugs/bug-mx3hgupr-wvqu'
  },
  {
    id: 'bug-mx3hswy7-zinx',
    title: 'The bundled sample review times out',
    severity: 'high',
    category: 'Functional failure',
    why: 'The Fieldnotes sample sits in \u201cChecking the page\u201d for about 20 seconds, then reports that the check took too long. Recheck repeats the failure and produces no findings, so the app\u2019s central review-and-fix workflow cannot complete. QA traced an absent iframe completion message.',
    project: 'Lumen',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-lumen-timeout.webp',
    recording: {
      slug: 'sc-lumen-timeout',
      window: [5559, 39559],
      frame: '/openai/frames/sc-lumen-timeout.webp'
    },
    finding:
      'The Fieldnotes sample sits in \u201cChecking the page\u201d for about 20 seconds, then reports that the check took too long. Recheck repeats the failure and produces no findings, so the app\u2019s central review-and-fix workflow cannot complete. QA traced an absent iframe completion message.',
    actual:
      'The automated check never completes. After about 20 seconds of "Checking the page\u2026" the panel switches to "Review unavailable" with the alert "The accessibility check took too long. Run the check again." and the Findings view stays in its empty "Ready to review" state with no Confirmed issues list. Clicking the offered Recheck button reproduces the identical failure: the check re-enters the measuring state and again times out, and no findings are ever rendered.',
    expected:
      'The automated accessibility check on the bundled Fieldnotes sample page should complete its measurement and render the Confirmed issues list in the Findings view (including the documented "Page needs a language" html-has-lang finding), so the user can expand a finding and proceed with fixing it. If a check genuinely cannot finish, the error state should be a real dead-end-free state \u2014 but here the check fails on every attempt including the app\'s own Recheck recovery, so no findings can ever be produced for this sample.',
    report:
      'https://qa.replay.io/projects/proj-openai-lumen-nov-30-rerun-mx3h6xx5/bugs/bug-mx3hswy7-zinx'
  },
  {
    id: 'bug-mx3hrhyu-70my',
    title: 'Chart animation is repeatedly destroyed and recreated',
    severity: 'high',
    category: 'Performance',
    why: 'QA measured 24 remounts of the chart animation component in about 2.2 seconds. Redux-driven chart updates regenerate its React key, replacing the component instance and rebuilding its subtree on each update.',
    project: 'Facet',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-facet-remounts.webp',
    recording: {
      slug: 'sc-facet-remounts',
      window: [37113, 49113],
      frame: '/openai/frames/sc-facet-remounts.webp'
    },
    finding:
      'QA measured 24 remounts of the chart animation component in about 2.2 seconds. Redux-driven chart updates regenerate its React key, replacing the component instance and rebuilding its subtree on each update.',
    actual:
      "<Ud> is unmounted and remounted on every commit that follows a renderedTicks/removeRenderedTicks + renderedTicks/setRenderedTicks Redux pair: 24 replacement commits in 2226.27 ms (windowSpanMs 2226.269824007504, totalReplacementsInWindow 24, shortLivedFraction 1), each unmounting the previous fiber and mounting a new one at the same position (e.g. fiber 13733 \u2192 13770 at commitTime 64961.95, fiber 13688 \u2192 13733 at 64958.87). 26 distinct <Ud> instances were created across the recording (53 renders total). Every remount discards the component's animation state, re-runs its effects, and rebuilds its entire subtree from scratch.",
    expected:
      '<Ud> should mount once per bar series and be updated in place when the chart re-renders: its React key (the animation id from the Wd hook at report-chart-CO2MoxGX.js:6025) must stay stable across re-renders, so React preserves the fiber, keeps its animation state (useState at line 6009) and does not re-run its mount effects. The bar animation should run once per data change, not be torn down and restarted on every renderedTicks store update.',
    report:
      'https://qa.replay.io/projects/proj-openai-facet-nov-30-rerun-mx3h6cvo/bugs/bug-mx3hrhyu-70my'
  },
  {
    id: 'bug-mx3hpub0-3fra',
    title: 'Animated bars remount on every frame',
    severity: 'high',
    category: 'Performance',
    why: 'QA measured 81 bar-element remounts, three bars across 27 frames, in about 434 ms. Their keys include interpolated coordinates that change each frame, so React recreates the elements instead of updating them.',
    project: 'Facet',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-facet-remounts.webp',
    recording: {
      slug: 'sc-facet-remounts',
      window: [37113, 49113],
      frame: '/openai/frames/sc-facet-remounts.webp'
    },
    finding:
      'QA measured 81 bar-element remounts, three bars across 27 frames, in about 434 ms. Their keys include interpolated coordinates that change each frame, so React recreates the elements instead of updating them.',
    actual:
      'On every animation frame the list keys change, so React unmounts and remounts all three bar-stack-layer components at the same tree position \u2014 81 remounts across 27 commits in 434ms (remount-thrash-1, severity critical). The entire subtree of each bar is torn down and rebuilt per frame instead of being updated.',
    expected:
      "When the chart animates, each bar's element should be created once and updated in place (React reconciles by key and only patches the changing x/y props), so the bars smoothly grow to their final positions over the 450ms animation with a fixed set of DOM nodes.",
    report:
      'https://qa.replay.io/projects/proj-openai-facet-nov-30-rerun-mx3h6cvo/bugs/bug-mx3hpub0-3fra'
  },
  {
    id: 'bug-mx3hcznq-rp6b',
    title: 'Optional 3D code loads with the 2D editor',
    severity: 'low',
    category: 'Performance',
    why: 'The initial studio script includes three.js and OrbitControls even when the user stays in the default 2D view. QA measured about 756 KB of decoded JavaScript, about 206 KB in transit, with no lazy-loading boundary for the optional 3D view.',
    project: 'Architecture Studio',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-threejs-bundle.webp',
    recording: {
      slug: 'sc-threejs-bundle',
      window: [5000, 12100],
      frame: '/openai/frames/sc-threejs-bundle.webp'
    },
    finding:
      'The initial studio script includes three.js and OrbitControls even when the user stays in the default 2D view. QA measured about 756 KB of decoded JavaScript, about 206 KB in transit, with no lazy-loading boundary for the optional 3D view.',
    actual:
      'The full 756KB-decoded / ~206KB-compressed studio chunk is downloaded and executed at initial page load (single script request at 841ms, 200, 252ms). It statically contains the complete three.js r185 library (WebGLRenderer class and `data-engine: three.js r185` marker, PerspectiveCamera, OrthographicCamera, Vector3, materials/shader chunks) and OrbitControls, code reachable only through the "3D view" tab. The page renders in 2D plan mode by default and no 3D view was ever opened in the recording (zero recorded interactions), and the eagerly-executed 3D code produced nothing visible: constructing the renderer at mount logs "THREE.WebGLRenderer: Error creating WebGL context" twice (at 1341ms and 1342ms) and the component falls back to an error state. The user pays the download/parse/execution cost of the 3D stack on every load without ever using it.',
    expected:
      'The initial bundle should contain only the code the default 2D plan experience needs. The three.js/OrbitControls module that powers the optional "3D view" toggle should live in a separate lazily-loaded chunk (a dynamic import() boundary at the 3D view component), fetched only when the user actually switches to 3D view.',
    report:
      'https://qa.replay.io/projects/proj-openai-architecture-studio-nov-30-rerun-mx3h6imx/bugs/bug-mx3hcznq-rp6b'
  },
  {
    id: 'bug-mx3hgvom-v7ge',
    title: 'Accepting an event moves the workspace by 49 px',
    severity: 'medium',
    category: 'UI polish',
    why: 'After Accept is clicked, a confirmation banner is inserted above the workspace without reserved space. QA measured the page body moving from y=109 px to y=158 px, so the card and surrounding controls jump right after the interaction.',
    project: 'Event Planning Hub',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-accept-shift.webp',
    recording: {
      slug: 'sc-accept-shift',
      window: [17784, 22784],
      frame: '/openai/frames/sc-accept-shift.webp'
    },
    finding:
      'After Accept is clicked, a confirmation banner is inserted above the workspace without reserved space. QA measured the page body moving from y=109 px to y=158 px, so the card and surrounding controls jump right after the interaction.',
    actual:
      'Immediately after the click on "Accept" (at 23373ms), a `button.notice` appears at the top of `main.workspace` (between the topbar and `div.page-body`, measured at x=267, y=125, 982\u00d737px, display flex, position static, visibility visible) and pushes `div.page-body` from y=109px to y=158px \u2014 a 49px downward shift of the entire page body, including the clicked event card.',
    expected:
      'Clicking "Accept" should confirm the event and show its confirmation message without displacing already-rendered content: the banner should be rendered out of the content flow (overlay/toast) or with its space reserved, so the event card the user clicked and the rest of the page stay at their positions.',
    report:
      'https://qa.replay.io/projects/proj-openai-event-planning-hub-nov-30-rerun-mx3h67pm/bugs/bug-mx3hgvom-v7ge'
  },
  {
    id: 'bug-mx3hywxw-p573',
    title: 'The comparison preview resizes after rendering',
    severity: 'medium',
    category: 'UI polish',
    why: 'Without any user action, the comparison preview\u2019s aspect ratio changes from 1200/900 to 1200/800. Its displayed height shrinks by about 27 px and its top edge moves by 4 px while the user is reviewing the design.',
    project: 'Loupe',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-loupe-resize.webp',
    recording: {
      slug: 'sc-loupe-resize',
      window: [5218, 14218],
      portrait: true,
      frame: '/openai/frames/sc-loupe-resize.webp'
    },
    finding:
      'Without any user action, the comparison preview\u2019s aspect ratio changes from 1200/900 to 1200/800. Its displayed height shrinks by about 27 px and its top edge moves by 4 px while the user is reviewing the design.',
    actual:
      'Between 7291ms and 32385ms, without any user input, div.page-preview-boundary moves from x=24,y=505, size 327\u00d7245.25px to x=24,y=509, size 327\u00d7218px (dy=4px, dh=-27.25px), and its child div (the 1200px-wide scaled page container) moves by the same delta. The visible preview content is rescaled from 245.25px to 218px tall \u2014 a 27px (11%) height change of the design preview the user is comparing.',
    expected:
      "Once the comparison view has rendered, the preview boundary should keep a stable size and position. The sample's preview viewport is defined as 1200\u00d7900 (source constant Ye: width 1200, height 900), which is what the page first lays out (327\u00d7245.25px = 1200\u00d7900 scaled to 327px width); it should not silently change to a 1200\u00d7800 viewport and resize the preview after the page is settled.",
    report:
      'https://qa.replay.io/projects/proj-openai-loupe-nov-30-rerun-mx3h72j1/bugs/bug-mx3hywxw-p573'
  },
  {
    id: 'bug-mx3i9w47-omgy',
    title: 'Project renaming disappears on mobile',
    severity: 'high',
    category: 'UI polish',
    why: 'At 375 \u00d7 812 the mobile stylesheet hides the Project name field through a rule applying at 850 px or less. QA found no alternate naming control in the project menu or elsewhere, so mobile users lose a function available on desktop.',
    project: 'Architecture Studio',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-mobile-naming.webp',
    recording: {
      slug: 'sc-mobile-naming',
      window: [78723, 98723],
      portrait: true,
      frame: '/openai/frames/sc-mobile-naming.webp'
    },
    finding:
      'At 375 \u00d7 812 the mobile stylesheet hides the Project name field through a rule applying at 850 px or less. QA found no alternate naming control in the project menu or elsewhere, so mobile users lose a function available on desktop.',
    actual:
      'The fill fails with "element is not visible" in every reachable state. The input\'s containing .project-title block computes display:none at the 375px viewport (0x0 px rect, offsetParent false), hidden by the rule "@media (max-width: 850px) { .project-title { display: none; } }", and the expanded Project menu exposes only action menu items \u2014 never the name input.',
    expected:
      'The Project name input, a core header control of the room planner (the owner brief lists the planner with saved, nameable projects as core functionality), should remain visible and fillable in the mobile layout \u2014 reflowed into the mobile header or an accessible panel \u2014 so the fill action succeeds.',
    report:
      'https://qa.replay.io/projects/proj-openai-architecture-studio-nov-30-rerun-mx3h6imx/bugs/bug-mx3i9w47-omgy'
  },
  {
    id: 'bug-mx3hudqo-uurh',
    title: 'Placement instructions cover a dimension',
    severity: 'medium',
    category: 'UI polish',
    why: 'The \u201cPlace upholstered bed\u201d banner sits over the floor plan\u2019s \u201c6.00 m\u201d label. QA confirmed the opaque banner paints above the text and hides it while the user is positioning furniture.',
    project: 'Architecture Studio',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-placement-banner.webp',
    recording: {
      slug: 'sc-placement-banner',
      window: [54365, 74365],
      frame: '/openai/frames/sc-placement-banner.webp'
    },
    finding:
      'The \u201cPlace upholstered bed\u201d banner sits over the floor plan\u2019s \u201c6.00 m\u201d label. QA confirmed the opaque banner paints above the text and hides it while the user is positioning furniture.',
    actual:
      'The div.placement-banner pill "Place upholstered bed" paints over and hides the visible text "6.00 m". The two elements\' rects intersect over a 26\u00d710px region at x=631, y=195, and document.elementFromPoint at the overlap centroid (644,200) returns the covering element div.placement-banner rather than the text element, confirming the banner is on top and the label\'s text is hidden behind it.',
    expected:
      'The floor-plan dimension label "6.00 m" above the top dimension line should remain visible and readable when the placement banner is shown; the banner should be placed so it does not paint over in-flow plan annotations.',
    report:
      'https://qa.replay.io/projects/proj-openai-architecture-studio-nov-30-rerun-mx3h6imx/bugs/bug-mx3hudqo-uurh'
  },
  {
    id: 'bug-mx3hpdgw-xnkx',
    title: 'A detail drawer covers the first-load mobile view',
    severity: 'medium',
    category: 'UI polish',
    why: 'QA observed the Metric lineage drawer open before any interaction, covering the 375 \u00d7 812 viewport and hiding the dashboard. The report traces it to the initial render. The close control does work.',
    project: 'Pulse Dashboard',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-pulse-drawer.webp',
    recording: {
      slug: 'sc-pulse-drawer',
      window: [4500, 12000],
      portrait: true,
      frame: '/openai/frames/sc-pulse-drawer.webp'
    },
    finding:
      'QA observed the Metric lineage drawer open before any interaction, covering the 375 \u00d7 812 viewport and hiding the dashboard. The report traces it to the initial render. The close control does work.',
    actual:
      'The drawer is open on initial render before any user input: at the 2000ms frame the aside.lineage-drawer occupies rect left 0, top 0, width 375, height 812 \u2014 the full viewport \u2014 with position fixed and z-index 10. The topmost paint at the viewport centre is content inside the drawer (a <strong>workspace summary</strong> node whose ancestor chain ends at ASIDE.lineage-drawer), and the underlying hero/metric panels are obscured. Zero user interactions had been recorded at that point (the first click of the recording is at 17528ms).',
    expected:
      'The dashboard should load showing its primary content \u2014 the "Company Pulse" hero, heading actions and metric panels \u2014 with the "Metric lineage" detail drawer closed. The drawer should only open when the user performs an action (e.g. clicks a metric panel), as it does later in the recording when the "Weekly active users" click re-opens it.',
    report:
      'https://qa.replay.io/projects/proj-openai-pulse-dashboard-nov-30-rerun-mx3h5no9/bugs/bug-mx3hpdgw-xnkx'
  },
  {
    id: 'bug-mx3hcqu3-r2i7',
    title: 'A 344 KB font preload on a 395-character interface',
    severity: 'low',
    category: 'Performance',
    why: 'The homepage preloads the full InterVariable.woff2, 352,240 bytes decoded with the whole 100 to 900 weight axis, to render about 395 characters of UI labels. The browser downloads and parses all of it before any text appears.',
    project: 'Lumen',
    discovered: '2026-11-30',
    thumbnail: '/openai/frames/sc-lumen-font.webp',
    recording: {
      slug: 'sc-lumen-font',
      window: [5000, 15400],
      frame: '/openai/frames/sc-lumen-font.webp'
    },
    finding:
      'The homepage preloads the full InterVariable.woff2, 352,240 bytes decoded with the whole 100 to 900 weight axis, to render about 395 characters of UI labels. The browser downloads and parses all of it before any text appears.',
    actual:
      'The browser downloads and parses the full 352,240-byte (~344 KB decoded) InterVariable.woff2, a variable font declared for font-weight 100 900, from a single application request to /fonts/InterVariable.woff2, to render a page whose entire text content is ~395 characters of UI labels.',
    expected:
      'The page’s text should be served with a font payload sized to what the UI renders: a static or subset font, or a restricted weight range, of tens of kilobytes, so the client downloads and parses only the glyphs and weights the page uses.',
    report:
      'https://qa.replay.io/projects/proj-openai-lumen-nov-30-rerun-mx3h6xx5/bugs/bug-mx3hcqu3-r2i7'
  }
]

/** Slide 6 of the OpenAI deck: the reviewed set of 31 bugs, by category. */
export const DECK_BUG_TOTAL = 31
export const deckCategories: ReadonlyArray<readonly [string, number]> = [
  ['Functional failures', 14],
  ['Navigation and usability', 5],
  ['SEO', 4],
  ['Loading performance', 3],
  ['Rendering performance', 2],
  ['UI and layout', 2]
]

/** Slide 10: more findings, in the deck's two groups, by card id. */
export const moreFindingGroups: ReadonlyArray<{ title: string; ids: string[] }> = [
  {
    title: 'Functional and mobile UI',
    ids: ['bug-mx3i0qe1-tx1p', 'bug-mx3i2j06-0eo4', 'bug-mx3i1jt4-gyh7', 'bug-mx3i9w47-omgy']
  },
  {
    title: 'Performance',
    ids: ['bug-mx3hrhyu-70my', 'bug-mx3hcznq-rp6b', 'bug-mx3hcqu3-r2i7']
  }
]

export const cardById = (id: string) => showcaseCards.find((c) => c.id === id)
