// What's Canada's own: where each area is, which ones the chart puts side by side, and the story of each stretch of time. The layers
// themselves are in layers.js, made from the places' own files. Nothing here touches the page.
const Canada = (function () {
	// Where each area's dot goes: degrees west and north. The middle of the area, more or less
	const SPOTS = {
		'british-columbia.sp': [120.8, 56.2], 'british-columbia.fn': [121.2, 58.7], 'british-columbia.hr': [122.6, 59.5], 'british-columbia.pe': [122.6, 56.3], 'british-columbia.pi': [121.8, 55.1], 'british-columbia.nm': [124.6, 58.3], 'british-columbia.li': [124.8, 59.7], 'british-columbia.ev': [114.9, 49.8], 'british-columbia.ge': [124, 49.3], 'british-columbia.bo': [128.8, 57.2], 'british-columbia.sk': [127.4, 54.8],
		'yukon.ep': [137.8, 66.2], 'yukon.pe': [134.8, 66.6], 'yukon.ns': [139.5, 68.6], 'yukon.se': [132.5, 63.2], 'yukon.li': [124.6, 60.4], 'yukon.wt': [135.4, 61.3], 'yukon.wm': [134.6, 65],
		'northwest-territories.md': [134.3, 68.9], 'northwest-territories.pl': [132.6, 67.2], 'northwest-territories.cm': [126.6, 65.4], 'northwest-territories.mm': [126, 62.2], 'northwest-territories.gs': [116.8, 60.9], 'northwest-territories.li': [123.2, 60.9], 'northwest-territories.bi': [122, 72.8], 'northwest-territories.om': [129.2, 64.3], 'northwest-territories.vi': [115.6, 71.4], 'northwest-territories.ea': [110.6, 62.4], 'northwest-territories.yk': [114.2, 62.8],
		'alberta.sw': [113.7, 50.3], 'alberta.se': [111, 50.3], 'alberta.wc': [114, 53], 'alberta.ec': [111, 53], 'alberta.db': [117.3, 54], 'alberta.nw': [117.6, 57], 'alberta.ne': [112, 57], 'alberta.mn': [118.6, 53.2], 'alberta.mc': [116, 51.7], 'alberta.ms': [114.5, 49.4],
		'saskatchewan.sw': [108, 50.3], 'saskatchewan.se': [104, 50.2], 'saskatchewan.wc': [108.3, 53], 'saskatchewan.ec': [104.3, 53], 'saskatchewan.ath': [106.5, 58.3],
		'manitoba.sw': [100.7, 50], 'manitoba.belt': [98.2, 51.4], 'manitoba.ne': [93.6, 57.2],
		'nunavut.sv': [95, 79.3], 'nunavut.el': [84, 77.5], 'nunavut.co': [97, 75.3], 'nunavut.so': [94.5, 73.1], 'nunavut.nb': [82, 73.2], 'nunavut.sb': [72, 65.5], 'nunavut.hb': [83.5, 63.6], 'nunavut.bo': [86, 71.9], 'nunavut.ba': [98.5, 64.4], 'nunavut.ki': [96.3, 61.8], 'nunavut.ku': [115.8, 67.2], 'nunavut.bi': [108.3, 66.8],
		'ontario.wi': [82, 42.7], 'ontario.er': [81, 43.4], 'ontario.bp': [81.2, 44.8], 'ontario.ng': [79.5, 43], 'ontario.to': [79.4, 43.9], 'ontario.ke': [77.6, 44.4], 'ontario.ot': [75.4, 45.2], 'ontario.mr': [81.5, 50.9], 'ontario.hb': [85, 54.4], 'ontario.hu': [82.3, 46.6], 'ontario.tb': [89.1, 48.7],
		'quebec.mo': [73.4, 45.5], 'quebec.qc': [71.9, 46.6], 'quebec.an': [63.2, 49.5], 'quebec.gn': [64.7, 48.8], 'quebec.gs': [65.8, 48.2], 'quebec.lv': [68.5, 48.4], 'quebec.su': [72.5, 45.2], 'quebec.es': [71.3, 45.8], 'quebec.im': [61.8, 47.4], 'quebec.ab': [78.6, 48.3], 'quebec.ch': [74.2, 50], 'quebec.lt': [67.4, 55.4],
		'new-brunswick.mo': [65, 45.9], 'new-brunswick.ea': [64.3, 46.1], 'new-brunswick.ce': [66.4, 46.3], 'new-brunswick.no': [66.6, 47.9], 'new-brunswick.ba': [66, 47.4], 'new-brunswick.sw': [67, 45.2], 'new-brunswick.sj': [65.9, 45.3],
		'nova-scotia.cu': [64.1, 45.7], 'nova-scotia.pi': [62.7, 45.6], 'nova-scotia.an': [61.9, 45.6], 'nova-scotia.wc': [61.3, 46.2], 'nova-scotia.sy': [60.1, 46.2], 'nova-scotia.wi': [63.8, 45.1], 'nova-scotia.va': [65.4, 44.7], 'nova-scotia.so': [64.3, 44.3], 'nova-scotia.of': [60, 43.8],
		'prince-edward-island.ce': [63.3, 46.35], 'prince-edward-island.we': [64.2, 46.75], 'prince-edward-island.ea': [62.3, 46.3],
		'newfoundland-and-labrador.pp': [57.6, 49.9], 'newfoundland-and-labrador.cw': [58.1, 49.3], 'newfoundland-and-labrador.bs': [58.8, 48.3], 'newfoundland-and-labrador.dl': [57.3, 49.2], 'newfoundland-and-labrador.ce': [55.8, 49], 'newfoundland-and-labrador.bo': [54.4, 48], 'newfoundland-and-labrador.av': [53, 47.4], 'newfoundland-and-labrador.gb': [48.7, 46.7], 'newfoundland-and-labrador.la': [58.5, 55.5], 'newfoundland-and-labrador.lw': [66.5, 53.4], 'newfoundland-and-labrador.cl': [60.2, 54.6],
	};
	const SHORT = { 'british-columbia': 'BC', yukon: 'YT', 'northwest-territories': 'NWT', alberta: 'AB', saskatchewan: 'SK', manitoba: 'MB', nunavut: 'NU', ontario: 'ON', quebec: 'QC', 'new-brunswick': 'NB', 'nova-scotia': 'NS', 'prince-edward-island': 'PEI', 'newfoundland-and-labrador': 'NL' };

	// What the chart puts side by side, from west to east: [area, a short name for the top of its column]
	const SIDES = {
		coast: [['british-columbia.ge', 'Georgia Basin'], ['british-columbia.sp', 'Fort St. John'], ['alberta.mc', 'Banff'], ['alberta.wc', 'Edmonton'], ['saskatchewan.se', 'Regina'], ['manitoba.sw', 'Brandon'], ['ontario.wi', 'Sarnia'], ['quebec.mo', 'Montreal'], ['quebec.gn', 'Gaspé'], ['new-brunswick.mo', 'Moncton'], ['nova-scotia.sy', 'Sydney'], ['newfoundland-and-labrador.pp', 'Port au Port'], ['newfoundland-and-labrador.gb', 'Grand Banks']],
		west: [['british-columbia.ge', 'Georgia Basin'], ['british-columbia.bo', 'Bowser Basin'], ['british-columbia.ev', 'Fernie'], ['alberta.mc', 'Banff'], ['british-columbia.sp', 'Fort St. John'], ['alberta.wc', 'Edmonton'], ['alberta.ne', 'Fort McMurray'], ['saskatchewan.sw', 'Swift Current'], ['saskatchewan.se', 'Regina'], ['manitoba.sw', 'Brandon'], ['manitoba.belt', 'Winnipeg']],
		east: [['ontario.wi', 'Sarnia'], ['ontario.ng', 'Niagara'], ['ontario.ot', 'Ottawa'], ['quebec.mo', 'Montreal'], ['quebec.gn', 'Gaspé'], ['new-brunswick.mo', 'Moncton'], ['nova-scotia.va', 'Annapolis'], ['nova-scotia.cu', 'Joggins'], ['prince-edward-island.ce', 'Charlottetown'], ['nova-scotia.sy', 'Sydney'], ['newfoundland-and-labrador.pp', 'Port au Port'], ['newfoundland-and-labrador.av', 'St. John’s'], ['newfoundland-and-labrador.gb', 'Grand Banks']],
		north: [['yukon.wt', 'Whitehorse'], ['yukon.se', 'Selwyn Basin'], ['yukon.ep', 'Eagle Plain'], ['northwest-territories.md', 'Mackenzie Delta'], ['northwest-territories.cm', 'Norman Wells'], ['northwest-territories.gs', 'Hay River'], ['northwest-territories.bi', 'Banks Island'], ['nunavut.sv', 'Sverdrup Basin'], ['nunavut.co', 'Resolute'], ['nunavut.nb', 'North Baffin'], ['nunavut.hb', 'Hudson Bay'], ['ontario.mr', 'Moosonee'], ['newfoundland-and-labrador.la', 'Labrador Shelf']],
		old: [['british-columbia.ev', 'Kimberley'], ['yukon.wm', 'Wernecke'], ['northwest-territories.om', 'Mackenzies'], ['northwest-territories.vi', 'Victoria Island'], ['nunavut.ku', 'Coppermine'], ['northwest-territories.ea', 'East Arm'], ['northwest-territories.yk', 'Yellowknife'], ['saskatchewan.ath', 'Athabasca'], ['nunavut.ba', 'Baker Lake'], ['nunavut.bo', 'Borden Basin'], ['ontario.tb', 'Thunder Bay'], ['ontario.hu', 'Elliot Lake'], ['quebec.ab', 'Abitibi'], ['quebec.lt', 'Labrador Trough'], ['newfoundland-and-labrador.cl', 'Makkovik'], ['newfoundland-and-labrador.av', 'St. John’s']],
	};
	// How much time the chart shows: [youngest, oldest, pixels for a million years]
	const TIMES = { all: [0, 541, 2.1], cenozoic: [0, 66, 13], mesozoic: [66, 251.902, 5.6], paleozoic: [251.902, 541, 4], old: [538.8, 2860, 0.62] };

	// The map's steps, oldest first: [youngest, oldest, its name, what was going on]. Between them they cover all the time there's rock for
	const STEPS = [
		[2500, 4031, 'Archean', 'Most of what’s left from this far back is granite, gneiss and greenstone. The layers that can still be put in order are mostly lava, tuff and the sand and mud between them, as at Yellowknife, Rouyn-Noranda and Rankin Inlet. The small old cratons that would become the Shield were still separate.'],
		[1900, 2500, 'Early Paleoproterozoic', 'Seas spread over the edges of the cratons. The Huronian, north of Lake Huron, records glaciers, and then the first red beds, once there was oxygen in the air. The Labrador Trough and the Coppermine have the edges of old continents.'],
		[1780, 1900, 'The Shield comes together', 'The cratons collided, in a few mountain belts all within about 150 million years. The Trans-Hudson, across Saskatchewan and Manitoba, is the biggest. Iron formation was deposited around the Superior, at Thunder Bay and in the Labrador Trough.'],
		[1600, 1780, 'Late Paleoproterozoic', 'The mountains eroded, and rivers covered the middle of the Shield in sand. What’s left is the Athabasca and Thelon basins, with their uranium, and the Hornby Bay, by the Coppermine.'],
		[1000, 1600, 'Mesoproterozoic', 'Canada was inside a much larger continent. Thick mud and sand filled the basin at Kimberley, with its lead and zinc. The Coppermine’s basalt came up about 1,267 million years ago, and Lake Superior’s about 1,105 million. The Grenville mountains then rose in the southeast.'],
		[720, 1000, 'Tonian', 'A shallow sea lay over the northwest, from the Mackenzie Mountains to Victoria Island. Its limestone, sandstone and gypsum are thick and hardly changed.'],
		[635, 720, 'Cryogenian', 'Snowball Earth: ice reached the sea near the equator, twice. The Rapitan’s diamictite and iron, in the Mackenzie and Wernecke mountains, are from the first of them.'],
		[538.8, 635, 'Ediacaran', 'The first big living things. Mistaken Point, in Newfoundland, has some of the oldest, buried by volcanic ash. The west was a new coast, after the continent rifted.'],
		[497, 538.8, 'Early and Middle Cambrian', 'The sea came in over the edges of the continent. In the Rockies it left the Burgess Shale. Newfoundland’s Avalon, and Saint John, were on another continent’s edge.'],
		[486.85, 497, 'Late Cambrian', 'The sea spread inland, over the Shield’s eroded edge. Its beach sands are the Deadwood under the Prairies and the Potsdam from Kingston to Montreal.'],
		[458.2, 486.85, 'Early and Middle Ordovician', 'Limestone and dolomite covered the east and the west. In the middle of the country, not much is left from this time. In the east, islands and sea floor started to collide with the edge of the continent.'],
		[443.1, 458.2, 'Late Ordovician', 'The deepest flood of all. Nearly the whole country was under a warm, shallow sea, even most of the Shield. It left Winnipeg’s Tyndall Stone. In the east, new mountains filled a deep trough with mud, from Ottawa to Quebec City.'],
		[419.62, 443.1, 'Silurian', 'Reefs and dolomite, with the Niagara Escarpment at the front. The Michigan Basin dried out, and left the salt under Sarnia, Windsor and Goderich. Anticosti has the best record of the change from the Ordovician.'],
		[393.47, 419.62, 'Early Devonian', 'The sea drew back from most of the middle of the country, and much of what was there eroded. Gaspé, northern New Brunswick and the Arctic islands have thick rock from now. The Acadian mountains were rising in the east.'],
		[382.31, 393.47, 'Middle Devonian', 'The sea came back into the west, and dried up behind a barrier of reefs. That left Saskatchewan’s potash. The reefs hold Pine Point’s lead and zinc and Rainbow Lake’s oil. Southwestern Ontario’s first oil is from limestone of this age.'],
		[358.86, 382.31, 'Late Devonian', 'Reefs grew all over Alberta: the Leduc, the Swan Hills and the Nisku. Farther north, they’re at Norman Wells. Rivers off new Arctic mountains buried the northern ones. At the end, black mud spread over the west: the Bakken and the Exshaw.'],
		[323.4, 358.86, 'Early Carboniferous', 'Much of the limestone in Banff’s cliffs is from this sea, and so is the oil rock of southeastern Saskatchewan. In the east, basins sank between the mountains. They filled with lake mud and river sand, and then the Windsor’s salt and gypsum.'],
		[298.9, 323.4, 'Late Carboniferous', 'Coal swamps in the Maritimes: Sydney, Springhill, Joggins and Minto. Joggins has some of the oldest reptiles known. The Prairies were above the sea, and nothing’s left from now over most of them.'],
		[251.902, 298.9, 'Permian', 'All the continents were in one, Pangea. Red sand from rivers and dunes became Prince Edward Island. The Sverdrup Basin, in the Arctic, was filling. The west coast’s islands were still far out to sea.'],
		[201.4, 251.902, 'Triassic', 'The Montney’s silt came off the continent’s west edge. Vancouver Island’s thick basalt erupted out in the ocean. As Pangea started to rift, red beds and salt filled the cracks in the east, around the Bay of Fundy and offshore.'],
		[143.1, 201.4, 'Jurassic', 'The Atlantic opened. In the west, islands and sea floor collided with the continent, and the Rockies began to rise. The first coal swamps of the Elk Valley were at the end of this.'],
		[100.5, 143.1, 'Early Cretaceous', 'Rivers and shores spread sand over the eroded west: the oil sands, Lloydminster and Cardium country’s Viking. Off Newfoundland, the Hibernia’s sand is the same age. The Elk Valley and Skeena have coal.'],
		[66, 100.5, 'Late Cretaceous', 'A sea ran from the Arctic to the Gulf of Mexico, and left thick shale from Manitoba to the Rockies. As it drew back, dinosaurs lived along its shore, in Alberta and Saskatchewan. Vancouver Island’s coal is from the other coast.'],
		[2.58, 66, 'Paleogene and Neogene', 'The Rockies were finished, and rivers spread gravel and coal over the Prairies. Most of it has since eroded. Thick deltas built out at the mouth of the Mackenzie. Forests grew on Axel Heiberg and Ellesmere.'],
		[0, 2.58, 'Quaternary', 'Ice sheets covered nearly all of the country, again and again. Most of what’s at the surface is what the last one left, about 25,000 to 7,000 years ago. Parts of Yukon were never under ice.'],
	];
	// The stretches the chart marks down its side before the Cambrian: [name, oldest, youngest, colour]. The rest are in times.js
	const ERAS = [['Neoproterozoic', 1000, 538.8, '#feb342'], ['Mesoproterozoic', 1600, 1000, '#fdb462'], ['Paleoproterozoic', 2500, 1600, '#f8769a'], ['Archean', 4031, 2500, '#f0509b']];

	// ── What's left from a stretch of time ───────
	const { UNITS, COLUMNS, BESIDE } = Layers, shared = (a, b, c, d) => Math.min(b, d) - Math.max(a, c);
	// A layer counts if a good part of the time it could be from is in the stretch, so one that only touches its edge doesn't
	const isFrom = ([, , , , , oldest, youngest], [, top, bottom], [young, old]) => { const [from, to] = oldest === null || youngest === null ? [top, bottom] : [youngest, oldest]; return shared(from, to, young, old) > 0.15 * Math.min(old - young, to - from); };
	const left = (area, step) => { const units = UNITS[area.split('.')[0]]; return COLUMNS[area].filter(block => isFrom(units[block[0]], block, step)); };
	// The same, by ID, with its lateral equivalents: Alberta's Leduc reefs pass sideways into the Ireton, so they aren't in the column itself
	const allLeft = (area, step) => { const units = UNITS[area.split('.')[0]]; return [...left(area, step).map(([id]) => id), ...(BESIDE[area] ?? []).filter(id => units[id][5] !== null && units[id][6] !== null && isFrom(units[id], [], step))]; };
	// The kind of rock there's most of then, by time, or null if there's none
	function rockIn(area, step) {
		const sums = {}, units = UNITS[area.split('.')[0]];
		for (const block of left(area, step)) { const rock = units[block[0]][2]; sums[rock] = (sums[rock] ?? 0) + Math.max(0.01, shared(block[1], block[2], step[0], step[1])); }
		return Object.entries(sums).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
	}
	const stepAt = age => { const found = STEPS.findIndex(([young, old]) => age >= young && age <= old); return found < 0 ? null : found; };

	// ── The same layer from place to place ───────
	// Follows it over one border at a time, and takes what it finds first in each place. [[place, [id, …], how many borders away], …], west to east
	function across(place, id) {
		const seen = new Map([[place, [[id], 0]]]), order = Object.keys(Layers.PLACES);
		for (const [from, [ids, far]] of seen) for (const { folder, units } of Borders.across(from, ids[0])) if (!seen.has(folder)) seen.set(folder, [units.map(([layer]) => layer), far + 1]);
		return [...seen].map(([where, [ids, far]]) => [where, ids, far]).sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
	}

	// ── Finding one, by any of its names ─────────
	const ALL = Object.fromEntries(Object.entries(UNITS).flatMap(([place, units]) => Object.entries(units).map(([id, [name, rank, rock, made, age, , , areas, also, , short, uses]]) => [`${place}/${id}`, { id: `${place}/${id}`, place, name, rank, rock, made, age, areas, also: also ? also.split('|') : [], short, uses }])));
	const { search, find } = Ground.finder(ALL, { names: ({ name, short, also }) => [name, short, ...also].filter(Boolean), inner: () => [], said: ({ made, uses, place }) => [made, uses.replace(/\|/g, ' '), Layers.PLACES[place]] });
	return { SPOTS, SHORT, SIDES, TIMES, STEPS, ERAS, ALL, left, allLeft, rockIn, stepAt, across, search, find };
})();
