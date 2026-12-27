// What sits on what, area by area, and finding a layer by name, for every place. Nothing here touches the page.
// The areas and their layers are the place's own, in its place.js.
//   build        an area's column, from the top down: layers and gaps
//   placeOf      where a layer sits in an area, for checking tops in order
//   find         a layer from a name, an old name or a short one
const Columns = (function () {
	const { UNITS } = Units, { TIMES } = Times;
	const { AREAS, COMPARED, ROWS, ALONE = {}, PART_OF = {}, CONTACTS = {} } = Place;
	const cellsOf = area => ALONE[area] ? ALONE[area].map(([cell]) => cell) : ROWS.map(row => row[COMPARED.indexOf(area)]);
	const isGap = row => typeof row[0] === 'number';
	const split = cell => cell ? cell.split('|') : [];

	// Up through what it's part of: [itself, formation, group…]. What some layers are part of depends on the area
	const upFrom = (id, area) => PART_OF[area]?.[id] ?? UNITS[id].in;
	const family = (id, area) => { const all = []; for (let at = id; at; at = upFrom(at, area)) all.push(at); return all; };
	// The formation a member belongs to, or itself
	const formationOf = (id, area) => (UNITS[id].rank === 'formation' || UNITS[id].rank === 'group') && !PART_OF[area]?.[id] ? id : family(id, area).find((one, i) => UNITS[one].rank === 'formation' && (i || UNITS[id].rank !== 'formation')) ?? id;
	const groupOf = (id, area) => family(id, area).filter(one => UNITS[one].rank === 'group').at(-1) ?? null;
	const startOf = id => UNITS[id].from ? TIMES[UNITS[id].from][1] : null, endOf = id => UNITS[id].to ? TIMES[UNITS[id].to][2] : null;
	// The heading it goes under. band is for a layer that runs down through more than one period: it's the one its top is in
	const periodOf = id => UNITS[id].band ? UNITS[id].band : UNITS[id].from ? TIMES[UNITS[id].from][3] : 'precambrian';

	// What kind of contact is between two layers, where that's known. A pair in the place's list covers their members too
	const KNOWN = Object.entries(CONTACTS).flatMap(([kind, pairs]) => pairs.split(' ').map(pair => [kind, ...pair.split('/')]));
	const contactOf = (above, below, area) => KNOWN.find(([, upper, lower]) => family(above, area).includes(upper) && family(below, area).includes(lower))?.[0] ?? null;

	// [{ id, beside: [ids it's next to] } or { gap: years in millions, at least, or null, kind: 'angular' and so on, or null }]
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
			else if (UNITS[main].rank !== 'marker') { const id = formationOf(main, area); if (seen.has(id)) gapped = false; place(id); }
			if (side && last[side] === row && (isDeep || !UNITS[side].tongue && !['member', 'marker'].includes(UNITS[side].rank))) place(side, { beside: [...beside[side]] });
		});
		// How much time is missing: from the end of what's below to the start of what's above. Rounded, as ages are only by stage
		out.forEach((one, i) => { if (one.gap) { const above = startOf(out[i - 1].id), below = endOf(out[i + 1].id), years = above !== null && below !== null ? below - above : 0; one.gap = years >= 15 ? Math.round(years / 10) * 10 : years >= 5 ? Math.round(years / 5) * 5 : null; one.kind = contactOf(out[i - 1].id, out[i + 1].id, area); if (one.kind === 'intrusive') one.gap = null; } });
		return out;
	}

	// First and last row of each layer, and of what it's part of. Parts of a row come in order within it
	const places = {};
	function placesIn(area) {
		if (places[area]) return places[area];
		const all = {}, note = (id, from, to = from) => { const old = all[id]; all[id] = old ? [Math.min(old[0], from), Math.max(old[1], to)] : [from, to]; };
		cellsOf(area).forEach((cell, row) => { if (typeof cell === 'string') for (const id of split(cell)) {
			for (const one of family(id, area)) note(one, row, UNITS[id].parts ? row + 0.9 : row);
			(UNITS[id].parts ?? []).forEach((part, i) => { for (const one of family(part)) if (one !== id && !family(id).includes(one)) note(one, row + i / 10); });
		} });
		return places[area] = all;
	}
	const placeOf = (id, area) => placesIn(area)[id] ?? null;
	const areasOf = id => Object.keys(AREAS).filter(area => area !== 'shield' && placeOf(id, area));

	// ── Names ──
	// Accents don't count: Vaureal finds Vauréal
	const bare = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
	const plain = text => bare(text).replace(/[’'.]/g, '').replace(/[-–/,()]/g, ' ').replace(/\b(formation|formations|fm|group|gp|grp|member|mbr|beds?|top|of|the|sand|sandstone|shale|marker)\b/g, ' ').replace(/\s+/g, ' ').trim();
	const tidy = text => bare(text).replace(/[’'.]/g, '').replace(/[-–/,()]/g, ' ').replace(/\s+/g, ' ').trim();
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

	// The tags in a drawing: what the province's chart marks, or where a chart marks nothing, what the layer's known for
	const usesOf = (id, area) => (Place.IS_UNMARKED ? UNITS[id].more ?? '' : UNITS[id].chart?.[area] ?? '').split(' ').filter(Boolean);
	const allUses = id => [...new Set([...Object.values(UNITS[id].chart ?? {}), UNITS[id].more ?? ''].flatMap(words => words.split(' ')).filter(Boolean))];
	const children = (id, area) => Object.values(UNITS).filter(unit => upFrom(unit.id, area) === id).map(unit => unit.id);
	return { AREAS, COMPARED, ROWS, isGap, split, build, contactOf, placeOf, areasOf, family, formationOf, groupOf, startOf, endOf, periodOf, find, guess, search, usesOf, allUses, children };
})();
