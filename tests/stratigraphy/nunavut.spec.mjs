// Nunavut Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

await placeTests({ folder: 'nunavut', name: 'Nunavut', shared: [] });
const { Columns, Place } = await load('nunavut'), order = orderIn(Columns);

// From the charts and reports in about/nunavut.md, not from place.js: these are in this order, whatever's between them
test('the columns are in the published order', () => {
	for (const [area, isDeep, list] of [
		['sv', false, ['kanguk', 'hassel', 'christopher', 'isachsen', 'deerbay', 'awingak', 'ringnes', 'sandypoint', 'jamesonbay', 'heiberg', 'barrow', 'hoylebay', 'murrayharbour', 'ottofiord', 'boropfiord']],
		['co', false, ['bluefiord', 'douro', 'capestorm', 'allenbay', 'irenebay', 'thumbmountain', 'bayfiord', 'eleanorriver', 'baumannfiord', 'capeclay', 'cassfjord']],
		['hb', false, ['kenogamiriver', 'attawapiskat', 'ekwanriver', 'severnriver', 'redheadrapids', 'churchillriver', 'badcacherapids', 'precambrian']],
		['bo', false, ['elwin', 'strathconasound', 'victorbay', 'nanisivik', 'arcticbay', 'adamssound', 'nauyat']],
		['ba', false, ['lookoutpoint', 'kuungmi', 'thelon', 'pitz', 'amarook', 'kunwak', 'christopherisland', 'kazan', 'southchannel']],
		['ki', false, ['kiyuk', 'tavani', 'ducker', 'watterson', 'ameto', 'kinga', 'padlei', 'noomut']],
		['bi', false, ['amagok', 'brownsound', 'kuuvik', 'peacockhills', 'burnside', 'link', 'beechey', 'rifle', 'hackett', 'kimerot']],
	]) expect(order(area, isDeep).filter(id => list.includes(id)), area).toEqual(list);
});

test('old names and short names are found', () => {
	for (const [text, id] of [['Polaris', 'thumbmountain'], ['Tiktaalik', 'fram'], ['King Christian', 'heiberg'], ['Bent Horn', 'bluefiord'], ['Society Cliffs', 'nanisivik'], ['Kiggavik', 'thelon'], ['Degerbols', 'degerbols'], ['Meliadine', 'henik'], ['Fossil Forest', 'buchananlake']]) expect(Columns.find(text), text).toBe(id);
});

test('places read right, with or without a \u201cthe\u201d', async ({ page }) => {
	for (const [id, words] of [['heiberg', 'In the Sverdrup Basin'], ['fram', 'In Southern Ellesmere'], ['kinga', 'In Kivalliq'], ['nauyat', 'In the Borden Basin'], ['boascreek', 'In Hudson Bay']]) {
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
	await page.goto('./?unit=attawapiskat');
	await page.click('#unit-body a.across[href*="/manitoba/"]');
	await expect(page.locator('h1')).toHaveText('Manitoba Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Attawapiskat');
	await page.click('#unit-body a.across[href*="/nunavut/"]');
	await expect(page.locator('h1')).toHaveText('Nunavut Stratigraphy');
});
