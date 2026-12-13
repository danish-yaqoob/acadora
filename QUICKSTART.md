# Run Acadora on your device

**[Open Acadora in your browser](https://danish-yaqoob.github.io/acadora/)** on a phone or computer. You can start immediately without a download or an account. Choose a language and create a course, or choose **Skip for now → Quick tour** to explore.

The following instructions are for running your own copy. The live site and a local server have separate browser storage. [Back up your work](#protect-your-work) before moving between them.

You need [Node.js](https://nodejs.org/) 22.12 or later, which includes npm. Check the installation with `node --version` and `npm --version`. Use PowerShell on Windows or Terminal on macOS and Linux. The initial dependency download needs an internet connection. Acadora requires no account, database server or API key.

## 1. Get the project

[Download the ZIP](https://github.com/danish-yaqoob/acadora/archive/refs/heads/main.zip), extract it and open a terminal in the folder containing `package.json`. Or install [Git](https://git-scm.com/) and clone the repository.

```sh
git clone https://github.com/danish-yaqoob/acadora.git
cd acadora
```

## 2. Choose one package manager

### npm

```sh
npm install
npm run dev
```

On Windows, if PowerShell blocks `npm.ps1`, use `npm.cmd install` and `npm.cmd run dev`.

### pnpm with the committed lockfile

Use this option to match the dependency versions in GitHub Actions. Start from a clean checkout.

```sh
npm install --global pnpm@11.25.0
pnpm install --frozen-lockfile --config.node-linker=isolated
pnpm dev
```

## 3. Open your workspace

Open [http://127.0.0.1:5173](http://127.0.0.1:5173/) or the local URL printed by Vite. Keep the terminal running. Press **Ctrl+C** to stop it. To return, open the same folder and rerun `npm run dev` or `pnpm dev`.

Choose a language during setup, create a course or select **Skip for now**. Select **Dashboard → Quick tour** to browse nine screens or **Watch film** to play the 40-second introduction. Your data stays as you left it when you close the tour. To change language later, use **Settings → Language → 简体中文 → Save preferences** or **设置 → 语言 / Language → English → 保存偏好设置**.

## Install and work offline

Run these commands in the project folder. With pnpm, use `pnpm build` and `pnpm preview`.

```sh
npm run build
npm run preview
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173/) or the printed preview address online. Wait for **Acadora is ready to use offline**. Use **Install app** or **Add to Home Screen** where supported. Offline caching is active in production builds only. The tour works from the cached app, but the optional movie loads on request and may need a connection to the host.

**The preview and development ports have separate storage.** To carry records between them, use the backup steps below. Installed apps offer **Reload to update** when a new build is ready.

### On a phone

Open [Acadora on GitHub Pages](https://danish-yaqoob.github.io/acadora/) in the phone browser and wait for the offline-ready message. Use **Install app** or **Add to Home Screen** where available. A computer’s `127.0.0.1` address is only accessible on that computer. To host your own copy, see the [deployment instructions](docs/development.md#deployment).

## Protect your work

- Acadora stores records in IndexedDB and the active timer in localStorage. Use the same browser profile, hostname, protocol and port to reopen them. Private browsing, storage eviction and clearing site data can remove records.
- Download a complete backup in **Settings → Download complete JSON backup**. The app does not encrypt records or backups. Store the file privately. Anyone with access to your unlocked profile may see your data.
- To move to another device or address, first back up any records already there. Then choose **Settings → Restore JSON backup** on the destination. Confirm only if you want to **replace all existing records**. Imports are limited to 20 MB. The app validates the backup before replacing data in a single transaction.
- CSV exports for tasks and sessions and Markdown downloads for individual notes are useful for sharing. A full JSON backup is needed for restoring a workspace.
- There is no cloud sync or telemetry. Fonts and the optional film are served with Acadora. Previewing a Markdown note that contains a remote image can contact the image host.

## Update a checkout

Make a backup first, stop the server and run these commands in the existing clone.

```sh
git pull --ff-only
npm install
npm run dev
```

For pnpm, replace the last two commands with `pnpm install --frozen-lockfile` and `pnpm dev`. For production, rebuild and serve the new `dist/` at the same address. ZIP users can extract a fresh copy and follow the setup steps using the same browser and address.

[Back to Acadora](README.md) · [Developer notes](docs/development.md) · [简体中文](README.zh-CN.md)
