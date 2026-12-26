// The page. What each domain is lives in domains.js, where it is in shapes.js, finding things in places.js, the drawings in figures.js,
// and everything that Provinces does the same way in the shared regions.js
(function () {
	const { DOMAINS, PIECES, USES, COVERS, KINDS, EVENTS, SOURCES } = Domains, { $, el, button, picked, words, swatch, roomIn, facts, agesOf, chips } = Regions;

	// ── Map ──────────────────────────────────────
	function drawMap() {
		const view = picked('extent'), hasFinds = $('show-finds').checked, isShield = view === 'shield';
		$('map').innerHTML = Figures.map({ view, wide: Math.min(roomIn('map'), isShield ? 760 : 620), hasFinds });
		$('map-key').replaceChildren(...Object.entries(PIECES).filter(([id]) => !isShield || id !== 'other').map(([, { name, shades }]) => { const one = el('span', { className: 'swatch' }); one.style.background = shades[1]; return el('li', {}, one, name); }), ...Object.entries(COVERS).filter(([cover]) => cover === 'athabasca' || !isShield && cover === 'buried').map(([cover, name]) => el('li', {}, swatch(cover), name)));
		$('finds-list').hidden = !hasFinds;
		$('pieces').replaceChildren(...Object.entries(PIECES).flatMap(([piece, { name, note }]) => { const ids = Object.keys(DOMAINS).filter(id => DOMAINS[id].piece === piece && (!isShield || !Places.isBuried(id))); return ids.length ? [el('h2', { textContent: name }), el('p', { className: 'muted', textContent: note }), chips(ids)] : []; }));
	}
	$('finds-list').append(...Places.finds.map(({ name, use, id, deposit }) => el('li', {}, el('a', { href: `/guides/deposit/?deposit=${deposit}`, textContent: name }), `: ${USES[use].toLowerCase()}, in the `, button(DOMAINS[id].name, () => Regions.open(id), { className: 'link' }))));
	for (const input of document.querySelectorAll('input[name="extent"], #show-finds')) input.addEventListener('change', drawMap);

	// ── What's said ──────────────────────────────
	const round = km2 => Number(km2.toPrecision(2)).toLocaleString('en-CA');
	const whereIs = id => Places.covers(id).map(([cover, km2]) => `${COVERS[cover]}: about ${round(km2)} km²`).join('. ');
	// What's said about each domain, in order: here and in Compare. Anything a short one doesn't have is left out
	const ROWS = [
		['Province or craton', ({ piece }) => PIECES[piece].name],
		['Extent', ({ id }) => whereIs(id)],
		['Rock types', ({ rocks }) => rocks],
		['Named units and belts', ({ units }) => units.join(', ')],
		['Ages, in millions of years', agesOf],
		['Metamorphic grade', ({ grade }) => grade],
		['Structure', ({ structure }) => structure],
		['Boundaries', ({ edges }) => edges],
		['Tectonic history', ({ formed }) => formed],
		['Mineral deposits', ({ mineral }) => mineral],
		['Also known as', ({ also }) => also.join(', ')],
		['Changes to the name', ({ naming }) => naming],
		['Continues into', ({ next }) => words(next).replace(/^the /, 'The ')],
	];
	const depositsIn = ({ id }) => { const finds = Places.findsIn(id); return finds.length ? [['On the map', ...finds.flatMap(({ name, deposit }, i) => [i ? ', ' : null, el('a', { href: `/guides/deposit/?deposit=${deposit}`, textContent: name })])]] : []; };
	function spot(spot, here) {
		const place = `${spot[1]}° N, ${-spot[0]}° W`;
		return [el('p', { className: 'muted', textContent: place }), ...(here ? [el('h2', { textContent: DOMAINS[here.id].name }), el('p', { textContent: `${COVERS[here.cover]}. Part of the ${PIECES[DOMAINS[here.id].piece].name.replace(/^Other/, 'other')}.` }), here.near.length ? el('p', { textContent: `It’s within about 5 km of the ${words(here.near.map(id => DOMAINS[id].name))}, so check a detailed map.` }) : null, el('div', { className: 'row' }, button('Read about it', () => Regions.open(here.id), { className: 'main' }))] : [el('p', { textContent: 'That’s outside Saskatchewan, the only place here so far.' })])];
	}

	Regions.start({
		all: DOMAINS, uses: USES, kinds: KINDS, sources: SOURCES, places: Places, figures: Figures, one: 'domain', many: 'domains', first: ['glennie', 'la-ronge'], drawMap, spot,
		rows: ROWS, compared: ROWS, facts: depositsIn,
		about: ({ piece, rocks }) => `${PIECES[piece].name}. ${rocks ?? 'Buried'}`,
	});
	$('events').append(facts(EVENTS.map(({ name, from, to, note }) => [name, `${from.toLocaleString('en-CA')} to ${to.toLocaleString('en-CA')}. ${note}`])));
})();
