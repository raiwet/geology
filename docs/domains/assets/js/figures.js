// The drawings: the map, a small map of one domain, and the timeline. Nothing here touches the page. They're made from Draw (the
// shared learn-parts.js), at the size they'll be shown.
const Figures = (function () {
	const { DOMAINS, PIECES, EVENTS, KINDS } = Domains, { safe } = Draw, { PARTS } = Places;
	const at = value => value.toFixed(1);

	// ── The map ──────────────────────────────────
	// A Lambert conic, so shapes look right. Its middle is the place's own; all of Canada would want its own middle and parallels
	const VIEWS = { shield: { west: -110.05, east: -101.75, south: 54.35, north: 60.05 }, all: { west: -110.05, east: -101.3, south: 48.95, north: 60.05 } };
	const flat = Ground.conic({ middle: -106, low: 51, high: 58 }), outline = (rings, spot) => Ground.outline(rings.map(ring => ring.map(flat)), spot);
	function frame(view, wide) {
		const { west, east, south, north } = VIEWS[view], edge = [];
		for (let i = 0; i <= 12; i++) { const x = west + (east - west) * i / 12, y = south + (north - south) * i / 12; edge.push(flat([x, south]), flat([x, north]), flat([west, y]), flat([east, y])); }
		const xs = edge.map(([x]) => x), ys = edge.map(([, y]) => y);
		return Ground.fit([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], wide);
	}
	const COVERED = `<defs><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#1c1a17" opacity="0.42"/></pattern><pattern id="lines" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.2" height="6" fill="#1c1a17" opacity="0.16"/></pattern></defs>`;
	const OVER = { athabasca: 'url(#dots)', buried: 'url(#lines)' };
	const SHORT = { 'wapawekka-estevan': 'Wapawekka', pelican: 'Pelican' };
	const LIFT = { 'flin-flon': [2, -2], clearwater: [0, 8], wathaman: [-4, 16], smeaton: [0, -14] };  // names moved a little, in pixels, to keep them apart

	function map({ view, wide, hasFinds }) {
		const { high, spot, scale } = frame(view, wide), isShield = view === 'shield', shown = Object.keys(DOMAINS).filter(id => !isShield || !Places.isBuried(id)), small = wide < 560;
		const shapes = shown.map(id => {
			const parts = PARTS.filter(part => part.id === id && (!isShield || part.cover !== 'buried'));
			return `<g class="region" data-region="${id}" tabindex="0" role="button" aria-label="${safe(DOMAINS[id].name)}">${parts.map(({ cover, rings }) => { const drawn = outline(rings, spot); return `<path d="${drawn}" fill="${DOMAINS[id].colour}" fill-rule="evenodd" class="ground"/>${OVER[cover] ? `<path d="${drawn}" fill="${OVER[cover]}" fill-rule="evenodd" class="over"/>` : ''}`; }).join('')}</g>`;
		});
		const names = shown.flatMap(id => {
			const { top, buried, km2 } = Shapes.ABOUT[id], place = isShield || (top && !(id === 'flin-flon')) ? top : buried;
			if (!place || Object.values(km2).reduce((sum, one) => sum + one, 0) < (isShield ? 400 : small ? 5000 : 2900) || (!isShield && small && ['nolan', 'zemlak', 'train', 'dodge', 'clearwater', 'la-ronge', 'peter-lake', 'vulcan', 'rottenstone'].includes(id))) return [];
			const [x, y] = spot(flat(place)), [dx, dy] = LIFT[id] && (isShield ? !(small && id === 'wathaman') : id === 'smeaton') ? LIFT[id] : [0, 0], name = SHORT[id] ?? DOMAINS[id].name, half = name.length * (small ? 6.2 : 8) / 2;
			return `<text x="${at(Math.min(wide - half - 2, Math.max(half + 2, x + dx)))}" y="${at(y + dy + 4)}" class="map-name${small ? ' is-small' : ''}">${safe(name)}</text>`;
		});
		const { south } = VIEWS[view], finds = !hasFinds ? [] : Places.finds.filter(({ at: [, north] }) => north > south).map(({ name, at: place }) => { const [x, y] = spot(flat(place)), isLeft = x > wide - 110; return `<path d="M${at(x)} ${at(y - 5.5)}l5 9h-10z" class="mark"/>${small ? '' : `<text x="${at(x + (isLeft ? -8 : 8))}" y="${at(y + 4)}" class="mark-name ${isLeft ? 'at-end' : ''}">${safe(name)}</text>`}`; });
		const km = isShield ? 100 : 200, bar = km * scale;
		return `<svg width="${wide}" height="${high + 26}" viewBox="0 0 ${wide} ${high + 26}" role="group" aria-label="Map of the domains. Tap one to read about it">${COVERED}${shapes.join('')}<g class="names">${names.join('')}</g><g class="marks">${finds.join('')}</g><path d="M2 ${high + 8}v6h${at(bar)}v-6" class="bar"/><text x="${at(bar + 10)}" y="${high + 17}" class="bar-name">${km} km</text></svg>`;
	}
	// Where one domain is, in the whole province
	function little(id, wide = 120) {
		const { high, spot } = frame('all', wide);
		return `<svg width="${wide}" height="${high}" viewBox="0 0 ${wide} ${high}" role="img" aria-label="Where the ${safe(DOMAINS[id].name)} is in the province">${[...PARTS].sort((a, b) => (a.id === id) - (b.id === id)).map(part => `<path d="${outline(part.rings, spot)}" fill-rule="evenodd" class="${part.id === id ? 'here' : 'rest'}"/>`).join('')}</svg>`;
	}

	// ── The timeline ─────────────────────────────
	// Most of it happened between 2,100 and 1,700, so that part gets most of the room
	const OLDEST = 3400, CHANGE = 2150, NEWEST = 1750, SHARE = 0.34;
	const along = age => age > CHANGE ? SHARE * (OLDEST - age) / (OLDEST - CHANGE) : SHARE + (1 - SHARE) * (CHANGE - age) / (CHANGE - NEWEST);
	const TICKS = [3000, 2500, 2150, 2000, 1900, 1800];
	function timeline(wide) {
		const rows = Object.values(DOMAINS).filter(({ ages }) => ages.length), left = 4, room = wide - 8, x = age => left + room * along(age), HEAD = 66, out = [];
		let y = HEAD, piece = null;
		for (const domain of rows) {
			if (domain.piece !== piece) { piece = domain.piece; out.push(`<text x="${left}" y="${y + 22}" class="piece-name">${safe(PIECES[piece].name)}</text>`); y += 32; }
			const lanes = [];
			const bars = domain.ages.map(([from, to, kind, what]) => {
				const start = x(from), width = Math.max(5, x(to) - start);
				let lane = lanes.findIndex(end => start >= end + 1);
				if (lane < 0) lane = lanes.length;
				lanes[lane] = start + width;
				return `<rect x="${at(start)}" y="${y + 21 + lane * 12}" width="${at(width)}" height="10" rx="2" class="age age-${kind}"><title>${safe(what)}</title></rect>`;
			});
			const tall = 21 + lanes.length * 12 + 7;
			out.push(`<g class="region row" data-region="${domain.id}" tabindex="0" role="button" aria-label="${safe(domain.name)}"><rect x="0" y="${y}" width="${wide}" height="${tall}" class="row-back"/><text x="${left}" y="${y + 15}" class="row-name">${safe(domain.name)}</text>${bars.join('')}</g>`);
			y += tall;
		}
		const bands = EVENTS.map(({ name, from, to }, i) => { const start = x(from), end = x(to), middle = (start + end) / 2, lift = [14, 14, 30, 14][i]; return `<rect x="${at(start)}" y="${lift + 4}" width="${at(Math.max(3, end - start))}" height="${y - lift - 4}" class="event"/><text x="${at(Math.min(wide - 42, Math.max(34, i === 1 ? middle - 8 : middle)))}" y="${lift}" class="event-name">${safe(name)}</text>`; });
		const ticks = TICKS.filter(age => wide > 560 || age !== 2500).map(age => `<path d="M${at(x(age))} 52V${y}" class="grid"/><text x="${at(x(age))}" y="48" class="tick">${age.toLocaleString('en-CA')}</text>`);
		return `<svg width="${wide}" height="${y + 4}" viewBox="0 0 ${wide} ${y + 4}" role="group" aria-label="When each domain’s rocks formed and were changed, in millions of years ago">${bands.join('')}${ticks.join('')}${out.join('')}</svg>`;
	}
	return { map, little, timeline, along, KINDS };
})();
