// What's the same on both sides of a border: every layer is there, and named the way its own place names it
import { test, expect } from '../.site/tests/kit/common.mjs';
import { load } from './load.mjs';

const { Borders } = await load('saskatchewan');
for (const { between, same } of Borders.BORDERS) test(`${between.join(' and ')} agree`, async () => {
	const [here, there] = await Promise.all(between.map(load)), seen = new Set();
	expect(between.map(folder => Borders.PLACES[folder])).toEqual([here.Place.name, there.Place.name]);
	for (const [id, name, other, otherName] of same) {
		expect(here.Units.UNITS[id]?.name, id).toBe(name);
		expect(there.Units.UNITS[other]?.name, other).toBe(otherName);
		expect(seen.has(`${id} ${other}`), `${id} and ${other}, twice`).toBe(false);
		seen.add(`${id} ${other}`);
	}
	// The same layer's about the same age on both sides
	for (const [id, , other] of same) { const a = here.Columns, b = there.Columns; if (a.startOf(id) !== null && b.startOf(other) !== null) expect(Math.max(a.endOf(id), b.endOf(other)), `${id} and ${other}`).toBeLessThanOrEqual(Math.min(a.startOf(id), b.startOf(other)) + 0.001); }
});
