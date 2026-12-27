// The page, for every place. What's in the place is in its own units.js and place.js. The rest is beside this: columns.js (what
// sits on what), wells.js (checking tops), figures.js (the drawings), times.js (ages) and borders.js (the same layers next door).
(function () {
	const $ = id => document.getElementById(id);
	const el = (tag, props = {}, ...inside) => { const made = Object.assign(document.createElement(tag), props); made.append(...inside.filter(part => part !== null && part !== undefined)); return made; };
	const { UNITS, USES, SHIELD } = Units, { TIMES } = Times, { AREAS, COMPARED } = Columns;
	const picked = name => document.querySelector(`input[name="${name}"]:checked`)?.value;
	const say = text => { $('status').textContent = text; };
	const isIn = (list, id) => Object.hasOwn(list, id);

	// ── What's typed, kept for this browser tab so a refresh doesn't lose it ──
	const STORAGE_KEY = `stratigraphy-${Place.folder}`, START = { find: '', use: '', tops: '', kelly: '', wellArea: Place.first };
	let data = { ...START };
	try { data = { ...START, ...JSON.parse(sessionStorage.getItem(STORAGE_KEY)) }; } catch (e) {}
	const keep = () => { try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {} };

	// ── Tabs ─────────────────────────────────────
	const VIEWS = ['column', 'compare', 'look', 'well'];
	const roomIn = id => Math.floor($(id).clientWidth);
	function draw() {
		if (picked('view') === 'column') drawColumn();
		if (picked('view') === 'compare') $('compare').innerHTML = Figures.compare({ wide: roomIn('compare'), areas: Place.SIDES?.[picked('side')] });
		if (picked('view') === 'well') checkWell();
	}
	function showView() { for (const view of VIEWS) $(`view-${view}`).hidden = view !== picked('view'); say(''); draw(); }
	function goTo(name, value) { const input = document.querySelector(`input[name="${name}"][value="${value}"]`); input.checked = true; input.dispatchEvent(new Event('change', { bubbles: true })); }
	for (const input of document.querySelectorAll('input[name="view"]')) input.addEventListener('change', showView);
	let lastRoom = 0;  // drawings are made at the size there is, so they're made again when it changes
	new ResizeObserver(() => { const room = document.querySelector('main').clientWidth; if (room !== lastRoom) { lastRoom = room; requestAnimationFrame(draw); } }).observe(document.querySelector('main'));

	// ── Column ───────────────────────────────────
	function drawColumn() {
		const area = picked('area'), isShield = area === 'shield' || AREAS[area].isList, { where, towns } = AREAS[area];
		$('area-note').textContent = `${where}: ${towns}.`;
		$('column-part').hidden = isShield;
		$('shield-part').hidden = !isShield;
		if (!isShield) $('column').innerHTML = Figures.column({ area, isDeep: picked('detail') === 'members', wide: roomIn('column') });
	}
	for (const input of document.querySelectorAll('input[name="side"]')) input.addEventListener('change', draw);  // which areas to compare, where there are too many for one drawing
	for (const name of ['area', 'detail']) for (const input of document.querySelectorAll(`input[name="${name}"]`)) input.addEventListener('change', drawColumn);
	const facts = rows => el('dl', { className: 'facts' }, ...rows.filter(Boolean).map(([name, ...value]) => el('div', {}, el('dt', { textContent: name }), el('dd', {}, ...value))));
	$('shield-part').append(el('p', { textContent: Place.HARD_ROCK }), ...SHIELD.flatMap(({ name, where, what, parts }) => [el('h2', { textContent: name }), el('p', {}, el('b', { textContent: `${where}. ` }), what), ...(parts.length ? [facts(parts)] : [])]));
	for (const id of ['column', 'compare', 'well']) {
		const open = e => { const found = e.target.closest('[data-unit]'); if (found) openUnit(found.dataset.unit, id === 'column' ? picked('area') : id === 'well' ? $('well-area').value : null); return found; };
		$(id).addEventListener('click', open);
		$(id).addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && open(e)) e.preventDefault(); });
	}

	// ── One layer ────────────────────────────────
	const button = (text, action, props = {}) => { const made = el('button', { type: 'button', textContent: text, ...props }); made.addEventListener('click', action); return made; };
	const chips = (ids, area) => el('div', { className: 'steps' }, ...ids.map(id => button(UNITS[id].name, () => openUnit(id, area))));
	const CONTACTS = { nonconformity: 'a nonconformity', angular: 'an angular unconformity', disconformity: 'a disconformity', intrusive: 'an intrusive contact' };
	const RANKS = { group: 'Group', formation: 'Formation', member: 'Member or beds', marker: 'Marker' };
	// Short names are all capitals (2WS), and the rest are written as names
	const titled = name => !name.includes(' ') && (/\d/.test(name) || name.length < 3 || !/[aeiou]/.test(name)) ? name.toUpperCase() : name.replace(/(^|[ -])([a-z])/g, (_, before, letter) => before + letter.toUpperCase());
	const inWords = area => AREAS[area].isName ? AREAS[area].name : AREAS[area].name.toLowerCase();
	const named = areas => words(areas.map(area => inWords(area))).replace(/^./, first => first.toUpperCase());
	const words = list => list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`;
	function ageOf(unit) {
		if (unit.age) return [unit.age];
		const from = TIMES[unit.from], to = TIMES[unit.to], name = unit.from === unit.to ? from[0] : `${from[0]} to ${to[0]}`, link = (id, text) => el('a', { href: `/geology/timescale/?unit=${id}`, textContent: text });
		return [...(unit.from === unit.to ? [link(unit.from, from[0])] : [link(unit.from, from[0]), ' to ', link(unit.to, to[0])]), `. Somewhere between ${from[1]} and ${to[2]} million years ago`];
	}
	// What's right above and below it in an area. A member's neighbours can be other members
	function nextTo(id, area) {
		const isDeep = !Columns.build(area, false).some(one => one.id === id), list = Columns.build(area, isDeep), inside = one => one.id && Columns.family(one.id, area).includes(id), first = list.findIndex(inside), last = list.findLastIndex(inside);
		if (first < 0) return null;
		const here = Columns.placeOf(id, area), next = (list[first].beside ?? []).flatMap(one => [one, Columns.formationOf(one, area)]).filter(one => one !== id && Columns.placeOf(one, area)), isLevel = (one, by) => next.includes(one) && (by < 0 ? Columns.placeOf(one, area)[0] >= here[0] : Columns.placeOf(one, area)[1] <= here[1]);  // what's only beside it, all the way
		const lower = next.find(one => list.some(shown => shown.id === one) && !Columns.family(id, area).includes(one) && Columns.placeOf(one, area)[1] > here[1]);  // one that's beside it, and carries on under it
		const step = (at, by) => { let gap = false, kind = null; for (let i = at + by; list[i]; i += by) { if (list[i].gap !== undefined) { gap = true; kind = list[i].kind; } else if (!list[i].beside && !isLevel(list[i].id, by)) return { id: list[i].id, gap, kind }; } return null; };
		return { above: step(first, -1), below: lower ? { id: lower, gap: false } : step(last, 1), beside: list[first].beside };
	}
	function openUnit(id, area = null) {
		const unit = UNITS[id], areas = Columns.areasOf(id), here = area && areas.includes(area) ? area : areas.includes(picked('area')) ? picked('area') : areas[0], body = $('unit-body'), near = nextTo(id, here), kids = [...new Set([...(unit.parts ?? []), ...Columns.children(id, here)])].filter(kid => Columns.placeOf(kid, here)).sort((a, b) => Columns.placeOf(a, here)[0] - Columns.placeOf(b, here)[0]), uses = Columns.allUses(id), up = Columns.family(id, here).slice(1);
		const side = (one, name) => el('p', { className: 'next-to' }, el('b', { textContent: `${name}: ` }), ...(one ? [button(UNITS[one.id].name, () => openUnit(one.id, here), { className: 'link' }), ...(one.gap ? [`, across ${CONTACTS[one.kind] ?? 'an unconformity'}`] : [])] : [name === 'Above' ? 'nothing. It\u2019s at the surface' : 'nothing. It\u2019s the bottom']));
		$('unit-name').textContent = unit.name;
		body.replaceChildren(
			Object.assign(el('div', { className: 'rock-strip' }), { innerHTML: Draw.svg(560, 34, Rocks.NAMES[unit.rock], Rocks.slab(0.5, 0.5, 559, 33, unit.rock)) }),
			el('p', { textContent: unit.note }),
			facts([
				['Rank', RANKS[unit.rank] + (unit.added ? ', not on the province\u2019s chart' : '')],
				['Lithology', unit.made],
				['Age', ...ageOf(unit)],
				unit.thick && ['Thickness', unit.thick],
				['Where', named(areas)],
				uses.length && ['Known for', words(uses.map((use, i) => i ? USES[use].toLowerCase() : USES[use]))],
				unit.also?.length && ['Also called', unit.also.map(titled).join(', ')],
			]),
			...(up.length ? [el('h3', { textContent: 'Part of' }), chips(up, here)] : []),
			...(kids.length ? [el('h3', { textContent: 'Made up of, from the top down' }), chips(kids, here)] : []),
			...(near ? [el('h3', { textContent: `In ${AREAS[here].isTown ? '' : 'the '}${inWords(here)}` }), side(near.above, 'Above'), side(near.below, 'Below'), ...(near.beside ? [el('p', { className: 'next-to' }, el('b', { textContent: unit.tongue ? 'Interfingers with: ' : 'Lateral equivalent of: ' }), words(near.beside.map(one => UNITS[one].name)))] : [])] : []),
			...Borders.across(Place.folder, id).map(({ place, folder, units }) => el('div', {}, el('h3', { textContent: `Across the border, in ${place}` }), el('div', { className: 'steps' }, ...units.map(([other, name]) => el('a', { className: 'across', href: `/geology/stratigraphy/${folder}/?unit=${other}`, textContent: name }))))),
			...(areas.length > 1 ? [el('h3', { textContent: 'In another area' }), el('div', { className: 'steps' }, ...areas.filter(one => one !== here).map(one => button(AREAS[one].name, () => openUnit(id, one))))] : []),
		);
		if (!$('unit').open) $('unit').showModal();
		$('unit-name').focus();
		body.scrollTop = 0;
	}

	// ── Look up ──────────────────────────────────
	$('uses').append(...Object.entries(USES).map(([use, name]) => el('label', {}, el('input', { type: 'radio', name: 'use', value: use, checked: data.use === use }), el('span', { textContent: name }))));
	function lookUp() {
		data.find = $('find').value;
		data.use = picked('use') ?? '';
		keep();
		const found = Columns.search(data.find).filter(({ id }) => !data.use || Columns.allUses(id).includes(data.use));
		$('found-note').textContent = found.length ? `${found.length} ${found.length === 1 ? 'layer' : 'layers'}` : 'Nothing by that name here. Try a shorter piece of it.';
		$('found').replaceChildren(...found.map(unit => {
			const row = el('button', { type: 'button', className: 'found-unit' });
			row.innerHTML = Draw.svg(52, 34, Rocks.NAMES[unit.rock], Rocks.slab(0.5, 0.5, 51, 33, unit.rock));
			row.append(el('span', {}, el('b', { textContent: unit.name }), el('span', { className: 'muted', textContent: `${unit.made}. ${named(Columns.areasOf(unit.id))}` })));
			row.addEventListener('click', () => openUnit(unit.id));
			return row;
		}));
	}
	$('find').value = data.find;
	$('find').addEventListener('input', lookUp);
	$('uses').addEventListener('change', lookUp);
	$('uses').addEventListener('click', () => setTimeout(() => { if ((picked('use') ?? '') !== data.use) lookUp(); }));  // un-picked
	lookUp();

	// ── Well tops ────────────────────────────────
	$('well-area').append(...[...COMPARED, ...Object.keys(Place.ALONE ?? {})].map(area => el('option', { value: area, textContent: AREAS[area].name })));
	$('well-area').value = data.wellArea;
	$('tops').value = data.tops;
	$('kelly').value = data.kelly;
	const metres = value => value === null ? '' : String(Number(value.toFixed(2))).replace('-', '\u2212');
	let result = null;
	const HEADS = ['Layer', 'Top, m', 'Subsea, m', 'Thickness, m', 'Notes'];
	const cells = top => [top.name, metres(top.depth), metres(top.subsea), top.thick === null ? '' : `${metres(top.thick)}${top.isOpen ? '+' : ''}`, top.notes.join('. ')];
	function checkWell() {
		Object.assign(data, { tops: $('tops').value, kelly: $('kelly').value, wellArea: $('well-area').value });
		keep();
		const kelly = Wells.number(data.kelly);
		result = Wells.check(data.tops, { area: data.wellArea, kelly });
		const { tops, end, unread, unknown } = result, problem = (...text) => el('p', { className: 'problem' }, ...text), wrong = tops.filter(({ isWrong }) => isWrong).length;
		$('well-problems').replaceChildren(
			...(data.kelly.trim() && kelly === null ? [problem('The KB elevation isn\u2019t a number.')] : []),
			...(unread.length ? [problem(`Couldn\u2019t read: ${unread.join('; ')}. Each line needs a name, then a depth.`)] : []),
			...unknown.map(({ name, depth, guess }) => problem(`Don\u2019t know \u201c${name}\u201d. `, guess ? button(`Did you mean ${UNITS[guess].name}?`, () => { $('tops').value = $('tops').value.split('\n').map(line => { const read = Wells.readLine(line); return read && read.name === name && read.depth === depth ? `${UNITS[guess].name} ${depth}` : line; }).join('\n'); checkWell(); }, { className: 'link' }) : '')),
			...(tops.length > 1 ? [wrong ? problem(`${wrong} ${wrong === 1 ? 'top is' : 'tops are'} out of place.`) : el('p', { textContent: 'They\u2019re all in the usual order.' })] : []),
		);
		$('well-result').hidden = tops.length < 1;
		if (!tops.length) return;
		$('well').innerHTML = Figures.well({ tops, end, wide: roomIn('well-result') });
		const shown = kelly === null ? [0, 1, 3, 4] : [0, 1, 2, 3, 4];
		$('well-table').replaceChildren(el('table', {}, el('thead', {}, el('tr', {}, ...shown.map(i => el('th', { textContent: HEADS[i] })))), el('tbody', {}, ...tops.map(top => { const row = cells(top); return el('tr', { className: top.isWrong ? 'is-wrong' : '' }, ...shown.map(i => el('td', { className: i && i < 4 ? 'number' : '', textContent: row[i] }))); }))));
	}
	for (const id of ['tops', 'kelly', 'well-area']) $(id).addEventListener('input', checkWell);
	$('well-example').addEventListener('click', () => { $('tops').value = Place.EXAMPLE.tops; $('kelly').value = Place.EXAMPLE.kelly; $('well-area').value = Place.EXAMPLE.area; checkWell(); });
	$('well-clear').addEventListener('click', () => { $('tops').value = $('kelly').value = ''; checkWell(); });
	const plainCells = () => [HEADS, ...result.tops.map(top => cells(top).map((cell, i) => i && i < 4 ? cell.replace('\u2212', '-').replace('+', '') : cell))];
	$('well-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(plainCells().map(row => row.join('\t')).join('\n')); say('Copied. It pastes into a spreadsheet as columns.'); } catch (e) { say('Couldn\u2019t copy. Use Save the table.'); } });
	const csv = rows => new Blob(['\ufeff' + rows.map(row => row.map(cell => /[",\n]/.test(cell) ? `"${cell.replace(/"/g, '""')}"` : cell).join(',')).join('\r\n')], { type: 'text/csv' });
	$('well-csv').addEventListener('click', () => Files.save(csv(plainCells()), 'well-tops.csv'));

	// ── Saving pictures ──────────────────────────
	// The drawing's colours come from the page's styles, so they're written into the copy that's saved
	const KEPT = ['fill', 'stroke', 'stroke-width', 'opacity', 'font-size', 'font-weight', 'font-style', 'text-anchor'];
	function paper(svg) {
		const copy = svg.cloneNode(true), from = [...svg.querySelectorAll('*')], wide = Number(svg.getAttribute('width')), tall = Number(svg.getAttribute('height')), edge = 16;
		[...copy.querySelectorAll('*')].forEach((one, i) => { const style = getComputedStyle(from[i]); for (const name of KEPT) one.setAttribute(name, style.getPropertyValue(name)); for (const name of ['class', 'tabindex', 'role', 'aria-label', 'data-unit']) one.removeAttribute(name); });
		copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
		copy.setAttribute('font-family', 'Helvetica, Arial, sans-serif');
		copy.setAttribute('viewBox', `${-edge} ${-edge} ${wide + edge * 2} ${tall + edge * 2}`);
		copy.setAttribute('width', wide + edge * 2);
		copy.setAttribute('height', tall + edge * 2);
		const back = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
		for (const [name, value] of Object.entries({ x: -edge, y: -edge, width: wide + edge * 2, height: tall + edge * 2, fill: getComputedStyle(document.body).backgroundColor })) back.setAttribute(name, value);
		if (/rgba\(.*, 0\)|transparent/.test(back.getAttribute('fill'))) back.setAttribute('fill', getComputedStyle(document.documentElement).colorScheme.includes('dark') && matchMedia('(prefers-color-scheme: dark)').matches ? '#111111' : '#ffffff');
		copy.prepend(back);
		return { wide: wide + edge * 2, tall: tall + edge * 2, text: new XMLSerializer().serializeToString(copy) };
	}
	const MOST = 16e6, NAMES = { column: () => `${Place.folder}-${AREAS[picked('area')].name.toLowerCase().replace(/ /g, '-')}`, compare: () => [Place.folder, picked('side'), 'compared'].filter(Boolean).join('-'), well: () => 'well-tops' };  // an iPhone draws nothing on a canvas bigger than this
	for (const one of document.querySelectorAll('[data-save]')) one.addEventListener('click', async () => {
		const { save, kind } = one.dataset, { wide, tall, text } = paper($(save).firstElementChild), name = NAMES[save](), blob = new Blob([text], { type: 'image/svg+xml' });
		if (kind === 'svg') return Files.save(blob, `${name}.svg`);
		const times = Math.min(3, Math.sqrt(MOST / (wide * tall)), 16000 / tall), picture = new Image(), address = URL.createObjectURL(blob);
		try {
			await new Promise((done, failed) => { picture.onload = done; picture.onerror = failed; picture.src = address; });
			const canvas = el('canvas', { width: Math.floor(wide * times), height: Math.floor(tall * times) });
			canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);
			const made = await new Promise(done => canvas.toBlob(done, 'image/png'));
			if (!made) throw new Error('empty');
			Files.save(made, `${name}.png`);
		} catch (e) { say('Couldn\u2019t make the picture here. Save as SVG works too.'); }
		URL.revokeObjectURL(address);
	});

	// ── Links straight to something ──────────────
	const asked = new URLSearchParams(location.search), wanted = asked.get('unit')?.replace(/-/g, ' ');
	if (isIn(AREAS, asked.get('area') ?? '')) { goTo('area', asked.get('area')); goTo('view', 'column'); }
	showView();
	if (wanted) { const id = isIn(UNITS, asked.get('unit')) ? asked.get('unit') : Columns.find(wanted, picked('area')); if (id) openUnit(id); else { $('find').value = wanted; goTo('view', 'look'); lookUp(); } }
})();
