// Manitoba Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

await placeTests({ folder: 'manitoba', name: 'Manitoba' });
const { Columns, Wells } = await load('manitoba'), order = orderIn(Columns);

test.describe('the columns', () => {
	// Read off the province's chart (Open File OF2020-7), not from place.js
	test('are in the order on the province\u2019s chart', () => {
		expect(order('sw')).toEqual(['drift', 'turtle', 'boissevain', 'pierre', 'carlile', 'favel', 'ashville', 'swanriver', 'success2', 'waskada', 'melita', 'reston', 'amaranth', 'charles', 'missioncanyon', 'lodgepole', 'bakken', 'bigvalley', 'torquay', 'birdbear', 'duperow', 'sourisriver', 'dawsonbay', 'prairie', 'winnipegosis', 'ashern', 'interlake', 'stonewall', 'stonymountain', 'redriver', 'winnipeg', 'deadwood', 'precambrian']);
		expect(order('sw', true).slice(1, 18)).toEqual(['turtle', 'boissevain', 'coulter', 'odanah', 'millwood', 'pembina', 'gammon', 'boyne', 'morden', 'assiniboine', 'keld', 'bellefourche', 'fishscales', 'westgate', 'newcastle', 'skullcreek', 'swanriver']);
		expect(order('belt')).toEqual(['drift', 'swanriver', 'reston', 'amaranth', 'stmartin', 'duperow', 'sourisriver', 'dawsonbay', 'winnipegosis', 'ashern', 'interlake', 'stonewall', 'stonymountain', 'redriver', 'winnipeg', 'deadwood', 'precambrian']);
		expect(order('ne')).toEqual(['drift', 'mooseriver', 'kwataboahegan', 'stoopingriver', 'kenogamiriver', 'attawapiskat', 'ekwanriver', 'severnriver', 'redheadrapids', 'chasmcreek', 'cautioncreek', 'surprisecreek', 'portagechute', 'precambrian']);
	});
	test('gaps are where the chart draws them', () => {
		const gaps = (area, isDeep) => { const list = plain(Columns.build(area, isDeep)); return list.flatMap((one, i) => one.gap === undefined ? [] : [`${list[i - 1].id}/${list[i + 1].id}`]); };
		expect(gaps('ne', false)).toEqual(['drift/mooseriver', 'stoopingriver/kenogamiriver', 'severnriver/redheadrapids', 'portagechute/precambrian']);
		expect(gaps('sw', true)).toEqual(expect.arrayContaining(['pembina/gammon', 'gammon/boyne', 'skullcreek/swanriver', 'loweramaranth/charles', 'lowerbakken/bigvalley', 'bigvalley/torquay', 'ashern/interlake']));
	});
});

test('names from next door, and old ones, are found', () => {
	for (const [text, id] of [['Lyleton', 'torquay'], ['Nisku', 'birdbear'], ['Tyndall Stone', 'selkirk'], ['2WS', 'favel'], ['Watrous', 'amaranth'], ['Mannville', 'swanriver'], ['Joli Fou', 'skullcreek'], ['MC-3', 'mc3'], ['Alida beds', 'mc3'], ['Lower Amaranth', 'loweramaranth'], ['Ashville Sand', 'newcastle'], ['Virden', 'lodgepole'], ['St. Martin', 'stmartin']]) expect(Columns.find(text), text).toBe(id);
});

test('a well\u2019s tops know a formation from its members', () => {
	const { tops } = plain(Wells.check('Carlile 330\nBoyne 330\nMorden 372\nFavel 425', { area: 'sw' }));
	expect(tops.map(({ id, thick }) => [id, thick])).toEqual([['carlile', 95], ['boyne', 42], ['morden', 53], ['favel', null]]);
	expect(tops.some(({ isWrong }) => isWrong)).toBe(false);
});

test('a layer leads over the border', async ({ page }) => {
	await page.goto('./?unit=boyne');
	await expect(page.locator('#unit-body')).toContainText('Across the border, in Saskatchewan');
	await page.click('#unit-body a.across');
	await expect(page.locator('h1')).toHaveText('Saskatchewan Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Niobrara');
	await page.click('#unit-body a.across[href*="/manitoba/"]');
	await expect(page.locator('h1')).toHaveText('Manitoba Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Boyne');
});
