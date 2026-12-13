# Validation

## 0.3.0 — 2026-12-13

The release was checked on Windows with Node.js 24, pnpm 11.25.0 and a fresh frozen-lockfile install using isolated dependency resolution. ESLint, TypeScript, all 16 unit and component tests, the production build and five Playwright workflows in Google Chrome passed.

- Verified that the English tour visits all nine screens and leaves a saved course and workspace backup unchanged. Checked keyboard focus on exit, dismissal, manual navigation and the Simplified Chinese layout down to 320 CSS pixels.
- Checked the actual 40-second 1080p film on desktop and at a 390-pixel phone viewport. Both languages selected the matching 11-cue WebVTT track. Seeking showed the right caption. Tested chapter selection on a browser with H.264 support.
- Verified that the production service worker precaches 43 app assets and excludes film media. No media requests were made before choosing Watch film.
- Rechecked academic workflows, JSON restoration, language persistence, mobile navigation and production offline reload. Browser coverage uses simulated phone viewports. It does not establish compatibility with every phone or browser.

The [CI workflow](https://github.com/danish-yaqoob/acadora/actions/workflows/ci.yml) tests the lockfile on Linux with Node.js 22.

## 0.2.1 build regression — 2026-11-24

Reproduced the reported `workbox-window` resolution error using a fresh checkout and `pnpm install --frozen-lockfile --config.node-linker=isolated`. The previous local installation used a hoisted layout, which masked the missing direct dependency. Added `workbox-window` 7.4.1 to runtime dependencies and updated the lockfile; CI now explicitly selects isolated resolution.

Verified the corrected frozen-lockfile isolated install on Windows: lint, type checking, all 16 unit/component tests, production build (43 precached entries and generated `dist/sw.js`), and all 3 Playwright browser workflows passed. Browser checks used installed Chrome and included offline reload and language persistence. Remote Linux CI is checked separately after pushing the fix.

## 0.2.0 validation

Local release candidate tested on Windows using Node.js and installed Google Chrome through Playwright's Chromium driver. The source repository is published on GitHub; no hosted production deployment has been created. Version 0.2.0 adds Simplified Chinese.

### Executed checks for 0.2.0

| Check | Result |
| --- | --- |
| TypeScript strict type checking | Passed |
| ESLint | Passed |
| Vitest + React Testing Library | 16 tests passed |
| Vite production build | Passed; code split into application, database, charts, and Markdown chunks |
| Production PWA generation | Passed; 43 precached assets, including local fonts and icons |
| Playwright desktop workflow | Passed |
| Playwright 390px mobile workflow | Passed; no horizontal page overflow |
| Offline navigation and refresh | Passed against production service worker |
| Local HTTP preview | HTTP 200 |
| Screenshots | Desktop light/dark and mobile focus captured and visually inspected |
| License | Full 34,523-byte official AGPL-3.0 text downloaded from GNU |

Unit coverage includes database persistence after closing/reopening, course editing, task completion, backup round-trip, invalid version and dangling reference rejection, duplicate ID detection, course deletion with retained tasks, overlap boundaries, CSV formula escaping, study interval calculations, timestamp accuracy, pause exclusion, partial sessions, duplicate finish prevention, sleep overshoot, break exclusion, task actual-duration updates, and labeled preferences.

The desktop browser workflow covers first-time onboarding, course creation/editing, task creation/completion/filtering, planner scheduling, calendar navigation and examination creation, note autosave across refresh and Markdown preview, timer start/pause/partial recording, dark theme persistence, JSON download and actual file restoration, dashboard, analytics navigation, offline reload, and browser runtime error collection. The mobile workflow covers onboarding skip, menu navigation, focus controls, and viewport fit.

Local browser checks used `PLAYWRIGHT_CHANNEL=chrome`. CI uses Playwright’s downloaded Chromium.

## Known limitations

- Firefox, Safari, physical mobile devices, screen readers and a formal contrast and accessibility audit remain to be checked.
- The optional introduction requires an H.264/AAC-capable player and access to the media file. The guided tour works without the video.
- Use one active timer tab. Timer writes are idempotent for a shared session ID, but cross-tab start/pause leadership is not implemented.
- Session totals exclude pauses accurately. Attribution across date boundaries is proportional to wall-clock span and may distribute paused minutes approximately; pause segments are not separately stored.
- Planner blocks move by editing their time fields; drag-and-drop is not implemented. Multi-day calendar items are listed on their starting date.
- Task completion analytics use the latest update timestamp of tasks currently completed. There is no immutable completion ledger.
- Weekly charts show the current week; date filtering controls the summary metrics and course distribution. Heatmaps cover the last 140 days.
- Data is browser-local and unencrypted. There is no sync. Browser deletion, eviction, or a changed origin can lose records. JSON backups are essential.
- English and Simplified Chinese are implemented; additional languages remain future work.
- Notifications require a supported browser and permission. Closed apps do not send notifications. Open tabs reconcile timestamps after waking.
- Dependencies are locked for reproducibility. Review supported-version upgrades before long-term production operation; the chosen Vite/Recharts/ESLint major versions are older established APIs.
- The source repository is danish-yaqoob/acadora. Maintainers should enable private vulnerability reporting.

## Reproduce

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

Language coverage includes v1 database migration without data loss, legacy backup defaults, localized dates and dynamic labels, Chinese navigation across screens, task creation with stable enum values, unchanged user content, persisted language after refresh/offline reload, mobile layout, and switching back to English.
