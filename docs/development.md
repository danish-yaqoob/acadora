# Developing Acadora

Follow the [pnpm installation steps](../QUICKSTART.md) with Node.js 22.12+ and pnpm 11.25.0. The lockfile and isolated layout match [GitHub Actions](../.github/workflows/ci.yml).

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

Build before running browser tests. Playwright starts the production preview on `127.0.0.1:4173`. Stop any existing server on that port before testing. To use installed Google Chrome, set `PLAYWRIGHT_CHANNEL=chrome`. In PowerShell, use `$env:PLAYWRIGHT_CHANNEL = "chrome"`. Test screenshots go to Playwright’s output directory.

## Deployment

The [live app](https://danish-yaqoob.github.io/acadora/) runs on GitHub Pages. The [CI workflow](../.github/workflows/ci.yml) tests the root build, rebuilds with the `/acadora/` base, then runs the browser tests against that build. Only a successful run on the original repository’s `main` branch can publish the tested `dist/` folder. Pull requests and tags run validation only.

To reproduce the Pages build after installing dependencies, run these commands and open [the local Pages preview](http://127.0.0.1:4173/acadora/).

```sh
pnpm exec vite build --base=/acadora/
pnpm exec vite preview --base=/acadora/
```

For a different project path, use the same path for both commands and include its trailing slash. Set `PAGES_BASE` to that path for the browser tests. For a site served from the root, use `pnpm build`. The manifest, service worker, icons and film follow Vite’s base path. The deployment contains static files only. Browser records stay on the device.

## Code map

| File | Responsibility |
| --- | --- |
| [data.ts](../src/data.ts) | Dexie tables, schemas, deletion rules, import validation, transactions, exports and calculations |
| [timer.ts](../src/timer.ts) | Timestamp-based focus timer and duplicate-safe recording |
| [App.tsx](../src/App.tsx) | Navigation, onboarding, dashboard, courses and tasks |
| [QuickTour.tsx](../src/QuickTour.tsx) | Optional tour, video controls and chapter times |
| [Editor.tsx](../src/Editor.tsx) | Course, task, study session and event forms |
| [Schedule](../src/Schedule.tsx), [Focus](../src/Focus.tsx), [Notes](../src/Notes.tsx), [Insights](../src/Insights.tsx), [Settings](../src/Settings.tsx) | Individual screens |
| [ui.tsx](../src/ui.tsx), [style.css](../src/style.css) | Shared controls, dialogs and responsive styling |
| [i18n.ts](../src/i18n.ts), [zh-CN.json](../src/zh-CN.json) | English and Simplified Chinese labels, date formatting and translations |

## Data and time

The Dexie database and backup format have separate versions. Database version 2 adds language preferences. Legacy backups default to English. Use a new migration for database changes. Preserve stable IDs and stored enum values across languages. Deleting a course detaches the associated records. Deleting a task clears linked references on study plans and sessions.

The app displays times in the device’s local time zone. Check plans after traveling or crossing a daylight-saving transition. Weeks start on the selected day. Active timers use wall-clock deadlines and preserve remaining milliseconds across pauses. Sleeping past a deadline caps the session at its intended length. On return, the app reconciles the timer. Browser notifications require permission and an open app. Keep one timer tab active because tabs do not coordinate ownership.

Total study seconds exclude pauses. For sessions spanning a date boundary, the app distributes those seconds proportionally to the wall-clock interval. A pause crossing midnight can make the daily split approximate. Completion statistics use the latest update of tasks currently marked complete. The weekly chart shows the current week and the heatmap covers 140 days.

## Tour and accessibility

The tour uses the app’s own navigation list and reads the active screen. It requires no sample records. Preserve keyboard navigation, focus restoration, the skip link, reduced-motion preferences and translated labels when adding screens. User-entered text stays in its original language.

The poster, 40-second H.264/AAC film and WebVTT captions live together in [public/media](../public/media). The player mounts only on request. Keep these files out of the Workbox precache to preserve the initial offline download size. If you edit the film, keep the chapter times, both caption tracks and [walkthrough](walkthrough.md) in sync. Verify playback on a browser with H.264 support, the reduced-motion poster and a narrow viewport. Use only fictional records in screenshots and media.

See [validation](../VALIDATION.md) for coverage and known limitations.
