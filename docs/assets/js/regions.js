// The page for a map of regions: its tabs, the pop-up, Compare, Look up, and links straight to something. Shared by Domains and Provinces.
// Each one's own app.js says what's different, and calls Regions.start with:
//   all       { id: region }, each with id, name, note, colour, piece, ages, uses, from and sure
//   uses, kinds, sources      what they can be known for, the kinds of bar in the timeline, and the references
//   places    { search, find, at, beside }, and figures { timeline, little }
//   one, many what one is called, and several. one is also the name of the link: ?domain=
//   first     the two that Compare starts with
//   rows      what's said about each, in order: [heading, region => words or an element]. Anything empty is left out
//   compared  the same for Compare, between Summary and Confidence
//   drawMap   draws the map
//   more      region => what the pop-up shows after that. Optional
//   facts     region => more rows for the pop-up, before Confidence. Optional
//   spot      (spot, here) => what Look up says about a latitude and longitude
//   about     region => the line under its name in Look up
const Regions = (function () {
	const $ = id => document.getElementById(id);
	const el = (tag, props = {}, ...inside) => { const made = Object.assign(document.createElement(tag), props); made.append(...inside.filter(part => part !== null && part !== undefined)); return made; };
	const button = (text, action, props = {}) => { const made = el('button', { type: 'button', textContent: text, ...props }); made.addEventListener('click', action); return made; };
	const picked = name => document.querySelector(`input[name="${name}"]:checked`)?.value;
	const words = list => list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`;
	const swatch = kind => el('span', { className: `swatch swatch-${kind}` });
	const roomIn = id => Math.floor($(id).clientWidth);
	const facts = rows => el('dl', { className: 'facts' }, ...rows.filter(Boolean).map(([name, ...value]) => el('div', {}, el('dt', { textContent: name }), el('dd', {}, ...value))));
	const years = age => Number(age).toLocaleString('en-CA');
	const agesOf = ({ ages }) => ages.length ? el('span', {}, ...ages.flatMap(([from, to, , what], i) => [i ? el('br') : null, `${what}: ${years(from)} to ${to ? years(to) : 'today'}`])) : '';
	const steps = parts => el('div', { className: 'steps' }, ...parts);

	const VIEWS = ['map', 'compare', 'timeline', 'look'];
	let tool;
	const landed = (made, id) => { made.style.setProperty('--land', tool.all[id].colour); return made; };
	const chips = ids => steps(ids.map(id => landed(button(tool.all[id].name, () => open(id), { className: 'region-chip' }), id)));

	// ── Tabs ─────────────────────────────────────
	function draw() {
		if (picked('view') === 'map') tool.drawMap();
		if (picked('view') === 'timeline') $('timeline').innerHTML = tool.figures.timeline(roomIn('timeline'));
	}
	function showView() { for (const view of VIEWS) $(`view-${view}`).hidden = view !== picked('view'); draw(); }
	function goTo(view) { document.querySelector(`input[name="view"][value="${view}"]`).checked = true; showView(); }

	// ── One region ───────────────────────────────
	const sayRows = (rows, region) => rows.map(([name, value]) => { const said = value(region); return said && [name, said]; });
	function open(id) {
		const region = tool.all[id], next = tool.places.beside(id);
		$('region-name').textContent = region.name;
		$('region-body').replaceChildren(
			el('div', { className: 'top-part' }, el('p', { textContent: region.note }), el('div', { innerHTML: tool.figures.little(id) })),
			facts([...sayRows(tool.rows, region), ...(tool.facts?.(region) ?? []), ['Confidence', region.sure]]),
			...(tool.more?.(region) ?? []),
			...(next.length ? [el('h3', { textContent: `Adjacent ${tool.many}` }), chips(next)] : []),
			el('div', { className: 'row' }, button('Compare it', () => { $('region').close(); $('first').value = id; if ($('second').value === id) $('second').value = next[0]; compare(); goTo('compare'); scrollTo(0, 0); })),
			el('h3', { textContent: 'References' }),
			el('ul', { className: 'source-list' }, ...region.from.map(source => { const [name, href] = tool.sources[source]; return el('li', {}, el('a', { href, target: '_blank', rel: 'noopener', textContent: name })); })),
		);
		if (!$('region').open) $('region').showModal();
		$('region-name').focus();
		$('region-body').scrollTop = 0;
	}

	// ── Compare ──────────────────────────────────
	function compare() {
		const pair = [$('first').value, $('second').value].map(id => tool.all[id]), rows = [['Summary', ({ note }) => note], ...tool.compared, ['Confidence', ({ sure }) => sure]];
		$('compare-table').replaceChildren(el('table', {}, el('thead', {}, el('tr', {}, ...pair.map(({ id, name }) => el('th', { scope: 'col' }, button(name, () => open(id), { className: 'link' }))))), el('tbody', {}, ...rows.map(([name, value]) => [name, pair.map(value)]).filter(([, both]) => both.some(Boolean)).flatMap(([name, both]) => [el('tr', {}, el('th', { className: 'row-title', colSpan: 2, scope: 'rowgroup', textContent: name })), el('tr', {}, ...both.map(one => el('td', {}, one || 'Not given here')))]))));
	}

	// ── Look up ──────────────────────────────────
	let lastUse = '';
	function lookUp() {
		const typed = $('find').value, spot = Ground.readSpot(typed);
		lastUse = picked('use') ?? '';
		$('spot').hidden = !spot;
		$('by-name').hidden = Boolean(spot);
		if (spot) return $('spot').replaceChildren(...tool.spot(spot, tool.places.at(spot)).filter(Boolean));
		const found = tool.places.search(typed).filter(({ uses }) => !lastUse || uses.includes(lastUse));
		$('found-note').textContent = found.length ? `${found.length} ${found.length === 1 ? tool.one : tool.many}` : 'Nothing by that name here. Try a shorter piece of it.';
		$('found').replaceChildren(...found.map(region => landed(button('', () => open(region.id), { className: 'found-region' }), region.id)).map((made, i) => { made.append(el('span', { className: 'swatch' }), el('span', {}, el('b', { textContent: found[i].name }), el('span', { className: 'muted', textContent: tool.about(found[i]) }))); return made; }));
	}

	function start(given) {
		tool = given;
		for (const input of document.querySelectorAll('input[name="view"]')) input.addEventListener('change', showView);
		let lastRoom = 0;  // drawings are made at the size there is, so they're made again when it changes
		new ResizeObserver(() => { const room = document.querySelector('main').clientWidth; if (room !== lastRoom) { lastRoom = room; requestAnimationFrame(draw); } }).observe(document.querySelector('main'));
		for (const id of ['map', 'timeline']) {
			const openAt = e => { const found = e.target.closest('[data-region]'); if (found) open(found.dataset.region); return found; };
			$(id).addEventListener('click', openAt);
			$(id).addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && openAt(e)) e.preventDefault(); });
		}
		const inOrder = Object.values(tool.all).sort((a, b) => a.name.localeCompare(b.name));
		['first', 'second'].forEach((id, i) => { $(id).append(...inOrder.map(({ id, name }) => el('option', { value: id, textContent: name }))); $(id).value = tool.first[i]; $(id).addEventListener('change', compare); });
		$('timeline-key').append(...Object.entries(tool.kinds).map(([kind, name]) => el('li', {}, swatch(kind), name)));
		$('uses').append(...Object.entries(tool.uses).map(([use, name]) => el('label', {}, el('input', { type: 'radio', name: 'use', value: use }), el('span', { textContent: name }))));
		$('find').addEventListener('input', lookUp);
		$('uses').addEventListener('change', lookUp);
		$('uses').addEventListener('click', () => setTimeout(() => { if ((picked('use') ?? '') !== lastUse) lookUp(); }));  // un-picked
		compare();
		lookUp();
		showView();
		// Links straight to something: ?domain=la-ronge, by any of its names, or ?at=57.5,-105.4
		const asked = new URLSearchParams(location.search), wanted = asked.get(tool.one), id = wanted && tool.places.find(wanted), typed = asked.get('at') ?? (id ? null : wanted);
		if (id) open(id);
		if (typed) { $('find').value = typed; goTo('look'); lookUp(); }
	}
	return { start, open, chips, $, el, button, picked, words, swatch, roomIn, facts, years, agesOf };
})();
