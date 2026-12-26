// Where things are: which province a spot is in, what's beside what, and finding one by name. Nothing here touches the page.
const Places = (function () {
	const { PROVINCES, PIECES } = Provinces;
	const readRings = outline => outline.split(';').map(ring => ring.split(',').map(point => { const [west, north] = point.split(' ').map(Number); return [-west, north]; }));
	const PARTS = Shapes.PIECES.map(([id, outline]) => ({ id, rings: readRings(outline) }));
	const LAND = Shapes.LAND.map(([name, outline]) => ({ name, rings: readRings(outline) }));

	// Even and odd: inside a hole counts as outside
	const inside = ([x, y], rings) => rings.reduce((isIn, ring) => { ring.forEach(([ax, ay], i) => { const [bx, by] = ring[(i + 1) % ring.length]; if ((ay > y) !== (by > y) && x < ax + (y - ay) / (by - ay) * (bx - ax)) isIn = !isIn; }); return isIn; }, false);
	const KM = 111.2;  // in one degree of latitude
	// How far, in km, to a province's nearest edge
	function toEdge([x, y], rings) {
		const across = KM * Math.cos(y * Math.PI / 180);
		let least = Infinity;
		for (const ring of rings) ring.forEach(([ax, ay], i) => {
			const [bx, by] = ring[(i + 1) % ring.length], [px, py, qx, qy] = [(ax - x) * across, (ay - y) * KM, (bx - x) * across, (by - y) * KM], dx = qx - px, dy = qy - py, along = Math.max(0, Math.min(1, -(px * dx + py * dy) / (dx * dx + dy * dy || 1)));
			least = Math.min(least, Math.hypot(px + along * dx, py + along * dy));
		});
		return least;
	}
	// What a spot is in, and any other province close by. Outlines are simplified, so a spot near an edge could be on either side
	const CLOSE = 15;
	function at(spot) {
		const far = PARTS.map(part => ({ id: part.id, isIn: inside(spot, part.rings), km: toEdge(spot, part.rings) })), here = far.find(({ isIn }) => isIn) ?? far.filter(({ km }) => km < CLOSE).sort((a, b) => a.km - b.km)[0];
		if (!here) return null;
		return { id: here.id, land: LAND.find(({ rings }) => inside(spot, rings))?.name ?? null, near: [...new Set(far.filter(({ id, km }) => id !== here.id && km < CLOSE).sort((a, b) => a.km - b.km).map(({ id }) => id))] };
	}
	// 57.5, -105.4 or 57.5 N 105.4 W, or longitude first. West is taken for granted
	function readSpot(words) {
		const numbers = String(words).replace(/\u2212/g, '-').match(/-?\d+(\.\d+)?/g);
		if (!numbers || numbers.length !== 2 || /[a-z]/i.test(String(words).replace(/deg|[nw]/gi, ''))) return null;
		const [one, two] = numbers.map(Number), isWestFirst = one < 0 !== two < 0 ? one < 0 : Math.abs(one) > 84;  // a minus sign says which is west. Without one, latitude comes first if it can
		const [west, north] = (isWestFirst ? [one, two] : [two, one]).map(Math.abs);
		return north >= 40 && north <= 84 && west >= 46 && west <= 142 ? [-west, north] : null;
	}

	// What's beside a province. Neighbours share the very same points along their edge, so they only need counting
	const owners = new Map();
	for (const { id, rings } of PARTS) for (const point of rings.flat()) { const key = point.join(); owners.set(key, (owners.get(key) ?? new Set()).add(id)); }
	const shared = {};
	for (const ids of owners.values()) for (const one of ids) for (const two of ids) if (one !== two) { shared[one] ??= {}; shared[one][two] = (shared[one][two] ?? 0) + 1; }
	const beside = id => Object.entries(shared[id] ?? {}).filter(([, count]) => count > 3).sort((a, b) => b[1] - a[1]).map(([other]) => other);

	const plain = words => String(words).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
	const names = province => [province.name, province.short, province.id, ...province.also].map(plain), parts = province => province.parts.map(([name]) => plain(name));
	// By any name first, then by its parts, then by anything said about it
	function search(words) {
		const wanted = plain(words), all = Object.values(PROVINCES);
		if (!wanted) return all;
		const score = province => {
			const own = names(province), inner = parts(province);
			if (own.includes(wanted)) return 0;
			if (own.some(name => name.startsWith(wanted))) return 1;
			if (inner.some(name => name.startsWith(wanted))) return 2;
			if (own.some(name => name.includes(wanted))) return 3;
			if (inner.some(name => name.includes(wanted)) || plain(province.parts.map(([, what]) => what).join(' ')).includes(wanted)) return 4;
			return plain([PIECES[province.piece].name, province.note, province.rocks, province.grade, province.structure, province.edges, province.under, province.formed, province.mineral, province.naming].join(' ')).includes(wanted) ? 5 : 9;
		};
		return all.map(province => [score(province), province]).filter(([rank]) => rank < 9).sort((a, b) => a[0] - b[0]).map(([, province]) => province);
	}
	const find = words => { const wanted = plain(words); return Object.values(PROVINCES).find(province => names(province).includes(wanted))?.id ?? Object.values(PROVINCES).find(province => parts(province).includes(wanted))?.id ?? null; };
	return { PARTS, LAND, at, readSpot, beside, search, find };
})();
