// Newfoundland and Labrador Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

await placeTests({ folder: 'newfoundland-and-labrador', name: 'Newfoundland and Labrador', shared: [] });
const { Columns, Place } = await load('newfoundland-and-labrador'), order = orderIn(Columns);

// From the charts and reports in about/newfoundland-and-labrador.md, not from place.js: these are in this order, whatever's between them
test('the columns are in the published order', () => {
	for (const [area, isDeep, list] of [
		['pp', false, ['mistypoint', 'winterhouse', 'lourdes', 'americantickle', 'blackcove', 'tablecove', 'tablepoint', 'aguathuna', 'catoche', 'boatharbour', 'wattsbight', 'berryhead', 'petitjardin', 'marchpoint', 'hawkebay', 'forteau', 'bradore', 'precambrian']],
		['bs', false, ['blanchebrook', 'searston', 'woodycape', 'robinsonsriver', 'codroyroad', 'shipcove', 'spoutfalls', 'friarscove', 'snakesbight', 'kennelsbrook']],
		['av', false, ['blackhead', 'cuckold', 'quidividi', 'gibbetthill', 'renewshead', 'fermeuse', 'trepassey', 'mistakenpoint', 'briscal', 'drook', 'gaskiers', 'mallbay', 'harbourmain']],
		['bo', false, ['manuelsriver', 'chamberlainsbrook', 'brigus', 'smithpoint', 'bonavista', 'random', 'chapelisland', 'crownhill', 'rockyharbour', 'bullarm', 'connectingpoint']],
		['gb', true, ['avalon', 'easternshoals', 'catalina', 'bmarker', 'hibernia', 'fortunebay', 'jeannedarc', 'egret', 'rankin', 'voyager', 'whale', 'downing', 'iroquois', 'argo', 'osprey', 'eurydice']],
		['la', false, ['saglek', 'mokami', 'kenamu', 'gudrid', 'markland', 'bjarni', 'alexis']],
		['lw', false, ['menihek', 'sokoman', 'ruth', 'wishart', 'fleming', 'denault', 'lefer', 'seward', 'archean']],
	]) expect(order(area, isDeep).filter(id => list.includes(id)), area).toEqual(list);
});

test('old names and short names are found', () => {
	for (const [text, id] of [['Tablelands', 'ophiolite'], ['Fortune Head', 'chapelisland'], ['White Rose', 'bennevis'], ['Whiterose', 'whiterose'], ['Hebron', 'bennevis'], ['A Marker', 'easternshoals'], ['Cape Spear', 'blackhead'], ['Michelin', 'aillik'], ['Wabush', 'sokoman'], ['Jeanne dArc', 'jeannedarc'], ['Duck Pond', 'tallypond']]) expect(Columns.find(text), text).toBe(id);
});

test('places read right, with or without a \u201cthe\u201d', async ({ page }) => {
	for (const [id, words] of [['catoche', 'In the West Coast'], ['cuckold', 'In St. John’s and Conception Bay'], ['hibernia', 'In the Grand Banks'], ['tallypond', 'In Central Newfoundland'], ['seallake', 'In Central Labrador']]) {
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
	await page.goto('./?unit=sokoman');
	await page.click('#unit-body a.across[href*="/quebec/"]');
	await expect(page.locator('h1')).toHaveText('Quebec Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Sokoman');
	await page.click('#unit-body a.across[href*="/newfoundland-and-labrador/"]');
	await expect(page.locator('h1')).toHaveText('Newfoundland and Labrador Stratigraphy');
});
