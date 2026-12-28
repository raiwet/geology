// Canada Stratigraphy's tests: its layers match the places', the ages stack up, and the chart, map and look up work
import fs from 'node:fs';
import vm from 'node:vm';
import { test, expect } from '../.site/tests/kit/common.mjs';
import { make, stack } from './make-canada.mjs';

const D = '../docs/stratigraphy', read = file => fs.readFileSync(file, 'utf8');
const { Layers, Canada, Borders, Times } = vm.runInNewContext(['.site/docs/projects/assets/js/2026-12-23/learn-parts.js', '.guides/docs/assets/js/rocks.js', '../docs/assets/js/ground.js', '../docs/provinces/assets/js/shapes.js', `${D}/assets/js/times.js`, `${D}/assets/js/borders.js`, ...['layers', 'canada', 'figures'].map(name => `${D}/canada/assets/js/${name}.js`)].map(read).join('\n') + ';({ Layers, Canada, Figures, Borders, Times })', { Intl });
const { UNITS, AREAS, COLUMNS, PLACES } = Layers, plain = value => JSON.parse(JSON.stringify(value)), pick = (page, name, value) => page.check(`input[name=${name}][value=${value}]`, { force: true });

test('its layers are up to date with every place (if not: node stratigraphy/make-canada.mjs)', async () => { expect(read(`${D}/canada/assets/js/layers.js`) === await make()).toBe(true); });

test('every place and area is in it, with a spot in its own part of the country', () => {
	expect(Object.keys(PLACES).sort()).toEqual(fs.readdirSync(D).filter(name => fs.existsSync(`${D}/${name}/assets/js/units.js`)).sort());
	expect(Object.keys(Canada.SPOTS).sort()).toEqual(Object.keys(COLUMNS).sort());
	expect(plain(PLACES)).toEqual(Object.fromEntries(Object.keys(PLACES).map(place => [place, Borders.PLACES[place]])));
	const { Ground, Shapes } = vm.runInNewContext(read('../docs/assets/js/ground.js') + read('../docs/provinces/assets/js/shapes.js') + ';({ Ground, Shapes })');
	const land = Shapes.LAND.map(([name, outline]) => [name, Ground.readRings(outline)]);
	const ATSEA = { 'nova-scotia.of': 200, 'newfoundland-and-labrador.gb': 330, 'newfoundland-and-labrador.la': 60 };  // km offshore. Islands and bays can be a little way out
	for (const [area, [west, north]] of Object.entries(Canada.SPOTS)) {
		const own = land.find(([name]) => name.replace('é', 'e') === PLACES[area.split('.')[0]])[1], spot = [-west, north];
		expect(Ground.inside(spot, own) || Ground.toEdge(spot, own) < (ATSEA[area] ?? 25) || (area === 'quebec.im' && !land.some(([, rings]) => Ground.inside(spot, rings))), area).toBe(true);
	}
});

test('every column goes down through time, with no layer over another', () => {
	for (const [area, column] of Object.entries(COLUMNS)) column.forEach(([id, top, bottom], i) => {
		expect(UNITS[area.split('.')[0]][id], `${area} ${id}`).toBeTruthy();
		expect(bottom, `${area} ${id}`).toBeGreaterThan(top);
		if (i) expect(top, `${area} ${id}`).toBeGreaterThanOrEqual(column[i - 1][2] - 0.02);
	});
	// Two layers in one stage share it out, and one with an unknown end is kept inside its neighbours
	expect(plain(stack([{ span: [20, 10] }, { span: [20, 10] }, { span: [30, 25] }]))).toEqual([[10, 15], [15, 20], [25, 30]]);
	expect(plain(stack([{ span: [20, 10] }, { span: [null, 15] }, { span: [40, 30] }]))).toEqual([[10, 17.5], [17.5, 30], [30, 40]]);
});

// Well-known ages, from outside the site's own data (the ICS's stages and textbook ages)
test('known layers are where they should be in time', () => {
	for (const [area, id, young, old] of [['saskatchewan.se', 'bakken', 350, 364], ['saskatchewan.se', 'prairie', 382, 394], ['alberta.wc', 'cardium', 86, 94], ['nunavut.ku', 'coppercreek', 1235, 1275], ['ontario.tb', 'gunflint', 1830, 1900], ['nova-scotia.cu', 'joggins', 307, 324], ['quebec.lt', 'sokoman', 1870, 1885], ['british-columbia.ge', 'karmutsen', 220, 248], ['newfoundland-and-labrador.av', 'mistakenpoint', 560, 570]]) {
		const block = COLUMNS[area].find(([one]) => one === id);
		expect(block, `${area} ${id}`).toBeTruthy();
		expect(block[1], id).toBeGreaterThanOrEqual(young);
		expect(block[2], id).toBeLessThanOrEqual(old);
	}
});

test('the map’s steps cover all of time, and what each story names is from then', () => {
	Canada.STEPS.slice(1).forEach(([, old], i) => expect(old).toBe(Canada.STEPS[i][0]));
	const edges = new Set(Object.values(Times.TIMES).flatMap(([, from, to]) => [from, to]));
	for (const [young, old, name] of Canada.STEPS) for (const age of [young, old]) if (age < 538) expect(edges.has(age), `${name}: ${age} is on the time chart`).toBe(true);
	const all = age => { const step = Canada.STEPS[Canada.stepAt(age)]; return new Set(Object.keys(COLUMNS).flatMap(area => Canada.allLeft(area, step).map(id => `${area.split('.')[0]}/${id}`))); };
	for (const [age, ...ids] of [[375, 'alberta/leduc', 'alberta/nisku', 'saskatchewan/bakken', 'alberta/exshaw'], [385, 'saskatchewan/prairie'], [450, 'manitoba/redriver'], [430, 'ontario/guelph', 'ontario/bunit'], [490, 'saskatchewan/deadwood', 'ontario/nepean', 'quebec/cairnside'], [240, 'british-columbia/karmutsen', 'british-columbia/montney'], [310, 'nova-scotia/joggins'], [1700, 'saskatchewan/bird'], [340, 'saskatchewan/missioncanyon'], [120, 'newfoundland-and-labrador/hibernia'], [560, 'newfoundland-and-labrador/mistakenpoint'], [680, 'yukon/rapitan']]) for (const id of ids) expect(all(age).has(id), `${id} at ${age}`).toBe(true);
	expect(Canada.rockIn('saskatchewan.se', Canada.STEPS[Canada.stepAt(300)])).toBe(null);  // nothing's left from the Permian or late Carboniferous under Regina
	expect(Canada.rockIn('nunavut.ku', Canada.STEPS[Canada.stepAt(300)])).toBe(null);
});

test('a layer is followed from coast to coast', () => {
	const from = (place, id) => Object.fromEntries(plain(Canada.across(place, id)).map(([where, ids]) => [where, ids]));
	expect(from('saskatchewan', 'birdbear').alberta).toContain('nisku');
	expect(from('saskatchewan', 'prairie').manitoba).toBeTruthy();
	for (const [place, units] of Object.entries(UNITS)) for (const id of Object.keys(units)) for (const [where, ids] of Canada.across(place, id)) for (const one of ids) expect(UNITS[where][one], `${place}/${id} to ${where}/${one}`).toBeTruthy();
});

test('every chart draws, its headings lead to real pages, and names fit', async ({ page }) => {
	await page.goto('./');
	for (const side of Object.keys(Canada.SIDES)) for (const time of side === 'old' ? ['all'] : ['all', 'cenozoic', 'mesozoic', 'paleozoic']) {
		await pick(page, 'side', side);
		if (side !== 'old') await pick(page, 'time', time);
		await expect(page.locator('#chart-heads a')).toHaveCount(Canada.SIDES[side].length);
		expect(await page.evaluate(() => [...document.querySelectorAll('#chart-body .block')].filter(block => { const text = block.querySelector('text'), box = block.querySelector('rect').getBoundingClientRect(); return text && [...block.querySelectorAll('text')].some(one => { const { left, right } = one.getBoundingClientRect(); return left < box.left - 1 || right > box.right + 1; }); }).map(block => block.textContent)), `${side} ${time}`).toEqual([]);
		// A heading sits over its own column
		expect(await page.evaluate(() => { const heads = [...document.querySelectorAll('#chart-heads a')].at(-1).getBoundingClientRect(), body = document.querySelector('#chart-body svg').getBoundingClientRect(); return Math.abs(heads.right - body.right); }), side).toBeLessThan(2);
	}
	await page.click('#chart-heads a >> nth=0');
	await expect(page.locator('h1')).toHaveText('British Columbia Stratigraphy');
	await expect(page.locator('input[name=area][value=ev]')).toBeChecked();
});

test('tapping a layer opens it, and its matches lead across the country', async ({ page }) => {
	await page.goto('./?chart=coast');
	await page.locator('#chart-body [data-unit="saskatchewan/watrous"]').click();
	await expect(page.locator('#unit-name')).toHaveText('Watrous');
	await page.goto('./?unit=saskatchewan/birdbear');
	await expect(page.locator('#unit-body')).toContainText('Frasnian');
	await page.locator('.same div', { hasText: 'Alberta' }).getByRole('button', { name: 'Nisku' }).click();
	await expect(page.locator('#unit-name')).toHaveText('Nisku');
	await page.getByRole('link', { name: 'Open it in Alberta' }).click();
	await expect(page.locator('h1')).toHaveText('Alberta Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Nisku');
});

test('the map moves through time, and a dot shows what’s there', async ({ page }) => {
	await page.goto('./?at=375');
	await expect(page.locator('#step-name')).toHaveText('Late Devonian');
	await page.locator('#map [data-area="alberta.wc"]').click();
	await expect(page.locator('#here')).toContainText('Alberta');
	await expect(page.locator('#here .steps')).toContainText('Leduc');
	await page.click('#younger');
	await expect(page.locator('#step-name')).toHaveText('Early Carboniferous');
	await page.locator('#step').fill('0');
	await expect(page.locator('#step-name')).toHaveText('Archean');
	await expect(page.locator('#older')).toBeDisabled();
	await page.reload();
	await expect(page.locator('#step-name')).toHaveText('Late Devonian');  // the link still says 375
	await pick(page, 'map', 'east');
	await expect(page.locator('#map [data-area="alberta.wc"]')).toHaveCount(0);
	for (let i = 0; i < Canada.STEPS.length; i++) { await page.locator('#step').fill(String(i)); expect((await page.locator('#step-story').textContent()).length).toBeGreaterThan(80); expect(await page.locator('#left details').count()).toBeGreaterThan(0); }
});

test('look up finds layers from everywhere, by any name', async ({ page }) => {
	await page.goto('./');
	await pick(page, 'view', 'look');
	await expect(page.locator('#found-note')).toContainText('2,134');
	await page.fill('#find', '2WS');
	await expect(page.locator('#found')).toContainText('Second White Specks');
	await page.fill('#find', 'nothing like this');
	await expect(page.locator('#found-note')).toContainText('Nothing by that name');
	await page.fill('#find', 'potash');
	await page.selectOption('#where', 'new-brunswick');
	await page.locator('#found button').first().click();
	await expect(page.locator('#unit-body')).toContainText('New Brunswick');
	await page.goto('./?unit=no-such-thing');
	await expect(page.locator('#find')).toHaveValue('no-such-thing');
});

test('pictures save, with the headings and the legend', async ({ page }) => {
	await page.goto('./');
	for (const kind of ['svg', 'png']) {
		const [download] = await Promise.all([page.waitForEvent('download'), page.click(`[data-kind=${kind}]`)]);
		expect(download.suggestedFilename()).toBe(`canada-stratigraphy-coast-all.${kind}`);
		const file = fs.readFileSync(await download.path());
		if (kind === 'svg') { for (const words of ['Edmonton', 'Dolomite', 'Fernie']) expect(file.toString()).toContain(words); expect(file.toString()).not.toContain('var('); } else expect(file.length).toBeGreaterThan(50000);
	}
});

test('on a phone, nothing runs off the side', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	for (const link of ['', '?chart=old', '?at=300', '?unit=ontario/salina']) { await page.goto(`./${link}`); expect(await page.evaluate(() => document.documentElement.scrollWidth), link).toBeLessThanOrEqual(360); }
});
