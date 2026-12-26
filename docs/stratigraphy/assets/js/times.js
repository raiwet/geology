// Times in the ICS's chart, version 2026/06, for every place. Nothing here touches the page.
//   TIMES    [name, start, end, period], in millions of years. PERIODS: [name, start, end, colour]
// When a new chart comes out, copy its numbers from the Geologic Timescale's units.js. A place's tests check them
const Times = (function () {
	const TIMES = {
		holocene: ['Holocene', 0.0117, 0, 'quaternary'], pleistocene: ['Pleistocene', 2.58, 0.0117, 'quaternary'],
		pliocene: ['Pliocene', 5.333, 2.58, 'neogene'], miocene: ['Miocene', 23.04, 5.333, 'neogene'],
		oligocene: ['Oligocene', 33.9, 23.04, 'paleogene'], eocene: ['Eocene', 56, 33.9, 'paleogene'], paleocene: ['Paleocene', 66, 56, 'paleogene'],
		maastrichtian: ['Maastrichtian', 72.2, 66, 'cretaceous'], campanian: ['Campanian', 83.6, 72.2, 'cretaceous'], santonian: ['Santonian', 85.7, 83.6, 'cretaceous'], coniacian: ['Coniacian', 89.8, 85.7, 'cretaceous'], turonian: ['Turonian', 93.9, 89.8, 'cretaceous'], cenomanian: ['Cenomanian', 100.5, 93.9, 'cretaceous'],
		albian: ['Albian', 113.2, 100.5, 'cretaceous'], aptian: ['Aptian', 121.4, 113.2, 'cretaceous'], barremian: ['Barremian', 125.77, 121.4, 'cretaceous'], valanginian: ['Valanginian', 137.05, 132.6, 'cretaceous'], berriasian: ['Berriasian', 143.1, 137.05, 'cretaceous'],
		tithonian: ['Tithonian', 149.2, 143.1, 'jurassic'], kimmeridgian: ['Kimmeridgian', 154.8, 149.2, 'jurassic'], oxfordian: ['Oxfordian', 161.5, 154.8, 'jurassic'], callovian: ['Callovian', 165.3, 161.5, 'jurassic'], bathonian: ['Bathonian', 168.2, 165.3, 'jurassic'], bajocian: ['Bajocian', 170.9, 168.2, 'jurassic'], aalenian: ['Aalenian', 174.7, 170.9, 'jurassic'], toarcian: ['Toarcian', 184.2, 174.7, 'jurassic'], pliensbachian: ['Pliensbachian', 192.9, 184.2, 'jurassic'], hettangian: ['Hettangian', 201.4, 199.5, 'jurassic'],
		'late-triassic': ['Late Triassic', 237, 201.4, 'triassic'], 'middle-triassic': ['Middle Triassic', 247, 237, 'triassic'], 'early-triassic': ['Early Triassic', 251.902, 247, 'triassic'],
		permian: ['Permian', 298.9, 251.902, 'permian'],
		gzhelian: ['Gzhelian', 303.7, 298.9, 'carboniferous'], moscovian: ['Moscovian', 315.2, 307, 'carboniferous'], bashkirian: ['Bashkirian', 323.4, 315.2, 'carboniferous'], serpukhovian: ['Serpukhovian', 330.3, 323.4, 'carboniferous'], visean: ['Visean', 346.7, 330.3, 'carboniferous'], tournaisian: ['Tournaisian', 358.86, 346.7, 'carboniferous'],
		famennian: ['Famennian', 372.15, 358.86, 'devonian'], frasnian: ['Frasnian', 382.31, 372.15, 'devonian'], givetian: ['Givetian', 387.95, 382.31, 'devonian'], eifelian: ['Eifelian', 393.47, 387.95, 'devonian'], emsian: ['Emsian', 410.62, 393.47, 'devonian'], pragian: ['Pragian', 413.02, 410.62, 'devonian'], lochkovian: ['Lochkovian', 419.62, 413.02, 'devonian'],
		pridoli: ['Pridoli', 422.7, 419.62, 'silurian'], ludlow: ['Ludlow', 426.7, 422.7, 'silurian'], wenlock: ['Wenlock', 432.9, 426.7, 'silurian'], llandovery: ['Llandovery', 443.1, 432.9, 'silurian'],
		hirnantian: ['Hirnantian', 445.2, 443.1, 'ordovician'], katian: ['Katian', 452.8, 445.2, 'ordovician'], sandbian: ['Sandbian', 458.2, 452.8, 'ordovician'], darriwilian: ['Darriwilian', 469.4, 458.2, 'ordovician'], dapingian: ['Dapingian', 471.3, 469.4, 'ordovician'], floian: ['Floian', 477.1, 471.3, 'ordovician'], tremadocian: ['Tremadocian', 486.85, 477.1, 'ordovician'],
		furongian: ['Furongian', 497, 486.85, 'cambrian'], miaolingian: ['Miaolingian', 506.5, 497, 'cambrian'], 'cambrian-series-2': ['Cambrian Series 2', 521, 506.5, 'cambrian'], terreneuvian: ['Terreneuvian', 538.8, 521, 'cambrian'],
	};
	const PERIODS = { quaternary: ['Quaternary', 2.58, 0, '#f9f97f'], neogene: ['Neogene', 23.04, 2.58, '#ffe619'], paleogene: ['Paleogene', 66, 23.04, '#fd9a52'], cretaceous: ['Cretaceous', 143.1, 66, '#7fc64e'], jurassic: ['Jurassic', 201.4, 143.1, '#34b2c9'], triassic: ['Triassic', 251.902, 201.4, '#812b92'], permian: ['Permian', 298.9, 251.902, '#f04028'], carboniferous: ['Carboniferous', 358.86, 298.9, '#67a599'], devonian: ['Devonian', 419.62, 358.86, '#cb8c37'], silurian: ['Silurian', 443.1, 419.62, '#b3e1b6'], ordovician: ['Ordovician', 486.85, 443.1, '#009270'], cambrian: ['Cambrian', 538.8, 486.85, '#7fa056'], precambrian: ['Precambrian', 4567, 538.8, '#f74370'] };
	return { TIMES, PERIODS };
})();
