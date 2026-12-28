// The page: the chart, the map through time, looking a layer up, and its pop-up. What it knows is in canada.js and layers.js.
(function () {
	const $ = id => document.getElementById(id);
	const el = (tag, props = {}, ...inside) => { const made = Object.assign(document.createElement(tag), props); made.append(...inside.filter(part => part !== null && part !== undefined)); return made; };
	const picked = name => document.querySelector(`input[name="${name}"]:checked`)?.value;
	const say = text => { $('status').textContent = text; };
	const { PLACES, UNITS, AREAS } = Layers, { STEPS, ALL } = Canada, isIn = (list, id) => Object.hasOwn(list, id);
	const placeOf = area => area.split('.')[0], home = (place, more = '') => `/geology/stratigraphy/${place}/${more}`;
	const words = list => list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`;

	// ── Kept for this browser tab, so a refresh doesn't lose it ──
	const STORAGE_KEY = 'stratigraphy-canada', START = { find: '', where: '', step: STEPS.findIndex(([, , name]) => name === 'Late Ordovician'), area: null };
	let data = { ...START };
	try { data = { ...START, ...JSON.parse(sessionStorage.getItem(STORAGE_KEY)) }; } catch (e) {}
	const keep = () => { try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {} };

	// ── Tabs ─────────────────────────────────────
	const roomIn = id => Math.floor($(id).clientWidth);
	function draw() { if (picked('view') === 'chart') drawChart(); if (picked('view') === 'time') drawTime(); }
	function showView() { for (const view of ['chart', 'time', 'look']) $(`view-${view}`).hidden = view !== picked('view'); say(''); draw(); }
	function goTo(name, value) { const input = document.querySelector(`input[name="${name}"][value="${value}"]`); input.checked = true; input.dispatchEvent(new Event('change', { bubbles: true })); }
	for (const input of document.querySelectorAll('input[name="view"]')) input.addEventListener('change', showView);
	let lastRoom = 0;  // drawings are made at the size there is, so they're made again when it changes
	new ResizeObserver(() => { const room = document.querySelector('main').clientWidth; if (room !== lastRoom) { lastRoom = room; requestAnimationFrame(draw); } }).observe(document.querySelector('main'));
	// Opens what's tapped, or picked with Enter or the space bar
	function opens(id, find, action) {
		const act = e => { const found = find(e); if (found) action(found); return found; };
		$(id).addEventListener('click', act);
		$(id).addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && act(e)) e.preventDefault(); });
	}

	// ── Chart ────────────────────────────────────
	let chart = null;
	function drawChart() {
		const side = picked('side');
		$('times').hidden = side === 'old';
		chart = Figures.chart({ side, time: picked('time'), wide: roomIn('chart-part') });
		const box = $('chart');
		box.style.setProperty('--axis', `${chart.AXIS}px`);
		box.style.setProperty('--each', `${chart.each}px`);
		$('chart-heads').replaceChildren(...chart.heads.map(({ area, name, place, full }) => el('a', { href: home(placeOf(area), `?area=${area.split('.')[1]}`), title: full }, el('span', { textContent: place }), el('b', { textContent: name }))));
		$('chart-axis').innerHTML = chart.axis;
		$('chart-body').innerHTML = chart.body;
		$('chart-key').innerHTML = Figures.key(chart.kinds, roomIn('chart-part'));
	}
	for (const input of document.querySelectorAll('input[name="side"], input[name="time"]')) input.addEventListener('change', () => { drawChart(); $('chart').scrollTo(0, 0); });
	opens('chart-body', e => e.target.closest('[data-unit]')?.dataset.unit, openUnit);
	for (const one of document.querySelectorAll('[data-kind]')) one.addEventListener('click', async () => {
		const side = picked('side');
		$('sheet').innerHTML = chart.sheet();
		try { await Pictures.save($('sheet').firstElementChild, `canada-stratigraphy-${side}${side === 'old' ? '' : `-${picked('time')}`}`, one.dataset.kind); } catch (e) { say('Couldn\u2019t make the picture here. Save as SVG works too.'); }
		$('sheet').replaceChildren();
	});

	// ── Through time ─────────────────────────────
	const button = (text, action, props = {}) => { const made = el('button', { type: 'button', textContent: text, ...props }); made.addEventListener('click', action); return made; };
	const chips = (place, ids) => el('div', { className: 'steps' }, ...ids.map(id => button(UNITS[place][id][0], () => openUnit(`${place}/${id}`))));
	const years = age => age >= 1000 ? Math.round(age).toLocaleString('en-CA') : String(Number(age.toFixed(age < 10 ? 2 : 0)));
	function drawTime() {
		const step = STEPS[data.step], [young, old, name, story] = step, view = picked('map');
		$('step').value = data.step;
		$('step').setAttribute('aria-valuetext', name);
		$('older').disabled = data.step === 0;
		$('younger').disabled = data.step === STEPS.length - 1;
		$('step-name').textContent = name;
		$('step-years').textContent = young ? `${years(old)} to ${years(young)} million years ago` : `The last ${years(old)} million years`;
		$('step-story').textContent = story;
		const { drawn, kinds } = Figures.map({ view, wide: roomIn('map'), step, picked: data.area });
		$('map').innerHTML = drawn;
		$('map-key').innerHTML = Figures.key(kinds, roomIn('map'));
		drawArea(step);
		// Every layer left from then, by place
		const all = Object.keys(PLACES).map(place => [place, [...new Set(Object.keys(AREAS).filter(area => placeOf(area) === place).flatMap(area => Canada.allLeft(area, step)))]]);
		$('left').replaceChildren(...all.filter(([, ids]) => ids.length).map(([place, ids]) => el('details', {}, el('summary', {}, el('b', { textContent: PLACES[place] }), ` ${ids.length} ${ids.length === 1 ? 'layer' : 'layers'}`), chips(place, ids))));
		const none = all.filter(([, ids]) => !ids.length).map(([place]) => PLACES[place]);
		$('none').textContent = none.length ? `None in ${words(none)}.` : '';
	}
	function drawArea(step) {
		const area = data.area;
		if (!area) { $('here').replaceChildren(el('p', { className: 'muted', textContent: 'Tap a dot to see what\u2019s left there.' })); return; }
		const place = placeOf(area), found = Canada.allLeft(area, step);
		$('here').replaceChildren(el('h3', { textContent: `${AREAS[area][0]}, ${PLACES[place]}` }), el('p', { className: 'muted', textContent: AREAS[area][1] }), found.length ? chips(place, found) : el('p', { textContent: 'Nothing\u2019s left from then. It was eroded, or never deposited.' }), el('p', {}, el('a', { href: home(place, `?area=${area.split('.')[1]}`), textContent: 'See its whole column' })));
	}
	const move = to => { data.step = Math.min(STEPS.length - 1, Math.max(0, to)); keep(); drawTime(); };
	$('step').max = STEPS.length - 1;
	$('step').addEventListener('input', () => move(Number($('step').value)));
	$('older').addEventListener('click', () => move(data.step - 1));
	$('younger').addEventListener('click', () => move(data.step + 1));
	for (const input of document.querySelectorAll('input[name="map"]')) input.addEventListener('change', drawTime);
	// Dots are small on a phone, so a tap picks the nearest one
	const nearest = e => {
		if (e.type === 'keydown') return e.target.dataset?.area;
		const all = [...$('map').querySelectorAll('.dot')].map(dot => { const { left, top, width, height } = dot.getBoundingClientRect(); return [Math.hypot(left + width / 2 - e.clientX, top + height / 2 - e.clientY), dot.dataset.area]; }).sort((a, b) => a[0] - b[0])[0];
		return all && all[0] < 26 ? all[1] : null;
	};
	opens('map', nearest, area => { data.area = area; keep(); drawTime(); $('map').querySelector('.is-picked')?.focus({ preventScroll: true }); });

	// ── Look up ──────────────────────────────────
	const MOST = 60;
	$('where').append(...Object.entries(PLACES).map(([place, name]) => el('option', { value: place, textContent: name })));
	function lookUp() {
		Object.assign(data, { find: $('find').value, where: $('where').value });
		keep();
		const found = data.find.trim() || data.where ? Canada.search(data.find).filter(({ place }) => !data.where || place === data.where) : [];
		$('found-note').textContent = found.length > MOST ? `The first ${MOST} of ${found.length.toLocaleString('en-CA')} layers` : found.length ? `${found.length} ${found.length === 1 ? 'layer' : 'layers'}` : data.find.trim() ? 'Nothing by that name. Try a shorter piece of it.' : `${Object.keys(ALL).length.toLocaleString('en-CA')} layers, from all 13 provinces and territories.`;
		$('found').replaceChildren(...found.slice(0, MOST).map(({ id, name, rock, made, place }) => {
			const row = el('button', { type: 'button', className: 'found-unit' });
			row.innerHTML = Draw.svg(52, 34, Rocks.NAMES[rock], Rocks.slab(0.5, 0.5, 51, 33, rock));
			row.append(el('span', {}, el('b', { textContent: name }), el('span', { className: 'muted', textContent: `${PLACES[place]}. ${made}` })));
			row.addEventListener('click', () => openUnit(id));
			return row;
		}));
	}
	$('find').value = data.find;
	$('where').value = data.where;
	$('find').addEventListener('input', lookUp);
	$('where').addEventListener('input', lookUp);
	lookUp();

	// ── One layer ────────────────────────────────
	const RANKS = { group: 'Group', formation: 'Formation', member: 'Member or beds', marker: 'Marker' };
	const titled = name => !name.includes(' ') && (/\d/.test(name) || name.length < 3 || !/[aeiou]/.test(name)) ? name.toUpperCase() : name.replace(/(^|[ -])([a-z])/g, (_, before, letter) => before + letter.toUpperCase());
	function openUnit(key) {
		const { place, name, rank, rock, made, age, areas, also, uses } = ALL[key], id = key.split('/')[1], [, , , , , oldest, youngest, , , note] = UNITS[place][id], body = $('unit-body'), same = Canada.across(place, id), isDated = Object.values(Times.TIMES).some(([stage]) => age.startsWith(stage));
		const facts = [['Where', `${PLACES[place]}: ${words(areas.split(' ').filter(Boolean).map(area => AREAS[`${place}.${area}`]?.[0]).filter(Boolean))}`.replace(/: $/, '')], ['Rank', RANKS[rank]], ['Lithology', made], ['Age', isDated ? `${age}. Somewhere between ${oldest} and ${youngest} million years ago` : age], uses && ['Known for', words(uses.split('|').map((use, i) => i ? use.toLowerCase() : use))], also.length && ['Also called', also.map(titled).join(', ')]].filter(Boolean);
		$('unit-name').textContent = name;
		body.replaceChildren(
			Object.assign(el('div', { className: 'rock-strip' }), { innerHTML: Draw.svg(560, 34, Rocks.NAMES[rock], Rocks.slab(0.5, 0.5, 559, 33, rock)) }),
			el('p', { textContent: note }),
			el('dl', { className: 'facts' }, ...facts.map(([term, value]) => el('div', {}, el('dt', { textContent: term }), el('dd', { textContent: value })))),
			el('p', {}, el('a', { href: home(place, `?unit=${id}`), textContent: `Open it in ${PLACES[place]}` }), ', for what\u2019s above and below it'),
			...(same.length > 1 ? [
				el('h3', { textContent: 'About the same layer, west to east' }),
				el('dl', { className: 'facts same' }, ...same.map(([where, ids, far]) => el('div', {}, el('dt', { textContent: PLACES[where] }), el('dd', {}, ...(far ? ids.map(layer => button(UNITS[where][layer][0], () => openUnit(`${where}/${layer}`), { className: 'link' })) : [el('b', { textContent: name })]))))),
				...(same.some(([, , far]) => far > 1) ? [el('p', { className: 'muted', textContent: 'It\u2019s matched one border at a time, so the farther away, the looser the match.' })] : []),
			] : []),
		);
		if (!$('unit').open) $('unit').showModal();
		$('unit-name').focus();
		body.scrollTop = 0;
	}

	// ── Links straight to something ──────────────
	const asked = new URLSearchParams(location.search), wanted = asked.get('unit'), age = asked.get('at');
	if (isIn(Canada.SIDES, asked.get('chart') ?? '')) { goTo('side', asked.get('chart')); goTo('view', 'chart'); }
	if (age && Canada.stepAt(Number(age)) !== null) { data.step = Canada.stepAt(Number(age)); goTo('view', 'time'); }
	showView();
	if (wanted) { const key = isIn(ALL, wanted) ? wanted : Canada.find(wanted.replace(/-/g, ' ')); if (key) openUnit(key); else { $('find').value = wanted; goTo('view', 'look'); lookUp(); } }
})();
