// Shapes on the ground, for the maps: what a spot is inside, how far it is to an edge, reading a latitude and longitude, drawing on a flat
// page, and searching by name. Shared by Domains and Provinces. Nothing here touches the page.
const Ground = (function () {
	// 'west north,west north;…': a semicolon starts another ring. Out comes [[east, north], …] for each
	const readRings = outline => outline.split(';').map(ring => ring.split(',').map(point => { const [west, north] = point.split(' ').map(Number); return [-west, north]; }));

	// Even and odd: inside a hole counts as outside
	const inside = ([x, y], rings) => rings.reduce((isIn, ring) => { ring.forEach(([ax, ay], i) => { const [bx, by] = ring[(i + 1) % ring.length]; if ((ay > y) !== (by > y) && x < ax + (y - ay) / (by - ay) * (bx - ax)) isIn = !isIn; }); return isIn; }, false);
	const KM = 111.2;  // in one degree of latitude
	// How far, in km, to the nearest edge
	function toEdge([x, y], rings) {
		const across = KM * Math.cos(y * Math.PI / 180);
		let least = Infinity;
		for (const ring of rings) ring.forEach(([ax, ay], i) => {
			const [bx, by] = ring[(i + 1) % ring.length], [px, py, qx, qy] = [(ax - x) * across, (ay - y) * KM, (bx - x) * across, (by - y) * KM], dx = qx - px, dy = qy - py, along = Math.max(0, Math.min(1, -(px * dx + py * dy) / (dx * dx + dy * dy || 1)));
			least = Math.min(least, Math.hypot(px + along * dx, py + along * dy));
		});
		return least;
	}
	// The part a spot is in, or the nearest one within `close` km, as outlines are simplified and leave slivers. near: the others that close
	function at(spot, parts, close) {
		const far = parts.map(part => ({ part, id: part.id, isIn: inside(spot, part.rings), km: toEdge(spot, part.rings) })), nearby = far.filter(({ km }) => km < close).sort((a, b) => a.km - b.km), here = far.find(({ isIn }) => isIn) ?? nearby[0];
		return here ? { part: here.part, near: [...new Set(nearby.filter(({ id }) => id !== here.id).map(({ id }) => id))] } : null;
	}
	// 57.5, -105.4 or 57.5 N 105.4 W, or longitude first. West is taken for granted
	function readSpot(words) {
		const numbers = String(words).replace(/\u2212/g, '-').match(/-?\d+(\.\d+)?/g);
		if (!numbers || numbers.length !== 2 || /[a-z]/i.test(String(words).replace(/deg|[nw]/gi, ''))) return null;
		const [one, two] = numbers.map(Number), isWestFirst = one < 0 !== two < 0 ? one < 0 : Math.abs(one) > 84;  // a minus sign says which is west. Without one, latitude comes first if it can
		const [west, north] = (isWestFirst ? [one, two] : [two, one]).map(Math.abs);
		return north >= 40 && north <= 84 && west >= 46 && west <= 142 ? [-west, north] : null;
	}

	// A Lambert conic, the kind most maps of Canada use, so shapes look right. In km east of its middle and north of its first parallel
	function conic({ middle, low, high }) {
		const turn = Math.PI / 180, up = north => Math.tan(Math.PI / 4 + north / 2), one = low * turn, two = high * turn;
		const cone = Math.log(Math.cos(one) / Math.cos(two)) / Math.log(up(two) / up(one)), size = 6371 * Math.cos(one) * up(one) ** cone / cone, base = size / up(one) ** cone;
		return ([east, north]) => { const out = size / up(north * turn) ** cone, angle = cone * (east - middle) * turn; return [out * Math.sin(angle), base - out * Math.cos(angle)]; };
	}
	// Fits a box in km, [left, bottom, right, top], to a width in pixels. scale: pixels to a km
	function fit([left, bottom, right, top], wide) {
		const scale = wide / (right - left);
		return { high: Math.ceil((top - bottom) * scale), scale, spot: ([x, y]) => [(x - left) * scale, (top - y) * scale] };
	}
	const outline = (rings, spot) => rings.map(ring => `M${ring.map(point => spot(point).map(value => value.toFixed(1)).join(' ')).join('L')}Z`).join('');

	const plain = words => String(words).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
	// Finding one by name. all: { id: item }. For each item, names() are what it's called, inner() the names of what's in it, and said() anything else about it
	function finder(all, { names, inner, said }) {
		const list = Object.values(all), own = item => names(item).map(plain), parts = item => inner(item).map(plain);
		const rank = (item, wanted) => {
			const called = own(item), within = parts(item);
			if (called.includes(wanted)) return 0;
			if (called.some(name => name.startsWith(wanted))) return 1;
			if (within.some(name => name.startsWith(wanted))) return 2;
			if (called.some(name => name.includes(wanted))) return 3;
			if (within.some(name => name.includes(wanted))) return 4;
			return plain(said(item).join(' ')).includes(wanted) ? 5 : 9;
		};
		return {
			search(words) { const wanted = plain(words); return wanted ? list.map(item => [rank(item, wanted), item]).filter(([place]) => place < 9).sort((a, b) => a[0] - b[0]).map(([, item]) => item) : list; },
			find(words) { const wanted = plain(words); return (list.find(item => own(item).includes(wanted)) ?? list.find(item => parts(item).includes(wanted)))?.id ?? null; },
		};
	}
	return { readRings, inside, toEdge, at, readSpot, conic, fit, outline, finder, KM };
})();
