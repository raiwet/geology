// Where things are: which domain a spot is in, what's beside what, and finding one by name. Nothing here touches the page.
const Places = (function () {
	const { DOMAINS, PIECES } = Domains;
	const PARTS = Object.entries(Shapes.PIECES).flatMap(([place, list]) => list.map(([id, cover, outline]) => ({ id, cover, place, rings: Ground.readRings(outline) })));

	const { toEdge, KM } = Ground;
	// Which domain a spot is in, what's on top of it there, and any other domain close by
	const CLOSE = 5;
	function at(spot) {
		const found = Ground.at(spot, PARTS, CLOSE);
		return found && { id: found.part.id, cover: found.part.cover, near: found.near };
	}

	// What's beside a domain: anything its edge runs along for more than a few km. Touching at one corner doesn't count
	const kept = {};
	function beside(id) {
		if (kept[id]) return kept[id];
		const points = PARTS.filter(part => part.id === id).flatMap(({ rings }) => rings.flat()), others = [...new Set(PARTS.map(part => part.id))].filter(other => other !== id);
		const shared = others.map(other => { const parts = PARTS.filter(part => part.id === other), touching = points.filter(point => parts.some(({ rings }) => toEdge(point, rings) < 2.5)), [first] = touching; return [other, touching.length, first && Math.max(...touching.map(([x, y]) => Math.hypot((x - first[0]) * KM * Math.cos(y * Math.PI / 180), (y - first[1]) * KM)))]; });
		return kept[id] = shared.filter(([, count, km]) => count > 1 && km > 5).sort((a, b) => b[2] - a[2]).map(([other]) => other);
	}

	const finds = Domains.FINDS.map(find => ({ ...find, ...at(find.at) }));
	const findsIn = id => finds.filter(find => find.id === id);
	const { search, find } = Ground.finder(DOMAINS, {
		names: ({ name, id, also }) => [name, id, ...also],
		inner: ({ id, units }) => [...units, ...findsIn(id).map(({ name }) => name)],
		said: domain => [PIECES[domain.piece].name, domain.note, domain.rocks, domain.structure, domain.edges, domain.formed, domain.mineral, domain.naming],
	});
	const covers = id => Object.entries(Shapes.ABOUT[id].km2);
	const isBuried = id => covers(id).every(([cover]) => cover === 'buried');
	return { PARTS, at, beside, search, find, findsIn, finds, covers, isBuried };
})();
