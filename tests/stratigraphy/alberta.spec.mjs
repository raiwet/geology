// Alberta Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

// The specks, the Fish Scales and the Viking keep their names where they're only a marker in another shale, or have a second name
await placeTests({ folder: 'alberta', name: 'Alberta', shared: ['first white specks', 'first white speckled shale', '1ws', 'fws', '1st white specks', 'second white specks', 'second white speckled shale', '2ws', '2nd white specks', 'fish scales', 'base of fish scales', 'base fish scales', 'bfs', 'viking', 'upper mannville'] });
const { Columns, Place, Units, Wells } = await load('alberta'), order = orderIn(Columns);

test.describe('the columns', () => {
	// Read off the province's Table of Formations (May 2019), not from place.js
	test('are in the order on the province\u2019s chart', () => {
		expect(order('ne')).toEqual(['drift', 'empress', 'pelicanmountain', 'leapark', 'niobrara', 'carlile', 'secondspecks', 'bellefourche', 'fishscales', 'westgate', 'pelican', 'jolifou', 'grandrapids', 'clearwater', 'mcmurray', 'nisku', 'ireton', 'duvernay', 'cookinglake', 'waterways', 'slavepoint', 'fortvermilion', 'wattmountain', 'prairie', 'kegriver', 'contactrapids', 'coldlake', 'ernestina', 'lotsberg', 'basalredbeds', 'otherside', 'lockerlake', 'wolverinepoint', 'lazenbylake', 'manitoufalls', 'smart', 'fairpoint', 'precambrian']);
		expect(order('db').slice(3, 26)).toEqual(['paskapoo', 'scollard', 'battle', 'wapiti', 'leapark', 'wapiabi', 'cardium', 'kaskapau', 'dunvegan', 'shaftesbury', 'peaceriver', 'spiritriver', 'bluesky', 'gething', 'cadomin', 'nikanassin', 'fernie', 'charlielake', 'halfway', 'doig', 'montney', 'belloy', 'turnervalley']);
		expect(order('ec', true).filter(id => Columns.family(id).includes('mannville'))).toEqual(['colony', 'mclaren', 'waseca', 'sparky', 'generalpetroleum', 'rex', 'lloydminster', 'cummings', 'dina', 'detrital']);
		expect(order('mc').slice(-20)).toEqual(['mistaya', 'bisoncreek', 'lyell', 'sullivan', 'waterfowl', 'arctomys', 'pika', 'eldon', 'stephen', 'cathedral', 'mountwhyte', 'peyto', 'stpiran', 'lakelouise', 'fortmountain', 'jasper', 'hector', 'oldfortpoint', 'corralcreek', 'precambrian']);
		expect(order('ms').slice(-13)).toEqual(['roosville', 'phillips', 'gateway', 'sheppard', 'purcelllava', 'siyeh', 'grinnell', 'appekunny', 'altyn', 'waterton', 'tombstone', 'haigbrook', 'precambrian']);
	});
	test('gaps are where the chart draws them', () => {
		const gaps = area => { const list = plain(Columns.build(area, false)); return list.flatMap((one, i) => one.gap === undefined ? [] : [`${list[i - 1].id}/${list[i + 1].id}`]); };
		expect(gaps('ne')).toEqual(expect.arrayContaining(['pelicanmountain/leapark', 'jolifou/grandrapids', 'mcmurray/nisku', 'wattmountain/prairie']));
		expect(gaps('mc')).toEqual(expect.arrayContaining(['blackstone/gates', 'cadomin/nikanassin', 'fernie/whitehorse', 'exshaw/palliser', 'mountwhyte/peyto', 'jasper/hector']));
	});
	test('the same level has the same thing in the mountains and under the plains', () => {
		const level = (area, id) => Place.ROWS.findIndex(row => typeof row[0] === 'string' && row[Place.COMPARED.indexOf(area)].split('|').includes(id));
		for (const [mountain, area, plainName, other] of [['costigan', 'mc', 'stettler', 'wc'], ['perdrix', 'mc', 'ireton', 'wc'], ['cardium', 'ms', 'cardium', 'db'], ['basalsandstone', 'wc', 'flathead', 'ms']]) expect(Math.abs(level(area, mountain) - level(other, plainName)), `${mountain} and ${plainName}`).toBeLessThan(8);
	});
});

test('what a layer\u2019s part of depends on where it is', () => {
	expect(['mn', 'mc'].map(area => Columns.groupOf('gates', area))).toEqual(['fortstjohn', 'luscar']);
	expect(['mn', 'mc', 'ms', 'nw'].map(area => Columns.groupOf('cadomin', area))).toEqual(['bullhead', 'luscar', 'blairmore', 'bullhead']);
	expect(['mn', 'mc'].map(area => Columns.formationOf('muskiki', area))).toEqual(['muskiki', 'wapiabi']);
	for (const [area, parts] of Object.entries(Place.PART_OF)) for (const [id, group] of Object.entries(parts)) { expect(Columns.placeOf(id, area), `${id}, ${area}`).not.toBe(null); expect(Units.UNITS[group], group).toBeTruthy(); }
});

test('the oil patch\u2019s names, old ones and ones from next door are found', () => {
	for (const [text, id] of [['D-3', 'leduc'], ['D2', 'nisku'], ['D-1', 'wabamun'], ['Basal Quartz', 'ellerslie'], ['Glauc', 'glauconitic'], ['Birdbear', 'nisku'], ['Bakken', 'exshaw'], ['Elkton', 'turnervalley'], ['Methy', 'kegriver'], ['Ostracode', 'ostracod'], ['Basal Belly River', 'lowerbellyriver'], ['Ardley', 'upperscollard'], ['Basal Cambrian', 'basalsandstone']]) expect(Columns.find(text), text).toBe(id);
	expect(['wc', 'nw'].map(area => Columns.find('2WS', area))).toEqual(['secondspecks', 'specksinkaskapau']);
	expect(['wc', 'ne'].map(area => Columns.find('Viking', area))).toEqual(['viking', 'pelican']);
});

test('a well\u2019s tops know a group that\u2019s only there in some areas', () => {
	const { tops } = plain(Wells.check('Luscar 500\nGates 500\nCadomin 900\nNikanassin 940', { area: 'mc' }));
	expect(tops.map(({ id, thick, isWrong }) => [id, thick, isWrong])).toEqual([['luscar', 440, false], ['gates', 400, false], ['cadomin', 40, false], ['nikanassin', null, false]]);
});

test('Compare shows a set at a time, and remembers it', async ({ page }) => {
	await page.goto('./');
	await page.click('#tabs label:has-text("Compare")');
	for (const [side, areas] of Object.entries(plain(Place.SIDES))) {
		await page.check(`input[name=side][value=${side}]`, { force: true });
		await expect(page.locator('#compare svg').first()).toHaveAttribute('aria-label', `${areas.map(area => Place.AREAS[area].name).join(', ')}, side by side`);
		const shown = await page.locator('#compare [data-unit]').evaluateAll(all => [...new Set(all.map(one => one.dataset.unit))].sort());
		expect(shown, side).toEqual([...new Set(Place.ROWS.filter(row => typeof row[0] === 'string').flatMap(row => areas.flatMap(area => row[Place.COMPARED.indexOf(area)].split('|'))).filter(Boolean))].sort());
	}
	await page.reload();
	await expect(page.locator('input[name=side][value=mountains]')).toBeChecked();
});

test('a layer leads over the border', async ({ page }) => {
	await page.goto('./?unit=nisku');
	await expect(page.locator('#unit-body')).toContainText('Across the border, in Saskatchewan');
	await page.click('#unit-body a.across');
	await expect(page.locator('h1')).toHaveText('Saskatchewan Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Birdbear');
	await expect(page.locator('#unit-body')).toContainText('Across the border, in Alberta');
	await expect(page.locator('#unit-body')).toContainText('Across the border, in Manitoba');
});

test('what\u2019s above and below a reef isn\u2019t what\u2019s beside it', async ({ page }) => {
	for (const [unit, area, above, below] of [['leduc', 'wc', 'Nisku', 'Waterways'], ['swanhills', 'wc', 'Waterways', 'Fort Vermilion'], ['livingstone', 'mc', 'Mount Head', 'Shunda'], ['loonriver', 'nw', 'Shaftesbury', 'Bluesky']]) {
		await page.goto(`./?area=${area}&unit=${unit}`);
		await expect(page.locator('#unit-body .next-to').nth(0), unit).toContainText(`Above: ${above}`);
		await expect(page.locator('#unit-body .next-to').nth(1), unit).toContainText(`Below: ${below}`);
	}
});
