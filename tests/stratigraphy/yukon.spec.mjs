// Yukon Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

await placeTests({ folder: 'yukon', name: 'Yukon', shared: [] });
const { Columns, Place } = await load('yukon'), order = orderIn(Columns);

// From the charts and reports in about/yukon.md, not from place.js: these are in this order, whatever's between them
test('the columns are in the published order', () => {
	for (const [area, isDeep, list] of [
		['ep', false, ['codycreek', 'burnthillcreek', 'fishingbranch', 'parkin', 'whitestoneriver', 'mountgoodenough', 'kamik', 'mcguire', 'martincreek', 'junglecreek', 'ettrain', 'blackie', 'hartriver', 'fordlake', 'tuttle', 'imperial', 'canol', 'ogilvie', 'michelle', 'taiga', 'slatscreek', 'illtyd', 'precambrian']],
		['pe', false, ['arcticred', 'martinhouse', 'tuttle', 'imperial', 'canol', 'hume', 'landry', 'arnica', 'tatsieta', 'peel', 'mountkindle', 'franklinmountain', 'precambrian']],
		['li', false, ['wapiti', 'kotaneelee', 'fortnelson', 'sully', 'sikanni', 'lepine', 'scatter', 'garbutt', 'chinkeh', 'fantasque', 'mattson', 'nahanni', 'headless', 'manetoe', 'arnica', 'sombre', 'sunblood']],
		['se', false, ['prevost', 'portraitlake', 'steel', 'duolake', 'rabbitkettle', 'gulllake', 'narchilla', 'yusezyu']],
		['ns', false, ['tentisland', 'smokinghills', 'boundarycreek', 'ratriver', 'mountgoodenough', 'kamik', 'mcguire', 'martincreek', 'husky']],
	]) expect(order(area, isDeep).filter(id => list.includes(id)), area).toEqual(list);
});

test('old names and short names are found', () => {
	for (const [text, id] of [['Chance', 'hartriver'], ['Keno', 'kenohill'], ['Dunvegan', 'fortnelson'], ['Aklak', 'reindeer'], ['Howards Pass', 'duolake'], ['Faro', 'gulllake'], ['Crest', 'rapitan'], ['Lewes River', 'aksala'], ['Mount Dewdney', 'michelle']]) expect(Columns.find(text), text).toBe(id);
});

test('places read right, with or without a \u201cthe\u201d', async ({ page }) => {
	for (const [id, words] of [['hartriver', 'In Eagle Plain'], ['kenohill', 'In the Selwyn Basin'], ['husky', 'In the North Slope']]) {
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
	await page.goto('./?unit=imperial');
	await page.click('#unit-body a.across[href*="/northwest-territories/"]');
	await expect(page.locator('h1')).toHaveText('Northwest Territories Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Imperial');
	await page.click('#unit-body a.across[href*="/yukon/"]');
	await expect(page.locator('h1')).toHaveText('Yukon Stratigraphy');
});
