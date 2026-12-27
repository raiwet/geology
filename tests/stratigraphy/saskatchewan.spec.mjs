// Saskatchewan Stratigraphy's tests
import fs from 'node:fs/promises';
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, plain, orderIn } from './load.mjs';
import { placeTests } from './place.mjs';

await placeTests({ folder: 'saskatchewan', name: 'Saskatchewan', shared: ['milk river'] });
const { Units, Columns, Wells } = await load('saskatchewan'), order = orderIn(Columns);

test.describe('the columns', () => {
	// Read off the province's chart (revised 2022-02-17), not from place.js
	test('are in the order on the province\u2019s chart', () => {
		expect(order('sw')).toEqual(['drift', 'wood', 'cypress', 'swift', 'ravenscrag', 'frenchman', 'battle', 'whitemud', 'eastend', 'bearpaw', 'oldman', 'foremost', 'leapark', 'alderson', 'niobrara', 'carlile', 'secondspecks', 'bellefourche', 'fishscales', 'westgate', 'viking', 'jolifou', 'pense', 'cantuar', 'success', 'masefield', 'roseray', 'rushlake', 'shaunavon', 'gravelbourg', 'watrous', 'killdeer', 'strathallen', 'bakken', 'bigvalley', 'torquay', 'birdbear', 'duperow', 'sourisriver', 'dawsonbay', 'prairie', 'winnipegosis', 'ashern', 'interlake', 'stonewall', 'stonymountain', 'redriver', 'winnipeg', 'deadwood', 'precambrian']);
		expect(order('se').slice(26, 32)).toEqual(['kibbey', 'charles', 'missioncanyon', 'lodgepole', 'bakken', 'bigvalley']);
		expect(order('se', true).filter(id => Columns.family(id).includes('madison'))).toEqual(['poplar', 'ratcliffe', 'midale', 'frobisher', 'alida', 'tilston', 'sourisvalley']);
		expect(order('wc', true).filter(id => Columns.family(id).includes('mannville'))).toEqual(['colony', 'mclaren', 'waseca', 'sparky', 'generalpetroleums', 'rex', 'lloydminster', 'cummings', 'dina']);
		for (const id of ['watrous', 'shaunavon', 'bearpaw']) expect(order('wc'), id).not.toContain(id);
		for (const id of ['bakken', 'birdbear', 'shaunavon', 'bellyriver']) expect(order('ec'), id).not.toContain(id);
		expect(order('ath')).toEqual(['drift', 'carswell', 'douglas', 'otherside', 'lockerlake', 'wolverinepoint', 'lazenbylake', 'dunlop', 'hodge', 'warnes', 'collins', 'bird', 'read', 'fairpoint', 'martin', 'basement']);
	});



});

test.describe('names', () => {
	test('old ones, short ones and other spellings are found', () => {
		for (const [text, id] of [['Bakken', 'bakken'], ['bakken fm.', 'bakken'], ['Judith River', 'bellyriver'], ['2WS', 'secondspecks'], ['2nd White Specks', 'secondspecks'], ['1st Red Bed', 'firstred'], ['Second Red Beds', 'secondred'], ['Nisku', 'birdbear'], ['GP', 'generalpetroleums'], ['Souris Valley Beds', 'sourisvalley'], ['Souris River', 'sourisriver'], ['Prairie Evap', 'prairie'], ['Mannville Gp', 'mannville'], ['St. Walburg', 'stwalburg'], ['MFb', 'bird'], ['Base of Fish Scales', 'fishscales']]) expect(Columns.find(text), text).toBe(id);
		expect(Columns.find('Milk River', 'se')).toBe('alderson');
		expect(Columns.find('granola')).toBe(null);
		expect(Columns.guess('Birdbeer')).toBe('birdbear');
		expect(Columns.search('nisku')[0].id).toBe('birdbear');
	});

});

test.describe('well tops', () => {
	const check = (text, area = 'se', kelly = null) => plain(Wells.check(text, { area, kelly }));

	test('sorts them, and works out thickness and subsea', () => {
		const { tops } = check('Torquay 1530\nBakken 1510\nTD 1560', 'se', 600);
		expect(tops.map(({ id, thick, subsea, isOpen }) => [id, thick, subsea, isOpen])).toEqual([['bakken', 20, -910, false], ['torquay', 30, -930, true]]);
	});
	test('a group is as thick as everything in it', () => {
		const { tops } = check('Mannville 800\nPense 800\nCantuar 820\nVanguard 900');
		expect(tops.map(({ id, thick }) => [id, thick])).toEqual([['mannville', 100], ['pense', 20], ['cantuar', 80], ['vanguard', null]]);
		expect(tops.some(({ isWrong }) => isWrong)).toBe(false);
	});
	test('says what\u2019s out of order, left out, or not in the area', () => {
		expect(check('Torquay 1480\nBakken 1500').tops.map(({ isWrong }) => isWrong)).toEqual([false, true]);
		expect(check('Bakken 1500\nTorquay 1520').tops[0].extra).toEqual(['bigvalley']);
		expect(check('Bakken 1500\nDuperow 1600').tops[0].extra).toEqual(['bigvalley', 'torquay', 'birdbear']);
		expect(check('Shaunavon 900', 'wc').tops[0].notes[0]).toContain('Not in the west-central');
		expect(check('Vikng 700').unknown[0].guess).toBe('viking');
		expect(check('Bakken 1500\nBakken 1510').tops[1].isWrong).toBe(true);
	});
});

test.describe('the page', () => {
	test('every area draws, and a layer opens and leads to the next', async ({ page }) => {
		await page.goto('./');
		for (const name of ['Southwest', 'West-central', 'East-central', 'Athabasca Basin', 'Southeast']) { await page.click(`#areas label:has-text("${name}")`); await expect(page.locator('#column svg')).toHaveAttribute('aria-label', new RegExp(name)); }
		await page.click('#column [data-unit=bakken]');
		await expect(page.locator('#unit-name')).toHaveText('Bakken');
		await expect(page.locator('#unit-body')).toContainText('Below: Big Valley, across an unconformity');
		await page.click('#unit-body .next-to >> text=Big Valley');
		await expect(page.locator('#unit-name')).toHaveText('Big Valley');
		await page.click('#unit [data-close]');
		await page.click('#areas label:has-text("The Shield")');
		await expect(page.locator('#shield-part')).toContainText('Reindeer Zone');
		await expect(page.locator('#column-part')).toBeHidden();
	});


	test('links open a layer or an area', async ({ page }) => {
		await page.goto('./?unit=judith-river');
		await expect(page.locator('#unit-name')).toHaveText('Belly River (Judith River)');
		await page.goto('./?area=ath');
		await expect(page.locator('#column [data-unit=douglas]').first()).toBeVisible();
	});
	test('looks up by name and by use, and a second tap un-picks', async ({ page }) => {
		await page.goto('./');
		await page.click('#tabs label:has-text("Look up")');
		await page.click('#uses label:has-text("Helium")');
		await expect(page.locator('#found .found-unit')).toHaveCount(1);
		await page.click('#uses label:has-text("Helium")');
		await expect(page.locator('#found .found-unit')).toHaveCount(Object.keys(Units.UNITS).length);
		await page.fill('#find', '2ws');
		await expect(page.locator('#found .found-unit').first()).toContainText('Second White Specks');
	});
	test('a well is checked, kept after a refresh, and saved', async ({ page }) => {
		await page.goto('./');
		await page.click('#tabs label:has-text("Well tops")');
		await page.fill('#tops', 'Vikng 700\nBakken 1,510\nTorquay 1,530');
		await page.click('#well-problems >> text=Did you mean Viking?');
		await expect(page.locator('#well-problems')).toContainText('all in the usual order');
		await page.reload();
		await expect(page.locator('#tops')).toHaveValue('Viking 700\nBakken 1,510\nTorquay 1,530');
		const [file] = await Promise.all([page.waitForEvent('download'), page.click('#well-csv')]);
		expect((await fs.readFile(await file.path())).toString()).toContain('Bakken,1510,,20,');
	});


});
