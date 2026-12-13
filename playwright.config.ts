import { defineConfig } from '@playwright/test';

const base = process.env.PAGES_BASE ?? '/';
const baseURL = 'http://127.0.0.1:4173' + base;
export default defineConfig({
    testDir: './tests',
    fullyParallel: false,
    use: { baseURL, headless: true },
    webServer: {
        command: 'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4173 --strictPort --base=' + base,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
    },
    projects: [{
        name: 'chromium',
        use: {
            browserName: 'chromium',
            ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {}),
        },
    }],
});
