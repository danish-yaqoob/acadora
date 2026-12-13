import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

async function records(page: Page) {
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download complete JSON backup' }).click();
    const data = JSON.parse(await readFile(await (await download).path(), 'utf8'));
    delete data.exportedAt;
    return data;
}

test('Quick tour visits the real screens without changing saved data', async ({ page }) => {
    const films: string[] = [];
    page.on('request', request => {
        if (request.url().endsWith('/media/acadora.mp4')) films.push(request.url());
    });
    await page.goto('./');
    await page.getByLabel('Preferred name').fill('Ada');
    await page.getByRole('button', { name: 'Create my first course' }).click();
    await page.getByLabel('Course name').fill('Art History');
    await page.getByRole('button', { name: 'Save course', exact: true }).click();
    const nav = page.getByRole('navigation');
    await nav.getByRole('button', { name: 'Settings' }).click();
    const before = await records(page);
    await nav.getByRole('button', { name: 'Dashboard' }).click();
    const start = page.getByRole('button', { name: 'Quick tour' });
    await start.click();
    const tour = page.getByRole('region', { name: 'Quick tour' });
    const next = tour.getByRole('button', { name: 'Next' });
    await expect(next).toBeFocused();
    await expect(tour).toContainText('1 / 9');
    expect(films).toHaveLength(0);
    const watch = tour.getByRole('button', { name: 'Watch film' });
    await watch.click();
    const film = page.getByRole('dialog').locator('video');
    await expect(film).toBeVisible();
    await expect(film).toHaveAttribute('src', /acadora\.mp4$/);
    await expect(film.locator('track[default]')).toHaveAttribute('srclang', 'en');
    // Some Linux Chromium builds omit H.264. Always check that the production
    // server serves the media, then exercise playback where the codec exists.
    const video = await page.request.get('./media/acadora.mp4', { headers: { Range: 'bytes=0-31' } });
    expect(video.ok()).toBe(true);
    expect(video.headers()['content-type']).toContain('video/mp4');
    expect((await video.body()).toString('ascii', 4, 8)).toBe('ftyp');
    for (const lang of ['en', 'zh-CN']) {
        const track = await page.request.get('./media/acadora.' + lang + '.vtt');
        expect(track.headers()['content-type']).toContain('text/vtt');
        expect(await track.text()).toMatch(/^WEBVTT\s+00:00:00\.000 --> /);
    }
    if (await film.evaluate((el: HTMLVideoElement) => el.canPlayType('video/mp4; codecs="avc1.640028, mp4a.40.2"'))) {
        await expect.poll(() => film.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0);
        await expect.poll(() => film.evaluate((el: HTMLVideoElement) => el.textTracks[0].cues?.length ?? 0)).toBeGreaterThan(0);
        await page.getByLabel('Jump to chapter').selectOption('22');
        await expect.poll(() => film.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThanOrEqual(22);
    }
    await page.keyboard.press('Escape');
    await expect(film).toHaveCount(0);
    await expect(watch).toBeFocused();
    await next.click();
    await expect(page.getByRole('button', { name: 'Art History', exact: true })).toBeVisible();
    await tour.getByRole('button', { name: 'Back' }).click();
    await expect(next).toBeFocused();
    for (const title of ['My Courses', 'Tasks', 'Study Planner', 'Calendar', 'Focus Timer', 'Analytics', 'Notes', 'Settings']) {
        await next.click();
        await expect(page.getByRole('heading', { level: 1, name: title, exact: true })).toBeVisible();
        await expect(tour).toContainText(title);
    }
    await tour.getByRole('button', { name: 'Finish tour' }).click();
    await expect(tour).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 1, name: 'Settings' })).toBeFocused();
    expect(await records(page)).toEqual(before);
});

test('Chinese tour follows manual navigation, works on phones and supports dismissal', async ({ page }) => {
    await page.goto('./');
    await page.getByRole('button', { name: 'Skip for now' }).click();
    const nav = page.getByRole('navigation');
    await nav.getByRole('button', { name: 'Settings' }).click();
    await page.getByLabel('Language').selectOption('zh-CN');
    await page.getByRole('button', { name: 'Save preferences' }).click();
    await nav.getByRole('button', { name: '概览' }).click();
    const start = page.getByRole('button', { name: '快速导览' });
    await start.click();
    const tour = page.getByRole('region', { name: '快速导览' });
    await page.keyboard.press('Escape');
    await expect(start).toBeFocused();
    await start.click();
    await page.setViewportSize({ width: 320, height: 720 });
    await tour.getByRole('button', { name: '观看短片' }).click();
    await expect(page.locator('video track[default]')).toHaveAttribute('srclang', 'zh-CN');
    await page.getByRole('dialog').getByRole('button', { name: '关闭对话框' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await tour.getByRole('button', { name: '下一步' }).click();
    await expect(tour).toContainText('为每门课程选择一种颜色');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('button', { name: '展开或收起导航' }).click();
    await nav.getByRole('button', { name: '笔记', exact: true }).click();
    await expect(tour).toContainText('8 / 9');
    await tour.getByRole('button', { name: '关闭导览' }).click();
    await expect(page.getByRole('heading', { name: '笔记', level: 1 })).toBeFocused();
});
