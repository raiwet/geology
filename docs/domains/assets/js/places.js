// Where things are: which domain a spot is in, what's beside what, and finding one by name. Nothing here touches the page.
const Places = (function () {
	const { DOMAINS, PIECES } = Domains;
	const PARTS = Object.entries(Shapes.PIECES).flatMap(([place, list]) => list.map(([id, cover, outline]) => ({ id, cover, place, rings: outline.split(';').map(ring => ring.split(',').map(point => { const [west, north] = point.split(' ').map(Number); return [-west, north]; })) })));

	// Even and odd: inside a hole counts as outside
	const inside = ([x, y], rings) => rings.reduce((isIn, ring) => { ring.forEach(([ax, ay], i) => { const [bx, by] = ring[(i + 1) % ring.length]; if ((ay > y) !== (by > y) && x < ax + (y - ay) / (by - ay) * (bx - ax)) isIn = !isIn; }); return isIn; }, false);
	const KM = 111.2;  // in one degree of latitude
	// How far, in km, to a domain's nearest edge
	function toEdge([x, y], rings) {
		const across = KM * Math.cos(y * Math.PI / 180);
		return Math.min(...rings.flatMap(ring => ring.map(([ax, ay], i) => {
			const [bx, by] = ring[(i + 1) % ring.length], [px, py, qx, qy] = [(ax - x) * across, (ay - y) * KM, (bx - x) * across, (by - y) * KM], dx = qx - px, dy = qy - py, along = Math.max(0, Math.min(1, -(px * dx + py * dy) / (dx * dx + dy * dy || 1)));
			return Math.hypot(px + along * dx, py + along * dy);
		})));
	}
	// What a spot is in, and any other domain close by. Outlines are simplified, so a spot can fall in a sliver between two
	const CLOSE = 5;
	function at(spot) {
		const far = PARTS.map(part => ({ id: part.id, cover: part.cover, isIn: inside(spot, part.rings), km: toEdge(spot, part.rings) })), here = far.find(({ isIn }) => isIn) ?? far.filter(({ km }) => km < CLOSE).sort((a, b) => a.km - b.km)[0];
		if (!here) return null;
		return { id: here.id, cover: here.cover, near: [...new Set(far.filter(({ id, km }) => id !== here.id && km < CLOSE).sort((a, b) => a.km - b.km).map(({ id }) => id))] };
	}
	// 57.5, -105.4 or 57.5 N 105.4 W, or longitude first. West is taken for granted
	function readSpot(words) {
		const numbers = String(words).replace(/\u2212/g, '-').match(/-?\d+(\.\d+)?/g);
		if (!numbers || numbers.length !== 2 || /[a-z]/i.test(String(words).replace(/deg|[nw]/gi, ''))) return null;
		const [one, two] = numbers.map(number => Math.abs(Number(number))), [north, west] = one < two ? [one, two] : [two, one];
		return north >= 40 && north <= 84 && west >= 50 && west <= 142 ? [-west, north] : null;
	}

	// What's beside a domain: anything its edge runs along for more than a few km. Touching at one corner doesn't count
	const kept = {};
	function beside(id) {
		if (kept[id]) return kept[id];
		const points = PARTS.filter(part => part.id === id).flatMap(({ rings }) => rings.flat()), others = [...new Set(PARTS.map(part => part.id))].filter(other => other !== id);
		const shared = others.map(other => { const parts = PARTS.filter(part => part.id === other), touching = points.filter(point => parts.some(({ rings }) => toEdge(point, rings) < 2.5)), [first] = touching; return [other, touching.length, first && Math.max(...touching.map(([x, y]) => Math.hypot((x - first[0]) * KM * Math.cos(y * Math.PI / 180), (y - first[1]) * KM)))]; });
		return kept[id] = shared.filter(([, count, km]) => count > 1 && km > 5).sort((a, b) => b[2] - a[2]).map(([other]) => other);
	}

	const plain = words => String(words).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
	const names = domain => [domain.name, domain.id, ...domain.also].map(plain), parts = domain => domain.units.map(plain);
	const finds = Domains.FINDS.map(find => ({ ...find, ...at(find.at) }));
	const findsIn = id => finds.filter(find => find.id === id);
	// By any name first, then by anything said about it
	function search(words) {
		const wanted = plain(words), all = Object.values(DOMAINS);
		if (!wanted) return all;
		const score = domain => { const own = names(domain); if (own.includes(wanted)) return 0; if (own.some(name => name.startsWith(wanted))) return 1; if (own.some(name => name.includes(wanted))) return 2; if (parts(domain).some(name => name.includes(wanted)) || findsIn(domain.id).some(({ name }) => plain(name).includes(wanted))) return 3; return plain([PIECES[domain.piece].name, domain.note, domain.rocks, domain.structure, domain.edges, domain.formed, domain.mineral, domain.naming].join(' ')).includes(wanted) ? 4 : 9; };
		return all.map(domain => [score(domain), domain]).filter(([rank]) => rank < 9).sort((a, b) => a[0] - b[0]).map(([, domain]) => domain);
	}
	const find = words => { const wanted = plain(words); return Object.values(DOMAINS).find(domain => names(domain).includes(wanted))?.id ?? Object.values(DOMAINS).find(domain => parts(domain).includes(wanted))?.id ?? null; };
	const covers = id => Object.entries(Shapes.ABOUT[id].km2);
	const isBuried = id => covers(id).every(([cover]) => cover === 'buried');
	return { PARTS, at, readSpot, beside, search, find, findsIn, finds, covers, isBuried };
})();
