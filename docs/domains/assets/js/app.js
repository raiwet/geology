// The page. What each domain is lives in domains.js, where it is in shapes.js, finding things in places.js, and the drawings in figures.js
(function () {
	const $ = id => document.getElementById(id);
	const el = (tag, props = {}, ...inside) => { const made = Object.assign(document.createElement(tag), props); made.append(...inside.filter(part => part !== null && part !== undefined)); return made; };
	const { DOMAINS, PIECES, USES, COVERS, KINDS, EVENTS, SOURCES } = Domains;
	const picked = name => document.querySelector(`input[name="${name}"]:checked`)?.value;
	const words = list => list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`;
	const button = (text, action, props = {}) => { const made = el('button', { type: 'button', textContent: text, ...props }); made.addEventListener('click', action); return made; };
	const landed = (made, id) => { made.style.setProperty('--land', DOMAINS[id].colour); return made; };
	const chips = ids => el('div', { className: 'steps' }, ...ids.map(id => landed(button(DOMAINS[id].name, () => openDomain(id), { className: 'domain-chip' }), id)));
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
		const open = e => { const found = e.target.closest('[data-domain]'); if (found) openDomain(found.dataset.domain); return found; };
		$(id).addEventListener('click', open);
		$(id).addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && open(e)) e.preventDefault(); });
	}

	// ── Map ──────────────────────────────────────
	function drawMap() {
		const view = picked('extent'), hasFinds = $('show-finds').checked, isShield = view === 'shield';
		$('map').innerHTML = Figures.map({ view, wide: Math.min(roomIn('map'), isShield ? 760 : 620), hasFinds });
		$('map-key').replaceChildren(...Object.entries(PIECES).filter(([id]) => !isShield || id !== 'other').map(([, { name, shades }]) => { const one = el('span', { className: 'swatch' }); one.style.background = shades[1]; return el('li', {}, one, name); }), ...Object.entries(COVERS).filter(([cover]) => cover === 'athabasca' || !isShield && cover === 'buried').map(([cover, name]) => el('li', {}, swatch(cover), name)));
		$('finds-list').hidden = !hasFinds;
		$('pieces').replaceChildren(...Object.entries(PIECES).flatMap(([piece, { name, note }]) => { const ids = Object.keys(DOMAINS).filter(id => DOMAINS[id].piece === piece && (!isShield || !Places.isBuried(id))); return ids.length ? [el('h2', { textContent: name }), el('p', { className: 'muted', textContent: note }), chips(ids)] : []; }));
	}
	$('finds-list').append(...Places.finds.map(({ name, use, id, deposit }) => el('li', {}, el('a', { href: `/guides/deposit/?deposit=${deposit}`, textContent: name }), `: ${USES[use].toLowerCase()}, in the `, button(DOMAINS[id].name, () => openDomain(id), { className: 'link' }))));
	for (const input of document.querySelectorAll('input[name="extent"], #show-finds')) input.addEventListener('change', drawMap);

	// ── One domain ───────────────────────────────
	const facts = rows => el('dl', { className: 'facts' }, ...rows.filter(Boolean).map(([name, ...value]) => el('div', {}, el('dt', { textContent: name }), el('dd', {}, ...value))));
	const round = km2 => Number(km2.toPrecision(2)).toLocaleString('en-CA');
	const whereIs = id => Places.covers(id).map(([cover, km2]) => `${COVERS[cover]}: about ${round(km2)} km²`).join('. ');
	const when = ([from, to, , what]) => `${what}: ${from.toLocaleString('en-CA')} to ${to.toLocaleString('en-CA')}`;
	const agesOf = domain => domain.ages.length ? el('span', {}, ...domain.ages.flatMap((age, i) => [i ? el('br') : null, when(age)])) : 'Not given here';
	const findNames = id => Places.findsIn(id).map(({ name }) => name).join(', ');
	function openDomain(id) {
		const domain = DOMAINS[id], finds = Places.findsIn(id), next = Places.beside(id), little = el('div', { innerHTML: Figures.little(id) });
		$('domain-name').textContent = domain.name;
		$('domain-body').replaceChildren(
			el('div', { className: 'top-part' }, el('p', { textContent: domain.note }), little),
			facts([
				['Part of', PIECES[domain.piece].name],
				['Where', whereIs(id)],
				domain.rocks && ['Rocks', domain.rocks],
				domain.grade && ['Metamorphism', domain.grade],
				(domain.ages.length || !domain.isShort) && ['Ages, in millions of years', agesOf(domain)],
				domain.edges && ['Edges', domain.edges],
				domain.formed && ['How it formed', domain.formed],
				domain.uses.length && ['Known for', words(domain.uses.map((use, i) => i ? USES[use].toLowerCase() : USES[use]))],
				finds.length && ['On the map', ...finds.flatMap(({ name, deposit }, i) => [i ? ', ' : null, el('a', { href: `/guides/deposit/?deposit=${deposit}`, textContent: name })])],
				domain.also.length && ['Other names in it', domain.also.join(', ')],
				domain.next.length && ['Carries on into', words(domain.next).replace(/^the /, 'The ')],
				['How sure', domain.sure],
			]),
			...(next.length ? [el('h3', { textContent: 'Beside it' }), chips(next)] : []),
			el('div', { className: 'row' }, button('Compare it', () => { $('domain').close(); $('first').value = id; if ($('second').value === id) $('second').value = next[0]; compare(); goTo('compare'); scrollTo(0, 0); })),
			el('h3', { textContent: 'Where this comes from' }),
			el('ul', { className: 'source-list' }, ...domain.from.map(source => el('li', {}, el('a', { href: SOURCES[source][1], target: '_blank', rel: 'noopener', textContent: SOURCES[source][0] })))),
		);
		if (!$('domain').open) $('domain').showModal();
		$('domain-name').focus();
		$('domain-body').scrollTop = 0;
	}

	// ── Compare ──────────────────────────────────
	const inOrder = Object.values(DOMAINS).sort((a, b) => a.name.localeCompare(b.name));
	for (const id of ['first', 'second']) { $(id).append(...inOrder.map(({ id, name }) => el('option', { value: id, textContent: name }))); $(id).addEventListener('change', compare); }
	$('first').value = 'glennie';
	$('second').value = 'la-ronge';
	function compare() {
		const pair = [$('first').value, $('second').value].map(id => DOMAINS[id]);
		const rows = [['Part of', ({ piece }) => PIECES[piece].name], ['Where', ({ id }) => whereIs(id)], ['Rocks', ({ rocks }) => rocks], ['Metamorphism', ({ grade }) => grade], ['Ages, in millions of years', agesOf], ['Edges', ({ edges }) => edges], ['How it formed', ({ formed, note }) => formed ?? note], ['Known for', ({ uses }) => uses.length ? words(uses.map((use, i) => i ? USES[use].toLowerCase() : USES[use])) : 'Nothing listed here'], ['On the map', ({ id }) => findNames(id)], ['How sure', ({ sure }) => sure]];
		$('compare-table').replaceChildren(el('table', {}, el('thead', {}, el('tr', {}, ...pair.map(({ id, name }) => el('th', { scope: 'col' }, button(name, () => openDomain(id), { className: 'link' }))))), el('tbody', {}, ...rows.map(([name, value]) => [name, pair.map(value)]).filter(([, both]) => both.some(Boolean)).flatMap(([name, both]) => [el('tr', {}, el('th', { className: 'row-title', colSpan: 2, scope: 'rowgroup', textContent: name })), el('tr', {}, ...both.map(one => el('td', {}, one || 'Not given here')))]))));
	}

	// ── Timeline ─────────────────────────────────
	$('timeline-key').append(...Object.entries(KINDS).map(([kind, name]) => el('li', {}, swatch(kind), name)));
	$('events').append(facts(EVENTS.map(({ name, from, to, note }) => [name, `${from.toLocaleString('en-CA')} to ${to.toLocaleString('en-CA')}. ${note}`])));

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
			$('spot').replaceChildren(el('p', { className: 'muted', textContent: place }), ...(here ? [el('h2', { textContent: DOMAINS[here.id].name }), el('p', { textContent: `${COVERS[here.cover]}. Part of the ${PIECES[DOMAINS[here.id].piece].name.replace(/^Other/, 'other')}.` }), here.near.length ? el('p', { textContent: `It’s within about 5 km of the ${words(here.near.map(id => DOMAINS[id].name))}, so check a detailed map.` }) : null, el('div', { className: 'row' }, button('Read about it', () => openDomain(here.id), { className: 'main' }))].filter(Boolean) : [el('p', { textContent: 'That’s outside Saskatchewan, the only place here so far.' })]));
			return;
		}
		const found = Places.search(typed).filter(({ uses }) => !lastUse || uses.includes(lastUse));
		$('found-note').textContent = found.length ? `${found.length} ${found.length === 1 ? 'domain' : 'domains'}` : 'Nothing by that name here. Try a shorter piece of it.';
		$('found').replaceChildren(...found.map(domain => landed(el('button', { type: 'button', className: 'found-domain', onclick: () => openDomain(domain.id) }, el('span', { className: 'swatch' }), el('span', {}, el('b', { textContent: domain.name }), el('span', { className: 'muted', textContent: `${PIECES[domain.piece].name}. ${domain.rocks ?? 'Buried'}` }))), domain.id)));
	}
	$('find').addEventListener('input', lookUp);
	$('uses').addEventListener('change', lookUp);
	$('uses').addEventListener('click', () => setTimeout(() => { if ((picked('use') ?? '') !== lastUse) lookUp(); }));  // un-picked

	// ── Links straight to something ──────────────
	compare();
	lookUp();
	const asked = new URLSearchParams(location.search), wanted = asked.get('domain'), spot = asked.get('at');
	showView();
	if (wanted) { const id = Places.find(wanted); if (id) openDomain(id); else { $('find').value = wanted; goTo('look'); lookUp(); } }
	if (spot) { $('find').value = spot; goTo('look'); lookUp(); }
})();
