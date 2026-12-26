// Nova Scotia Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

await placeTests({ folder: 'nova-scotia', name: 'Nova Scotia', shared: [] });
const { Columns, Place } = await load('nova-scotia'), order = orderIn(Columns);

// From the charts and reports in about/nova-scotia.md, not from place.js: these are in this order, whatever's between them
test('the columns are in the published order', () => {
	for (const [area, isDeep, list] of [
		['cu', false, ['capejohn', 'tatamagouche', 'balfron', 'malagash', 'raggedreef', 'springhillmines', 'joggins', 'littleriver', 'bosspoint', 'claremont', 'shepody', 'middleborough', 'limekilnbrook', 'pugwashmine', 'upperton', 'macumber']],
		['pi', true, ['thorburn', 'coalbrook', 'albion', 'westville', 'skinnerbrook', 'middleriver', 'mabou', 'churchville', 'forbeslake', 'macumber']],
		['wc', false, ['broadcove', 'inverness', 'henryisland', 'porthood', 'pomquet', 'hastings', 'hoodisland', 'addington', 'hartshorn', 'carrollscorner', 'macumber', 'wilkiebrook', 'ainslie', 'strathlorne', 'craignish', 'fissetbrook']],
		['sy', false, ['pictou', 'sydneymines', 'waddenscove', 'southbar', 'pointedward', 'capedauphin', 'woodbineroad', 'meadowsroad', 'kempthead', 'sydneyriver', 'gaysriver', 'grantmire']],
		['so', false, ['feltzen', 'cunard', 'moshersisland', 'governmentpoint', 'greenharbour', 'moseslake']],
		['of', false, ['banquereau', 'wyandot', 'dawsoncanyon', 'logancanyon', 'missisauga', 'micmac', 'mohican', 'iroquois', 'argo', 'eurydice']],
	]) expect(order(area, isDeep).filter(id => list.includes(id)), area).toEqual(list);
});

test('old names and short names are found', () => {
	for (const [text, id] of [['Foord seam', 'albion'], ['Westray', 'albion'], ['Blue Beach', 'hortonbluff'], ['Green Oaks', 'murphyroad'], ['Deep Panuke', 'abenaki'], ['Canso', 'mabou'], ['Halifax slate', 'halifaxgroup'], ['Peggys Cove', 'southmountain'], ['Main-a-Dieu', 'mainadieu'], ['Bluestone', 'feltzen']]) expect(Columns.find(text), text).toBe(id);
});

test('places read right, with or without a \u201cthe\u201d', async ({ page }) => {
	for (const [id, words] of [['joggins', 'In Cumberland'], ['stonehouse', 'In Antigonish'], ['sydneymines', 'In Sydney'], ['missisauga', 'In Sable Island'], ['bloomfield', 'In the Annapolis Valley']]) {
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
	await page.goto('./?unit=bosspoint');
	await page.click('#unit-body a.across[href*="/new-brunswick/"]');
	await expect(page.locator('h1')).toHaveText('New Brunswick Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Boss Point');
	await page.click('#unit-body a.across[href*="/nova-scotia/"]');
	await expect(page.locator('h1')).toHaveText('Nova Scotia Stratigraphy');
});
