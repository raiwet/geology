// The drawings: the map, a small map of one province, the steps, and the timeline. Nothing here touches the page. They're made from Draw
// (the shared learn-parts.js), at the size they'll be shown.
const Figures = (function () {
	const { PROVINCES, PIECES, STEPS } = Provinces, { safe } = Draw, { PARTS, LAND } = Places;
	const at = value => value.toFixed(1), ids = Object.keys(PROVINCES);

	// ── The map ──────────────────────────────────
	// The same Lambert conic most maps of Canada use, in km from 95° W and 49° N. Each view is its left, bottom, right and top
	const VIEWS = { all: [-2470, -880, 3570, 3950], west: [-2470, -110, 420, 2300], east: [300, -880, 3570, 1600], north: [-1950, 1250, 1950, 3950] };
	const turn = Math.PI / 180, MIDDLE = -95, LOW = 49 * turn, HIGH = 77 * turn, EARTH = 6371, up = north => Math.tan(Math.PI / 4 + north / 2);
	const cone = Math.log(Math.cos(LOW) / Math.cos(HIGH)) / Math.log(up(HIGH) / up(LOW)), size = EARTH * Math.cos(LOW) * up(LOW) ** cone / cone, base = size / up(LOW) ** cone;
	const flat = ([east, north]) => { const out = size / up(north * turn) ** cone, angle = cone * (east - MIDDLE) * turn; return [out * Math.sin(angle), base - out * Math.cos(angle)]; };
	const flatten = list => list.map(({ rings, ...rest }) => ({ ...rest, rings: rings.map(ring => ring.map(flat)) }));
	const GROUND = flatten(PARTS), COAST = flatten(LAND);
	function frame(view, wide) {
		const [left, bottom, right, top] = VIEWS[view], scale = wide / (right - left);
		return { high: Math.ceil((top - bottom) * scale), scale, spot: ([x, y]) => [(x - left) * scale, (top - y) * scale] };  // scale: pixels to a km
	}
	const outline = (rings, spot) => rings.map(ring => `M${ring.map(point => spot(point).map(at).join(' ')).join('L')}Z`).join('');
	const drawn = (list, spot) => list.map(({ rings }) => outline(rings, spot)).join('');
	const LIFT = { 'pacific-shelf': { all: [18, 10] }, nain: { all: [8, -8], east: [10, -10] }, appalachian: { all: [4, 6] }, 'arctic-shelf': { all: [0, -4] } };  // names moved a little, in pixels, to keep them apart
	const lines = (name, room) => name.split(' ').reduce((made, word) => { const last = made.at(-1); if (last && `${last} ${word}`.length <= room) made[made.length - 1] = `${last} ${word}`; else made.push(word); return made; }, []);

	function map({ view, wide, hasParts }) {
		const { high, spot, scale } = frame(view, wide), small = wide < 560, letter = small ? 6 : 7.4, tall = small ? 12 : 16;
		const isIn = ([x, y]) => x > 4 && x < wide - 4 && y > 8 && y < high - 4;
		const shapes = ids.map(id => `<g class="province" data-province="${id}" tabindex="0" role="button" aria-label="${safe(PROVINCES[id].name)}"><path d="${drawn(GROUND.filter(part => part.id === id), spot)}" fill="${PROVINCES[id].colour}" fill-rule="evenodd" class="ground"/></g>`);
		const names = hasParts ? [] : ids.flatMap(id => {
			const place = Shapes.ABOUT[id].spots[view];
			if (!place) return [];
			const [west, north, room] = place, words = lines(PROVINCES[id].short, 11), half = Math.max(...words.map(word => word.length)) * letter / 2;
			if (room * scale < Math.min(half * 0.62, small ? 13 : 17)) return [];
			const [x, y] = spot(flat([west, north])), [dx, dy] = LIFT[id]?.[view] ?? [0, 0], middle = Math.min(wide - half - 2, Math.max(half + 2, x + dx));
			return words.map((word, i) => `<text x="${at(middle)}" y="${at(y + dy + 4 + (i - (words.length - 1) / 2) * tall)}" class="province-name${small ? ' is-small' : ''}">${safe(word)}</text>`);
		});
		// Names for the parts go where there's room, and are left off where there isn't. The dots always show
		const taken = [], parts = !hasParts ? [] : ids.flatMap(id => PROVINCES[id].parts.map(([name, , place]) => [name, spot(flat(place))])).filter(([, place]) => isIn(place)).map(([name, [x, y]], i, all) => {
			const width = name.length * 5.9 + 4, options = [[x + 6, 0], [x - 6 - width, 1]].flatMap(([left, isEnd]) => [0, -9, 9].map(shift => ({ left, isEnd, top: y - 7 + shift, shift })));
			const clear = options.find(({ left, top }) => left > 0 && left + width < wide && !taken.some(other => left < other.left + other.width && left + width > other.left && top < other.top + 13 && top + 13 > other.top) && !all.some(([, [px, py]], j) => j !== i && px > left - 3 && px < left + width + 3 && py > top - 2 && py < top + 15));
			if (clear) taken.push({ ...clear, width });
			return `<circle cx="${at(x)}" cy="${at(y)}" r="3" class="part"><title>${safe(name)}</title></circle>${clear ? `<text x="${at(clear.isEnd ? x - 6 : x + 6)}" y="${at(y + 4 + clear.shift)}" class="part-name${clear.isEnd ? ' at-end' : ''}">${safe(name)}</text>` : ''}`;
		});
		const coast = drawn(COAST, spot), km = view === 'all' ? 1000 : 500, bar = km * scale;
		return `<svg width="${wide}" height="${high + 26}" viewBox="0 0 ${wide} ${high + 26}" role="group" aria-label="Map of the provinces. Tap one to read about it"><defs><clipPath id="edge"><rect width="${wide}" height="${high}"/></clipPath></defs><g clip-path="url(#edge)">${shapes.join('')}<path d="M0 0H${wide}V${high}H0Z${coast}" fill-rule="evenodd" class="sea"/><path d="${coast}" class="land"/><g class="names">${names.join('')}</g><g class="parts">${parts.join('')}</g></g><path d="M2 ${high + 8}v6h${at(bar)}v-6" class="bar"/><text x="${at(bar + 10)}" y="${high + 17}" class="bar-name">${km.toLocaleString('en-CA')} km</text></svg>`;
	}
	// Where one province is, in the whole country
	function little(id, wide = 150) {
		const { high, spot } = frame('all', wide);
		return `<svg width="${wide}" height="${high}" viewBox="0 0 ${wide} ${high}" role="img" aria-label="Where the ${safe(PROVINCES[id].name)} is in Canada"><path d="${drawn(GROUND.filter(part => part.id !== id), spot)}" fill-rule="evenodd" class="rest"/><path d="${drawn(GROUND.filter(part => part.id === id), spot)}" fill-rule="evenodd" class="here"/></svg>`;
	}
	// One step: what was being made or changed is in colour, and what was there already is grey
	function step(index, wide = 260) {
		const { high, spot } = frame('all', wide), now = STEPS[index].now, before = new Set(STEPS.slice(0, index).flatMap(one => one.now));
		const kinds = GROUND.map(part => ({ ...part, kind: now.includes(part.id) ? 'now' : before.has(part.id) ? 'before' : 'rest' }));
		return `<svg width="${wide}" height="${high}" viewBox="0 0 ${wide} ${high}" role="img" aria-label="${safe(now.map(id => PROVINCES[id].name).join(', '))}">${['rest', 'before'].map(kind => `<path d="${drawn(kinds.filter(part => part.kind === kind), spot)}" fill-rule="evenodd" class="${kind}"/>`).join('')}${now.map(id => `<path d="${drawn(GROUND.filter(part => part.id === id), spot)}" fill="${PROVINCES[id].colour}" fill-rule="evenodd" class="now"/>`).join('')}</svg>`;
	}

	// ── The timeline ─────────────────────────────
	// Four billion years, with the scale changing three times: [age it starts at, how much of the width it gets]
	const SPANS = [[4050, 0.2], [2800, 0.3], [1700, 0.17], [600, 0.33]];
	function along(age) {
		let gone = 0;
		for (const [i, [from, share]] of SPANS.entries()) { const to = SPANS[i + 1]?.[0] ?? 0; if (age >= to) return gone + share * (from - age) / (from - to); gone += share; }
		return 1;
	}
	const TICKS = [4000, 3400, 2800, 2300, 1700, 1100, 600, 300, 0], FEW = [3400, 2800, 1700, 600, 0];
	const EONS = [['Archean', 4031, 2500], ['Proterozoic', 2500, 538.8], ['Phanerozoic', 538.8, 0]];
	function timeline(wide) {
		const left = 4, room = wide - 26, x = age => left + room * along(age), out = [];
		let y = 44, piece = null;
		for (const province of Object.values(PROVINCES)) {
			if (province.piece !== piece) { piece = province.piece; out.push(`<text x="${left}" y="${y + 22}" class="piece-name">${safe(PIECES[piece].name)}</text>`); y += 32; }
			const ends = [];
			const bars = [...province.ages].sort((a, b) => b[0] - a[0]).map(([from, to, kind, what]) => {
				const start = x(from), width = Math.max(5, x(to) - start);
				let lane = ends.findIndex(end => start >= end + 1);
				if (lane < 0) lane = ends.length;
				ends[lane] = start + width;
				return `<rect x="${at(start)}" y="${y + 21 + lane * 12}" width="${at(width)}" height="10" rx="2" class="age age-${kind}"><title>${safe(what)}</title></rect>`;
			});
			const tall = 21 + ends.length * 12 + 7;
			out.push(`<g class="province row" data-province="${province.id}" tabindex="0" role="button" aria-label="${safe(province.name)}"><rect x="0" y="${y}" width="${wide}" height="${tall}" class="row-back"/><text x="${left}" y="${y + 15}" class="row-name">${safe(province.name)}</text>${bars.join('')}</g>`);
			y += tall;
		}
		const eons = EONS.map(([name, from, to], i) => `<rect x="${at(x(from))}" y="20" width="${at(x(to) - x(from))}" height="${y - 20}" class="${i === 1 ? 'event' : 'row-back'}"/><text x="${at((x(from) + x(to)) / 2)}" y="14" class="event-name">${name}</text>`);
		const ticks = (wide < 560 ? FEW : TICKS).map(age => `<path d="M${at(x(age))} 40V${y}" class="grid"/><text x="${at(Math.max(18, x(age)))}" y="35" class="tick">${age.toLocaleString('en-CA')}</text>`);
		return `<svg width="${wide}" height="${y + 4}" viewBox="0 0 ${wide} ${y + 4}" role="group" aria-label="When each province’s rocks formed and were changed, in millions of years ago">${eons.join('')}${ticks.join('')}${out.join('')}</svg>`;
	}
	return { map, little, step, timeline, along };
})();
