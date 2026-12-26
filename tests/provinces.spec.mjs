// Geologic Provinces' tests
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { test, expect, toolTests } from './.site/tests/kit/common.mjs';

toolTests({ name: 'Geologic Provinces', docs: '../docs/provinces' });

// The scripts that don't touch the page, run without one
const draw = await fs.readFile('.site/docs/projects/assets/js/2026-12-23/learn-parts.js', 'utf8');
const ground = await fs.readFile('../docs/assets/js/ground.js', 'utf8');
const scripts = await Promise.all(['shapes', 'provinces', 'places', 'figures'].map(name => fs.readFile(`../docs/provinces/assets/js/${name}.js`, 'utf8')));
const { Shapes, Provinces, Places, Figures, Ground } = vm.runInNewContext(`${[draw, ground, ...scripts].join('\n')};({ Shapes, Provinces, Places, Figures, Ground })`, { Intl });
const plain = value => JSON.parse(JSON.stringify(value));
const { PROVINCES } = Provinces, ids = Object.keys(PROVINCES);

test.describe('the map', () => {
	test('there are 17, and each has a shape', () => {
		expect(ids.length).toBe(17);
		expect(Object.keys(Shapes.ABOUT).sort()).toEqual([...ids].sort());
		expect([...new Set(plain(Places.PARTS).map(({ id }) => id))].sort()).toEqual([...ids].sort());
		for (const id of ids) expect(Shapes.ABOUT[id].spots.all, id).toBeTruthy();
	});
	test('the outlines cover what the federal map says they do', () => {
		// Area on a sphere. The two smallest, the Southern and the Nain, change more: small patches join what's around them, and narrow bays are filled in
		const ring = points => Math.abs(points.reduce((sum, [ax, ay], i) => { const [bx, by] = points[(i + 1) % points.length], turn = Math.PI / 180; return sum + (bx - ax) * turn * (2 + Math.sin(ay * turn) + Math.sin(by * turn)); }, 0)) * 6371.007 ** 2 / 2;
		for (const id of ids) {
			const drawn = plain(Places.PARTS).filter(part => part.id === id).reduce((sum, { rings: [outer, ...holes] }) => sum + ring(outer) - holes.reduce((all, one) => all + ring(one), 0), 0), said = Shapes.ABOUT[id].km2 * 1000;
			expect(Math.abs(drawn / said - 1), `${id}: ${Math.round(drawn)} drawn, ${said} said`).toBeLessThan(said < 50000 ? 0.35 : 0.12);
		}
	});
	test('puts well-known places where they are', () => {
		for (const [name, place, wanted] of [
			['Regina', [-104.6, 50.45], 'interior-platform'], ['Calgary', [-114.07, 51.05], 'interior-platform'], ['Winnipeg', [-97.8, 49.9], 'interior-platform'], ['La Ronge', [-105.28, 55.15], 'churchill'], ['Flin Flon', [-101.86, 54.9], 'churchill'],
			['Timmins', [-81.33, 48.48], 'superior'], ['Red Lake', [-93.83, 51.02], 'superior'], ['Chibougamau', [-74.4, 49.95], 'superior'], ['Sudbury', [-81.1, 46.6], 'southern'], ['Yellowknife', [-114, 62.6], 'slave'], ['Port Radium', [-118, 66.1], 'bear'],
			['Mont-Tremblant', [-74.6, 46.2], 'grenville'], ['Bancroft', [-77.85, 45.06], 'grenville'], ['Labrador City', [-66.9, 52.9], 'grenville'], ['Hopedale', [-60.4, 55.45], 'nain'],
			['London', [-81.2, 43], 'st-lawrence-platform'], ['Montréal', [-73.6, 45.5], 'st-lawrence-platform'], ['Anticosti', [-63, 49.5], 'st-lawrence-platform'], ['Churchill', [-92, 57.5], 'hudson-platform'],
			['Vancouver', [-123, 49.5], 'cordilleran'], ['Banff', [-115.57, 51.18], 'cordilleran'], ['Whitehorse', [-135.05, 60.7], 'cordilleran'], ['Halifax', [-63.6, 44.7], 'appalachian'], ['Gander', [-54.6, 48.95], 'appalachian'], ['Charlottetown', [-63.1, 46.25], 'appalachian'],
			['Alert', [-62.5, 82.45], 'innuitian'], ['Resolute', [-94.9, 74.75], 'arctic-platform'], ['Baker Lake', [-96, 64.3], 'churchill'], ['Hibernia', [-48.8, 46.75], 'atlantic-shelf'],
		]) expect(Places.at(place)?.id, name).toBe(wanted);
		for (const [name, place] of [['Chicago', [-87.6, 41.9]], ['Bermuda', [-64.8, 45 - 13]], ['the Pacific', [-140, 50]]]) expect(Places.at(place), name).toBe(null);
		expect(Places.at([-104.6, 50.45]).land).toBe('Saskatchewan');
	});
	test('every main part is inside its own province', () => {
		for (const id of ids) for (const [name, , place] of PROVINCES[id].parts) expect(Places.at(place)?.id, name).toBe(id);
	});
	test('there are no holes in the land', () => {
		const land = plain(Places.LAND), inside = ([x, y], rings) => rings.reduce((isIn, ring) => { ring.forEach(([ax, ay], i) => { const [bx, by] = ring[(i + 1) % ring.length]; if ((ay > y) !== (by > y) && x < ax + (y - ay) / (by - ay) * (bx - ax)) isIn = !isIn; }); return isIn; }, false);
		const missing = [];
		let count = 0;
		for (let north = 43; north < 83; north += 1.3) for (let west = 53; west < 141; west += 2.1) if (land.some(({ rings }) => inside([-west, north], rings))) { count++; if (!Places.at([-west, north])) missing.push([north, west]); }
		expect(count).toBeGreaterThan(250);
		expect(missing).toEqual([]);
	});
	test('reads a latitude and longitude however it\u2019s written', () => {
		for (const words of ['57.5, -105.4', '57.5 105.4', '-105.4, 57.5', '57.5\u00b0 N, 105.4\u00b0 W', '57.5N 105.4W', '57.5, \u2212105.4']) expect(plain(Ground.readSpot(words)), words).toEqual([-105.4, 57.5]);
		expect(plain(Ground.readSpot('82.5, -62.3'))).toEqual([-62.3, 82.5]);  // Alert: the latitude is the bigger one
		expect(plain(Ground.readSpot('46.75, -48.8'))).toEqual([-48.8, 46.75]);  // Hibernia
		expect(plain(Ground.readSpot('-62.3, 82.5'))).toEqual([-62.3, 82.5]);
		for (const words of ['Abitibi', '57.5', '', '12, 14', 'hole 57 105', '1.9 2.1']) expect(Ground.readSpot(words), words).toBe(null);
	});
	test('the known neighbours are there', () => {
		for (const [id, other] of [['superior', 'churchill'], ['superior', 'grenville'], ['superior', 'southern'], ['slave', 'bear'], ['slave', 'churchill'], ['nain', 'churchill'], ['grenville', 'st-lawrence-platform'], ['appalachian', 'st-lawrence-platform'], ['appalachian', 'atlantic-shelf'], ['cordilleran', 'interior-platform'], ['cordilleran', 'pacific-shelf'], ['innuitian', 'arctic-platform'], ['innuitian', 'arctic-shelf'], ['interior-platform', 'churchill']]) { expect(Places.beside(id), id).toContain(other); expect(Places.beside(other), other).toContain(id); }
		expect(Places.beside('cordilleran')).not.toContain('superior');
	});
});

test.describe('the provinces', () => {
	test('each is filled in', () => {
		for (const province of Object.values(PROVINCES)) {
			for (const part of ['name', 'short', 'note', 'rocks', 'grade', 'structure', 'edges', 'formed', 'mineral', 'sure', 'partsAre']) expect(province[part], `${province.id} ${part}`).toBeTruthy();
			expect(province.colour, province.id).toMatch(/^#/);
			expect(province.parts.length, province.id).toBeGreaterThan(1);
			if (province.piece === 'platform') expect(province.under, province.id).toBeTruthy();
			for (const source of province.from) expect(Provinces.SOURCES[source], `${province.id} ${source}`).toBeTruthy();
			for (const use of province.uses) expect(Provinces.USES[use], `${province.id} ${use}`).toBeTruthy();
			for (const [from, to, kind, what] of province.ages) { expect(from, `${province.id} ${what}`).toBeGreaterThan(to); expect(from).toBeLessThanOrEqual(4050); expect(Provinces.KINDS[kind], kind).toBeTruthy(); }
		}
	});
	test('no two on the same kind of land share a colour', () => {
		const colours = Object.values(PROVINCES).map(({ colour }) => colour);
		expect(new Set(colours).size).toBe(colours.length);
	});
	test('every source is used, and every step has provinces', () => {
		const used = new Set(Object.values(PROVINCES).flatMap(({ from }) => plain(from)));
		expect(Object.keys(Provinces.SOURCES).filter(source => !used.has(source))).toEqual([]);
		for (const { name, now, from, to } of Provinces.STEPS) { expect(from, name).toBeGreaterThan(to); expect(now.length, name).toBeGreaterThan(0); for (const id of now) expect(PROVINCES[id], id).toBeTruthy(); }
		expect(new Set(Provinces.STEPS.flatMap(({ now }) => plain(now))).size).toBe(17);
	});
	test('finds them by other names, and by what\u2019s in them', () => {
		for (const [words, id] of [['Abitibi', 'superior'], ['Hearne', 'churchill'], ['wopmay', 'bear'], ['Nutak', 'nain'], ['Meguma', 'appalachian'], ['stikinia', 'cordilleran'], ['Williston', 'interior-platform'], ['sudbury', 'southern'], ['anorthosite', 'grenville'], ['Acasta', 'slave'], ['Hudson Bay Lowlands', 'hudson-platform']]) expect(Places.search(words)[0]?.id, words).toBe(id);
		expect(Places.search('zzz').length).toBe(0);
	});
	test('the timeline runs left to right', () => {
		const marks = [4050, 4000, 2800, 2799, 1700, 1000, 600, 599, 100, 0].map(age => Figures.along(age));
		expect(marks[0]).toBeCloseTo(0);
		expect(marks.at(-1)).toBeCloseTo(1);
		expect([...marks].sort((a, b) => a - b)).toEqual(marks);
	});
});

test.describe('the page', () => {
	test('every province\u2019s pop-up opens and reads properly', async ({ page }) => {
		await page.goto('./');
		const said = await page.evaluate(() => [...document.querySelectorAll('#map [data-region]')].map(one => { one.dispatchEvent(new MouseEvent('click', { bubbles: true })); const text = document.getElementById('region-body').textContent; document.getElementById('region').close(); return text; }));
		expect(said.length).toBe(17);
		for (const text of said) expect(text).not.toMatch(/undefined|NaN|\[object/);
	});
	test('the map\u2019s views and its parts draw', async ({ page }) => {
		await page.goto('./');
		for (const view of ['west', 'east', 'north', 'all']) { await page.check(`input[name=extent][value=${view}]`, { force: true }); expect(await page.locator('#map .map-name').count(), view).toBeGreaterThan(4); }
		await page.check('#show-parts');
		expect(await page.locator('#map circle.mark').count()).toBeGreaterThan(50);
	});
	test('names stay inside the map', async ({ page }) => {
		for (const width of [360, 1200]) {
			await page.setViewportSize({ width, height: 900 });
			await page.goto('./');
			for (const view of ['all', 'west', 'east', 'north']) {
				await page.check(`input[name=extent][value=${view}]`, { force: true });
				const out = await page.evaluate(() => { const box = document.querySelector('#map svg').getBoundingClientRect(); return [...document.querySelectorAll('#map .map-name')].filter(one => { const { left, right } = one.getBoundingClientRect(); return left < box.left - 1 || right > box.right + 1; }).map(one => one.textContent); });
				expect(out, `${view} at ${width}`).toEqual([]);
			}
		}
	});
	test('a link opens a province, or says which one a spot is in', async ({ page }) => {
		await page.goto('./?province=Wopmay Orogen');
		await expect(page.locator('#region-name')).toHaveText('Bear Province');
		await page.goto('./?at=55.15,-105.28');
		await expect(page.locator('#spot h2')).toHaveText('Churchill Province');
		await expect(page.locator('#spot a')).toHaveAttribute('href', '/geology/domains/?at=55.15,-105.28');
		await page.goto('./?at=50.45,-104.6');
		await expect(page.locator('#spot')).toContainText('in Saskatchewan');
		await expect(page.locator('#spot h2')).toHaveText('Interior Platform');
	});
	test('Compare and the timeline work', async ({ page }) => {
		await page.goto('./?province=nain');
		await page.click('text=Compare it');
		await expect(page.locator('#compare-table thead')).toContainText('Nain Province');
		await page.check('input[name=view][value=timeline]', { force: true });
		await expect(page.locator('#steps li svg')).toHaveCount(11);
		await page.locator('#timeline [data-region=slave]').click();
		await expect(page.locator('#region-name')).toHaveText('Slave Province');
	});
	test('the search filters by what it\u2019s known for', async ({ page }) => {
		await page.goto('./');
		await page.check('input[name=view][value=look]', { force: true });
		await page.locator('#uses label', { hasText: 'Potash' }).click();
		await expect(page.locator('#found')).toContainText('Interior Platform');
		await expect(page.locator('#found')).not.toContainText('Slave');
	});
});
