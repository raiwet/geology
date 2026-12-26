// New Brunswick Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

await placeTests({ folder: 'new-brunswick', name: 'New Brunswick', shared: [] });
const { Columns, Place } = await load('new-brunswick'), order = orderIn(Columns);

// From the charts and reports in about/new-brunswick.md, not from place.js: these are in this order, whatever's between them
test('the columns are in the published order', () => {
	for (const [area, isDeep, list] of [
		['mo', true, ['drift', 'salisbury', 'bosspoint', 'hopewellcape', 'cloverhill', 'cassidylake', 'upperton', 'macumber', 'hillsborough', 'weldon', 'hirambrook', 'frederickbrook', 'dawsonsettlement', 'mcquadebrook', 'memramcook']],
		['ea', false, ['tormentine', 'richibucto', 'salisbury', 'grandeanse', 'bosspoint', 'hopewellcape', 'maringouin', 'limekilnbrook', 'pugwashmine', 'upperton', 'macumber', 'roundhill', 'albert', 'mcquadebrook', 'memramcook']],
		['sj', false, ['reversingfalls', 'silverfalls', 'kingsquare', 'foresthills', 'hanfordbrook', 'glenfalls', 'ratcliffebrook']],
		['ba', false, ['littleriver', 'flatlandingbrook', 'nepisiguitfalls', 'patrickbrook', 'knightsbrook', 'chainofrocks']],
	]) expect(order(area, isDeep).filter(id => list.includes(id)), area).toEqual(list);
});

test('old names and short names are found', () => {
	for (const [text, id] of [['Hopewell Rocks', 'hopewellcape'], ['Penobsquis', 'cassidylake'], ['McCully', 'hirambrook'], ['Fern Ledges', 'lancaster'], ['Brunswick', 'nepisiguitfalls'], ['Val d’Amour', 'valdamour'], ['Mount Pleasant', 'piskahegan'], ['Pugwash', 'pugwashmine']]) expect(Columns.find(text), text).toBe(id);
});

test('places read right, with or without a \u201cthe\u201d', async ({ page }) => {
	for (const [id, words] of [['hirambrook', 'In Moncton and Sussex'], ['valdamour', 'In the Restigouche'], ['flatlandingbrook', 'In Bathurst'], ['calais', 'In Passamaquoddy'], ['glenfalls', 'In Saint John']]) {
		await page.goto(`./?unit=${id}`);
		await expect(page.locator('#unit-body h3', { hasText: words })).toHaveCount(1);
	}
});

test('Compare shows a set at a time', async ({ page }) => {
	await page.goto('./');
	await page.click('#tabs label:has-text("Compare")');
	for (const [side, areas] of Object.entries(plain(Place.SIDES))) {
		await page.check(`input[name=side][value=${side}]`, { force: true });
		await expect(page.locator('#compare svg').first()).toHaveAttribute('aria-label', `${areas.map(area => Place.AREAS[area].name).join(', ')}, side by side`);
	}
});

test('period headings come once each, in order', async ({ page }) => {
	const ALL = ['Quaternary', 'Neogene', 'Paleogene', 'Cretaceous', 'Jurassic', 'Triassic', 'Permian', 'Carboniferous', 'Devonian', 'Silurian', 'Ordovician', 'Cambrian', 'Precambrian'];
	const headings = part => page.locator(`${part} .period-name`).evaluateAll(all => all.sort((a, b) => a.getAttribute('y') - b.getAttribute('y')).map(one => one.textContent));
	const isInOrder = (list, where) => expect(list, where).toEqual(ALL.filter(name => list.includes(name)));
	await page.goto('./');
	for (const area of [...Place.COMPARED, ...Object.keys(Place.ALONE ?? {})]) { await page.check(`input[name=area][value=${area}]`, { force: true }); isInOrder(await headings('#column'), area); }
	await page.click('#tabs label:has-text("Compare")');
	for (const side of Object.keys(Place.SIDES ?? { all: 1 })) { if (Place.SIDES) await page.check(`input[name=side][value=${side}]`, { force: true }); isInOrder(await headings('#compare'), side); }
});

test('its layers lead next door and back', async ({ page }) => {
	await page.goto('./?unit=lavieille');
	await page.click('#unit-body a.across[href*="/quebec/"]');
	await expect(page.locator('h1')).toHaveText('Quebec Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('La Vieille');
	await page.click('#unit-body a.across[href*="/new-brunswick/"]');
	await expect(page.locator('h1')).toHaveText('New Brunswick Stratigraphy');
});
