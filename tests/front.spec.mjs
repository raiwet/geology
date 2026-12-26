// The Geology page's tests: the list matches the folders, each page is complete, and links between them go somewhere
import fs from 'node:fs';
import path from 'node:path';
import { test, expect } from './.site/tests/kit/common.mjs';

const FOLDERS = fs.readdirSync('../docs').filter(name => fs.existsSync(`../docs/${name}/index.html`)).sort();
const files = (folder, kinds) => fs.readdirSync(folder, { recursive: true }).map(name => path.join(folder, name)).filter(name => kinds.test(name));

test('everything is on the list, with its picture, and opens', async ({ page, request }) => {
	await page.goto('./');
	const links = await page.locator('.list-name a').evaluateAll(all => all.map(({ href, textContent }) => ({ href, name: textContent })));
	expect(links.map(({ href }) => href.split('/').at(-2)).sort()).toEqual(FOLDERS);
	for (const { href, name } of links) expect(await (await request.get(href)).text(), href).toMatch(new RegExp(`<title>(Geologic )?${name}</title>`));
	await expect.poll(() => page.locator('.project img').evaluateAll(all => all.every(({ complete, naturalWidth }) => complete && naturalWidth > 0))).toBe(true);
});

test('each has its own address, tests and notes', () => {
	for (const name of FOLDERS.filter(name => name !== 'stratigraphy')) {
		const page = fs.readFileSync(`../docs/${name}/index.html`, 'utf8'), { id, scope, start_url } = JSON.parse(fs.readFileSync(`../docs/${name}/manifest.webmanifest`, 'utf8')), address = `/geology/${name}/`;
		expect({ id, scope, start_url }, name).toEqual({ id: address, scope: address, start_url: address });
		expect(page, name).toContain(`content="https://raiwet.ca${address}"`);
		expect(page, name).toMatch(/look\.js"><\/script>.*\n\s*<script src="\.\.\/assets\/js\/own-look\.js">/);
		for (const file of [`${name}.spec.mjs`, `../about/${name}.md`]) expect(fs.existsSync(file), file).toBe(true);
	}
	expect(fs.existsSync('../about/stratigraphy.md')).toBe(true);
});

test('links between them go somewhere, and none use an old address', () => {
	for (const file of files('../docs', /\.(html|js|webmanifest)$/)) {
		const text = fs.readFileSync(file, 'utf8');
		for (const [, to] of text.matchAll(/["'`]\/geology\/([a-z/-]*)/g)) expect(fs.existsSync(`../docs/${to}index.html`) || fs.existsSync(`../docs/${to}`), `${file}: ${to}`).toBe(true);
		expect(text, `${file} has an old address`).not.toMatch(/["'`](https:\/\/raiwet\.ca)?\/(stratigraphy|geologic-(domains|provinces|timescale))\//);
	}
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
	await expect(page.locator('.back-link')).toBeHidden();
	for (const [name, title] of [['Domains', 'Geologic Domains'], ['Provinces', 'Geologic Provinces'], ['Timescale', 'Geologic Timescale'], ['Stratigraphy', 'Stratigraphy']]) {
		await page.goto('./');
		await page.getByRole('link', { name, exact: true }).click();
		await expect(page.locator('h1')).toHaveText(title);
		await own();
	}
});

test('opened from raiwet.ca it has the site’s look, and keeps it from page to page', async ({ page, baseURL }) => {
	const site = () => expect(page.locator('#site-nav a').first()).toBeVisible();
	await page.goto('./', { referer: new URL('/projects/?p=work', baseURL).href });
	await site();
	await expect(page.locator('.back-link')).toBeVisible();
	await expect(page.locator('#site-footer')).toContainText('Saskatchewan');
	await page.getByRole('link', { name: 'Stratigraphy', exact: true }).click();
	await expect(page.locator('h1')).toHaveText('Stratigraphy');
	await site();
	await page.locator('.back-link').click();
	await expect(page.locator('h1')).toHaveText('Geology');
	await site();
});
