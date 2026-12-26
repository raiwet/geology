// What sits on what, area by area, and finding a layer by name. Nothing here touches the page.
//   AREAS        the province's four areas, then the Athabasca Basin and the Shield
//   build        an area's column, from the top down: layers and gaps
//   placeOf      where a layer sits in an area, for checking tops in order
//   find         a layer from a name, an old name or a short one
const Columns = (function () {
	const { UNITS, TIMES } = Units;
	const AREAS = {
		sw: { name: 'Southwest', where: 'South of 52° N and west of 106° W', towns: 'Swift Current, Kindersley, Maple Creek, Shaunavon and Rosetown' },
		se: { name: 'Southeast', where: 'South of 52° N and east of 106° W', towns: 'Regina, Moose Jaw, Weyburn, Estevan, Yorkton, Esterhazy and Lanigan' },
		wc: { name: 'West-central', where: 'North of 52° N and west of 106° W', towns: 'Lloydminster, North Battleford, Saskatoon and Meadow Lake' },
		ec: { name: 'East-central', where: 'North of 52° N and east of 106° W', towns: 'Prince Albert, Melfort, Tisdale and Hudson Bay' },
		ath: { name: 'Athabasca Basin', where: 'The north, from Key Lake to Lake Athabasca', towns: 'Cigar Lake, McArthur River and Stony Rapids' },
		shield: { name: 'The Shield', where: 'The north, and under everything else', towns: 'La Ronge, Creighton and Uranium City' },
	};
	const SOUTH = ['sw', 'se', 'wc', 'ec'];

	// The province's chart (revised 2022-02-17), row by row: southwest, southeast, west-central, east-central. A layer that
	// takes up more than one row is written in each. a|b is two side by side: b comes in from the side. '' is nothing there.
	// A gap is written as 1 in the areas where the chart draws one
	const ROWS = [
		['drift', 'drift', 'drift', 'drift'],
		[1, 1, 1, 1],
		['wood', 'wood', '', ''],
		[1, 1, 0, 0],
		['cypress', '', '', ''],
		[1, 0, 0, 0],
		['swift', '', '', ''],
		[1, 0, 0, 0],
		['ravenscrag', 'ravenscrag', '', ''],
		['frenchman', 'frenchman', '', ''],
		[1, 1, 0, 0],
		['battle', '', '', ''],
		['whitemud', 'whitemud', '', ''],
		['eastend', 'eastend', '', ''],
		['bearpaw', 'bearpaw', '', 'bearpaw'],
		['oldman', 'bellyriver', 'oldman', 'bearpaw'],
		['foremost', 'bellyriver', 'leapark', 'bearpaw'],
		['leapark|ribstone', 'leapark', 'leapark|ribstone', 'leapark'],
		['leapark', 'leapark', 'leapark|victoria', 'leapark'],
		[1, 1, 0, 1],
		['alderson|milkriver', 'alderson', 'alderson', 'alderson'],
		['firstspecks', 'firstspecks', 'firstspecks', 'firstspecks'],
		['niobrara|medicinehat', 'niobrara', 'niobrara', 'niobrara'],
		['carlile', 'carlile', 'carlile', 'morden'],
		['secondspecks', 'secondspecks', 'secondspecks', 'favel'],
		[1, 1, 1, 1],
		['bellefourche', 'bellefourche', 'bellefourche', 'bellefourche'],
		['fishscales', 'fishscales', 'fishscales', 'fishscales'],
		['westgate', 'westgate', 'westgate|stwalburg', 'westgate'],
		['viking', 'newcastle', 'viking|flottenlake', 'newcastle'],
		['jolifou', 'jolifou', 'jolifou|spinneyhill', 'jolifou|spinneyhill'],
		['pense', 'pense', 'colony', 'colony|kimberlite'],
		['pense', 'pense', 'mclaren', 'mclaren|kimberlite'],
		[1, 1, 1, 1],
		['atlas', 'atlas', 'waseca', 'waseca'],
		['atlas', 'atlas', 'sparky', 'sparky'],
		['atlas', 'atlas', 'generalpetroleums', 'generalpetroleums'],
		['dimmock', 'dimmock', 'rex', 'rex'],
		['dimmock', 'dimmock', 'lloydminster', 'lloydminster'],
		['mccloud', 'mccloud', 'cummings', 'cummings'],
		['mccloud', 'mccloud', 'dina', 'dina'],
		[1, 1, 1, 1],
		['success2', 'success2', 'success2', 'success2'],
		[1, 1, 1, 1],
		['success1', 'success1', '', ''],
		[1, 1, 0, 0],
		['masefield', 'masefield', '', ''],
		['roseray|rierdon', 'rierdon', '', ''],
		['rushlake|rierdon', 'rierdon', '', ''],
		['shaunavon', 'shaunavon|redjacket', '', ''],
		['gravelbourg', 'gravelbourg|redjacket', '', ''],
		['upperwatrous', 'upperwatrous', '', 'upperwatrous'],
		[1, 1, 0, 1],
		['lowerwatrous', 'lowerwatrous', '', 'lowerwatrous'],
		[1, 1, 0, 1],
		['', 'kibbey', '', ''],
		['killdeer', 'poplar', '', ''],
		['killdeer', 'ratcliffe', '', ''],
		['strathallen', 'midale', '', ''],
		['strathallen', 'frobisher|kisbey', '', ''],
		['strathallen', 'alida|kisbey', '', ''],
		['strathallen', 'tilston', '', ''],
		['strathallen', 'sourisvalley', '', ''],
		['bakken', 'bakken', 'bakken', ''],
		[1, 1, 1, 0],
		['bigvalley', 'bigvalley', 'bigvalley', ''],
		['torquay', 'torquay', 'torquay', ''],
		['birdbear', 'birdbear', 'birdbear', ''],
		['duperow', 'duperow', 'duperow', 'duperow'],
		['sourisriver', 'sourisriver', 'sourisriver', 'sourisriver'],
		['firstred', 'firstred', 'firstred', 'firstred'],
		['dawsonbay', 'dawsonbay', 'dawsonbay', 'dawsonbay'],
		['secondred', 'secondred', 'secondred', 'secondred'],
		['prairie', 'prairie', 'prairie', 'prairie'],
		['winnipegosis', 'winnipegosis', 'winnipegosis', 'winnipegosis'],
		['ashern', 'ashern', 'ashern', 'ashern'],
		[1, 1, 1, 1],
		['', '', 'meadowlake', ''],
		[0, 0, 1, 0],
		['interlake', 'interlake', 'interlake', 'interlake'],
		['stonewall', 'stonewall', 'stonewall', 'stonewall'],
		['stonymountain', 'stonymountain', 'stonymountain', 'stonymountain'],
		['redriver', 'herald', 'redriver', 'redriver'],
		['redriver', 'yeoman', 'redriver', 'redriver'],
		[1, 1, 1, 1],
		['winnipeg', 'winnipeg', 'winnipeg', 'winnipeg'],
		[1, 1, 1, 1],
		['deadwood', 'deadwood', 'deadwood', 'deadwood'],
		[1, 1, 1, 1],
		['precambrian', 'precambrian', 'precambrian', 'precambrian'],
	];
	// The Athabasca, from Bosman and Ramaekers (2015)
	const NORTH = [['drift'], [1], ['carswell'], ['douglas'], ['otherside'], ['lockerlake'], [1], ['wolverinepoint'], ['lazenbylake'], [1], ['dunlop'], ['hodge'], ['warnes'], ['collins'], ['bird'], ['read|smart'], [1], ['fairpoint'], [1], ['martin'], [1], ['basement']];
	const cellsOf = area => area === 'ath' ? NORTH.map(([cell]) => cell) : ROWS.map(row => row[SOUTH.indexOf(area)]);
	const isGap = row => typeof row[0] === 'number';
	const split = cell => cell ? cell.split('|') : [];

	// Up through what it's part of: [itself, formation, group…]
	const family = id => { const all = []; for (let at = id; at; at = UNITS[at].in) all.push(at); return all; };
	// The formation a member belongs to, or itself
	const formationOf = id => UNITS[id].rank === 'formation' || UNITS[id].rank === 'group' ? id : family(id).find(one => UNITS[one].rank === 'formation') ?? id;
	const groupOf = id => family(id).filter(one => UNITS[one].rank === 'group').at(-1) ?? null;
	const startOf = id => UNITS[id].from ? TIMES[UNITS[id].from][1] : null, endOf = id => UNITS[id].to ? TIMES[UNITS[id].to][2] : null;
	const periodOf = id => UNITS[id].from ? TIMES[UNITS[id].from][3] : 'precambrian';

	// [{ id, beside: [ids it's next to] } or { gap: years in millions, at least, or null }]
	function build(area, isDeep) {
		const cells = cellsOf(area), out = [], seen = new Set(), last = {}, beside = {};
		cells.forEach((cell, row) => { if (typeof cell !== 'string') return; const [main, side] = split(cell); if (side) { last[side] = row; (beside[side] ??= new Set()).add(main); } });
		const add = (id, extra = {}) => { if (!seen.has(id)) { seen.add(id); out.push({ id, ...extra }); } };
		let gapped = false;
		const place = (id, extra) => { if (gapped && !seen.has(id)) { if (out.length) out.push({ gap: true }); gapped = false; } if (!seen.has(id)) gapped = false; add(id, extra); };
		cells.forEach((cell, row) => {
			if (cell === 1) { gapped = true; return; }
			if (!cell) return;
			const [main, side] = split(cell);
			if (isDeep) { for (const id of UNITS[main].parts ?? [main]) place(id); }
			else if (UNITS[main].rank !== 'marker') { const id = formationOf(main); if (seen.has(id)) gapped = false; place(id); }
			if (side && last[side] === row && (isDeep || !UNITS[side].tongue)) place(side, { beside: [...beside[side]] });
		});
		// How much time is missing: from the end of what's below to the start of what's above. Rounded, as ages are only by stage
		out.forEach((one, i) => { if (one.gap) { const above = startOf(out[i - 1].id), below = endOf(out[i + 1].id), years = above !== null && below !== null ? below - above : 0; one.gap = years >= 15 ? Math.round(years / 10) * 10 : years >= 5 ? Math.round(years / 5) * 5 : null; } });
		return out;
	}

	// First and last row of each layer, and of what it's part of. Parts of a row come in order within it
	const places = {};
	function placesIn(area) {
		if (places[area]) return places[area];
		const all = {}, note = (id, from, to = from) => { const old = all[id]; all[id] = old ? [Math.min(old[0], from), Math.max(old[1], to)] : [from, to]; };
		cellsOf(area).forEach((cell, row) => { if (typeof cell === 'string') for (const id of split(cell)) {
			for (const one of family(id)) note(one, row, UNITS[id].parts ? row + 0.9 : row);
			(UNITS[id].parts ?? []).forEach((part, i) => { for (const one of family(part)) if (one !== id && !family(id).includes(one)) note(one, row + i / 10); });
		} });
		return places[area] = all;
	}
	const placeOf = (id, area) => placesIn(area)[id] ?? null;
	const areasOf = id => Object.keys(AREAS).filter(area => area !== 'shield' && placeOf(id, area));

	// ── Names ──
	const plain = text => text.toLowerCase().replace(/[’'.]/g, '').replace(/[-–/,()]/g, ' ').replace(/\b(formation|formations|fm|group|gp|grp|member|mbr|beds?|top|of|the|sand|sandstone|shale|marker)\b/g, ' ').replace(/\s+/g, ' ').trim();
	const tidy = text => text.toLowerCase().replace(/[’'.]/g, '').replace(/[-–/,()]/g, ' ').replace(/\s+/g, ' ').trim();
	const namesOf = unit => [unit.name, ...(unit.also ?? [])];
	const BY_NAME = new Map(), BY_PLAIN = new Map();
	for (const unit of Object.values(UNITS)) for (const name of namesOf(unit)) for (const [map, key] of [[BY_NAME, tidy(name)], [BY_PLAIN, plain(name)]]) if (key) map.set(key, [...new Set([...(map.get(key) ?? []), unit.id])]);
	// The layer a name means. If it could be two, the one that's in this area
	function find(text, area) {
		const found = BY_NAME.get(tidy(text)) ?? BY_PLAIN.get(plain(text));
		return found ? found.find(id => area && placeOf(id, area)) ?? found[0] : null;
	}
	function apart(a, b) { let row = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next; } return row[b.length]; }
	// The closest name to one that isn't known, for a slip of the finger
	function guess(text) { const asked = tidy(text); if (asked.length < 4) return null; let best = null, least = 3; for (const [name, [id]] of BY_NAME) if (name.length > 3) { const far = apart(asked, name); if (far < least) { least = far; best = id; } } return best; }
	// Every layer whose names, rock or notes have what's typed, best first
	function search(text) {
		const asked = tidy(text);
		if (!asked) return Object.values(UNITS);
		const score = unit => { const names = namesOf(unit).map(tidy); return names[0] === asked ? 0 : names.includes(asked) ? 1 : names[0].startsWith(asked) ? 2 : names.some(name => name.startsWith(asked) || name.includes(` ${asked}`)) ? 3 : asked.length > 2 && [unit.made, unit.note].some(words => tidy(words).includes(asked)) ? 4 : null; };
		const found = Object.values(UNITS).map(unit => [score(unit), unit]).filter(([at]) => at !== null).sort((a, b) => a[0] - b[0]).map(([, unit]) => unit);
		if (found.length) return found;
		const near = guess(text);
		return near ? [UNITS[near]] : [];
	}

	const usesOf = (id, area) => (UNITS[id].chart?.[area] ?? '').split(' ').filter(Boolean);
	const allUses = id => [...new Set([...Object.values(UNITS[id].chart ?? {}), UNITS[id].more ?? ''].flatMap(words => words.split(' ')).filter(Boolean))];
	const children = id => Object.values(UNITS).filter(unit => unit.in === id).map(unit => unit.id);
	return { AREAS, SOUTH, ROWS, isGap, split, build, placeOf, areasOf, family, formationOf, groupOf, startOf, endOf, periodOf, find, guess, search, usesOf, allUses, children };
})();
