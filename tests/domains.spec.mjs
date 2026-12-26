// Geologic Domains' tests
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { test, expect, toolTests } from './.site/tests/kit/common.mjs';

toolTests({ name: 'Geologic Domains', docs: '../docs/domains' });

// The scripts that don't touch the page, run without one
const draw = await fs.readFile('.site/docs/projects/assets/js/2026-12-23/learn-parts.js', 'utf8');
const ground = await fs.readFile('../docs/assets/js/ground.js', 'utf8');
const scripts = await Promise.all(['shapes', 'domains', 'places', 'figures'].map(name => fs.readFile(`../docs/domains/assets/js/${name}.js`, 'utf8')));
const { Shapes, Domains, Places, Figures, Ground } = vm.runInNewContext(`${[draw, ground, ...scripts].join('\n')};({ Shapes, Domains, Places, Figures, Ground })`, { Intl });
const plain = value => JSON.parse(JSON.stringify(value));
const { DOMAINS } = Domains, ids = Object.keys(DOMAINS);

test.describe('the map', () => {
	test('every domain has a shape, and every shape a domain', () => {
		expect(Object.keys(Shapes.ABOUT).sort()).toEqual([...ids].sort());
		expect([...new Set(plain(Places.PARTS).map(({ id }) => id))].sort()).toEqual([...ids].sort());
	});
	test('the outlines cover what the province says they do', () => {
		// Area on a sphere, for whole domains over 2,000 km²: simplifying changes small ones more
		const ring = points => Math.abs(points.reduce((sum, [ax, ay], i) => { const [bx, by] = points[(i + 1) % points.length], turn = Math.PI / 180; return sum + (bx - ax) * turn * (2 + Math.sin(ay * turn) + Math.sin(by * turn)); }, 0)) * 6371.007 ** 2 / 2;
		const parts = plain(Places.PARTS);
		for (const id of ids) {
			const said = Object.values(Shapes.ABOUT[id].km2).reduce((sum, km2) => sum + km2, 0);
			if (said < 2000) continue;
			// A second ring is a hole if it's inside the first, and more land if it isn't
			const drawn = parts.filter(part => part.id === id).reduce((sum, { rings: [outer, ...rest] }) => sum + rest.reduce((left, one) => left + ring(one) * (one[0][1] > Math.max(...outer.map(([, north]) => north)) ? 1 : -1), ring(outer)), 0);
			expect(Math.abs(drawn / said - 1), `${id}: ${Math.round(drawn)} drawn, ${said} said`).toBeLessThan(0.05);
		}
	});
	test('puts well-known places where they are', () => {
		// Deposits, by the domain their own reports give, and towns
		for (const [place, wanted] of [[[-103.6, 55.68], 'glennie'], [[-105, 56.9], 'wollaston'], [[-108.5, 59.57], 'beaverlodge'], [[-102.8, 54.63], 'flin-flon'], [[-104.9, 56.3], 'rottenstone'], [[-104.8, 53.25], 'smeaton']]) expect(Places.at(place).id, wanted).toBe(wanted);
		expect(plain(Places.at([-105.05, 57.76]))).toMatchObject({ id: 'wollaston', cover: 'athabasca' });
		expect(Places.at([-95, 55])).toBe(null);
		expect(Places.at([-105, 48])).toBe(null);
	});
	test('there are no big holes in it', () => {
		for (let north = 49.1; north < 59.95; north += 0.35) for (let west = 102.2; west < 109.95; west += 0.35) expect(Places.at([-west, north]), `${north}, ${west}`).toBeTruthy();
	});
	test('reads a latitude and longitude however it\u2019s written', () => {
		for (const words of ['57.5, -105.4', '57.5 105.4', '-105.4, 57.5', '57.5\u00b0 N, 105.4\u00b0 W', '57.5N 105.4W', '57.5, \u2212105.4']) expect(plain(Ground.readSpot(words)), words).toEqual([-105.4, 57.5]);
		for (const words of ['Hanson Lake', '57.5', '', '12, 14', 'hole 57 105', '1.9 2.1']) expect(Ground.readSpot(words), words).toBe(null);
	});
	test('the known neighbours are there, and every domain has one', () => {
		for (const [id, other] of [['wollaston', 'mudjatik'], ['wollaston', 'wathaman'], ['tantato', 'dodge'], ['tantato', 'mudjatik'], ['nolan', 'zemlak'], ['pelican', 'flin-flon'], ['iskwatikan', 'glennie'], ['glennie', 'kisseynew'], ['cypress', 'vulcan']]) expect(Places.beside(id).includes(other) || Places.beside(other).includes(id), `${id} and ${other}`).toBe(true);
		for (const id of ids) expect(Places.beside(id).length, id).toBeGreaterThan(0);
	});
});

test.describe('the domains', () => {
	test('each is filled in', () => {
		for (const domain of Object.values(DOMAINS)) {
			for (const part of ['name', 'note', 'sure']) expect(domain[part], `${domain.id} ${part}`).toBeTruthy();
			if (!domain.isShort) for (const part of ['rocks', 'grade', 'structure', 'edges', 'formed', 'mineral']) expect(domain[part], `${domain.id} ${part}`).toBeTruthy();
			expect(domain.colour, domain.id).toMatch(/^#/);
			expect(domain.from.length, domain.id).toBeGreaterThan(0);
			for (const source of domain.from) expect(Domains.SOURCES[source], `${domain.id} ${source}`).toBeTruthy();
			for (const use of domain.uses) expect(Domains.USES[use], `${domain.id} ${use}`).toBeTruthy();
			for (const [from, to, kind, what] of domain.ages) { expect(from, `${domain.id} ${what}`).toBeGreaterThan(to); expect(from).toBeLessThanOrEqual(3400); expect(to).toBeGreaterThanOrEqual(1750); expect(Domains.KINDS[kind], kind).toBeTruthy(); }
		}
	});
	test('no name means two domains', () => {
		const seen = {};
		for (const { id, name, also } of Object.values(DOMAINS)) for (const one of [name, ...also, ...DOMAINS[id].units]) (seen[one.toLowerCase()] ??= new Set()).add(id);
		expect(Object.entries(seen).filter(([, found]) => found.size > 1).map(([name]) => name)).toEqual([]);
	});
	test('finds them by old names, and by what\u2019s in them', () => {
		for (const [words, id] of [['Lloyd', 'taltson'], ['hanson lake', 'flin-flon'], ['Virgin River', 'mudjatik'], ['wathaman batholith', 'wathaman'], ['Janice', 'wollaston'], ['eclogite', 'tantato'], ['Duck Mountain', 'thompson'], ['Crew Lake', 'rottenstone'], ['Pine Lake greenstone belt', 'glennie']]) expect(Places.search(words)[0]?.id, words).toBe(id);
		expect(Places.search('zzz').length).toBe(0);
		expect(Places.find('La Ronge')).toBe('la-ronge');
	});
	test('a domain known for something has it, or says so', () => {
		for (const { name, id, use } of Places.finds) expect(DOMAINS[id].uses, `${name} in ${id}`).toContain(use);
	});
});

test.describe('the page', () => {
	test('every domain\u2019s pop-up opens and reads properly', async ({ page }) => {
		await page.goto('./');
		await page.check('input[name=extent][value=all]', { force: true });
		const said = await page.evaluate(() => [...document.querySelectorAll('#map [data-region]')].map(one => { one.dispatchEvent(new MouseEvent('click', { bubbles: true })); const text = document.getElementById('region-body').textContent; document.getElementById('region').close(); return text; }));
		expect(said.length).toBe(ids.length);
		for (const text of said) expect(text).not.toMatch(/undefined|null|NaN/);
	});
	test('the map can be used from the keyboard', async ({ page }) => {
		await page.goto('./');
		await page.locator('#map [data-region=wollaston]').focus();
		await page.keyboard.press('Enter');
		await expect(page.locator('#region-name')).toHaveText('Wollaston');
	});
	test('links open a domain, or a spot', async ({ page }) => {
		await page.goto('./?domain=la-ronge');
		await expect(page.locator('#region-name')).toHaveText('La Ronge');
		await page.goto('./?at=57.76,-105.05');
		await expect(page.locator('#spot h2')).toHaveText('Wollaston');
		await page.goto('./?domain=nowhere');
		await expect(page.locator('#found-note')).toContainText('Nothing by that name');
	});
	test('looks up by name and by what it\u2019s known for', async ({ page }) => {
		await page.goto('./');
		await page.click('#tabs label:has-text("Look up")');
		await page.click('#uses label:has-text("Gold")');
		await expect(page.locator('#found')).toContainText('Glennie');
		await expect(page.locator('#found')).not.toContainText('Humboldt');
		await page.click('#uses label:has-text("Gold")');
		await expect(page.locator('#found-note')).toHaveText(`${ids.length} domains`);
		await page.fill('#find', 'Hanson Lake');
		await expect(page.locator('#found button').first()).toContainText('Flin Flon');
	});
	test('compares two, from a domain too', async ({ page }) => {
		await page.goto('./?domain=tantato');
		await page.click('#region-body button:has-text("Compare it")');
		await expect(page.locator('#view-compare')).toBeVisible();
		await page.selectOption('#second', 'mudjatik');
		await expect(page.locator('#compare-table')).toContainText('Legs Lake');
		await expect(page.locator('#compare-table')).toContainText('rose in domes');
	});
	test('shows mines and deposits only when asked', async ({ page }) => {
		await page.goto('./');
		await expect(page.locator('.mark')).toHaveCount(0);
		await page.check('#show-finds');
		expect(await page.locator('.mark').count()).toBeGreaterThan(8);
		await expect(page.locator('#finds-list')).toContainText('Seabee');
	});
	test('nothing is too wide on a phone', async ({ page }) => {
		await page.setViewportSize({ width: 360, height: 740 });
		await page.goto('./');
		for (const view of ['Map', 'Compare', 'Timeline', 'Look up']) {
			await page.click(`#tabs label:has-text("${view}")`);
			expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), view).toBeLessThanOrEqual(0);
		}
	});
});
