// Lovable pitch page data: compiled from the PDF report and Replay Hub evidence pages.
//
// Recording IDs (for replay embeds — use https://app.replay.io/recording/<id>?point=<time>):
//   TrackMyInfluencer stale sub: d2d9d48f-74ca-4f8f-b18f-5e83a670d25c (frame @ 212291)
//   Kbag VAT dialog:             02fdb6ed-4b97-4f91-8a62-ce64e3482838 (frame @ 5285)
//   MagiCan mobile signin:       aea775d6-f4dc-405d-9510-44ffdb421fb5 (frame @ 57632)
//   UNTITLED WebGL crash:        f7d2fd81-f057-4437-b4ef-0f082f5f6c28 (frame @ 200274)
//   PrintPigeon counter:         77004ffa-d118-488f-aa9e-951cb5efa698 (frame @ 54905)
//   Kbag raw markdown:           d008d91f-11a8-4d15-87c8-1060034b52cd (frame @ 372700)
//   Endorphin dead-end:          edf0e5dc-ca0a-4c05-9d07-2956517d19fa (frame @ 302770)
//   Endorphin hydration:         716999ca-a822-4806-806c-5eb5bf5d2bd1 (frame @ 2592)
//   UNTITLED URL state:          d08f128c-bc4b-4a89-914a-6b1bf361e80b (frame @ 69947)
//
import type { BugCardData } from '~/app/openai/components/OpenAIBugCards'

export type LovableApp = {
  name: string
  blurb: string
  live: string
  shot: string
  bugs: number
  project: string
}

export const lovableApps: LovableApp[] = [
  {
    name: 'TrackMyInfluencer',
    blurb:
      'An influencer marketing dashboard for tracking campaigns, managing influencers and monitoring ROI.',
    live: 'https://trackmyinfluencer.com/',
    shot: '', // App is offline — add screenshot when available
    bugs: 11,
    project: 'https://qa.replay.io/p/proj-lovable-trackmyinfluencer-mvv57ao0/overview'
  },
  {
    name: 'Kbag',
    blurb:
      'A Swedish e-commerce store for garden soil and compost with delivery, volume calculators and driver tools.',
    live: 'https://kbag.se/',
    shot: '/lovable/apps/kbag.webp',
    bugs: 8,
    project: 'https://qa.replay.io/p/proj-lovable-kbag-mvv57gdh/overview'
  },
  {
    name: 'MagiCan',
    blurb: 'A collectible can scanning and community app with sign-in, presentations and leaderboards.',
    live: 'https://magican.lovable.app/',
    shot: '/lovable/apps/magican.webp',
    bugs: 7,
    project: 'https://qa.replay.io/p/proj-lovable-magican-mvv5785n/overview'
  },
  {
    name: 'UNTITLED',
    blurb: 'A tattoo studio booking experience with artist portfolios, galleries and 3D placement preview.',
    live: 'https://untitledamsterdam.lovable.app/',
    shot: '/lovable/apps/untitled.webp',
    bugs: 7,
    project: 'https://qa.replay.io/p/proj-lovable-untitled-mvtv0xnq/overview'
  },
  {
    name: 'PrintPigeon',
    blurb: 'A UK letter printing and mailing service with an online editor and delivery tracking.',
    live: 'https://printpigeon.co.uk/',
    shot: '/lovable/apps/printpigeon.webp',
    bugs: 6,
    project: 'https://qa.replay.io/p/proj-lovable-printpigeon-mvv57d6d/overview'
  },
  {
    name: 'Endorphin',
    blurb: 'A club events website with booking, membership passes and an event calendar.',
    live: 'https://endorphin-spark-flow.lovable.app/',
    shot: '/lovable/apps/endorphin.webp',
    bugs: 5,
    project: 'https://qa.replay.io/p/proj-lovable-endorphin-mvtv1prx/overview'
  },
  {
    name: 'Lumoo Air',
    blurb: 'An air quality monitoring platform with pricing, sign-up and a creation studio.',
    live: 'https://air.lumoo.ai/',
    shot: '/lovable/apps/lumoo-air.webp',
    bugs: 7,
    project: 'https://qa.replay.io/p/proj-lovable-lumoo-air-mvv57jif/overview'
  },
  {
    name: 'DummyForms',
    blurb: 'An online form builder with drag-and-drop fields, templates and a dashboard.',
    live: 'https://dummyforms.com/',
    shot: '/lovable/apps/dummyforms.webp',
    bugs: 9,
    project: 'https://qa.replay.io/p/proj-lovable-dummyforms-mvv575ut/overview'
  }
]

export const SHOWCASE_BUG_TOTAL = lovableApps.reduce((n, a) => n + a.bugs, 0)

// ---------------------------------------------------------------------------
// Functional bugs (the nine from the PDF report, ordered by demo strength)
// ---------------------------------------------------------------------------

export const showcaseCards: BugCardData[] = [
  {
    id: 'bug-mvve64wo-n921',
    title: 'Add Influencer rejected after deleting the only influencer',
    severity: 'high',
    category: 'Functional failure',
    why: 'Deleting the only influencer succeeds, but the Starter plan count stays cached at one. Adding a replacement is immediately rejected with "Subscription Limit Reached" until the page is refreshed. A paying user is blocked by stale state.',
    project: 'TrackMyInfluencer',
    discovered: '2026-10-31',
    thumbnail: '/lovable/frames/trackmyinfluencer-stale-sub.jpg',
    finding:
      'The delete succeeds (HTTP 204) and the list refreshes to zero rows, but the plan count remains cached at one. The freed slot cannot be reused without refreshing.',
    actual:
      'After deleting the sole influencer, clicking "Add Influencer" shows the "Subscription Limit Reached" modal. The submit guard reads a stale influencer-count cache that was never refreshed by the delete flow. The list is empty but the plan thinks it is full.',
    expected:
      'After a successful delete, the influencer count cache should be invalidated so that adding a new influencer is immediately allowed without requiring a manual page refresh.',
    report:
      'https://qa.replay.io/p/proj-lovable-trackmyinfluencer-mvv57ao0/bugs/bug-mvve64wo-n921'
  },
  {
    id: 'bug-mvvchoxn-k3i6',
    title: 'VAT dialog blocks cookie consent on first mobile load',
    severity: 'high',
    category: 'Functional failure',
    why: 'On first mobile load, the VAT dialog\'s scrim intercepts clicks on the cookie consent dialog. "Allow all" cannot be clicked and the VAT controls are hidden underneath. Every first-time mobile visitor is trapped between two dialogs.',
    project: 'Kbag',
    discovered: '2026-10-31',
    thumbnail: '/lovable/frames/kbag-vat-dialog.jpg',
    finding:
      'The VAT dialog renders with a full-screen scrim above the Cookiebot consent banner. The scrim intercepts pointer events, so "Allow all" is unreachable. The VAT dialog\'s own controls are partially hidden behind the consent UI.',
    actual:
      'On first mobile load at kbag.se, both the cookie consent dialog and the VAT dialog appear. The VAT dialog\'s scrim sits above the consent banner in z-order and intercepts all clicks. The "Allow all" button cannot be tapped, and the VAT dialog\'s input is partially obscured.',
    expected:
      'The cookie consent dialog should be interactable on first load. Either the VAT dialog should wait until consent is resolved, or its scrim should not cover the consent UI.',
    report:
      'https://qa.replay.io/p/proj-lovable-kbag-mvv57gdh/bugs/bug-mvvchoxn-k3i6'
  },
  {
    id: 'bug-mvvbdq84-c8ys',
    title: 'Mobile sign-in is unreachable below 768 px',
    severity: 'high',
    category: 'Functional failure',
    why: 'Below 768 px the sign-in page is replaced by a "For the Best Experience" interstitial. The "Want to explore anyway?" text is plain text with no link or action. Mobile sign-in and registration are completely unreachable.',
    project: 'MagiCan',
    discovered: '2026-10-31',
    thumbnail: '/lovable/frames/magican-mobile-signin.jpg',
    finding:
      'At mobile viewport widths, the /auth page renders a "For the Best Experience, Use Desktop" interstitial instead of the sign-in form. The only escape text "Want to explore anyway?" has no click handler or link.',
    actual:
      'Navigating to /auth on a mobile viewport shows the interstitial with no way to proceed. The "Want to explore anyway?" text is a plain <p> element with no onClick, no href, and no interactive role. Users cannot sign in, register, or dismiss the interstitial.',
    expected:
      'The sign-in page should be functional at mobile viewport widths. If a desktop recommendation is shown, the "Want to explore anyway?" text should be a working link or button that reveals the sign-in form.',
    report:
      'https://qa.replay.io/p/proj-lovable-magican-mvv5785n/bugs/bug-mvvbdq84-c8ys'
  },
  {
    id: 'bug-mvtwh7ej-wz3v',
    title: 'WebGL failure crashes the booking wizard',
    severity: 'high',
    category: 'Functional failure',
    why: 'A WebGL initialization error at the 3D tattoo placement step replaces the entire app with a fallback screen. One graphics failure takes down the whole booking wizard.',
    project: 'UNTITLED',
    discovered: '2026-10-31',
    thumbnail: '/lovable/frames/untitled-webgl-crash.jpg',
    finding:
      'The 3D placement step attempts to initialize a WebGL context. When initialization fails, the error is unhandled and the entire React tree unmounts, leaving only a fallback screen.',
    actual:
      'At the placement step of the booking flow, the app throws a WebGL initialization error. Instead of gracefully degrading, the error propagates and replaces the entire UI with a generic fallback. The booking cannot continue.',
    expected:
      'WebGL features should degrade gracefully. If 3D placement is unavailable, the booking flow should continue with a 2D fallback or skip the placement step, not crash the entire app.',
    report:
      'https://qa.replay.io/p/proj-lovable-untitled-mvtv0xnq/bugs/bug-mvtwh7ej-wz3v'
  },
  {
    id: 'bug-mvvbkc2f-z1j6',
    title: 'Character counter stuck at zero while typing',
    severity: 'medium',
    category: 'Functional failure',
    why: 'The letter editor\'s character counter stays at "0 characters" while text is typed. The counter never updates. The letter text itself is not lost, but the feedback is broken.',
    project: 'PrintPigeon',
    discovered: '2026-10-31',
    thumbnail: '/lovable/frames/printpigeon-counter.jpg',
    finding:
      'The character counter in the letter editor remains at "0 characters" regardless of the input length. The counter\'s state is never connected to the editor\'s content.',
    actual:
      'Typing text into the letter editor leaves the character counter displaying "0 characters" at all times. The counter element is present and visible but its value never changes.',
    expected:
      'The character counter should update in real time as the user types, reflecting the current length of the letter content.',
    report:
      'https://qa.replay.io/p/proj-lovable-printpigeon-mvv57d6d/bugs/bug-mvvbkc2f-z1j6'
  },
  {
    id: 'bug-mvveyhay-jd6d',
    title: 'Product cards show raw Markdown instead of formatted text',
    severity: 'medium',
    category: 'Functional failure',
    why: 'Product cards display raw Markdown source ("# **Växtjord A …**") in place of formatted descriptions, across many products. Obvious to any shopper.',
    project: 'Kbag',
    discovered: '2026-10-31',
    thumbnail: '/lovable/frames/kbag-raw-markdown.jpg',
    finding:
      'Product descriptions stored as Markdown are rendered as raw text in the product cards. Headings, bold markers and other Markdown syntax are displayed as-is.',
    actual:
      'Product cards across the catalog show raw Markdown in descriptions: "# **Växtjord A …**" appears as literal text with hash marks and asterisks visible to the shopper.',
    expected:
      'Product descriptions should be rendered as formatted HTML. Markdown syntax should be parsed and converted to styled headings, bold text and other formatting.',
    report:
      'https://qa.replay.io/p/proj-lovable-kbag-mvv57gdh/bugs/bug-mvveyhay-jd6d'
  },
  {
    id: 'bug-mvtxjio6-xgcz',
    title: 'Pass flow reaches a dead end with no explanation',
    severity: 'medium',
    category: 'Functional failure',
    why: 'After completing persona questions and entering a valid name and email, the pass button stays disabled because no future event exists. The page gives no explanation. A dead-end flow.',
    project: 'Endorphin',
    discovered: '2026-10-31',
    thumbnail: '/lovable/frames/endorphin-dead-end.jpg',
    finding:
      'The pass purchase CTA requires a future event to be selected, but no future events are available. The button stays disabled with no message explaining why.',
    actual:
      'After answering persona questions and entering valid contact details, the "Get Pass" button remains in a disabled state. No validation message, tooltip or explanation is shown. The user has no way to know why the form won\'t submit.',
    expected:
      'If no future event is available, the form should display a message explaining the situation (e.g. "No upcoming events — check back soon") instead of silently disabling the submit button.',
    report:
      'https://qa.replay.io/p/proj-lovable-endorphin-mvtv1prx/bugs/bug-mvtxjio6-xgcz'
  },
  {
    id: 'bug-mvtwgmmm-vxwe',
    title: 'React hydration mismatch on date-dependent badge',
    severity: 'low',
    category: 'Framework issue',
    why: 'Event-detail pages throw a React hydration mismatch around the date-dependent "PAST" badge. Server and client render differently because the date check produces different results. The page still recovers.',
    project: 'Endorphin',
    discovered: '2026-10-31',
    thumbnail: '/lovable/frames/endorphin-hydration.jpg',
    finding:
      'The server renders the event card without the "PAST" badge, but the client adds it during hydration because the current date has passed the event date. React logs a hydration mismatch warning.',
    actual:
      'On event-detail pages, React logs a hydration mismatch error. The server-rendered HTML omits the "PAST" badge, but the client-side hydration adds it, causing a brief flash and a console warning.',
    expected:
      'Date-dependent UI should produce the same output on server and client. The "PAST" badge logic should use a consistent date source or defer the check to the client with useEffect.',
    report:
      'https://qa.replay.io/p/proj-lovable-endorphin-mvtv1prx/bugs/bug-mvtwgmmm-vxwe'
  },
  {
    id: 'bug-mvtx10q4-gdzm',
    title: 'Workspace views are not in the URL',
    severity: 'medium',
    category: 'Navigation',
    why: 'Artist workspace views (Today, Calendar, Flash, Custom, Activity) live only in component state. Reload and Back cannot restore the chosen view. A common pattern in generated apps.',
    project: 'UNTITLED',
    discovered: '2026-10-31',
    thumbnail: '/lovable/frames/untitled-url-state.jpg',
    finding:
      'Switching between workspace views changes the displayed content but never updates the URL or browser history. The view selection is stored only in React state.',
    actual:
      'Clicking between Today, Calendar, Flash, Custom and Activity views updates the UI but the URL stays the same. Pressing Back navigates away from the page entirely, and reloading always returns to the default view.',
    expected:
      'Each workspace view should have its own URL (e.g. a hash or query parameter) so that reload, Back, Forward and sharing a link all preserve the selected view.',
    report:
      'https://qa.replay.io/p/proj-lovable-untitled-mvtv0xnq/bugs/bug-mvtx10q4-gdzm'
  }
]

// ---------------------------------------------------------------------------
// Cross-app performance pattern bugs (for the "more findings" tabs)
// ---------------------------------------------------------------------------

export const bundleCards: BugCardData[] = [
  {
    id: 'bug-mvvcccog-22we',
    title: '4.4 MB bundle with no route splitting',
    severity: 'high',
    category: 'Bundle size',
    why: 'kbag.se ships a 4.4 MB bundle that includes admin, superadmin and driver tools on every page. No code splitting separates public shopping from internal tooling.',
    project: 'Kbag',
    report: 'https://qa.replay.io/p/proj-lovable-kbag-mvv57gdh/bugs/bug-mvvcccog-22we'
  },
  {
    id: 'bug-mvv6ftu0-o6bz',
    title: '2.4 MB bundle includes admin dashboard on public pages',
    severity: 'high',
    category: 'Bundle size',
    why: 'The 2.4 MB main bundle includes the admin blog, ticket dashboard and a Tiptap rich-text editor on every public page load.',
    project: 'TrackMyInfluencer',
    report: 'https://qa.replay.io/p/proj-lovable-trackmyinfluencer-mvv57ao0/bugs/bug-mvv6ftu0-o6bz'
  },
  {
    id: 'bug-mvveebb3-dndf',
    title: '2.26 MB bundle includes full PDF library on every page',
    severity: 'medium',
    category: 'Bundle size',
    why: 'The 2.26 MB bundle includes a full PDF library used by one rarely opened menu item, downloaded and parsed on every page load.',
    project: 'MagiCan',
    report: 'https://qa.replay.io/p/proj-lovable-magican-mvv5785n/bugs/bug-mvveebb3-dndf'
  },
  {
    id: 'bug-mvv7qnat-25e2',
    title: '1.67 MB bundle ships wallet and watermarking code on pricing page',
    severity: 'medium',
    category: 'Bundle size',
    why: 'The 1.67 MB bundle eagerly loads wallet sign-in and video-watermarking code on the pricing page, neither of which is used there.',
    project: 'Lumoo Air',
    report: 'https://qa.replay.io/p/proj-lovable-lumoo-air-mvv57jif/bugs/bug-mvv7qnat-25e2'
  }
]

export const imageCards: BugCardData[] = [
  {
    id: 'bug-mvveh5xl-dgto',
    title: '4.2 MB JPEG for an 864 px blog image',
    severity: 'medium',
    category: 'Image optimization',
    why: 'A 5184 px wide JPEG is served at its full original size (4.2 MB) for an 864 px display slot on the blog.',
    project: 'TrackMyInfluencer',
    report: 'https://qa.replay.io/p/proj-lovable-trackmyinfluencer-mvv57ao0/bugs/bug-mvveh5xl-dgto'
  },
  {
    id: 'bug-mvtx2pqr-wlhk',
    title: '~10 MB of gallery PNGs on a single page',
    severity: 'high',
    category: 'Image optimization',
    why: 'The gallery page serves roughly 10 MB of unoptimized PNG images, plus a 2.69 MB hero image and a 2.2 MB artist portrait.',
    project: 'UNTITLED',
    report: 'https://qa.replay.io/p/proj-lovable-untitled-mvtv0xnq/bugs/bug-mvtx2pqr-wlhk'
  },
  {
    id: 'bug-mvve0ds4-9kow',
    title: '1.35 MB PNG in a 292 px product tile',
    severity: 'medium',
    category: 'Image optimization',
    why: 'A 1024 px wide product image is served as a full 1.35 MB PNG into a 292 × 292 px grid tile.',
    project: 'Kbag',
    report: 'https://qa.replay.io/p/proj-lovable-kbag-mvv57gdh/bugs/bug-mvve0ds4-9kow'
  },
  {
    id: 'bug-mvv7otob-l0zi',
    title: '1.7 MB background JPEG on the pricing page',
    severity: 'medium',
    category: 'Image optimization',
    why: 'The pricing page background is a single 1,742 KB JPEG downloaded at full resolution regardless of viewport.',
    project: 'Lumoo Air',
    report: 'https://qa.replay.io/p/proj-lovable-lumoo-air-mvv57jif/bugs/bug-mvv7otob-l0zi'
  },
  {
    id: 'bug-mvtw8qni-talc',
    title: '1.1 MB photo for a 24 px calendar thumbnail',
    severity: 'medium',
    category: 'Image optimization',
    why: 'A full-resolution event photo (1.1 MB) is served for a small calendar thumbnail displayed at roughly 24 px.',
    project: 'Endorphin',
    report: 'https://qa.replay.io/p/proj-lovable-endorphin-mvtv1prx/bugs/bug-mvtw8qni-talc'
  },
  {
    id: 'bug-mvv9sb59-l4ij',
    title: '912 KB PNG for a 24 px avatar',
    severity: 'medium',
    category: 'Image optimization',
    why: 'A 1080 px wide PNG (912 KB) is served for a 24 × 24 px avatar display.',
    project: 'MagiCan',
    report: 'https://qa.replay.io/p/proj-lovable-magican-mvv5785n/bugs/bug-mvv9sb59-l4ij'
  }
]

export const layoutShiftCards: BugCardData[] = [
  {
    id: 'bug-mvvaph5v-fu7t',
    title: 'Dashboard card row jumps 188 px when subscription status loads',
    severity: 'medium',
    category: 'Layout shift',
    why: 'The async subscription-status query inserts the Starter Plan block above the dashboard content with no reserved space, shifting the card row down 188 px.',
    project: 'TrackMyInfluencer',
    report: 'https://qa.replay.io/p/proj-lovable-trackmyinfluencer-mvv57ao0/bugs/bug-mvvaph5v-fu7t'
  },
  {
    id: 'bug-mvvbm8f2-p8kc',
    title: 'Campaign tabs and search bar jump 92 px',
    severity: 'medium',
    category: 'Layout shift',
    why: 'Async budget-allocation rows pop into the Campaigns page with no reserved space, pushing the tab strip and search bar down 92 px.',
    project: 'TrackMyInfluencer',
    report: 'https://qa.replay.io/p/proj-lovable-trackmyinfluencer-mvv57ao0/bugs/bug-mvvbm8f2-p8kc'
  },
  {
    id: 'bug-mvvbwt4j-0rki',
    title: 'Sign In button jumps 71 px when verification widget loads',
    severity: 'medium',
    category: 'Layout shift',
    why: 'The async verification widget slot injects 71 px of content after the login form settles, pushing the Sign In button down.',
    project: 'Lumoo Air',
    report: 'https://qa.replay.io/p/proj-lovable-lumoo-air-mvv57jif/bugs/bug-mvvbwt4j-0rki'
  }
]

// ---------------------------------------------------------------------------
// Aggregate counts for the bar chart
// ---------------------------------------------------------------------------

export const DECK_BUG_TOTAL = 26

export const deckCategories: ReadonlyArray<readonly [string, number]> = [
  ['Functional failures', 9],
  ['Unresized images', 6],
  ['Oversized bundles', 4],
  ['Redundant/slow requests', 4],
  ['Layout shift', 3]
]

// ---------------------------------------------------------------------------
// "More findings" tabs
// ---------------------------------------------------------------------------

export const moreFindingGroups: ReadonlyArray<{ title: string; cards: BugCardData[] }> = [
  {
    title: 'Oversized bundles',
    cards: bundleCards
  },
  {
    title: 'Unresized images',
    cards: imageCards
  },
  {
    title: 'Layout shift',
    cards: layoutShiftCards
  }
]

export const cardById = (id: string) => showcaseCards.find((c) => c.id === id)
