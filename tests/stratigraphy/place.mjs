// The checks every place shares: placeTests({ folder, name, shared }). shared is the names that mean two layers on purpose
import fs from 'node:fs/promises';
import { test, expect, toolTests } from '../.site/tests/kit/common.mjs';
import { load, plain, orderIn } from './load.mjs';

export async function placeTests({ folder, name, shared = [] }) {
	const { Times, Units, Place, Columns, Wells, Rocks } = await load(folder), order = orderIn(Columns), COLUMNS = [...Place.COMPARED, ...Object.keys(Place.ALONE ?? {})];
	toolTests({ name: `${name} Stratigraphy`, docs: `../docs/stratigraphy/${folder}` });

	test.describe('its layers', () => {
		test('get older all the way down', () => {
			for (const area of Place.COMPARED) for (const isDeep of [false, true]) {
				const list = order(area, isDeep).filter(id => Units.UNITS[id].from);
				list.forEach((id, i) => { if (i) expect(Columns.startOf(id), `${id}, under ${list[i - 1]}, ${area}`).toBeGreaterThanOrEqual(Columns.startOf(list[i - 1])); });
			}
		});
		test('every layer is filled in, drawn as a rock there is, and somewhere', () => {
			for (const unit of Object.values(Units.UNITS)) {
				for (const part of ['name', 'rank', 'rock', 'made', 'note']) expect(unit[part], `${unit.id} ${part}`).toBeTruthy();
				expect(Rocks.NAMES[unit.rock], unit.id).toBeTruthy();
				expect(Boolean(unit.age) || Boolean(Times.TIMES[unit.from] && Times.TIMES[unit.to]), `${unit.id} age`).toBe(true);
				if (unit.in) expect(Units.UNITS[unit.in], unit.id).toBeTruthy();
				for (const part of unit.parts ?? []) expect(Columns.family(part), part).toContain(unit.id);
				for (const use of Columns.allUses(unit.id)) expect(Units.USES[use], `${unit.id} ${use}`).toBeTruthy();
				expect(Columns.areasOf(unit.id).length, unit.id).toBeGreaterThan(0);
			}
		});
		test('ages are the ones on the 2026/06 timescale', () => {
			const printed = { danian: 66, maastrichtian: 72.2, campanian: 83.6, cenomanian: 100.5, albian: 113.2, aptian: 121.4, berriasian: 143.1, callovian: 165.3, bajocian: 170.9, visean: 346.7, tournaisian: 358.86, famennian: 372.15, frasnian: 382.31, givetian: 387.95, eifelian: 393.47, llandovery: 443.1, katian: 452.8, tremadocian: 486.85 };
			for (const [id, age] of Object.entries(printed)) if (Times.TIMES[id]) expect(Times.TIMES[id][1], id).toBe(age);
			for (const [name, from, to, period] of Object.values(Times.TIMES)) { expect(from, name).toBeGreaterThan(to); expect(from, name).toBeLessThanOrEqual(Times.PERIODS[period][1]); expect(to, name).toBeGreaterThanOrEqual(Times.PERIODS[period][2]); }
		});
		test('no name means two layers, but for the ones that should', () => {
			const seen = {};
			for (const unit of Object.values(Units.UNITS)) for (const name of [unit.name, ...(unit.also ?? [])]) (seen[name.toLowerCase()] ??= new Set()).add(unit.id);
			expect(Object.entries(seen).filter(([, ids]) => ids.size > 1).map(([name]) => name)).toEqual(shared);
		});
		test('every contact with a name is in a column, and drawn with it', () => {
			const { CONTACTS = {} } = Place, pairs = Object.entries(CONTACTS).flatMap(([kind, list]) => list.split(' ').map(pair => [kind, pair])), seen = new Set();
			for (const [kind] of pairs) expect(['nonconformity', 'angular', 'disconformity', 'intrusive']).toContain(kind);
			for (const area of COLUMNS) for (const isDeep of [false, true]) Columns.build(area, isDeep).forEach((one, i, all) => {
				if (one.gap === undefined) return;
				for (const [kind, pair] of pairs) { const [above, below] = pair.split('/'); if (Columns.family(all[i - 1].id, area).includes(above) && Columns.family(all[i + 1].id, area).includes(below)) { seen.add(pair); expect(one.kind, pair).toBe(kind); } }
				if (one.kind === 'nonconformity') expect(['granite', 'gneiss', 'schist', 'basalt'], all[i + 1].id).toContain(Units.UNITS[all[i + 1].id].rock);
			});
			expect([...seen].sort()).toEqual(pairs.map(([, pair]) => pair).sort());
		});
		test('the example is in order', () => {
			const { tops, unread, unknown } = plain(Wells.check(Place.EXAMPLE.tops, { area: Place.EXAMPLE.area }));
			expect(tops.length).toBe(Place.EXAMPLE.tops.split('\n').length - 1);
			expect([unread, unknown, tops.filter(({ isWrong }) => isWrong)]).toEqual([[], [], []]);
		});
		test('reads lines however they\u2019re written', () => {
			for (const [line, name, depth] of [['Bakken 1500', 'Bakken', 1500], ['Bakken, 1,510.5 m', 'Bakken', 1510.5], ['Success S2, 905', 'Success S2', 905], ['1st Red Bed\t1870', '1st Red Bed', 1870], ['Viking: 700', 'Viking', 700], ['2WS 655', '2WS', 655]]) expect(plain(Wells.readLine(line)), line).toEqual({ name, depth });
			for (const line of ['Bakken', '1500', '']) expect(Wells.readLine(line), line).toBe(null);
			expect(Wells.number('1,600.5')).toBe(1600.5);
			expect(Wells.number('six')).toBe(null);
		});
	});

	test.describe('its page', () => {
		test('every layer\u2019s pop-up opens, in every area it\u2019s in', async ({ page }) => {
			test.slow();  // hundreds of pop-ups in a big place, like Alberta: over a minute on GitHub
			await page.goto('./');
			for (const isDeep of [false, true]) for (const area of COLUMNS) {
				await page.check(`input[name=area][value=${area}]`, { force: true });
				await page.check(`input[name=detail][value=${isDeep ? 'members' : 'formations'}]`, { force: true });
				const said = await page.evaluate(() => [...document.querySelectorAll('#column [data-unit]')].map(one => { one.dispatchEvent(new MouseEvent('click', { bubbles: true })); const text = document.getElementById('unit-body').textContent; document.getElementById('unit').close(); return text; }));
				expect(said.length).toBeGreaterThan(7);  // the Magdalen Islands, in Quebec, have the fewest
				for (const text of said) expect(text).not.toMatch(/undefined|null|NaN/);
			}
		});
		test('a legend explains every rock in each drawing', async ({ page }) => {
			await page.goto('./');
			for (const area of COLUMNS) {
				await page.check(`input[name=area][value=${area}]`, { force: true });
				const kinds = part => page.locator(`#column ${part} [class^="rock-"]`).evaluateAll(all => [...new Set(all.map(one => one.getAttribute('class').split(' ')[0]))].filter(name => !/mark|edge/.test(name)).sort());
				expect(await kinds('.legend'), area).toEqual(await kinds('.block'));
			}
			await page.click('#tabs label:has-text("Compare")');
			await expect(page.locator('#compare .legend')).toContainText('Unconformity');
			await page.click('#tabs label:has-text("Well tops")');
		});
		test('pictures save with their colours', async ({ page }) => {
			await page.goto('./');
			const [picture] = await Promise.all([page.waitForEvent('download'), page.click('[data-save=column][data-kind=svg]')]);
			const text = (await fs.readFile(await picture.path())).toString();
			expect(text).toContain('rgb(242, 220, 148)');  // sandstone, which every first area has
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
			await page.evaluate(([key, tops]) => sessionStorage.setItem(key, JSON.stringify({ tops, kelly: '600' })), [`stratigraphy-${folder}`, Place.EXAMPLE.tops]);
			await page.reload();
			for (const view of ['Column', 'Compare', 'Look up', 'Well tops']) { await page.click(`#tabs label:has-text("${view}")`); expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), view).toBeLessThanOrEqual(0); }
		});
	});
}
