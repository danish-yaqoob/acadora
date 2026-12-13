[![Acadora. Your academic life, organized.](docs/media/cover.png)](https://danish-yaqoob.github.io/acadora/)

<p align="center">
  <a href="https://danish-yaqoob.github.io/acadora/"><strong>Open Acadora</strong></a> ·
  <a href="#run-locally"><strong>Run locally</strong></a> ·
  <a href="https://github.com/danish-yaqoob/acadora/raw/refs/heads/main/public/media/acadora.mp4"><strong>Download the 40-second film</strong></a> ·
  <a href="QUICKSTART.md">Setup guide</a> ·
  <a href="README.zh-CN.md">简体中文</a>
</p>

**Acadora is a free, open-source study planner for students.** Give an assignment a deadline, put time for it on your calendar, and start a focus session linked to the same task. Your courses, notes and study history stay in your browser. No account, ads or subscription.

<p align="center">
  <a href="https://github.com/danish-yaqoob/acadora/actions/workflows/ci.yml"><img alt="Build and test status" src="https://github.com/danish-yaqoob/acadora/actions/workflows/ci.yml/badge.svg?branch=main"></a>
  &nbsp; <a href="CHANGELOG.md">v0.3.0</a> &nbsp; · &nbsp; <a href="LICENSE">AGPL-3.0-only</a> &nbsp; · &nbsp; English &amp; 简体中文
</p>

## A report due at six

Maya has two deadlines today. Her reef survey report comes first. She blocks out 4 to 5 pm, sets a 25-minute timer and turns her field notes into a draft. At the end of the week, she can see how much time she gave each course.

<p align="center">
  <a href="https://github.com/danish-yaqoob/acadora/raw/refs/heads/main/public/media/acadora.mp4">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="public/media/poster.webp">
      <img width="800" src="docs/media/preview.gif" alt="Acadora preview. Maya picks her reef report, schedules an hour, starts a focus timer and reviews the week's study time. Select to download the full film.">
    </picture>
  </a>
</p>

[Open Acadora in your browser](https://danish-yaqoob.github.io/acadora/) and choose **Skip for now → Quick tour → Watch film** to see the introduction. The full 1080p film has music and selectable [English](public/media/acadora.en.vtt) and [Simplified Chinese](public/media/acadora.zh-CN.vtt) captions. [Read the illustrated walkthrough](docs/walkthrough.md).

The example uses fictional records. Your workspace starts empty, and taking the tour leaves your records untouched.

## Run locally

The [live app](https://danish-yaqoob.github.io/acadora/) works without installing software. If you prefer to run your own copy, follow the steps below. The live and local versions have separate workspaces. Use a [JSON backup](QUICKSTART.md#protect-your-work) to move your records.

Install [Node.js](https://nodejs.org/) 22.12 or newer and [Git](https://git-scm.com/). Open PowerShell on Windows or Terminal on macOS or Linux.

```sh
git clone https://github.com/danish-yaqoob/acadora.git
cd acadora
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173/) or the address Vite prints. Keep the terminal open. Press **Ctrl+C** to stop, then run `npm run dev` in the same folder whenever you want to return.

**Prefer a ZIP?** [Download the source](https://github.com/danish-yaqoob/acadora/archive/refs/heads/main.zip), extract it and open a terminal in the folder containing `package.json`. Run `npm install` and `npm run dev`.

For the locked pnpm setup, offline installation, phone access and updates, follow the [setup guide](QUICKSTART.md).

## Plan your first study session

1. **Create a course.** Give it a name and a color. If you skipped setup, go to **My Courses → New course**.
2. **Pick one assignment.** Add it in **Tasks** with a deadline, priority and time estimate. Link it to your course.
3. **Make time for it.** Schedule a block in **Study Planner**. Check **Calendar** for conflicts with classes or exams.
4. **Start a focus session.** Choose the assignment in **Focus Timer**. Pauses and breaks stay out of your study totals.
5. **Keep your work together.** Save a Markdown note under the course. Open **Analytics** to compare time by subject and see your weekly rhythm.

[Desktop dashboard](docs/dashboard-desktop.png) · [Dark theme](docs/dashboard-dark.png) · [Mobile timer](docs/focus-mobile.png) · [中文界面](docs/dashboard-chinese.png)

## Make it yours

Choose **Settings → Language → 简体中文 → Save preferences** to switch languages. To switch back, choose **设置 → 语言 / Language → English → 保存偏好设置**. Your own writing stays in its original language. You can also change the theme, daily goal, timer lengths and first day of the week.

**Keep a backup.** Records are local to the browser profile and site address, including its port. Acadora has no cloud sync or telemetry. It does not encrypt your records or backups. Before clearing site data or moving devices, use **Settings → Download complete JSON backup**. Restoring a backup **replaces the destination workspace**. Keep the file private.

The production app works offline once it has cached its files. The optional film loads only when you open it. [Learn about storage, exports and offline access](QUICKSTART.md#protect-your-work).

## Build with us

Acadora uses React, TypeScript, Vite and Dexie. The [developer notes](docs/development.md) cover the data model, timer behavior, accessibility and test commands. See [validation and limitations](VALIDATION.md) for the tested environments.

[Contributing](CONTRIBUTING.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md)

Released under the [GNU Affero General Public License v3.0 only](LICENSE).
