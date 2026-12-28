// Canada's drawings: the chart, with time down the side, and the map. Nothing here touches the page. They're made from Draw (the shared
// learn-parts.js), at the size they'll be shown. The chart comes in parts, so its headings and ages can stay put while the rest scrolls.
const Figures = (function () {
	const { safe } = Draw, { UNITS, COLUMNS, AREAS } = Layers, { TIMES, SIDES, SHORT, ERAS, SPOTS } = Canada;
	const at = value => Number(value.toFixed(1)), INK = { Triassic: '#ffffff', Ordovician: '#ffffff' }, HEAD = 46;
	const PERIODS = [...Object.values(Times.PERIODS).filter(([name]) => name !== 'Precambrian'), ...ERAS];

	// ── The chart ────────────────────────────────
	const fits = (words, room) => words.length * 6.4 <= room;
	const plain = name => name.replace(/ (Group|Supergroup|Formation)$/, '').replace(/ \(.*\)$/, '');
	// A name on one line, or on two where there's the height for it, or null
	function wrapped(names, room, high) {
		if (high < 12) return null;
		const one = names.find(name => fits(name, room));
		if (one) return [one];
		if (high < 26) return null;
		for (const name of names) { const words = name.split(' '); for (let i = words.length - 1; i > 0; i--) { const two = [words.slice(0, i).join(' '), words.slice(i).join(' ')]; if (two.every(line => fits(line, room))) return two; } }
		return null;
	}
	const says = (lines, x, y, kind = '') => lines.map((line, i) => `<text x="${at(x)}" y="${at(y + 4 + (i - (lines.length - 1) / 2) * 13)}" class="on-rock${kind}">${safe(line)}</text>`).join('');

	function chart({ side, time, wide }) {
		const [young, old, scale] = TIMES[side === 'old' ? 'old' : time], list = SIDES[side], isSmall = wide < 560, AXIS = isSmall ? 54 : 62, each = Math.max(isSmall ? 92 : 104, Math.floor((wide - AXIS - 2) / list.length)), full = each * list.length, tall = Math.ceil((old - young) * scale), Y = age => (Math.min(old, Math.max(young, age)) - young) * scale;
		const kinds = new Set();
		const columns = list.map(([area], i) => {
			const units = UNITS[area.split('.')[0]], x = i * each, out = [], names = [];
			let run = null;  // thin layers of one group, one after another, share its name
			const close = () => { if (run && run.to - run.from >= 12) { const words = wrapped([units[run.group][0], units[run.group][10], plain(units[run.group][0])].filter(Boolean), each - 6, run.to - run.from); if (words) names.push(says(words, x + each / 2, (run.from + run.to) / 2, ' is-group')); } run = null; };
			for (const [id, top, bottom, group] of COLUMNS[area]) {
				if (bottom <= young || top >= old) continue;
				const [name, , rock, , age, , , , , , short] = units[id], from = Y(top), high = Math.max(1.2, Y(bottom) - from), words = wrapped([name, short, plain(name)].filter(Boolean), each - 6, high);
				kinds.add(rock);
				out.push(`<g class="block" data-unit="${area.split('.')[0]}/${id}" tabindex="0" role="button" aria-label="${safe(`${name}, ${age}`)}"><title>${safe(name)}</title><rect x="${x + 1}" y="${at(from)}" width="${each - 2}" height="${at(high)}" class="rock-${rock} chart-edge"/>${words ? says(words, x + each / 2, from + high / 2, rock === 'coal' ? ' is-pale' : '') : ''}</g>`);
				if (words || !group) { close(); continue; }
				if (run && run.group === group && from - run.to < 1.5) run.to = from + high; else { close(); run = { group, from, to: from + high }; }
			}
			close();
			return `<g>${out.join('')}<g class="over">${names.join('')}</g></g>`;
		});
		const step = [5, 10, 20, 50, 100, 200].find(size => size * scale >= 34), ticks = [];
		for (let age = Math.ceil(young / step) * step; age <= old; age += step) if (Y(age) > 5 && Y(age) < tall - 4) ticks.push(age);
		const bands = PERIODS.filter(([, from, to]) => from > young && to < old).map(([name, from, to, colour]) => { const top = Y(to), high = Y(from) - top, middle = at(top + high / 2); return `<rect x="0" y="${at(top)}" width="20" height="${at(high)}" fill="${colour}" class="chart-edge"/>${high > name.length * 6.6 + 4 ? `<text transform="translate(14.5 ${middle}) rotate(-90)" class="on-rock" fill="${INK[name] ?? '#1c1a17'}"${INK[name] ? ' style="fill:#ffffff"' : ''}>${name}</text>` : ''}`; });
		const axis = bands.join('') + ticks.map(age => `<path d="M20 ${at(Y(age))}h5" class="axis"/><text x="28" y="${at(Y(age) + 4)}" class="tick">${age.toLocaleString('en-CA')}</text>`).join('');
		const lines = PERIODS.map(([, from]) => from).filter(age => age > young && age < old).map(age => `<path d="M0 ${at(Y(age))}H${full}" class="time-line"/>`).join('') + list.slice(1).map((_, i) => `<path d="M${(i + 1) * each} 0V${tall}" class="grid"/>`).join('');
		const heads = list.map(([area, name]) => ({ area, name, place: SHORT[area.split('.')[0]], full: `${AREAS[area][0]}, ${Layers.PLACES[area.split('.')[0]]}` }));
		const label = `${heads.map(({ name }) => name).join(', ')}, side by side, from ${young} to ${old} million years ago`;
		const drawing = (width, high, inside, more = '') => `<svg width="${width}" height="${high}" viewBox="0 0 ${width} ${high}" ${more}>${inside}</svg>`;
		return {
			AXIS, HEAD, each, full, tall, heads, kinds: [...kinds],
			axis: drawing(AXIS, tall, axis, 'aria-hidden="true"'),
			body: drawing(full, tall, lines + columns.join(''), `role="group" aria-label="${safe(label)}"`),
			// All in one, with the legend, for saving
			sheet: () => { const key = legend([...kinds], AXIS + full); return drawing(AXIS + full, HEAD + tall + 20 + key.high, `${heads.map(({ name, place }, i) => `<text x="${AXIS + (i + 0.5) * each}" y="17" class="head-place">${place}</text><text x="${AXIS + (i + 0.5) * each}" y="34" class="head-name">${safe(name)}</text>`).join('')}<g transform="translate(0 ${HEAD})">${axis}<g transform="translate(${AXIS} 0)">${lines}${columns.join('')}</g></g><g transform="translate(0 ${HEAD + tall + 20})">${key.drawn}</g>`); },
		};
	}

	// ── What the colours mean ────────────────────
	const ROCKS = { till: 'Till', gravel: 'Conglomerate, gravel', sand: 'Sandstone, sand', silt: 'Siltstone, or a mix', mud: 'Shale, mudstone', lime: 'Limestone', dolomite: 'Dolomite', gypsum: 'Anhydrite, gypsum', coal: 'Coal', salt: 'Salt and potash', tuff: 'Tuff, kimberlite', granite: 'Granite', basalt: 'Volcanic rock', schist: 'Schist, slate', gneiss: 'Granite, gneiss' };
	function legend(kinds, wide) {
		const list = Object.keys(ROCKS).filter(kind => kinds.includes(kind)), count = Math.max(1, Math.floor(wide / 160)), each = wide / count, rows = Math.ceil(list.length / count);
		return { high: rows * 24 + 6, drawn: list.map((kind, i) => { const x = 1 + i % count * each, y = Math.floor(i / count) * 24; return `<rect x="${x}" y="${y}" width="26" height="16" class="rock-${kind} chart-edge"/><text x="${x + 33}" y="${y + 12.5}" class="key-name">${ROCKS[kind]}</text>`; }).join('') };
	}
	const key = (kinds, wide) => { const { high, drawn } = legend(kinds, wide); return `<svg width="${wide}" height="${high}" viewBox="0 0 ${wide} ${high}" role="img" aria-label="Legend">${drawn}</svg>`; };

	// ── The map ──────────────────────────────────
	// The same conic, and the same four views, as Geologic Provinces: left, bottom, right and top, in km from 95° W and 49° N
	const VIEWS = { all: [-2470, -880, 3570, 3950], west: [-2470, -110, 420, 2300], east: [300, -880, 3570, 1600], north: [-1950, 1250, 1950, 3950] };
	const flat = Ground.conic({ middle: -95, low: 49, high: 77 }), LAND = Shapes.LAND.map(([, outline]) => Ground.readRings(outline).map(ring => ring.map(flat)));
	const placed = Object.fromEntries(Object.entries(SPOTS).map(([area, [west, north]]) => [area, flat([-west, north])]));
	function map({ view, wide, step, picked }) {
		const { high, spot } = Ground.fit(VIEWS[view], wide), land = LAND.map(rings => Ground.outline(rings, spot)).join(''), size = (view === 'all' ? 4.6 : 7) * (wide < 560 ? 1 : 1.35);
		const dots = Object.entries(placed).map(([area, place]) => ({ area, place: spot(place), rock: Canada.rockIn(area, step) })).filter(({ place: [x, y] }) => x > 0 && x < wide && y > 0 && y < high);
		// Bare spots go underneath, and the picked one on top
		dots.sort((a, b) => (a.area === picked) - (b.area === picked) || Boolean(a.rock) - Boolean(b.rock));
		const drawn = dots.map(({ area, place: [x, y], rock }) => { const name = `${AREAS[area][0]}, ${Layers.PLACES[area.split('.')[0]]}`; return `<circle cx="${at(x)}" cy="${at(y)}" r="${at(rock ? size : size * 0.6)}" data-area="${area}" tabindex="0" role="button" aria-label="${safe(`${name}: ${rock ? ROCKS[rock] : 'none left'}`)}" class="dot ${rock ? `rock-${rock}` : 'is-bare'}${area === picked ? ' is-picked' : ''}"><title>${safe(name)}</title></circle>`; });
		return { kinds: [...new Set(dots.map(({ rock }) => rock).filter(Boolean))], drawn: `<svg width="${wide}" height="${high}" viewBox="0 0 ${wide} ${high}" role="group" aria-label="Map of Canada, with a dot for each area"><path d="${land}" fill-rule="evenodd" class="map-land"/>${drawn.join('')}</svg>` };
	}
	return { chart, map, key, ROCKS };
})();
