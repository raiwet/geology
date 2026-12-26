// The page. What each province is lives in provinces.js, where it is in shapes.js, finding things in places.js, and the drawings in figures.js
(function () {
	const $ = id => document.getElementById(id);
	const el = (tag, props = {}, ...inside) => { const made = Object.assign(document.createElement(tag), props); made.append(...inside.filter(part => part !== null && part !== undefined)); return made; };
	const { PROVINCES, PIECES, USES, KINDS, STEPS, SOURCES } = Provinces;
	const picked = name => document.querySelector(`input[name="${name}"]:checked`)?.value;
	const words = list => list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`;
	const button = (text, action, props = {}) => { const made = el('button', { type: 'button', textContent: text, ...props }); made.addEventListener('click', action); return made; };
	const landed = (made, id) => { made.style.setProperty('--land', PROVINCES[id].colour); return made; };
	const chips = ids => el('div', { className: 'steps' }, ...ids.map(id => landed(button(PROVINCES[id].name, () => openProvince(id), { className: 'province-chip' }), id)));
	const swatch = kind => el('span', { className: `swatch swatch-${kind}` });

	// ── Tabs ─────────────────────────────────────
	const VIEWS = ['map', 'compare', 'timeline', 'look'];
	const roomIn = id => Math.floor($(id).clientWidth);
	function draw() {
		if (picked('view') === 'map') drawMap();
		if (picked('view') === 'timeline') $('timeline').innerHTML = Figures.timeline(roomIn('timeline'));
	}
	function showView() { for (const view of VIEWS) $(`view-${view}`).hidden = view !== picked('view'); draw(); }
	function goTo(view) { document.querySelector(`input[name="view"][value="${view}"]`).checked = true; showView(); }
	for (const input of document.querySelectorAll('input[name="view"]')) input.addEventListener('change', showView);
	let lastRoom = 0;  // drawings are made at the size there is, so they're made again when it changes
	new ResizeObserver(() => { const room = document.querySelector('main').clientWidth; if (room !== lastRoom) { lastRoom = room; requestAnimationFrame(draw); } }).observe(document.querySelector('main'));
	for (const id of ['map', 'timeline']) {
		const open = e => { const found = e.target.closest('[data-province]'); if (found) openProvince(found.dataset.province); return found; };
		$(id).addEventListener('click', open);
		$(id).addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && open(e)) e.preventDefault(); });
	}

	// ── Map ──────────────────────────────────────
	const roughly = km2 => (km2 * 1000).toLocaleString('en-CA', { maximumSignificantDigits: 2 });
	function drawMap() {
		$('map').innerHTML = Figures.map({ view: picked('extent'), wide: Math.min(roomIn('map'), 860), hasParts: $('show-parts').checked });
	}
	$('map-key').append(...Object.values(PIECES).map(({ name, shades }) => { const one = el('span', { className: 'swatch' }); one.style.background = `linear-gradient(90deg, ${shades.slice(0, 3).map((shade, i) => `${shade} ${i * 33.4}% ${(i + 1) * 33.4}%`).join(', ')})`; return el('li', {}, one, name); }), el('li', {}, swatch('sea'), 'Paler: under water'));
	$('pieces').append(...Object.entries(PIECES).flatMap(([piece, { name, note }]) => [el('h2', { textContent: name }), el('p', { className: 'muted', textContent: note }), chips(Object.keys(PROVINCES).filter(id => PROVINCES[id].piece === piece))]));
	for (const input of document.querySelectorAll('input[name="extent"], #show-parts')) input.addEventListener('change', drawMap);

	// ── One province ─────────────────────────────
	const facts = rows => el('dl', { className: 'facts' }, ...rows.filter(Boolean).map(([name, ...value]) => el('div', {}, el('dt', { textContent: name }), el('dd', {}, ...value))));
	const years = age => Number(age).toLocaleString('en-CA');
	const when = ([from, to, , what]) => `${what}: ${years(from)} to ${to ? years(to) : 'today'}`;
	const agesOf = province => el('span', {}, ...[...province.ages].sort((a, b) => b[0] - a[0]).flatMap((age, i) => [i ? el('br') : null, when(age)]));
	const PLACES = { alberta: 'Alberta', 'british-columbia': 'British Columbia', manitoba: 'Manitoba', 'new-brunswick': 'New Brunswick', 'newfoundland-and-labrador': 'Newfoundland and Labrador', 'northwest-territories': 'Northwest Territories', 'nova-scotia': 'Nova Scotia', nunavut: 'Nunavut', ontario: 'Ontario', 'prince-edward-island': 'Prince Edward Island', quebec: 'Quebec', saskatchewan: 'Saskatchewan', yukon: 'Yukon' };
	const linkTo = where => { const [kind, id] = where.split(':'); return kind === 'domain' ? el('a', { href: `/geology/domains/?domain=${id}`, textContent: 'See its domains in Saskatchewan' }) : el('a', { href: `/geology/stratigraphy/${id}/`, textContent: `See the layers in ${PLACES[id]}` }); };
	// What's said about each province, in order: here and in Compare
	const ROWS = [
		['Kind', ({ piece }) => PIECES[piece].one.replace(/^./, letter => letter.toUpperCase())],
		['Extent', ({ id }) => `About ${roughly(Shapes.ABOUT[id].km2)} km² on this map, with what’s under the sea`],
		['Rock types', ({ rocks }) => rocks],
		['Ages, in millions of years', agesOf],
		['Metamorphic grade', ({ grade }) => grade],
		['Structure', ({ structure }) => structure],
		['Boundaries', ({ edges }) => edges],
		['Rock underneath', ({ under }) => under ?? ''],
		['Tectonic history', ({ formed }) => formed],
		['Mineral deposits', ({ mineral }) => mineral],
		['Also known as', ({ also }) => also.join(', ')],
		['About the name', ({ naming }) => naming ?? ''],
	];
	function openProvince(id) {
		const province = PROVINCES[id], next = Places.beside(id), little = el('div', { innerHTML: Figures.little(id) });
		$('province-name').textContent = province.name;
		$('province-body').replaceChildren(
			el('div', { className: 'top-part' }, el('p', { textContent: province.note }), little),
			facts([...ROWS.map(([name, value]) => { const said = value(province); return said && [name, said]; }), ['Confidence', province.sure]]),
			el('h3', { textContent: province.partsAre }),
			facts(province.parts.map(([name, what, , where]) => [name, what, ...(where ? [' ', linkTo(where)] : [])])),
			el('h3', { textContent: 'Adjacent provinces' }), chips(next),
			el('h3', { textContent: 'Layers by place, in Stratigraphy' }),
			el('p', {}, ...province.layers.flatMap((place, i) => [i ? ', ' : null, el('a', { href: `/geology/stratigraphy/${place}/`, textContent: PLACES[place] })])),
			el('div', { className: 'row' }, button('Compare it', () => { $('province').close(); $('first').value = id; if ($('second').value === id) $('second').value = next[0]; compare(); goTo('compare'); scrollTo(0, 0); })),
			el('h3', { textContent: 'References' }),
			el('ul', { className: 'source-list' }, ...province.from.map(source => el('li', {}, el('a', { href: SOURCES[source][1], target: '_blank', rel: 'noopener', textContent: SOURCES[source][0] })))),
		);
		if (!$('province').open) $('province').showModal();
		$('province-name').focus();
		$('province-body').scrollTop = 0;
	}

	// ── Compare ──────────────────────────────────
	const inOrder = Object.values(PROVINCES).sort((a, b) => a.name.localeCompare(b.name));
	for (const id of ['first', 'second']) { $(id).append(...inOrder.map(({ id, name }) => el('option', { value: id, textContent: name }))); $(id).addEventListener('change', compare); }
	$('first').value = 'superior';
	$('second').value = 'churchill';
	function compare() {
		const pair = [$('first').value, $('second').value].map(id => PROVINCES[id]);
		const rows = [['Summary', ({ note }) => note], ...ROWS.filter(([name]) => name !== 'Extent'), ['Extent', ({ id }) => `About ${roughly(Shapes.ABOUT[id].km2)} km²`], ['Main parts', ({ parts }) => parts.map(([name]) => name).join(', ')], ['Confidence', ({ sure }) => sure]];
		$('compare-table').replaceChildren(el('table', {}, el('thead', {}, el('tr', {}, ...pair.map(({ id, name }) => el('th', { scope: 'col' }, button(name, () => openProvince(id), { className: 'link' }))))), el('tbody', {}, ...rows.map(([name, value]) => [name, pair.map(value)]).filter(([, both]) => both.some(Boolean)).flatMap(([name, both]) => [el('tr', {}, el('th', { className: 'row-title', colSpan: 2, scope: 'rowgroup', textContent: name })), el('tr', {}, ...both.map(one => el('td', {}, one || 'Not given here')))]))));
	}

	// ── Timeline ─────────────────────────────────
	$('timeline-key').append(...Object.entries(KINDS).map(([kind, name]) => el('li', {}, swatch(kind), name)));
	$('steps').append(...STEPS.map(({ name, from, to, now, note }, i) => el('li', {}, el('div', { innerHTML: Figures.step(i) }), el('h3', { textContent: `${i + 1}. ${name}` }), el('p', { className: 'muted', textContent: to ? `${years(from)} to ${years(to)} million years ago` : `${years(from)} million years ago to today` }), el('p', { textContent: note }), chips(now))));

	// ── Look up ──────────────────────────────────
	$('uses').append(...Object.entries(USES).map(([use, name]) => el('label', {}, el('input', { type: 'radio', name: 'use', value: use }), el('span', { textContent: name }))));
	let lastUse = '';
	function lookUp() {
		const typed = $('find').value, spot = Places.readSpot(typed);
		lastUse = picked('use') ?? '';
		$('spot').hidden = !spot;
		$('by-name').hidden = Boolean(spot);
		if (spot) {
			const here = Places.at(spot), place = `${spot[1]}° N, ${-spot[0]}° W`;
			$('spot').replaceChildren(el('p', { className: 'muted', textContent: here?.land ? `${place}, in ${here.land.replace('Québec', 'Quebec')}` : place }), ...(here ? [el('h2', { textContent: PROVINCES[here.id].name }), el('p', { textContent: `It’s ${PIECES[PROVINCES[here.id].piece].one}.${PROVINCES[here.id].under ? ` Under it: ${PROVINCES[here.id].under.replace(/^The/, 'the')}` : ''}` }), here.near.length ? el('p', { textContent: `It’s within about 15 km of the ${words(here.near.map(id => PROVINCES[id].name))}, so check a detailed map.` }) : null, el('div', { className: 'row' }, button('Read about it', () => openProvince(here.id), { className: 'main' }), here.land === 'Saskatchewan' ? el('a', { className: 'button', href: `/geology/domains/?at=${spot[1]},${spot[0]}`, textContent: 'See its domain' }) : null)].filter(Boolean) : [el('p', { textContent: 'That’s outside Canada, or out past the continental shelf.' })]));
			return;
		}
		const found = Places.search(typed).filter(({ uses }) => !lastUse || uses.includes(lastUse));
		$('found-note').textContent = found.length ? `${found.length} ${found.length === 1 ? 'province' : 'provinces'}` : 'Nothing by that name here. Try a shorter piece of it.';
		$('found').replaceChildren(...found.map(province => landed(el('button', { type: 'button', className: 'found-province', onclick: () => openProvince(province.id) }, el('span', { className: 'swatch' }), el('span', {}, el('b', { textContent: province.name }), el('span', { className: 'muted', textContent: PROVINCES[province.id].rocks }))), province.id)));
	}
	$('find').addEventListener('input', lookUp);
	$('uses').addEventListener('change', lookUp);
	$('uses').addEventListener('click', () => setTimeout(() => { if ((picked('use') ?? '') !== lastUse) lookUp(); }));  // un-picked

	// ── Links straight to something ──────────────
	compare();
	lookUp();
	const asked = new URLSearchParams(location.search), wanted = asked.get('province'), spot = asked.get('at');
	showView();
	if (wanted) { const id = Places.find(wanted); if (id) openProvince(id); else { $('find').value = wanted; goTo('look'); lookUp(); } }
	if (spot) { $('find').value = spot; goTo('look'); lookUp(); }
})();
