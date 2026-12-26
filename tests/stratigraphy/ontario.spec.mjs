// Ontario Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

// The wells and the surface maps have different names for the same limestones, so both answer to them
await placeTests({ folder: 'ontario', name: 'Ontario', shared: ['lindsay', 'verulam', 'bobcaygeon'] });
const { Columns, Place, Units } = await load('ontario'), order = orderIn(Columns);

test.describe('the columns', () => {
	// Read off the chart in GRS 19, not from place.js
	test('are in the order on the chart', () => {
		expect(order('wi')).toEqual(['drift', 'sunbury', 'berea', 'bedford', 'kettlepoint', 'ipperwash', 'widder', 'hungryhollow', 'arkona', 'rockportquarry', 'bell', 'marcellus', 'dundee', 'lucas', 'amherstburg', 'boisblanc', 'oriskany', 'bassislands', 'gunit', 'funit', 'eunit', 'dunit', 'cunit', 'bunit', 'a2unit', 'a1unit', 'guelph', 'goatisland', 'gasport', 'rochester', 'irondequoit', 'rockway', 'merritton', 'dyerbay', 'cabothead', 'manitoulin', 'queenston', 'georgianbay', 'bluemountain', 'cobourg', 'shermanfall', 'kirkfield', 'coboconk', 'gullriver', 'shadowlake', 'trempealeau', 'eauclaire', 'mtsimon', 'precambrian']);
		expect(order('ng').slice(14, 27)).toEqual(['goatisland', 'gasport', 'decew', 'rochester', 'irondequoit', 'rockway', 'merritton', 'neahga', 'thorold', 'grimsby', 'cabothead', 'manitoulin', 'whirlpool']);
		expect(order('ke')).toEqual(['drift', 'cobourg', 'shermanfall', 'kirkfield', 'coboconk', 'gullriver', 'shadowlake', 'precambrian']);
	});
	// From ARIP 187, and GS2017-12
	test('Ottawa and Hudson Bay follow their own reports', () => {
		expect(order('ot')).toEqual(['champlainsea', 'drift', 'queenston', 'carlsbad', 'billings', 'lindsay', 'verulam', 'bobcaygeon', 'gullriver', 'shadowlake', 'rockcliffe', 'oxford', 'march', 'nepean', 'coveyhill', 'precambrian']);
		expect(order('hb')).toEqual(['drift', 'mooseriver', 'kwataboahegan', 'stoopingriver', 'kenogamiriver', 'attawapiskat', 'ekwanriver', 'severnriver', 'redheadrapids', 'chasmcreek', 'cautioncreek', 'surprisecreek', 'portagechute', 'precambrian']);
	});
	test('the Huronian has its three ice ages in the right spots', () => {
		expect(order('hu').slice(2)).toEqual(['barriver', 'gordonlake', 'lorrain', 'gowganda', 'serpent', 'espanola', 'bruceformation', 'mississagi', 'pecors', 'ramsaylake', 'mckim', 'matinenda', 'thessalon', 'archean']);
		for (const [id, group] of [['gowganda', 'cobaltgroup'], ['bruceformation', 'quirkelake'], ['ramsaylake', 'houghlake']]) { expect(Units.UNITS[id].rock).toBe('till'); expect(Units.UNITS[id].in).toBe(group); }
	});
});

test('what a layer\u2019s part of depends on where it is', () => {
	expect(['ke', 'ot'].map(area => Columns.family('gullriver', area).at(-1))).toEqual(['blackriver', 'ottawagroup']);
	expect(Columns.family('collingwood', 'ot')).toEqual(['collingwood', 'lindsay', 'ottawagroup']);
});

test('old names, and the surface maps\u2019 names, are found', () => {
	for (const [text, id] of [['Amabel', 'lockport'], ['Reynales', 'rockway'], ['Leda clay', 'champlainsea'], ['Eastview', 'collingwood'], ['Power Glen', 'cabothead'], ['Whitby', 'bluemountain'], ['A2 Salt', 'a2salt'], ['Cataract', 'medina'], ['Mount Simon', 'mtsimon'], ['Stobie', 'thessalon']]) expect(Columns.find(text), text).toBe(id);
	expect(['wi', 'ot'].map(area => Columns.find('Lindsay', area))).toEqual(['cobourg', 'lindsay']);
	expect(['ke', 'ot'].map(area => Columns.find('Bobcaygeon', area))).toEqual(['kirkfield', 'bobcaygeon']);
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
	const ALL = ['Quaternary', 'Cretaceous', 'Jurassic', 'Carboniferous', 'Devonian', 'Silurian', 'Ordovician', 'Cambrian', 'Precambrian'];
	const headings = part => page.locator(`${part} .period-name`).evaluateAll(all => all.sort((a, b) => a.getAttribute('y') - b.getAttribute('y')).map(one => one.textContent));
	const isInOrder = list => expect(list).toEqual(ALL.filter(name => list.includes(name)));
	await page.goto('./');
	for (const area of [...Place.COMPARED, ...Object.keys(Place.ALONE)]) { await page.check(`input[name=area][value=${area}]`, { force: true }); isInOrder(await headings('#column')); }
	await page.click('#tabs label:has-text("Compare")');
	for (const side of Object.keys(Place.SIDES)) { await page.check(`input[name=side][value=${side}]`, { force: true }); isInOrder(await headings('#compare')); }
});

test('Hudson Bay\u2019s layers lead to Manitoba and back', async ({ page }) => {
	await page.goto('./?unit=attawapiskat');
	await page.click('#unit-body a.across[href*="/manitoba/"]');
	await expect(page.locator('h1')).toHaveText('Manitoba Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Attawapiskat');
	await page.click('#unit-body a.across[href*="/ontario/"]');
	await expect(page.locator('h1')).toHaveText('Ontario Stratigraphy');
});

test('an area named for towns reads right', async ({ page }) => {
	await page.goto('./?unit=a2salt');
	await expect(page.locator('#unit-body')).toContainText('In Sarnia and Windsor');
	await page.goto('./?unit=mattagami');
	await expect(page.locator('#unit-body')).toContainText('In the Moose River Basin');
});
