// Northwest Territories Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

await placeTests({ folder: 'northwest-territories', name: 'Northwest Territories', shared: [] });
const { Columns, Place } = await load('northwest-territories'), order = orderIn(Columns);

// From the charts and reports in about/northwest-territories.md, not from place.js: these are in this order, whatever's between them
test('the columns are in the published order', () => {
	for (const [area, isDeep, list] of [
		['gs', false, ['tetcho', 'troutriver', 'kakisa', 'redknife', 'tathlina', 'twinfalls', 'hayriver', 'slavepoint', 'sulphurpoint', 'pinepoint', 'lonelybay', 'chinchaga', 'miragepoint', 'oldfortisland', 'precambrian']],
		['li', false, ['wapiti', 'kotaneelee', 'fortnelson', 'sully', 'sikanni', 'lepine', 'scatter', 'garbutt', 'chinkeh', 'fantasque', 'mattson', 'flett', 'clausen', 'yohin', 'nahanni', 'headless', 'manetoe', 'arnica', 'sombre', 'sunblood', 'precambrian']],
		['pl', false, ['arcticred', 'martinhouse', 'tuttle', 'imperial', 'canol', 'hume', 'landry', 'arnica', 'tatsieta', 'peel', 'mountkindle', 'franklinmountain', 'precambrian']],
		['md', false, ['arcticred', 'ratriver', 'mountgoodenough', 'kamik', 'mcguire', 'martincreek', 'husky']],
		['cm', false, ['imperial', 'canol', 'ramparts', 'hareindian', 'hume', 'landry', 'mountkindle', 'franklinmountain', 'salineriver', 'mountcap', 'mountclark']],
		['bi', false, ['beaufort', 'eurekasound', 'kanguk', 'hassel', 'christopher', 'isachsen']],
		['yk', false, ['jacksonlake', 'burwash', 'banting', 'yellowknifebay', 'townsite', 'crestaurum', 'chan', 'slavecover']],
	]) expect(order(area, isDeep).filter(id => list.includes(id)), area).toEqual(list);
});

test('old names and short names are found', () => {
	for (const [text, id] of [['Kee Scarp', 'ramparts'], ['Taglu', 'reindeer'], ['Dunvegan', 'fortnelson'], ['Giant', 'yellowknifebay'], ['Keg River', 'lonelybay'], ['Besa River', 'fortsimpson'], ['Muskwa', 'hornriver'], ['Cantung', 'sekwi'], ['Presquile', 'presquile'], ['Acasta', 'archean']]) expect(Columns.find(text), text).toBe(id);
});

test('places read right, with or without a \u201cthe\u201d', async ({ page }) => {
	for (const [id, words] of [['ramparts', 'In Central Mackenzie'], ['kugmallit', 'In the Mackenzie Delta'], ['chan', 'In Yellowknife'], ['nanuk', 'In Banks Island']]) {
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
	await page.goto('./?unit=muskeg');
	await page.click('#unit-body a.across[href*="/alberta/"]');
	await expect(page.locator('h1')).toHaveText('Alberta Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Muskeg');
	await page.click('#unit-body a.across[href*="/northwest-territories/"]');
	await expect(page.locator('h1')).toHaveText('Northwest Territories Stratigraphy');
});
