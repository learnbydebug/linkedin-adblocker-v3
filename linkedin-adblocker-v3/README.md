This folder is supposed to be loaded in chorome extension - developer mode. The folder is unit of deployment.
Unpack Extension: linkedin-adblocker-v3

This is Manifest v3, hence the name.

<hr>
Mental Model:

╔══════════════════════════════════════════════════════════════════════════╗
║  LAYER 1 · PRIVILEGE          │  LAYER 2 · LOGIC          │  LAYER 3 · TEST ║
╠═══════════════════════════════╪═══════════════════════════╪══════════════════╣
║  manifest.json                │  findPromotedLabel        │  fixture.html    ║
║    └ identity + permissions   │    └ TreeWalker SHOW_TEXT │    └ contract    ║
║  background.js                │  findPostContainer        │  setup.js        ║
║    └ chrome.webNavigation     │    └ walk-up heuristic    │    └ chrome mock ║
║  content.js                   │  hidePost                 │  test.js         ║
║    └ page DOM access          │    └ idempotent write     │    └ assertions  ║
║                               │  removePromotedPosts      │                  ║
║                               │    └ orchestration        │                  ║
║                               │  startObserver            │                  ║
║                               │    └ MutationObserver     │                  ║
╠═══════════════════════════════╪═══════════════════════════╪══════════════════╣
║  "Can I touch chrome.*?"      │  "What does it do?"       │  "How do I know  ║
║  → decides which file         │  → pure vs. side-effect   │   it works?"     ║
╚═══════════════════════════════╧═══════════════════════════╧══════════════════╝

<hr>
ASCII CHART

                        ┌─────────────────────────────────────┐
                        │      LinkedIn AdBlocker V3          │
                        │   "Find Promoted → walk up → hide"  │
                        └──────────────────┬──────────────────┘
                                           │
        ┌──────────────────┬───────────────┼───────────────┬──────────────────┐
        │                  │               │               │                  │
        ▼                  ▼               ▼               ▼                  ▼
┌───────────────┐  ┌───────────────┐  ┌───────────┐  ┌───────────────┐  ┌───────────────┐
│  PRINCIPLE    │  │  PRIVILEGE    │  │  DATA     │  │  TEST         │  │  DESIGN       │
│               │  │  BOUNDARIES   │  │  FLOW     │  │  BOUNDARIES   │  │  DECISIONS    │
└───────┬───────┘  └───────┬───────┘  └─────┬─────┘  └───────┬───────┘  └───────┬───────┘
        │                  │                │                │                  │
        ▼                  ▼                ▼                ▼                  ▼
  Pure DOM filter    manifest.json    DOM feed        fixture.html      No bundler
  No network         Only required    ──────▶         Input contract    Source=ship
  Text "Promoted"    Permissions      scan            Normal+promoted   IIFE private
  Fragile / cheap    Hand-written     ──────▶         >200 chars body   Text-match only
  MutationObserver   background.js    find label      setup.js          Heuristic walk
  Event-driven       Extension ctx    ──────▶         chrome mock       Least privilege
  Debounced 100ms    SPA fallback     walk up         __TEST__ flag     Narrow host
                     content.js       ──────▶         test.js           document_idle
                     Page ctx         hide container  Assertions only
                     IIFE wrapper     ──────▶         beforeEach reset
                                      re-trigger      Idempotency guard

                                      