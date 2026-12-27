// Prince Edward Island: its areas, and what sits on what in each. What each layer is lives in units.js. The code that reads this is
// shared by every place, in ../../assets/js. Saskatchewan's place.js explains each part, and Alberta's explains SIDES
// and IS_UNMARKED. Nothing here touches the page.
//   isTown  a name that reads "In Central PEI", with no "the"
const Place = (function () {
	const AREAS = {
		ce: { name: 'Central PEI', isName: true, isTown: true, where: 'The middle of the island, from Summerside to Charlottetown', towns: 'Charlottetown, Cavendish, Summerside and Kensington' },
		we: { name: 'West Prince', isName: true, isTown: true, where: 'The west end', towns: 'Tignish, Alberton, O’Leary and West Point' },
		ea: { name: 'Eastern PEI', isName: true, isTown: true, where: 'Kings County, and under the gulf to the northeast', towns: 'Montague, Souris, Georgetown and Wood Islands' },
	};
	const COMPARED = ['ce', 'we', 'ea'];

	// From the Maritimes Basin chart (NSDOE 2017-02). It has one column for the whole island: it's split in three here, by where
	// each layer comes to the surface
	const ROWS = [
		['drift', 'drift', 'drift'],
		[1, 0, 0],
		['georgeislandsill', '', ''],
		[1, 1, 1],
		['orbyhead', 'kildarecapes', 'orbyhead'],
		['malpeque', 'kildarecapes', 'woodislands'],
		['kildarecapes', 'kildarecapes', 'kildarecapes'],
		['egmontbay', 'egmontbay', 'naufrage'],
		['egmontbay', 'egmontbay', 'naufrage'],
		['egmontbay', 'egmontbay', 'cablehead'],
		['miminegash', 'miminegash', 'greengables'],
		['bradelle', 'bradelle', 'bradelle'],
		[1, 1, 1],
		['redbeds', 'redbeds', 'redbeds'],
		['porthood', 'porthood', 'porthood'],
		[1, 1, 1],
		['pomquet', 'pomquet', 'pomquet'],
		['hastings', 'hastings', 'hastings'],
		['upperwindsor', 'upperwindsor', 'upperwindsor'],
		['middlewindsor', 'middlewindsor', 'middlewindsor'],
		['windsorsalt', 'windsorsalt', 'windsorsalt'],
		[1, 1, 1],
		['upperhorton', 'upperhorton', 'upperhorton'],
		['hortonlava', 'upperhorton', 'hortonlava'],
		['lowerhorton', 'lowerhorton', 'lowerhorton'],
		[1, 0, 1],
		['fissetbrook', '', 'fissetbrook'],
	];
	const HARD_ROCK = '';
	const EXAMPLE = { area: 'ce', kelly: '18', tops: 'Hillsborough River 6\nKildare Capes 210\nEgmont Bay 520\nMiminegash 780\nBradelle 1,020\nPort Hood 1,840\nPomquet 2,110\nHastings 2,460\nUpper Windsor 2,540\nTD 2,600' };
	// Contacts whose kind is known, as above/below. The rest are just called unconformities. about/stratigraphy/prince-edward-island.md says why
	const CONTACTS = {
		nonconformity: 'drift/georgeislandsill',
		intrusive: 'georgeislandsill/orbyhead',
	};

	return { CONTACTS, name: 'Prince Edward Island', folder: 'prince-edward-island', first: 'ce', IS_UNMARKED: true, ROCK_NAMES: { tuff: 'Volcanic ash', gypsum: 'Gypsum, anhydrite' }, AREAS, COMPARED, ROWS, HARD_ROCK, EXAMPLE };
})();
