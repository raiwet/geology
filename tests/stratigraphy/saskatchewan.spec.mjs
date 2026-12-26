// Saskatchewan Stratigraphy's tests
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { test, expect, toolTests } from './.site/tests/kit/common.mjs';

toolTests({ name: 'Saskatchewan Stratigraphy', docs: '../docs/saskatchewan' });

// The scripts that don't touch the page, run without one
const files = ['.site/docs/projects/assets/js/2026-12-23/learn-parts.js', '.guides/docs/assets/js/rocks.js', ...['units', 'columns', 'wells', 'figures'].map(name => `../docs/saskatchewan/assets/js/${name}.js`)];
const { Units, Columns, Wells, Rocks } = vm.runInNewContext(`${(await Promise.all(files.map(file => fs.readFile(file, 'utf8')))).join('\n')};({ Units, Columns, Wells, Rocks })`, { Intl });
const plain = value => JSON.parse(JSON.stringify(value));
const order = (area, isDeep = false) => plain(Columns.build(area, isDeep)).filter(({ id, beside }) => id && !beside).map(({ id }) => id);

test.describe('the columns', () => {
	// Read off the province's chart (revised 2022-02-17), not from columns.js
	test('are in the order on the province\u2019s chart', () => {
		expect(order('sw')).toEqual(['drift', 'wood', 'cypress', 'swift', 'ravenscrag', 'frenchman', 'battle', 'whitemud', 'eastend', 'bearpaw', 'oldman', 'foremost', 'leapark', 'alderson', 'niobrara', 'carlile', 'secondspecks', 'bellefourche', 'fishscales', 'westgate', 'viking', 'jolifou', 'pense', 'cantuar', 'success', 'masefield', 'roseray', 'rushlake', 'shaunavon', 'gravelbourg', 'watrous', 'killdeer', 'strathallen', 'bakken', 'bigvalley', 'torquay', 'birdbear', 'duperow', 'sourisriver', 'dawsonbay', 'prairie', 'winnipegosis', 'ashern', 'interlake', 'stonewall', 'stonymountain', 'redriver', 'winnipeg', 'deadwood', 'precambrian']);
		expect(order('se').slice(26, 32)).toEqual(['kibbey', 'charles', 'missioncanyon', 'lodgepole', 'bakken', 'bigvalley']);
		expect(order('se', true).filter(id => Columns.family(id).includes('madison'))).toEqual(['poplar', 'ratcliffe', 'midale', 'frobisher', 'alida', 'tilston', 'sourisvalley']);
		expect(order('wc', true).filter(id => Columns.family(id).includes('mannville'))).toEqual(['colony', 'mclaren', 'waseca', 'sparky', 'generalpetroleums', 'rex', 'lloydminster', 'cummings', 'dina']);
		for (const id of ['watrous', 'shaunavon', 'bearpaw']) expect(order('wc'), id).not.toContain(id);
		for (const id of ['bakken', 'birdbear', 'shaunavon', 'bellyriver']) expect(order('ec'), id).not.toContain(id);
		expect(order('ath')).toEqual(['drift', 'carswell', 'douglas', 'otherside', 'lockerlake', 'wolverinepoint', 'lazenbylake', 'dunlop', 'hodge', 'warnes', 'collins', 'bird', 'read', 'fairpoint', 'martin', 'basement']);
	});
	test('get older all the way down', () => {
		for (const area of ['sw', 'se', 'wc', 'ec']) for (const isDeep of [false, true]) {
			const list = order(area, isDeep).filter(id => Units.UNITS[id].from);
			list.forEach((id, i) => { if (i) expect(Columns.startOf(id), `${id}, under ${list[i - 1]}, ${area}`).toBeGreaterThanOrEqual(Columns.startOf(list[i - 1])); });
		}
	});
	test('every layer is filled in, drawn as a rock there is, and somewhere', () => {
		for (const unit of Object.values(Units.UNITS)) {
			for (const part of ['name', 'rank', 'rock', 'made', 'note']) expect(unit[part], `${unit.id} ${part}`).toBeTruthy();
			expect(Rocks.NAMES[unit.rock], unit.id).toBeTruthy();
			expect(Boolean(unit.age) || Boolean(Units.TIMES[unit.from] && Units.TIMES[unit.to]), `${unit.id} age`).toBe(true);
			if (unit.in) expect(Units.UNITS[unit.in], unit.id).toBeTruthy();
			for (const part of unit.parts ?? []) expect(Columns.family(part), part).toContain(unit.id);
			for (const use of Columns.allUses(unit.id)) expect(Units.USES[use], `${unit.id} ${use}`).toBeTruthy();
			expect(Columns.areasOf(unit.id).length, unit.id).toBeGreaterThan(0);
		}
	});
	test('ages are the ones on the 2026/06 timescale', () => {
		const printed = { danian: 66, maastrichtian: 72.2, campanian: 83.6, cenomanian: 100.5, albian: 113.2, aptian: 121.4, berriasian: 143.1, callovian: 165.3, bajocian: 170.9, visean: 346.7, tournaisian: 358.86, famennian: 372.15, frasnian: 382.31, givetian: 387.95, eifelian: 393.47, llandovery: 443.1, katian: 452.8, tremadocian: 486.85 };
		for (const [id, age] of Object.entries(printed)) if (Units.TIMES[id]) expect(Units.TIMES[id][1], id).toBe(age);
		for (const [name, from, to, period] of Object.values(Units.TIMES)) { expect(from, name).toBeGreaterThan(to); expect(from, name).toBeLessThanOrEqual(Units.PERIODS[period][1]); expect(to, name).toBeGreaterThanOrEqual(Units.PERIODS[period][2]); }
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
	test('no name means two layers, but for the Milk River', () => {
		const seen = {};
		for (const unit of Object.values(Units.UNITS)) for (const name of [unit.name, ...(unit.also ?? [])]) (seen[name.toLowerCase()] ??= new Set()).add(unit.id);
		expect(Object.entries(seen).filter(([, ids]) => ids.size > 1).map(([name]) => name)).toEqual(['milk river']);
	});
});

test.describe('well tops', () => {
	const check = (text, area = 'se', kelly = null) => plain(Wells.check(text, { area, kelly }));
	test('reads lines however they\u2019re written', () => {
		for (const [line, name, depth] of [['Bakken 1500', 'Bakken', 1500], ['Bakken, 1,510.5 m', 'Bakken', 1510.5], ['Success S2, 905', 'Success S2', 905], ['1st Red Bed\t1870', '1st Red Bed', 1870], ['Viking: 700', 'Viking', 700], ['2WS 655', '2WS', 655]]) expect(plain(Wells.readLine(line)), line).toEqual({ name, depth });
		for (const line of ['Bakken', '1500', '']) expect(Wells.readLine(line), line).toBe(null);
		expect(Wells.number('1,600.5')).toBe(1600.5);
		expect(Wells.number('six')).toBe(null);
	});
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
	test('the example is in order', () => { const { tops, unread, unknown } = check(Wells.EXAMPLE); expect(tops.length).toBe(15); expect([unread, unknown, tops.filter(({ isWrong }) => isWrong)]).toEqual([[], [], []]); });
});

test.describe('the page', () => {
	test('every area draws, and a layer opens and leads to the next', async ({ page }) => {
		await page.goto('./');
		for (const name of ['Southwest', 'West-central', 'East-central', 'Athabasca Basin', 'Southeast']) { await page.click(`#areas label:has-text("${name}")`); await expect(page.locator('#column svg')).toHaveAttribute('aria-label', new RegExp(name)); }
		await page.click('#column [data-unit=bakken]');
		await expect(page.locator('#unit-name')).toHaveText('Bakken');
		await expect(page.locator('#unit-body')).toContainText('Below: Big Valley, across a gap');
		await page.click('#unit-body .next-to >> text=Big Valley');
		await expect(page.locator('#unit-name')).toHaveText('Big Valley');
		await page.click('#unit [data-close]');
		await page.click('#areas label:has-text("The Shield")');
		await expect(page.locator('#shield-part')).toContainText('Reindeer Zone');
		await expect(page.locator('#column-part')).toBeHidden();
	});
	test('every layer\u2019s pop-up opens, in every area it\u2019s in', async ({ page }) => {
		await page.goto('./');
		for (const isDeep of [false, true]) for (const area of ['sw', 'wc', 'ec', 'ath']) {
			await page.check(`input[name=area][value=${area}]`, { force: true });
			await page.check(`input[name=detail][value=${isDeep ? 'members' : 'formations'}]`, { force: true });
			const said = await page.evaluate(() => [...document.querySelectorAll('#column [data-unit]')].map(one => { one.dispatchEvent(new MouseEvent('click', { bubbles: true })); const text = document.getElementById('unit-body').textContent; document.getElementById('unit').close(); return text; }));
			expect(said.length).toBeGreaterThan(10);
			for (const text of said) expect(text).not.toMatch(/undefined|null|NaN/);
		}
	});
	test('a legend explains every rock in each drawing', async ({ page }) => {
		await page.goto('./');
		for (const area of ['sw', 'se', 'wc', 'ec', 'ath']) {
			await page.check(`input[name=area][value=${area}]`, { force: true });
			const kinds = part => page.locator(`#column ${part} [class^="rock-"]`).evaluateAll(all => [...new Set(all.map(one => one.getAttribute('class').split(' ')[0]))].filter(name => !/mark|edge/.test(name)).sort());
			expect(await kinds('.legend'), area).toEqual(await kinds('.block'));
		}
		await page.click('#tabs label:has-text("Compare")');
		await expect(page.locator('#compare .legend')).toContainText('Gap (unconformity)');
		await page.click('#tabs label:has-text("Well tops")');
		await page.fill('#tops', 'Torquay 1480\nBakken 1500');
		await expect(page.locator('#well .legend')).toContainText('Out of place');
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
	test('pictures save with their colours', async ({ page }) => {
		await page.goto('./');
		const [picture] = await Promise.all([page.waitForEvent('download'), page.click('[data-save=column][data-kind=svg]')]);
		const text = (await fs.readFile(await picture.path())).toString();
		expect(text).toContain('rgb(152, 201, 232)');  // limestone
		expect(text).not.toMatch(/class=|var\(/);
		for (const [view, part] of [['Column', 'column'], ['Compare', 'compare']]) {
			await page.click(`#tabs label:has-text("${view}")`);
			const [png] = await Promise.all([page.waitForEvent('download'), page.click(`[data-save=${part}][data-kind=png]`)]);
			expect((await fs.stat(await png.path())).size).toBeGreaterThan(50000);
		}
	});
	test('on a phone, nothing makes the page too wide', async ({ page }) => {
		await page.setViewportSize({ width: 360, height: 740 });
		await page.goto('./');
		await page.evaluate(example => sessionStorage.setItem('stratigraphy-saskatchewan', JSON.stringify({ tops: example, kelly: '600' })), Wells.EXAMPLE);
		await page.reload();
		for (const view of ['Column', 'Compare', 'Look up', 'Well tops']) { await page.click(`#tabs label:has-text("${view}")`); expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), view).toBeLessThanOrEqual(0); }
	});
});
