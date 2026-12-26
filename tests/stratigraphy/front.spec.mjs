// The list's tests: it matches the folders, and each place is complete
import fs from 'node:fs';
import { test, expect } from './.site/tests/kit/common.mjs';

const FOLDERS = fs.readdirSync('../docs').filter(name => fs.existsSync(`../docs/${name}/index.html`)).sort();

test('every place is on the list, with its picture, and opens', async ({ page, request }) => {
	await page.goto('./');
	const links = await page.locator('.place-name a').evaluateAll(all => all.map(({ href, textContent }) => ({ href, name: textContent })));
	expect(links.map(({ href }) => href.split('/').at(-2)).sort()).toEqual(FOLDERS);
	for (const { href, name } of links) expect(await (await request.get(href)).text(), href).toContain(`<title>${name} Stratigraphy</title>`);
	await expect.poll(() => page.locator('.project img').evaluateAll(all => all.every(({ complete, naturalWidth }) => complete && naturalWidth > 0))).toBe(true);
	await page.getByRole('link', { name: 'Saskatchewan', exact: true }).click();
	await expect(page.locator('h1')).toHaveText('Saskatchewan Stratigraphy');
});

test('each place has its own address, tests and notes', () => {
	for (const name of FOLDERS) {
		const page = fs.readFileSync(`../docs/${name}/index.html`, 'utf8'), { id, scope, start_url } = JSON.parse(fs.readFileSync(`../docs/${name}/manifest.webmanifest`, 'utf8')), address = `/geology/stratigraphy/${name}/`;
		expect({ id, scope, start_url }, name).toEqual({ id: address, scope: address, start_url: address });
		expect(page, name).toContain(`content="https://raiwet.ca${address}"`);
		for (const file of [`${name}.spec.mjs`, `../about/${name}.md`]) expect(fs.existsSync(file), file).toBe(true);
	}
});

test('the offline worker that used to be here removes itself, and leaves the places alone', async ({ page }) => {
	await page.goto('./saskatchewan/');
	await page.evaluate(() => navigator.serviceWorker.ready);
	await page.goto('./');
	await page.evaluate(() => navigator.serviceWorker.register('/geology/stratigraphy/sw.js', { scope: '/geology/stratigraphy/' }));
	await expect.poll(() => page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).map(({ scope }) => new URL(scope).pathname))).toEqual(['/geology/stratigraphy/saskatchewan/']);
});

test('on a phone, the list fits the screen', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('./');
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('opened directly it has its own look, and keeps it from page to page', async ({ page }) => {
	const own = async () => { await expect(page.locator('.logo')).toBeVisible(); await expect(page.locator('#site-nav')).toBeEmpty(); };
	await page.goto('./');
	await own();
	await expect(page).toHaveTitle('Stratigraphy');
	await expect(page.locator('.back-link')).toBeHidden();
	await expect(page.locator('#site-footer')).toBeEmpty();
	await page.getByRole('link', { name: 'Saskatchewan', exact: true }).click();
	await expect(page.locator('h1')).toHaveText('Saskatchewan Stratigraphy');
	await own();
	await page.reload();
	await own();
	await page.evaluate(() => document.querySelector('a[href="/geology/stratigraphy/"]').click());  // Other places, in the Guide
	await expect(page.locator('h1')).toHaveText('Stratigraphy');
	await own();
});

test('opened from raiwet.ca it has the site’s look, and keeps it from page to page', async ({ page, baseURL }) => {
	const site = async () => { await expect(page.locator('#site-nav a').first()).toBeVisible(); await expect(page.locator('.logo')).toBeHidden(); };
	await page.goto('./', { referer: new URL('/projects/?p=work', baseURL).href });
	await site();
	await expect(page).toHaveTitle('Stratigraphy • Michael Raiwet');
	await expect(page.locator('.back-link')).toBeVisible();
	await expect(page.locator('#site-footer')).toContainText('Saskatchewan');
	await page.getByRole('link', { name: 'Alberta', exact: true }).click();
	await expect(page.locator('h1')).toHaveText('Alberta Stratigraphy');
	await site();
});

test('every page keeps its look', () => {
	for (const name of ['.', ...FOLDERS]) expect(fs.readFileSync(`../docs/${name}/index.html`, 'utf8'), name).toMatch(/look\.js"><\/script>.*\n\s*<script src="(\.\.\/)?assets\/js\/own-look\.js">/);
});
