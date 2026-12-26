// Where things are: which province a spot is in, what's beside what, and finding one by name. Nothing here touches the page.
const Places = (function () {
	const { PROVINCES, PIECES } = Provinces;
	const PARTS = Shapes.PIECES.map(([id, outline]) => ({ id, rings: Ground.readRings(outline) }));
	const LAND = Shapes.LAND.map(([name, outline]) => ({ name, rings: Ground.readRings(outline) }));

	// Which province a spot is in, today's province or territory, and any other geologic province close by
	const CLOSE = 15;
	function at(spot) {
		const found = Ground.at(spot, PARTS, CLOSE);
		return found && { id: found.part.id, land: LAND.find(({ rings }) => Ground.inside(spot, rings))?.name ?? null, near: found.near };
	}

	// What's beside a province. Neighbours share the very same points along their edge, so they only need counting
	const owners = new Map();
	for (const { id, rings } of PARTS) for (const point of rings.flat()) { const key = point.join(); owners.set(key, (owners.get(key) ?? new Set()).add(id)); }
	const shared = {};
	for (const ids of owners.values()) for (const one of ids) for (const two of ids) if (one !== two) { shared[one] ??= {}; shared[one][two] = (shared[one][two] ?? 0) + 1; }
	const beside = id => Object.entries(shared[id] ?? {}).filter(([, count]) => count > 3).sort((a, b) => b[1] - a[1]).map(([other]) => other);

	const { search, find } = Ground.finder(PROVINCES, {
		names: ({ name, short, id, also }) => [name, short, id, ...also],
		inner: ({ parts }) => parts.map(([name]) => name),
		said: province => [PIECES[province.piece].name, province.note, province.rocks, province.grade, province.structure, province.edges, province.under, province.formed, province.mineral, province.naming, ...province.parts.map(([, what]) => what)],
	});
	return { PARTS, LAND, at, beside, search, find };
})();
