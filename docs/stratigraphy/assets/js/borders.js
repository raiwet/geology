// The same layers on either side of a border, under the names each side uses. Nothing here touches the page.
//   One entry for each border: the two places, then a line for each match: [layer here, its name, layer there, its name]
//   A layer can be in more than one line. The names are written out because a page loads only its own place's layers.
//   tests/borders.spec.mjs checks that every layer's there, and named the same
const Borders = (function () {
	const PLACES = { saskatchewan: 'Saskatchewan', manitoba: 'Manitoba' };
	const BORDERS = [
		{ between: ['saskatchewan', 'manitoba'], same: [
			['drift', 'Glacial drift', 'drift', 'Glacial drift and lake sediments'],
			['ravenscrag', 'Ravenscrag', 'turtle', 'Turtle Mountain'],
			['eastend', 'Eastend', 'boissevain', 'Boissevain'],
			['whitemud', 'Whitemud', 'boissevain', 'Boissevain'],
			['bearpaw', 'Bearpaw', 'odanah', 'Odanah'],
			['bearpaw', 'Bearpaw', 'coulter', 'Coulter'],
			['leapark', 'Lea Park', 'millwood', 'Millwood'],
			['leapark', 'Lea Park', 'pembina', 'Pembina'],
			['alderson', 'Alderson (Milk River)', 'gammon', 'Gammon Ferruginous'],
			['niobrara', 'Niobrara', 'boyne', 'Boyne'],
			['carlile', 'Carlile', 'morden', 'Morden'],
			['morden', 'Morden', 'morden', 'Morden'],
			['secondspecks', 'Second White Specks', 'favel', 'Favel'],
			['favel', 'Favel', 'favel', 'Favel'],
			['bellefourche', 'Belle Fourche', 'bellefourche', 'Belle Fourche'],
			['fishscales', 'Fish Scales', 'fishscales', 'Fish Scale Zone'],
			['westgate', 'Westgate', 'westgate', 'Westgate'],
			['newcastle', 'Newcastle', 'newcastle', 'Newcastle'],
			['viking', 'Viking', 'newcastle', 'Newcastle'],
			['jolifou', 'Joli Fou', 'skullcreek', 'Skull Creek'],
			['mannville', 'Mannville Group', 'swanriver', 'Swan River'],
			['success2', 'Success S2', 'success2', 'Success S2'],
			['masefield', 'Masefield', 'waskada', 'Waskada'],
			['rierdon', 'Rierdon', 'melita', 'Melita'],
			['redjacket', 'Red Jacket', 'melita', 'Melita'],
			['shaunavon', 'Shaunavon', 'melita', 'Melita'],
			['gravelbourg', 'Gravelbourg', 'reston', 'Reston'],
			['watrous', 'Watrous', 'amaranth', 'Amaranth'],
			['upperwatrous', 'Upper Watrous', 'upperamaranth', 'Upper Amaranth'],
			['lowerwatrous', 'Lower Watrous', 'loweramaranth', 'Lower Amaranth'],
			['madison', 'Madison Group', 'madison', 'Madison Group'],
			['frobisher', 'Frobisher', 'charles', 'Charles'],
			['charles', 'Charles', 'charles', 'Charles'],
			['kisbey', 'Kisbey', 'kisbey', 'Kisbey'],
			['missioncanyon', 'Mission Canyon', 'missioncanyon', 'Mission Canyon'],
			['alida', 'Alida', 'mc3', 'MC-3 (Alida)'],
			['tilston', 'Tilston', 'mc1', 'MC-1 and MC-2 (Tilston)'],
			['lodgepole', 'Lodgepole', 'lodgepole', 'Lodgepole'],
			['sourisvalley', 'Souris Valley', 'lodgepole', 'Lodgepole'],
			['bakken', 'Bakken', 'bakken', 'Bakken'],
			['bigvalley', 'Big Valley', 'bigvalley', 'Big Valley'],
			['torquay', 'Torquay', 'torquay', 'Torquay'],
			['birdbear', 'Birdbear', 'birdbear', 'Birdbear'],
			['duperow', 'Duperow', 'duperow', 'Duperow'],
			['sourisriver', 'Souris River', 'sourisriver', 'Souris River'],
			['firstred', 'First Red Bed', 'firstred', 'First Red Bed'],
			['dawsonbay', 'Dawson Bay', 'dawsonbay', 'Dawson Bay'],
			['secondred', 'Second Red Bed', 'secondred', 'Second Red Beds'],
			['prairie', 'Prairie Evaporite', 'prairie', 'Prairie Evaporite'],
			['esterhazy', 'Esterhazy', 'esterhazy', 'Esterhazy'],
			['whitebear', 'White Bear', 'whitebear', 'White Bear'],
			['winnipegosis', 'Winnipegosis', 'winnipegosis', 'Winnipegosis'],
			['ashern', 'Ashern', 'ashern', 'Ashern'],
			['interlake', 'Interlake', 'interlake', 'Interlake Group'],
			['stonewall', 'Stonewall', 'stonewall', 'Stonewall'],
			['stonymountain', 'Stony Mountain', 'stonymountain', 'Stony Mountain'],
			['redriver', 'Red River', 'redriver', 'Red River'],
			['herald', 'Herald', 'fortgarry', 'Fort Garry'],
			['yeoman', 'Yeoman', 'redriver', 'Red River'],
			['winnipeg', 'Winnipeg', 'winnipeg', 'Winnipeg'],
			['deadwood', 'Deadwood', 'deadwood', 'Deadwood'],
			['precambrian', 'Precambrian basement', 'precambrian', 'Precambrian basement'],
		] },
	];
	// What a layer's called next door: [{ place, folder, units: [[id, name]] }]
	function across(folder, id) {
		return BORDERS.filter(({ between }) => between.includes(folder)).map(({ between, same }) => {
			const isFirst = between[0] === folder, other = between[isFirst ? 1 : 0];
			return { place: PLACES[other], folder: other, units: same.filter(line => line[isFirst ? 0 : 2] === id).map(line => isFirst ? line.slice(2) : line.slice(0, 2)) };
		}).filter(({ units }) => units.length);
	}
	return { PLACES, BORDERS, across };
})();
