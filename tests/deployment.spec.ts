import { test, expect } from '@playwright/test';

test('app icons, installation and offline navigation use the deployment path', async ({ page, baseURL }) => {
    await page.goto('./');
    await expect(page.getByRole('button', { name: 'Skip for now' })).toBeVisible();
    const url = (path: string) => new URL(path, baseURL).href;
    const logo = page.locator('.onboarding-intro img');
    await expect(logo).toHaveJSProperty('src', url('icon.svg'));
    await expect.poll(() => logo.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

    const manifestURL = url('manifest.webmanifest');
    await expect(page.locator('link[rel="manifest"]')).toHaveJSProperty('href', manifestURL);
    const manifest = await (await page.request.get(manifestURL)).json();
    expect(new URL(manifest.start_url, manifestURL).href).toBe(baseURL);
    expect(new URL(manifest.scope, manifestURL).href).toBe(baseURL);
    for (const icon of manifest.icons) {
        const src = new URL(icon.src, manifestURL).href;
        expect(src.startsWith(baseURL!)).toBe(true);
        const response = await page.request.get(src);
        expect(response.headers()['content-type']).toMatch(/^image\//);
    }
    const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope);
    expect(scope).toBe(baseURL);
});
