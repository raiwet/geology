// The page. What each province is lives in provinces.js, where it is in shapes.js, finding things in places.js, the drawings in figures.js,
// and everything that Domains does the same way in the shared regions.js
(function () {
	const { PROVINCES, PIECES, USES, KINDS, STEPS, SOURCES } = Provinces, { $, el, button, picked, words, swatch, roomIn, facts, years, agesOf, chips } = Regions;

	// ── Map ──────────────────────────────────────
	const roughly = km2 => (km2 * 1000).toLocaleString('en-CA', { maximumSignificantDigits: 2 });
	function drawMap() { $('map').innerHTML = Figures.map({ view: picked('extent'), wide: Math.min(roomIn('map'), 860), hasParts: $('show-parts').checked }); }
	for (const input of document.querySelectorAll('input[name="extent"], #show-parts')) input.addEventListener('change', drawMap);

	// ── What's said ──────────────────────────────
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
	const more = province => [
		el('h3', { textContent: province.partsAre }),
		facts(province.parts.map(([name, what, , where]) => [name, what, ...(where ? [' ', linkTo(where)] : [])])),
		el('h3', { textContent: 'Layers by place, in Stratigraphy' }),
		el('p', {}, ...province.layers.flatMap((place, i) => [i ? ', ' : null, el('a', { href: `/geology/stratigraphy/${place}/`, textContent: PLACES[place] })])),
	];
	function spot(spot, here) {
		const place = `${spot[1]}° N, ${-spot[0]}° W`;
		return [el('p', { className: 'muted', textContent: here?.land ? `${place}, in ${here.land.replace('Québec', 'Quebec')}` : place }), ...(here ? [el('h2', { textContent: PROVINCES[here.id].name }), el('p', { textContent: `It’s ${PIECES[PROVINCES[here.id].piece].one}.${PROVINCES[here.id].under ? ` Under it: ${PROVINCES[here.id].under.replace(/^The/, 'the')}` : ''}` }), here.near.length ? el('p', { textContent: `It’s within about 15 km of the ${words(here.near.map(id => PROVINCES[id].name))}, so check a detailed map.` }) : null, el('div', { className: 'row' }, button('Read about it', () => Regions.open(here.id), { className: 'main' }), here.land === 'Saskatchewan' ? el('a', { className: 'button', href: `/geology/domains/?at=${spot[1]},${spot[0]}`, textContent: 'See its domain' }) : null)] : [el('p', { textContent: 'That’s outside Canada, or out past the continental shelf.' })])];
	}

	Regions.start({
		all: PROVINCES, uses: USES, kinds: KINDS, sources: SOURCES, places: Places, figures: Figures, one: 'province', many: 'provinces', first: ['superior', 'churchill'], drawMap, more, spot,
		rows: ROWS,
		compared: [...ROWS.filter(([name]) => name !== 'Extent'), ['Extent', ({ id }) => `About ${roughly(Shapes.ABOUT[id].km2)} km²`], ['Main parts', ({ parts }) => parts.map(([name]) => name).join(', ')]],
		about: ({ rocks }) => rocks,
	});
	$('map-key').append(...Object.values(PIECES).map(({ name, shades }) => { const one = el('span', { className: 'swatch' }); one.style.background = `linear-gradient(90deg, ${shades.slice(0, 3).map((shade, i) => `${shade} ${i * 33.4}% ${(i + 1) * 33.4}%`).join(', ')})`; return el('li', {}, one, name); }), el('li', {}, swatch('sea'), 'Paler: under water'));
	$('pieces').append(...Object.entries(PIECES).flatMap(([piece, { name, note }]) => [el('h2', { textContent: name }), el('p', { className: 'muted', textContent: note }), chips(Object.keys(PROVINCES).filter(id => PROVINCES[id].piece === piece))]));
	$('steps').append(...STEPS.map(({ name, from, to, now, note }, i) => el('li', {}, el('div', { innerHTML: Figures.step(i) }), el('h3', { textContent: `${i + 1}. ${name}` }), el('p', { className: 'muted', textContent: to ? `${years(from)} to ${years(to)} million years ago` : `${years(from)} million years ago to today` }), el('p', { textContent: note }), chips(now))));
})();
