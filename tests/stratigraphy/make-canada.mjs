// Makes docs/stratigraphy/canada/assets/js/layers.js, the Canada page's data, from the 13 places' own files. In the tests folder:
//   node stratigraphy/make-canada.mjs
// Run it after changing any place's units.js or place.js. A test fails if it's been forgotten. Don't edit layers.js by hand.
import fs from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { load, plain } from './load.mjs';

const PLACES = ['british-columbia', 'yukon', 'northwest-territories', 'alberta', 'saskatchewan', 'manitoba', 'nunavut', 'ontario', 'quebec', 'new-brunswick', 'nova-scotia', 'prince-edward-island', 'newfoundland-and-labrador'];
const FILE = '../docs/stratigraphy/canada/assets/js/layers.js';

// How old a layer is, [oldest, youngest] in millions of years, from its stages, or else from the words. null is an end nobody knows
export function spanOf(unit, { TIMES, PERIODS }) {
	if (unit.from) return [TIMES[unit.from][1], TIMES[unit.to][2]];
	const words = unit.age.split('. ')[0].replace(/ \u00b1 \d+| give or take \d+/g, ''), numbers = (words.match(/\d[\d,]*(\.\d+)?/g) ?? []).map(number => Number(number.replace(/,/g, ''))).filter(number => number > 4);
	if (!numbers.length) return unit.band ? PERIODS[unit.band].slice(1, 3) : [null, null];
	const oldest = Math.max(...numbers), youngest = Math.min(...numbers);
	if (/^(older than|over|at least|a bit over)/i.test(words) && numbers.length === 1) return [null, youngest];
	if (/^(younger than|under)|or younger|or a bit younger/i.test(words) || /younger than/i.test(unit.age) && !/older/i.test(unit.age) && numbers.length === 1) return [oldest, null];
	return oldest === youngest ? [oldest + Math.max(1, oldest * 0.003), youngest - Math.max(1, oldest * 0.003)] : [oldest, youngest];
}

// Where each layer goes on a time scale. Ages are only known to the stage, so layers that share one share it out evenly, in order.
// Every layer starts after what's under it ends. What's left empty has nothing left from then
export function stack(list) {
	const spans = list.map(({ span: [oldest, youngest] }) => ({ oldest, youngest }));
	// An end nobody knows is put 60 million years from the one that's known, or at the next layer if that's closer
	spans.forEach((one, i) => { const above = spans[i - 1]?.youngest ?? 0; one.youngest = Math.max(one.youngest ?? (one.oldest === null ? above : Math.max(one.oldest - 60, spans[i - 1]?.oldest < one.oldest ? spans[i - 1].oldest : above)), above); });
	for (let i = spans.length - 1; i >= 0; i--) { const { youngest, oldest } = spans[i + 1] ?? { youngest: Infinity, oldest: Infinity }; spans[i].oldest = Math.min(spans[i].oldest ?? Math.min(spans[i].youngest + 60, youngest > spans[i].youngest ? youngest : oldest), oldest); }
	spans.forEach(one => { if (one.oldest <= one.youngest) one.youngest = one.oldest - 0.5; });
	const edges = [...new Set(spans.flatMap(({ oldest, youngest }) => [oldest, youngest]))].sort((a, b) => a - b), last = spans.map(() => 0);
	edges.slice(1).forEach((to, i) => { const from = edges[i], here = spans.map((one, n) => n).filter(n => spans[n].youngest <= from && spans[n].oldest >= to); for (const n of here) last[n] += (to - from) / here.length; });
	let at = 0;
	return spans.map(({ youngest }, i) => { const from = Math.max(at, youngest); at = from + last[i]; return [from, at].map(age => Number(age.toFixed(2))); });
}

export async function make() {
	const UNITS = {}, AREAS = {}, COLUMNS = {}, BESIDE = {}, NAMES = {};
	for (const folder of PLACES) {
		const { Units, Place, Columns, Times } = await load(folder);
		NAMES[folder] = Place.name;
		UNITS[folder] = Object.fromEntries(Object.values(Units.UNITS).map(unit => {
			const [oldest, youngest] = spanOf(unit, Times), from = unit.from && Times.TIMES[unit.from], to = unit.to && Times.TIMES[unit.to];
			return [unit.id, [unit.name, unit.rank, unit.rock, unit.made, unit.from ? unit.from === unit.to ? from[0] : `${from[0]} to ${to[0]}` : unit.age, oldest, youngest, Columns.areasOf(unit.id).join(' '), (unit.also ?? []).join('|'), unit.note, unit.short ?? '', Columns.allUses(unit.id).map(use => Units.USES[use]).join('|')]];
		}));
		for (const area of [...Place.COMPARED, ...Object.keys(Place.ALONE ?? {})]) {
			const whole = plain(Columns.build(area, false)), all = whole.filter(({ beside }) => !beside), list = all.filter(({ id }) => id), tops = stack(list.map(({ id }) => ({ id, span: spanOf(Units.UNITS[id], Times) })));
			// Old rock is often dated by one number. Where its column shows no unconformity, layers like that reach the next one, or meet it halfway
			const isLoose = i => !Units.UNITS[list[i].id].from, hasGap = i => all[all.indexOf(list[i]) + 1]?.gap !== undefined;
			for (let i = 0; i < list.length - 1; i++) { const [above, under] = [tops[i], tops[i + 1]]; if (under[0] <= above[1] || hasGap(i)) continue; if (isLoose(i) && isLoose(i + 1)) above[1] = under[0] = Number(((above[1] + under[0]) / 2).toFixed(2)); else if (isLoose(i)) above[1] = under[0]; else if (isLoose(i + 1)) under[0] = above[1]; }
			AREAS[`${folder}.${area}`] = [Place.AREAS[area].name, Place.AREAS[area].towns];
			const sides = whole.filter(({ beside }) => beside).map(({ id }) => id);
			if (sides.length) BESIDE[`${folder}.${area}`] = sides;
			COLUMNS[`${folder}.${area}`] = list.map(({ id }, i) => [id, ...tops[i], ...[Columns.groupOf(id, area)].filter(group => group && group !== id)]);
		}
	}
	const rows = (all, inside = one => JSON.stringify(one)) => `{\n${Object.entries(all).map(([key, value]) => `\t\t${JSON.stringify(key)}: ${inside(value)},`).join('\n')}\n\t}`;
	return `// Every layer in every place, made from the places' own files by tests/stratigraphy/make-canada.mjs. Don't edit it by hand.
//   UNITS    for each place, id: [name, rank, rock, what it's made of, age in words, oldest, youngest, areas, other names, note, short name, known for]
//   AREAS    'place.area': [name, towns]
//   COLUMNS  'place.area': [[id, top, bottom, its biggest group], …] from the top down, in millions of years. Layers that share a stage share it out evenly
//   BESIDE   'place.area': [id, …], its lateral equivalents: they pass sideways into the ones in the column, so they have no block
const Layers = (function () {
	const PLACES = ${JSON.stringify(NAMES)};
	const UNITS = ${rows(UNITS, units => `{\n${Object.entries(units).map(([id, unit]) => `\t\t\t${JSON.stringify(id)}: ${JSON.stringify(unit)},`).join('\n')}\n\t\t}`)};
	const AREAS = ${rows(AREAS)};
	const COLUMNS = ${rows(COLUMNS)};
	const BESIDE = ${rows(BESIDE)};
	return { PLACES, UNITS, AREAS, COLUMNS, BESIDE };
})();
`;
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) { await fs.writeFile(FILE, await make()); console.log('Made', FILE); }
