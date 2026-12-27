// Saskatchewan: its areas, and what sits on what in each. What each layer is lives in units.js. The code that reads this
// is shared by every place, in ../../assets/js. Nothing here touches the page.
//   AREAS     { name, where, towns }. isName is for one that's a proper name. shield is a list of rocks, not a column
//   COMPARED  the areas in ROWS, in order. They're shown side by side in Compare
//   ROWS      the layers, from the top down
//   ALONE     areas with a column of their own, that don't line up with the rest
//   HARD_ROCK what the Shield's list starts with
//   EXAMPLE   a made-up well
const Place = (function () {
	const AREAS = {
		sw: { name: 'Southwest', where: 'South of 52° N and west of 106° W', towns: 'Swift Current, Kindersley, Maple Creek, Shaunavon and Rosetown' },
		se: { name: 'Southeast', where: 'South of 52° N and east of 106° W', towns: 'Regina, Moose Jaw, Weyburn, Estevan, Yorkton, Esterhazy and Lanigan' },
		wc: { name: 'West-central', where: 'North of 52° N and west of 106° W', towns: 'Lloydminster, North Battleford, Saskatoon and Meadow Lake' },
		ec: { name: 'East-central', where: 'North of 52° N and east of 106° W', towns: 'Prince Albert, Melfort, Tisdale and Hudson Bay' },
		ath: { name: 'Athabasca Basin', isName: true, where: 'The north, from Key Lake to Lake Athabasca', towns: 'Cigar Lake, McArthur River and Stony Rapids' },
		shield: { name: 'The Shield', where: 'The north, and under everything else', towns: 'La Ronge, Creighton and Uranium City' },
	};
	const COMPARED = ['sw', 'se', 'wc', 'ec'];

	// The province's chart (revised 2022-02-17), row by row: southwest, southeast, west-central, east-central. A layer that
	// takes up more than one row is written in each. a|b is two side by side: b comes in from the side. '' is nothing there.
	// An unconformity is written as 1 in the areas where the chart draws one
	const ROWS = [
		['drift', 'drift', 'drift', 'drift'],
		[1, 1, 1, 1],
		['wood', 'wood', '', ''],
		[1, 1, 0, 0],
		['cypress', '', '', ''],
		[1, 0, 0, 0],
		['swift', '', '', ''],
		[1, 0, 0, 0],
		['ravenscrag', 'ravenscrag', '', ''],
		['frenchman', 'frenchman', '', ''],
		[1, 1, 0, 0],
		['battle', '', '', ''],
		['whitemud', 'whitemud', '', ''],
		['eastend', 'eastend', '', ''],
		['bearpaw', 'bearpaw', '', 'bearpaw'],
		['oldman', 'bellyriver', 'oldman', 'bearpaw'],
		['foremost', 'bellyriver', 'leapark', 'bearpaw'],
		['leapark|ribstone', 'leapark', 'leapark|ribstone', 'leapark'],
		['leapark', 'leapark', 'leapark|victoria', 'leapark'],
		[1, 1, 0, 1],
		['alderson|milkriver', 'alderson', 'alderson', 'alderson'],
		['firstspecks', 'firstspecks', 'firstspecks', 'firstspecks'],
		['niobrara|medicinehat', 'niobrara', 'niobrara', 'niobrara'],
		['carlile', 'carlile', 'carlile', 'morden'],
		['secondspecks', 'secondspecks', 'secondspecks', 'favel'],
		[1, 1, 1, 1],
		['bellefourche', 'bellefourche', 'bellefourche', 'bellefourche'],
		['fishscales', 'fishscales', 'fishscales', 'fishscales'],
		['westgate', 'westgate', 'westgate|stwalburg', 'westgate'],
		['viking', 'newcastle', 'viking|flottenlake', 'newcastle'],
		['jolifou', 'jolifou', 'jolifou|spinneyhill', 'jolifou|spinneyhill'],
		['pense', 'pense', 'colony', 'colony|kimberlite'],
		['pense', 'pense', 'mclaren', 'mclaren|kimberlite'],
		[1, 1, 1, 1],
		['atlas', 'atlas', 'waseca', 'waseca'],
		['atlas', 'atlas', 'sparky', 'sparky'],
		['atlas', 'atlas', 'generalpetroleums', 'generalpetroleums'],
		['dimmock', 'dimmock', 'rex', 'rex'],
		['dimmock', 'dimmock', 'lloydminster', 'lloydminster'],
		['mccloud', 'mccloud', 'cummings', 'cummings'],
		['mccloud', 'mccloud', 'dina', 'dina'],
		[1, 1, 1, 1],
		['success2', 'success2', 'success2', 'success2'],
		[1, 1, 1, 1],
		['success1', 'success1', '', ''],
		[1, 1, 0, 0],
		['masefield', 'masefield', '', ''],
		['roseray|rierdon', 'rierdon', '', ''],
		['rushlake|rierdon', 'rierdon', '', ''],
		['shaunavon', 'shaunavon|redjacket', '', ''],
		['gravelbourg', 'gravelbourg|redjacket', '', ''],
		['upperwatrous', 'upperwatrous', '', 'upperwatrous'],
		[1, 1, 0, 1],
		['lowerwatrous', 'lowerwatrous', '', 'lowerwatrous'],
		[1, 1, 0, 1],
		['', 'kibbey', '', ''],
		['killdeer', 'poplar', '', ''],
		['killdeer', 'ratcliffe', '', ''],
		['strathallen', 'midale', '', ''],
		['strathallen', 'frobisher|kisbey', '', ''],
		['strathallen', 'alida|kisbey', '', ''],
		['strathallen', 'tilston', '', ''],
		['strathallen', 'sourisvalley', '', ''],
		['bakken', 'bakken', 'bakken', ''],
		[1, 1, 1, 0],
		['bigvalley', 'bigvalley', 'bigvalley', ''],
		['torquay', 'torquay', 'torquay', ''],
		['birdbear', 'birdbear', 'birdbear', ''],
		['duperow', 'duperow', 'duperow', 'duperow'],
		['sourisriver', 'sourisriver', 'sourisriver', 'sourisriver'],
		['firstred', 'firstred', 'firstred', 'firstred'],
		['dawsonbay', 'dawsonbay', 'dawsonbay', 'dawsonbay'],
		['secondred', 'secondred', 'secondred', 'secondred'],
		['prairie', 'prairie', 'prairie', 'prairie'],
		['winnipegosis', 'winnipegosis', 'winnipegosis', 'winnipegosis'],
		['ashern', 'ashern', 'ashern', 'ashern'],
		[1, 1, 1, 1],
		['', '', 'meadowlake', ''],
		[0, 0, 1, 0],
		['interlake', 'interlake', 'interlake', 'interlake'],
		['stonewall', 'stonewall', 'stonewall', 'stonewall'],
		['stonymountain', 'stonymountain', 'stonymountain', 'stonymountain'],
		['redriver', 'herald', 'redriver', 'redriver'],
		['redriver', 'yeoman', 'redriver', 'redriver'],
		[1, 1, 1, 1],
		['winnipeg', 'winnipeg', 'winnipeg', 'winnipeg'],
		[1, 1, 1, 1],
		['deadwood', 'deadwood', 'deadwood', 'deadwood'],
		[1, 1, 1, 1],
		['precambrian', 'precambrian', 'precambrian', 'precambrian'],
	];
	// The Athabasca, from Bosman and Ramaekers (2015)
	const ALONE = { ath: [['drift'], [1], ['carswell'], ['douglas'], ['otherside'], ['lockerlake'], [1], ['wolverinepoint'], ['lazenbylake'], [1], ['dunlop'], ['hodge'], ['warnes'], ['collins'], ['bird'], ['read|smart'], [1], ['fairpoint'], [1], ['martin'], [1], ['basement']] };
	const HARD_ROCK = 'The hard rock isn\u2019t stacked in order. It\u2019s pieces of old crust that crashed together about 1,900 to 1,800 million years ago, then folded and metamorphosed. Geologists split it into domains, each with its own kinds of rock.';
	const EXAMPLE = { area: 'se', kelly: '600', tops: 'Second White Specks 655\nMannville 795\nVanguard 905\nShaunavon 985\nWatrous 1,040\nMadison 1,125\nBakken 1,510\nTorquay 1,530\nBirdbear 1,570\nDuperow 1,600\nSouris River 1,770\n1st Red Bed 1,870\nDawson Bay 1,885\n2nd Red Bed 1,930\nPrairie Evap 1,936\nTD 2,060' };
	// Contacts whose kind is known, as above/below. The rest are just called unconformities. about/stratigraphy/saskatchewan.md says why
	const CONTACTS = {
		nonconformity: 'deadwood/precambrian martin/basement',
		angular: 'watrous/killdeer watrous/kibbey watrous/duperow',
	};

	return { CONTACTS, name: 'Saskatchewan', folder: 'saskatchewan', first: 'se', AREAS, COMPARED, ROWS, ALONE, HARD_ROCK, EXAMPLE };
})();
