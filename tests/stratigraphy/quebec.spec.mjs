// Quebec Stratigraphy's tests: what's its own. The checks every place shares are in place.mjs
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load, orderIn, plain } from './load.mjs';
import { placeTests } from './place.mjs';

// Gilman is an old name for part of the Oak Hill, and also for part of the Roy
await placeTests({ folder: 'quebec', name: 'Quebec', shared: ['gilman'] });
const { Columns, Place, Units } = await load('quebec'), order = orderIn(Columns);

test.describe('the columns', () => {
	// From the reports in about/quebec.md, not from place.js
	test('the flat layers are in the reports\u2019 order', () => {
		expect(order('mo')).toEqual(['champlainsea', 'drift', 'monteregian', 'queenston', 'pontgrave', 'nicolet', 'sainterosalie', 'utica', 'tetreauville', 'montreal', 'deschambault', 'mileend', 'leray', 'lowville', 'pamelia', 'laval', 'carillon', 'beauharnois', 'theresa', 'cairnside', 'coveyhill', 'precambrian']);
		expect(order('an')).toEqual(['drift', 'chicotte', 'jupiter', 'menier', 'gunriver', 'merrimack', 'becscie', 'ellisbay', 'vaureal', 'macasty', 'mingan', 'romaine', 'precambrian']);
	});
	test('Gaspé and the mountains too', () => {
		expect(order('gn').slice(3, 13)).toEqual(['malbaie', 'batterypoint', 'yorkriver', 'yorklake', 'indiancove', 'shiphead', 'forillon', 'indianpoint', 'roncelles', 'westpoint']);
		expect(order('gs').slice(9, 20)).toEqual(['indianpoint', 'westpoint', 'gascons', 'lavieille', 'anseapierreloiselle', 'ansecascon', 'weir', 'clemville', 'whitehead', 'pabos', 'honorat']);
		expect(order('su').slice(3)).toEqual(['sweetsburg', 'dunham', 'cheshire', 'frelighsburg', 'westsutton', 'whitebrook', 'pinnacle', 'callmill', 'tibbithill']);
	});
	test('and the old rock', () => {
		expect(order('lt').filter(id => Units.UNITS[id].in === 'ferriman')).toEqual(['menihek', 'sokoman', 'ruth', 'wishart']);
		expect(order('lt').filter(id => Units.UNITS[id].in === 'pistolet')).toEqual(['uve', 'alder', 'lacelake']);
		expect(order('ch').filter(id => Units.UNITS[id].in === 'roy')).toEqual(['bordeleau', 'blondeau', 'bruneau', 'waconichi', 'obatogamau']);
		expect(order('ab').at(-1)).toBe('huntermine');
	});
});

test('names are found with or without accents, and old names too', () => {
	for (const [text, id] of [['Vaureal', 'vaureal'], ['VAURÉAL', 'vaureal'], ['Tetreauville Fm', 'tetreauville'], ['Val d\u2019Or', 'valdor'], ['Uve', 'uve'], ['Becancour River', 'queenston'], ['Lotbiniere', 'utica'], ['Iberville', 'sainterosalie'], ['Chazy', 'laval'], ['Ayers Cliff', 'ayerscliff'], ['Miguasha', 'escuminac'], ['Leda clay', 'champlainsea'], ['Stella', 'chebistuan']]) expect(Columns.find(text), text).toBe(id);
	expect(['su', 'ch'].map(area => Columns.find('Gilman', area))).toEqual(['frelighsburg', 'bruneau']);
});

test('volcanic ash is called that, and not kimberlite', async ({ page }) => {
	await page.goto('./?area=ab');
	await expect(page.locator('#column .legend')).toContainText('Volcanic ash');
	await expect(page.locator('#column .legend')).not.toContainText('Kimberlite');
});

test('places read right, with or without a \u201cthe\u201d', async ({ page }) => {
	for (const [id, words] of [['vaureal', 'In Anticosti'], ['yorkriver', 'In Northeast Gaspé'], ['lavieille', 'In Chaleur Bay'], ['tourelle', 'In the Lower St. Lawrence'], ['dunham', 'In Sutton'], ['horton', 'In the Magdalen Islands'], ['sokoman', 'In the Labrador Trough']]) {
		await page.goto(`./?unit=${id}`);
		await expect(page.locator('#unit-body h3', { hasText: words })).toHaveCount(1);
	}
});

test('Look up finds an accent typed without one', async ({ page }) => {
	await page.goto('./');
	await page.click('#tabs label:has-text("Look up")');
	await page.fill('#find', 'temiscamie');
	await expect(page.locator('#view-look')).toContainText('Témiscamie');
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
	const ALL = ['Quaternary', 'Cretaceous', 'Permian', 'Carboniferous', 'Devonian', 'Silurian', 'Ordovician', 'Cambrian', 'Precambrian'];
	const headings = part => page.locator(`${part} .period-name`).evaluateAll(all => all.sort((a, b) => a.getAttribute('y') - b.getAttribute('y')).map(one => one.textContent));
	const isInOrder = (list, where) => expect(list, where).toEqual(ALL.filter(name => list.includes(name)));
	await page.goto('./');
	for (const area of [...Place.COMPARED, ...Object.keys(Place.ALONE)]) { await page.check(`input[name=area][value=${area}]`, { force: true }); isInOrder(await headings('#column'), area); }
	await page.click('#tabs label:has-text("Compare")');
	for (const side of Object.keys(Place.SIDES)) { await page.check(`input[name=side][value=${side}]`, { force: true }); isInOrder(await headings('#compare'), side); }
});

test('Montreal\u2019s layers lead to Ottawa\u2019s and back', async ({ page }) => {
	await page.goto('./?unit=cairnside');
	await page.click('#unit-body a.across[href*="/ontario/"]');
	await expect(page.locator('h1')).toHaveText('Ontario Stratigraphy');
	await expect(page.locator('#unit-name')).toHaveText('Nepean');
	await page.click('#unit-body a.across[href*="/quebec/"]');
	await expect(page.locator('h1')).toHaveText('Quebec Stratigraphy');
});
