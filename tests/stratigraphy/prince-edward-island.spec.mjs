// Prince Edward Island Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

await placeTests({ folder: 'prince-edward-island', name: 'Prince Edward Island', shared: [] });
const { Columns, Place } = await load('prince-edward-island'), order = orderIn(Columns);

// From the charts and reports in about/prince-edward-island.md, not from place.js: these are in this order, whatever's between them
test('the columns are in the published order', () => {
	for (const [area, isDeep, list] of [
		['ce', true, ['orbyhead', 'malpeque', 'kildarecapes', 'egmontbay', 'miminegash', 'bradelle', 'redbeds', 'porthood', 'pomquet', 'hastings', 'upperwindsor', 'middlewindsor', 'windsorsalt', 'upperhorton', 'lowerhorton', 'fissetbrook']],
		['ea', true, ['orbyhead', 'woodislands', 'kildarecapes', 'naufrage', 'cablehead', 'greengables', 'bradelle', 'redbeds', 'porthood', 'pomquet']],
	]) expect(order(area, isDeep).filter(id => list.includes(id)), area).toEqual(list);
});

test('old names and short names are found', () => {
	for (const [text, id] of [['Macumber', 'windsorsalt'], ['Dimetrodon', 'malpeque'], ['East Point', 'cablehead'], ['Mabou', 'pomquet'], ['PEI redbeds', 'pictou'], ['George Island', 'georgeislandsill']]) expect(Columns.find(text), text).toBe(id);
});

test('places read right, with or without a \u201cthe\u201d', async ({ page }) => {
	for (const [id, words] of [['malpeque', 'In Central PEI'], ['naufrage', 'In Eastern PEI']]) {
		await page.goto(`./?unit=${id}`);
		await expect(page.locator('#unit-body h3', { hasText: words })).toHaveCount(1);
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
	await page.goto('./?unit=porthood');
	await page.click('#unit-body a.across[href*="/nova-scotia/"]');
	await expect(page.locator('h1')).toHaveText('Nova Scotia Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Port Hood');
	await page.click('#unit-body a.across[href*="/prince-edward-island/"]');
	await expect(page.locator('h1')).toHaveText('Prince Edward Island Stratigraphy');
});
