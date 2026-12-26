// British Columbia Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

// The Fort Nelson is the chart's name for the Dunvegan in the far north, so both answer to it
await placeTests({ folder: 'british-columbia', name: 'British Columbia', shared: ['dunvegan'] });
const { Columns, Place, Units } = await load('british-columbia'), order = orderIn(Columns);

test.describe('the columns', () => {
	// Read off the province's chart (OGM2011-01), not from place.js
	test('are in the order on the province\u2019s chart', () => {
		expect(order('sp')).toEqual(['drift', 'wapiti', 'puskwaskau', 'badheart', 'muskiki', 'cardium', 'kaskapau', 'dunvegan', 'shaftesbury', 'peaceriver', 'spiritriver', 'bluesky', 'gething', 'cadomin', 'nikanassin', 'fernie', 'pardonet', 'baldonnel', 'charlielake', 'halfway', 'doig', 'montney', 'belloy', 'taylorflat', 'kiskatinaw', 'golata', 'debolt', 'shunda', 'pekisko', 'banff', 'exshaw', 'wabamun', 'siltylimestone', 'fortsimpson', 'muskwa', 'beaverhilllake', 'slavepoint', 'elkpointwhole', 'oldquartzite', 'precambrian']);
		expect(order('hr', true)).toEqual(['drift', 'wapiti', 'kotaneelee', 'sully', 'sikanni', 'lepine', 'scatter', 'garbutt', 'radioactivezone', 'debolt', 'shunda', 'pekisko', 'banff', 'exshaw', 'kotcho', 'tetcho', 'troutriver', 'kakisa', 'fortsimpson', 'muskwa', 'otterpark', 'evie', 'lowerkegriver', 'chinchaga', 'redbeds', 'oldquartzite', 'precambrian']);
		expect(order('nm').slice(-14)).toEqual(['toad', 'grayling', 'fantasque', 'kindle', 'mattson', 'besariver', 'dunedin', 'stone', 'wokkpash', 'munchomcconnell', 'nonda', 'kechika', 'lowercambrian', 'muskwaassemblage']);
		expect(order('pi').slice(1, 21)).toEqual(['wapiti', 'puskwaskau', 'badheart', 'muskiki', 'cardium', 'kaskapau', 'dunvegan', 'cruiser', 'goodrich', 'hasler', 'bouldercreek', 'hulcross', 'gates', 'moosebar', 'gething', 'cadomin', 'bickford', 'monach', 'beattiepeaks', 'monteith']);
	});
	test('gaps are where the chart draws them', () => {
		const gaps = area => { const list = plain(Columns.build(area, false)); return list.flatMap((one, i) => one.gap === undefined ? [] : [`${list[i - 1].id}/${list[i + 1].id}`]); };
		expect(gaps('pi')).toEqual(expect.arrayContaining(['cadomin/bickford', 'fernie/bocock']));
		expect(gaps('hr')).toEqual(expect.arrayContaining(['kotaneelee/sully', 'garbutt/debolt', 'muskwa/hornriver']));
		expect(gaps('li')).toEqual(expect.arrayContaining(['chinkeh/liard', 'nonda/kechika']));
	});
	test('the limestones run into the Besa River in the west', () => {
		const beside = plain(Columns.build('li', false)).filter(({ beside }) => beside?.includes('besariver')).map(({ id }) => id);
		expect(beside).toEqual(['golata', 'debolt', 'shunda', 'pekisko', 'exshaw', 'fortsimpson', 'hornriver']);
	});
});

test('what a layer\u2019s part of depends on where it is', () => {
	expect(['pi', 'pe'].map(area => Columns.family('gates', area))).toEqual([['gates', 'commotion', 'fortstjohn'], ['gates', 'fortstjohn']]);
	for (const [area, parts] of Object.entries(Place.PART_OF)) for (const [id, group] of Object.entries(parts)) { expect(Columns.placeOf(id, area), `${id}, ${area}`).not.toBe(null); expect(Units.UNITS[group], group).toBeTruthy(); }
});

test('old names, and ones from next door, are found', () => {
	for (const [text, id] of [['Klua', 'evie'], ['Presqu\u2019ile', 'kegbarrier'], ['Nahanni', 'dunedin'], ['Boundary Lake', 'charlielake'], ['Bad Heart', 'badheart'], ['Gordondale', 'nordegg'], ['Duvernay', 'muskwa'], ['Ireton', 'fortsimpson'], ['Ft. Vermillion', 'fortvermilion'], ['Tuchodi', 'muskwaassemblage'], ['Rad zone', 'radioactivezone']]) expect(Columns.find(text), text).toBe(id);
	expect(['sp', 'li'].map(area => Columns.find('Dunvegan', area))).toEqual(['dunvegan', 'fortnelson']);
});

test('Compare shows a set at a time', async ({ page }) => {
	await page.goto('./');
	await page.click('#tabs label:has-text("Compare")');
	for (const [side, areas] of Object.entries(plain(Place.SIDES))) {
		await page.check(`input[name=side][value=${side}]`, { force: true });
		await expect(page.locator('#compare svg').first()).toHaveAttribute('aria-label', `${areas.map(area => Place.AREAS[area].name).join(', ')}, side by side`);
	}
});

test('the terranes are a list, not a column', async ({ page }) => {
	await page.goto('./?area=terranes');
	await expect(page.locator('#shield-part')).toContainText('Stikinia');
	await expect(page.locator('#column-part')).toBeHidden();
});

test('a layer leads over the border and back', async ({ page }) => {
	await page.goto('./?unit=muskwa');
	await page.click('#unit-body a.across[href*="/alberta/"]');
	await expect(page.locator('h1')).toHaveText('Alberta Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Muskwa');
	await page.click('#unit-body a.across[href*="/british-columbia/"]');
	await expect(page.locator('h1')).toHaveText('British Columbia Stratigraphy');
});

test('period headings come once each, in order, though some layers run through two', async ({ page }) => {
	const ALL = ['Quaternary', 'Neogene', 'Paleogene', 'Cretaceous', 'Jurassic', 'Triassic', 'Permian', 'Carboniferous', 'Devonian', 'Silurian', 'Ordovician', 'Cambrian', 'Precambrian'];
	const headings = part => page.locator(`${part} .period-name`).evaluateAll(all => all.sort((a, b) => a.getAttribute('y') - b.getAttribute('y')).map(one => one.textContent));
	const isInOrder = list => expect(list).toEqual(ALL.filter(name => list.includes(name)));
	await page.goto('./');
	for (const area of [...Place.COMPARED, ...Object.keys(Place.ALONE)]) { await page.check(`input[name=area][value=${area}]`, { force: true }); isInOrder(await headings('#column')); }
	await page.click('#tabs label:has-text("Compare")');
	for (const side of Object.keys(Place.SIDES)) { await page.check(`input[name=side][value=${side}]`, { force: true }); isInOrder(await headings('#compare')); }
	await page.check('input[name=side][value=south]', { force: true });
	expect((await headings('#compare')).slice(3, 7)).toEqual(['Triassic', 'Permian', 'Carboniferous', 'Devonian']);
});

test('areas named for places keep their capitals', async ({ page }) => {
	await page.goto('./?unit=besariver');
	await expect(page.locator('dialog[open]')).toContainText('Peace River foothills, Pine River foothills and Northern Rockies');
});

test.describe('the areas with a column of their own', () => {
	test('get older all the way down', () => {
		for (const area of Object.keys(Place.ALONE)) for (const isDeep of [false, true]) {
			const list = order(area, isDeep).filter(id => Units.UNITS[id].from);
			list.forEach((id, i) => { if (i) expect(Columns.startOf(id), `${id}, under ${list[i - 1]}, ${area}`).toBeGreaterThanOrEqual(Columns.startOf(list[i - 1])); });
		}
	});
	// From the reports and the textbook named in about/british-columbia.md, not from place.js
	test('are in the order the reports give', () => {
		expect(order('ev').slice(5, 14)).toEqual(['mabutte', 'beavermines', 'gladstone', 'cadomin', 'elk', 'mistmountain', 'morrissey', 'fernie', 'whitehorse']);
		expect(order('ev', true)).toEqual(expect.arrayContaining(['carnarvon', 'marston', 'loomis', 'salter', 'baril', 'wileman', 'sullivanhorizon']));
		expect(order('ge').filter(id => Units.UNITS[id].in === 'nanaimo')).toEqual(['gabriola', 'spray', 'geoffrey', 'northumberland', 'decourcy', 'cedardistrict', 'protection', 'pender', 'extension', 'haslam', 'comox']);
		expect(order('sk').slice(3, 9)).toEqual(['rochedeboule', 'rockyridge', 'bulkleycanyon', 'muskaboocreek', 'ritchiealger', 'smithersformation']);
	});
	test('are part of the right group where a name is shared', () => {
		expect(['pi', 'ev'].map(area => Columns.family('cadomin', area).at(-1))).toEqual(['bullhead', 'blairmore']);
		expect(['sp', 'ev'].map(area => Columns.groupOf('cardium', area))).toEqual(['smoky', 'albertagroup']);
	});
	test('answer to their other names', () => {
		for (const [text, id] of [['Lambert', 'northumberland'], ['Denman', 'decourcy'], ['Hornby', 'gabriola'], ['Sullivan', 'sullivanhorizon'], ['Eskay', 'iskutriver'], ['Pyjama beds', 'quock'], ['Purcell Lava', 'nicolcreek'], ['Klappan', 'groundhoggunanoot'], ['Prichard', 'aldridge'], ['Myra', 'mclaughlinridge']]) expect(Columns.find(text), text).toBe(id);
	});
});
