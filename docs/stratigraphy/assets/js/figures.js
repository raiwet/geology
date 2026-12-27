// The drawings, for every place: a column, the areas side by side, and a well. Nothing here touches the page. They're made from Draw (the
// shared learn-parts.js) and Rocks (the guides' rocks.js), at the size they'll be shown.
const Figures = (function () {
	const { path, line, text, rect, svg, safe } = Draw, { slab } = Rocks, { UNITS, USES } = Units, { PERIODS } = Times;
	const INK = { triassic: '#ffffff', ordovician: '#ffffff' };
	const wave = (from, to, y) => { const count = Math.max(2, Math.round((to - from) / 4)); return path(Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, y + Math.sin((x - from) / 5) * 2.2]; }), 'worn'); };
	// An intrusive contact isn't an unconformity: the rock above came later, as magma, so it's drawn straight
	const CONTACTS = { nonconformity: 'Nonconformity', angular: 'Angular unconformity', disconformity: 'Disconformity', intrusive: 'Intrusive contact' };
	const contact = (from, to, y, kind) => kind === 'intrusive' ? line(from, y, to, y, 'worn') : wave(from, to, y);
	const fits = (words, room, size = 6.6) => String(words).length * size <= room;
	const band = (period, x, y, wide, high) => { const [name, from, to, colour] = PERIODS[period]; return `<rect x="${x}" y="${y}" width="${wide}" height="${high}" fill="${colour}"/><text x="${x + 10}" y="${y + high / 2 + 4.5}" class="period-name at-start" fill="${INK[period] ?? '#1c1a17'}">${name}</text><text x="${x + wide - 10}" y="${y + high / 2 + 4.5}" class="period-age at-end" fill="${INK[period] ?? '#1c1a17'}">${period === 'precambrian' ? 'over 538.8' : `${from} to ${to}`} Ma</text>`; };
	const block = (id, inside, label = UNITS[id].name) => `<g class="block" data-unit="${id}" tabindex="0" role="button" aria-label="${safe(label)}">${inside}</g>`;
	const pill = (x, y, use) => { const wide = USES[use].length * 6.1 + 14; return [wide, `<rect x="${(x - wide).toFixed(1)}" y="${y - 9}" width="${wide.toFixed(1)}" height="18" rx="9" class="use use-${use}"/><text x="${(x - wide / 2).toFixed(1)}" y="${y + 4}" class="use-name">${USES[use]}</text>`]; };

	// What the colours and symbols mean: only the rocks in this drawing, then its signs. It's part of the drawing, so it's saved with it
	const ROCKS = { till: 'Till', gravel: 'Gravel, pebbly sand', sand: 'Sand, sandstone', silt: 'Silt, or a mix', mud: 'Shale, mudstone', lime: 'Limestone', dolomite: 'Dolomite', gypsum: 'Anhydrite', coal: 'Coal', salt: 'Salt and potash', tuff: 'Kimberlite', granite: 'Impact rock', basalt: 'Lava, volcanic rock', schist: 'Schist, slate', gneiss: 'Granite, gneiss', ...Place.ROCK_NAMES };  // a place can have its own word for one
	const SIGNS = {
		gap: ['Unconformity', (x, y) => wave(x, x + 26, y + 8)],
		intrusive: ['Intrusive contact', (x, y) => contact(x, x + 26, y + 8, 'intrusive')],
		group: ['Group or formation', (x, y) => rect(x + 8, y, 10, 16, 'group-back', 4)],
		beside: ['Lateral equivalent', (x, y) => rect(x + 10, y, 16, 16, 'fill-none rock-edge legend-line')],
		half: ['Lateral equivalents', (x, y) => rect(x, y, 13, 16, 'rock-mud compare-edge') + rect(x + 13, y, 13, 16, 'rock-sand compare-edge')],
		use: [Place.IS_UNMARKED ? 'Known for' : 'On province\u2019s chart', (x, y) => `<rect x="${x}" y="${y}" width="26" height="16" rx="8" class="use use-oil"/><text x="${x + 13}" y="${y + 12}" class="use-name">Oil</text>`],
		wrong: ['Out of place', (x, y) => text(x + 13, y + 13, 'Abc', 'unit-name is-small is-wrong legend-word')],
	};
	function legend({ kinds, signs, wide, isPlain = false }) {
		const used = new Set(kinds), items = [...Object.keys(ROCKS).filter(kind => used.has(kind)).map(kind => [ROCKS[kind], (x, y) => (isPlain ? '' : `<g transform="translate(${x} ${y}) scale(0.5)">${slab(0, 0, 52, 32, kind)}</g>`) + rect(x, y, 26, 16, isPlain ? `rock-${kind} compare-edge` : 'fill-none rock-edge')]), ...signs.map(sign => SIGNS[sign])];
		const count = Math.max(1, Math.floor(wide / 158)), each = Math.min(190, wide / count), rows = Math.ceil(items.length / count);
		return { high: 26 + rows * 24 + 12, drawn: `<g class="legend">${text(1, 15, 'Legend', 'unit-name is-small at-start')}${items.map(([name, sign], i) => { const x = 1 + Math.floor(i / rows) * each, y = 26 + i % rows * 24; return sign(x, y) + text(x + 33, y + 12.5, name, 'unit-made at-start'); }).join('')}</g>` };
	}
	const under = (key, drawn) => `${key.drawn}<g transform="translate(0 ${key.high})">${drawn}</g>`;

	// One area, from the top down. It isn't to scale: every layer gets a row it can be read in
	function column({ area, isDeep, wide }) {
		const list = Columns.build(area, isDeep), left = 30, across = Math.min(110, wide * 0.24), names = left + across + 12, out = [], groups = [], ROW = 42;
		let y = 0, period = null;
		list.forEach((one, i) => {
			if (one.gap !== undefined) { out.push(contact(left, names - 12, y + 13, one.kind), text(names, y + 17, `${CONTACTS[one.kind] ?? 'Unconformity'}${one.gap ? `, ~${one.gap} Myr` : ''}`, 'gap-name at-start')); y += 27; return; }
			// A layer that runs through more than one period never takes the headings back up
			const ages = Object.keys(PERIODS), own = Columns.periodOf(one.id), now = UNITS[one.id].band && ages.indexOf(own) < ages.indexOf(period) ? period : own;
			const unit = UNITS[one.id], isMarker = unit.rank === 'marker', high = isMarker ? 30 : ROW;
			const isNew = now !== period;
			if (isNew) { out.push(band(now, 0, y, wide, 24)); y += 24; period = now; }
			// Tags go beside the name, or under it where there isn't room for both. Any that still don't fit are only in the pop-up
			let taken = 0; const uses = Columns.usesOf(one.id, area).filter(use => (taken += pill(0, 0, use)[0] + 5) < wide - names - 4).reverse(), tags = uses.reduce((sum, use) => sum + pill(0, 0, use)[0] + 5, 0), named = fits(unit.name, wide - names - tags - 8, 8) || (!tags && fits(unit.name, wide - names, 8)) ? unit.name : unit.short ?? unit.name, isUnder = tags > 0 && !isMarker && !fits(named, wide - names - tags - 8, 8);
			let edge = wide - 6; const pills = [];
			for (const use of uses) { const [size, drawn] = pill(edge, isUnder ? y + 30 : y + high / 2, use); pills.push(drawn); edge -= size + 5; }
			const small = one.beside ? unit.tongue ? `A tongue in the ${UNITS[one.beside[0]].name}` : `Equivalent to the ${one.beside.map(id => UNITS[id].name).join(' and ')}` : isMarker ? 'Marker' : unit.made, room = edge - names;
			let words = small; while (!fits(words, room, 7) && words.includes(' ')) words = words.slice(0, words.lastIndexOf(' ')).replace(/[,;]$/, '');
			const inset = one.beside ? across * 0.4 : 0;
			out.push(block(one.id, rect(0, y, wide, high, 'row-back') + slab(left + inset, y, across - inset, high, unit.rock) + rect(left + inset, y, across - inset, high, 'fill-none rock-edge') + text(names, y + (isMarker ? 19 : isUnder ? 16 : 18), named, `unit-name at-start${unit.rank === 'member' ? ' is-member' : ''}`) + (isMarker || !fits(words, room, 7) ? '' : text(names, y + 34, words === small ? words : `${words}…`, 'unit-made at-start')) + pills.join('')), line(names, y + high, wide, y + high, 'grid'));
			const group = Columns.groupOf(one.id, area) ?? Columns.family(one.id, area).at(-1);
			if (group && group !== one.id) { const last = groups.at(-1); if (last?.id === group && last.to === y) last.to = y + high; else if (last?.id === group && !isNew && list[i - 1]?.gap !== undefined) last.to = y + high; else groups.push({ id: group, from: y, to: y + high }); }
			y += high;
		});
		const sides = groups.map(({ id, from, to }) => { const name = UNITS[id].name, short = name.replace(/ (Group|Supergroup)$/, ''), words = fits(name, to - from - 8, 6.4) ? name : fits(short, to - from - 6, 6.2) ? short : ''; if (!words) return ''; return block(id, rect(1, from + 1.5, 26, to - from - 3, 'group-back', 6) + `<text transform="translate(18 ${((from + to) / 2).toFixed(1)}) rotate(-90)" class="group-name">${safe(words)}</text>`, name); });
		const layers = list.filter(({ id }) => id), key = legend({ kinds: layers.map(({ id }) => UNITS[id].rock), signs: ['gap', ...(list.some(({ kind }) => kind === 'intrusive') ? ['intrusive'] : []), ...(groups.length ? ['group'] : []), ...(layers.some(({ beside }) => beside) ? ['beside'] : []), ...(layers.some(({ id }) => Columns.usesOf(id, area).length) ? ['use'] : [])], wide }), all = y + 2 + key.high;
		return svg(wide, all, `${Columns.AREAS[area].name}, from the top down: ${list.filter(({ id }) => id).map(({ id }) => UNITS[id].name).join(', ')}`, under(key, out.join('') + sides.join(''))).replace('<svg ', `<svg width="${wide}" height="${all}" `);
	}

	// The areas side by side, with the same layers level with each other. For only some of them, rows that then say nothing new go
	function compare({ wide, areas: COMPARED = Columns.COMPARED }) {
		const { isGap, split } = Columns, from = COMPARED.map(area => Columns.COMPARED.indexOf(area)), whole = Columns.ROWS.map(row => from.map(i => row[i])).filter(row => row.some(Boolean)), ROWS = COMPARED.length === Columns.COMPARED.length ? whole : whole.filter((row, i) => !i || isGap(row) || row.join() !== whole[i - 1].join()), each = Math.max(136, Math.floor((wide - 2) / COMPARED.length)), full = each * COMPARED.length + 2, HIGH = 28, out = [], tops = [], order = Object.keys(PERIODS);
		let y = 30, period = null;
		for (const row of ROWS) {
			if (!isGap(row)) {
				// The row's period, from a layer that's all in one if there is one
				const ids = row.filter(Boolean).map(cell => split(cell)[0]), now = Columns.periodOf(ids.find(id => !UNITS[id].band) ?? ids[0]);
				if (!period || order.indexOf(now) > order.indexOf(period)) { tops.push({ y, band: now }); y += 20; period = now; }
			}
			tops.push({ y, row });
			y += isGap(row) ? 14 : HIGH;
		}
		const tall = y + 2;
		let hasIntrusive = false;
		COMPARED.forEach((area, i) => {
			const x = 1 + i * each;
			out.push(text(x + each / 2, 19, Columns.AREAS[area].name, 'unit-name'));
			let open = null;
			const close = () => { if (!open) return; const { id, from, to, half } = open, x1 = x + (half === 2 ? each * 0.46 : 0), w = half ? half === 2 ? each * 0.54 : each * 0.46 : each, unit = UNITS[id], name = (half && unit.tight) || unit.short || unit.name; out.push(block(id, rect(x1, from, w, to - from, `rock-${UNITS[id].rock} compare-edge`) + text(x1 + w / 2, (from + to) / 2 + 4, name, `on-rock${fits(name, w - 4, 6.5) ? '' : ' is-tight'}${UNITS[id].rock === 'coal' ? ' is-pale' : ''}`), `${UNITS[id].name}, ${Columns.AREAS[area].name}`)); open = null; };
			const sides = {};
			// The layers above and below a row, in this area, to know what kind of contact is between them
			const inArea = ROWS.map(cells => cells[i]), next = (at, by) => { for (let n = at + by; n in inArea; n += by) if (typeof inArea[n] === 'string' && inArea[n]) return split(inArea[n])[0]; return null; };
			for (const { y: at, row, band: isBand } of tops) {
				if (isBand) { if (open) open.across = true; continue; }
				if (isGap(row)) { if (row[i]) { close(); const n = ROWS.indexOf(row), above = next(n, -1), below = next(n, 1); const kind = above && below ? Columns.contactOf(above, below, area) : null; if (kind === 'intrusive') hasIntrusive = true; out.push(contact(x, x + each, at + 7, kind)); } else if (open) { for (const one of Object.values(sides)) if (one.to === at) one.to = at + 14; open.to = at + 14; } continue; }
				const [main, side] = split(row[i]);
				if (!main) { close(); continue; }
				if (side) { const last = sides[side]; if (last && last.to >= at - 21) last.to = at + HIGH; else sides[side] = { id: side, from: at, to: at + HIGH }; }
				const half = side ? 1 : 0;
				if (open && open.id === main && open.half === half && !open.across) open.to = at + HIGH; else { close(); open = { id: main, from: at, to: at + HIGH, half }; }
			}
			close();
			for (const one of Object.values(sides)) { open = { ...one, half: 2 }; close(); }
		});
		const bands = tops.filter(({ band: isBand }) => isBand).map(({ y: at, band: now }) => band(now, 0, at, full, 20));
		const lines = COMPARED.slice(1).map((_, i) => i + 1).map(i => line(1 + i * each, 26, 1 + i * each, tall, 'axis'));
		const key = legend({ kinds: ROWS.filter(row => !isGap(row)).flatMap(row => row.flatMap(split)).map(id => UNITS[id].rock), signs: ['gap', ...(hasIntrusive ? ['intrusive'] : []), 'half'], wide: Math.min(wide, full), isPlain: true }), all = tall + key.high;
		return svg(full, all, `${COMPARED.map(area => Columns.AREAS[area].name).join(', ')}, side by side`, under(key, out.join('') + bands.join('') + lines.join(''))).replace('<svg ', `<svg width="${full}" height="${all}" `);
	}

	// A well, to scale. Names are moved apart so they can be read, with a line to where they belong
	function well({ tops, end, wide }) {
		const isNarrow = wide < 460, list = tops.filter(({ id, depth }) => !tops.some(other => other.id !== id && other.depth === depth && Columns.family(other.id).includes(id))), from = Math.min(...tops.map(({ depth }) => depth)), deepest = Math.max(...tops.map(({ depth }) => depth)), to = end !== null && end > deepest ? end : deepest + Math.max(5, (deepest - from) * 0.06), HIGH = 19, tall = Math.max(260, list.length * (HIGH + 6)), Y = depth => 10 + (depth - from) / Math.max(1e-6, to - from) * tall, left = 58, across = Math.min(100, wide * 0.2), at = list.map(({ depth }) => Y(depth) + 4);
		at.forEach((_, i) => { if (i) at[i] = Math.max(at[i], at[i - 1] + HIGH); });
		if (at.length && at.at(-1) > tall + 12) { at[at.length - 1] = tall + 12; for (let i = at.length - 2; i >= 0; i--) at[i] = Math.min(at[i], at[i + 1] - HIGH); }
		const ticks = Draw.steps(from, to, 7);
		const key = legend({ kinds: list.map(({ id }) => UNITS[id].rock), signs: list.some(({ isWrong }) => isWrong) ? ['wrong'] : [], wide }), all = tall + 24 + key.high;
		return svg(wide, all, `The well, to scale: ${list.map(({ name, depth }) => `${name} at ${depth} metres`).join(', ')}`, under(key, ticks.map(tick => line(left - 6, Y(tick), left, Y(tick), 'axis') + text(left - 10, Y(tick) + 4, Draw.whole(tick), 'unit-made at-end')).join('')
			+ list.map((top, i) => { const y = Y(top.depth), bottom = Y(list[i + 1]?.depth ?? to), high = Math.max(0.6, bottom - y); return block(top.id, slab(left, y, across, high, UNITS[top.id].rock) + rect(left, y, across, high, 'fill-none rock-edge') + path([[left + across, y], [left + across + 10, y], [left + across + 22, at[i] - 4], [left + across + 28, at[i] - 4]], 'grid well-line') + text(left + across + 32, at[i], `${top.name.replace(/ (Group|\(.*\))$/, '')} ${Draw.whole(top.depth)}`, `unit-name at-start${isNarrow ? ' is-small' : ''}${top.isWrong ? ' is-wrong' : ''}`)); }).join('')
			+ line(left, Y(to), left + across, Y(to), end === null ? 'rock-edge' : 'axis'))).replace('<svg ', `<svg width="${wide}" height="${all}" `);
	}
	return { column, compare, well };
})();
