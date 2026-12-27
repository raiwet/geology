// Nunavut: its areas, and what sits on what in each. What each layer is lives in units.js. The code that reads this is
// shared by every place, in ../../assets/js. Saskatchewan's place.js explains each part, and Alberta's explains SIDES
// and IS_UNMARKED. Nothing here touches the page.
//   isTown  a name that reads "In Southern Ellesmere", with no "the"
const Place = (function () {
	const AREAS = {
		sv: { name: 'Sverdrup Basin', isName: true, where: 'Axel Heiberg, the Ringnes islands and the west side of Ellesmere', towns: 'nobody year-round but the weather station at Eureka' },
		el: { name: 'Southern Ellesmere', isName: true, isTown: true, where: 'Around Bird Fiord and Vendom Fiord', towns: 'Grise Fiord' },
		co: { name: 'Cornwallis and Bathurst', isName: true, isTown: true, where: 'The middle of the High Arctic islands', towns: 'Resolute' },
		so: { name: 'Somerset Island', isName: true, isTown: true, where: 'Somerset, and Prince of Wales Island beside it', towns: 'nobody year-round. Fort Ross was here' },
		nb: { name: 'North Baffin', isName: true, isTown: true, where: 'Brodeur Peninsula, Bylot Island and the land around Eclipse Sound', towns: 'Pond Inlet and Arctic Bay' },
		sb: { name: 'South Baffin', isName: true, isTown: true, where: 'Frobisher Bay and the west side, to Foxe Basin', towns: 'Iqaluit, Kinngait, Kimmirut, Igloolik and Sanirajak' },
		hb: { name: 'Hudson Bay', isName: true, isTown: true, where: 'Southampton and Coats islands, and under the bay', towns: 'Coral Harbour' },
		bo: { name: 'Borden Basin', isName: true, where: 'The old rock under the west side of north Baffin', towns: 'Arctic Bay, and Nanisivik before it closed' },
		ba: { name: 'Baker Lake', isName: true, isTown: true, where: 'Baker Lake, and west into the Thelon', towns: 'Baker Lake' },
		ki: { name: 'Kivalliq', isName: true, isTown: true, where: 'Inland from Hudson Bay’s west side', towns: 'Arviat, Whale Cove, Rankin Inlet and Chesterfield Inlet' },
		ku: { name: 'Coppermine', isName: true, where: 'The Coppermine River, and south of it', towns: 'Kugluktuk' },
		bi: { name: 'Bathurst Inlet', isName: true, isTown: true, where: 'The inlet, and the hills west of it', towns: 'Cambridge Bay is the closest town, across the strait' },
		shield: { name: 'The Shield', isName: true, where: 'Most of the mainland and most of Baffin Island', towns: 'Kugaaruk, Taloyoak, Naujaat, Clyde River, Qikiqtarjuaq and Pangnirtung' },
	};
	const COMPARED = ['sv', 'el', 'co', 'so', 'nb', 'sb', 'hb'];
	const SIDES = { high: ['sv', 'el', 'co'], shelf: ['co', 'el', 'so', 'nb'], south: ['co', 'nb', 'sb', 'hb'] };

	// The Sverdrup Basin's from GSC Bulletin 607, and Hudson Bay's follows Manitoba's. The rest are from federal reports
	// and general knowledge, and everything's lined up by age
	const ROWS = [
		['drift', 'drift', 'drift', 'drift', 'drift', 'drift', 'drift'],
		[1, 0, 0, 0, 0, 0, 0],
		['beaufort', '', '', '', '', '', ''],
		[1, 1, 1, 0, 1, 0, 0],
		['buchananlake', 'eurekawhole', 'eurekawhole', '', 'eurekawhole', '', ''],
		['icebergbay', 'eurekawhole', 'eurekawhole', '', 'eurekawhole', '', ''],
		['icebergbay', 'eurekawhole', 'eurekawhole', '', 'eurekawhole', '', ''],
		['strandbay', 'eurekawhole', 'eurekawhole', '', 'eurekawhole', '', ''],
		['expedition', 'eurekawhole', 'eurekawhole', '', 'eurekawhole', '', ''],
		['kanguk', '', '', '', 'kanguk', '', ''],
		['strandfiord', '', '', '', 'hassel', '', ''],
		['bastionridge', '', '', '', 'hassel', '', ''],
		[0, 0, 0, 1, 0, 0, 0],
		['hassel', '', '', 'kimberlite', 'hassel', '', ''],
		['hassel', '', '', 'kimberlite', 'hassel', '', ''],
		['christopher', '', '', 'kimberlite', 'hassel', '', ''],
		['isachsen', '', '', '', '', '', ''],
		['deerbay', '', '', '', '', '', ''],
		['awingak', '', '', '', '', '', ''],
		['ringnes', '', '', '', '', '', ''],
		['mcconnellisland|hicclescove', '', '', '', '', '', ''],
		['sandypoint', '', '', '', '', '', ''],
		['jamesonbay', '', '', '', '', '', ''],
		['heiberg', '', '', '', '', '', ''],
		['barrow', '', '', '', '', '', ''],
		['hoylebay', '', '', '', '', '', ''],
		['murrayharbour', '', '', '', '', '', ''],
		['bjorne|blindfiord', '', '', '', '', '', ''],
		[1, 0, 0, 0, 0, 0, 0],
		['degerbols|vanhauen', '', '', '', '', '', ''],
		['trapperscove', '', '', '', '', '', ''],
		['nansen|harefiord', '', '', '', '', '', ''],
		['ottofiord', '', '', '', '', '', ''],
		['boropfiord', '', '', '', '', '', ''],
		[1, 0, 0, 0, 0, 0, 0],
		['emmafiord', '', '', '', '', '', ''],
		[0, 0, 1, 0, 0, 0, 0],
		['', '', 'parryislands', '', '', '', ''],
		[0, 1, 0, 0, 0, 0, 0],
		['', 'fram', 'beverleyinlet', '', '', '', ''],
		['', 'heclabay', 'heclabay', '', '', '', ''],
		['', 'strathconafiord', 'heclabay', '', '', '', ''],
		['', 'birdfiord', 'birdfiord', '', '', '', ''],
		['', 'bluefiord|eids', 'bluefiord|eids', '', '', '', ''],
		['', 'bluefiord|eids', 'disappointmentbay|stuartbay', '', '', '', ''],
		[0, 1, 1, 1, 0, 0, 1],
		['', 'goosefiord', 'barlowinlet|bathurstisland', 'peelsound', '', '', 'kenogamiriver'],
		['', 'devonisland', 'barlowinlet|bathurstisland', 'peelsound', '', '', 'kenogamiriver'],
		['', '', '', '', '', '', 'kenogamiriver'],
		[0, 0, 0, 0, 1, 0, 0],
		['', 'allenbay|capephillips', 'douro', 'somersetisland', 'capecrauford', '', 'kenogamiriver'],
		['', 'allenbay|capephillips', 'capestorm', 'capestorm', 'capecrauford', '', 'kenogamiriver'],
		[0, 0, 0, 0, 0, 1, 0],
		['', 'allenbay|capephillips', 'allenbay|capephillips', 'allenbay', 'capecrauford', 'severnriver', 'kenogamiriver'],
		['', 'allenbay|capephillips', 'allenbay|capephillips', 'allenbay', 'capecrauford', 'severnriver', 'attawapiskat'],
		['', 'allenbay|capephillips', 'allenbay|capephillips', 'allenbay', 'capecrauford', 'severnriver', 'ekwanriver'],
		['', 'allenbay|capephillips', 'allenbay|capephillips', 'allenbay', 'capecrauford', 'severnriver', 'severnriver'],
		['', 'allenbay|capephillips', 'allenbay|capephillips', 'allenbay', 'baillarge', '', ''],
		[0, 0, 0, 0, 0, 1, 1],
		['', 'allenbay|capephillips', 'allenbay|capephillips', 'allenbay', 'baillarge', 'fosterbay', 'redheadrapids'],
		['', 'irenebay', 'irenebay', 'irenebay', 'baillarge', 'akpatok', 'boascreek'],
		['', 'irenebay', 'irenebay', 'irenebay', 'baillarge', 'amadjuak', 'churchillriver'],
		['', 'irenebay', 'irenebay', 'irenebay', 'baillarge', 'frobisherbay', 'badcacherapids'],
		['', 'thumbmountain', 'thumbmountain', 'thumbmountain', 'baillarge', 'frobisherbay', 'badcacherapids'],
		[0, 0, 0, 0, 1, 1, 0],
		['', 'bayfiord', 'bayfiord', 'bayfiord', 'shippoint', 'shippoint', ''],
		['', 'bayfiord', 'bayfiord', 'shippoint', 'shippoint', 'shippoint', ''],
		['', 'eleanorriver', 'eleanorriver', 'shippoint', 'shippoint', 'shippoint', ''],
		['', 'baumannfiord', 'baumannfiord', 'shippoint', 'shippoint', 'shippoint', ''],
		[0, 0, 0, 1, 0, 0, 0],
		['', 'capeclay', 'capeclay', 'turnercliffs', 'turnercliffs', 'turnercliffs', ''],
		['', 'cassfjord', 'cassfjord', 'turnercliffs', 'turnercliffs', 'turnercliffs', ''],
		['', 'cassfjord', 'cassfjord', 'turnercliffs', 'turnercliffs', 'turnercliffs', ''],
		['', 'cassfjord', 'cassfjord', 'gallery', 'gallery', 'gallery', ''],
		[0, 0, 0, 1, 0, 0, 0],
		['', '', '', 'hunting', '', '', ''],
		[0, 0, 0, 0, 1, 0, 0],
		['', '', '', '', 'bylotwhole', '', ''],
		['', '', '', 'aston', '', '', ''],
		[0, 1, 0, 1, 1, 1, 1],
		['', 'precambrian', '', 'precambrian', 'precambrian', 'precambrian', 'precambrian'],
	];
	// Old rock with no fossils to line it up by, so each has a column of its own and isn't in Compare
	const ALONE = {
		bo: [['drift'], [1], ['elwin'], ['strathconasound'], ['atholepoint'], ['victorbay'], ['nanisivik'], ['angmaat'], ['ikpiarjuk'], ['arcticbay'], ['adamssound'], ['nauyat'], [1], ['maryriver'], [1], ['archean']],
		ba: [['drift'], [1], ['lookoutpoint'], ['kuungmi'], ['thelon'], [1], ['pitz'], ['amarook'], [1], ['kunwak'], ['christopherisland'], ['kazan'], ['southchannel'], [1], ['archean']],
		ki: [['drift'], [1], ['kiyuk'], [1], ['tavani'], ['ducker'], ['watterson'], ['ameto'], ['kinga'], ['padlei'], ['noomut'], [1], ['montgomerylake'], [1], ['henik'], [1], ['archean']],
		ku: [['drift'], [1], ['oldsandstone'], [1], ['rae'], [1], ['huskycreek'], ['coppercreek'], [1], ['dismallakes'], [1], ['hornbybay'], [1], ['recluse'], ['rocknest'], ['odjick'], [1], ['archean']],
		bi: [['drift'], [1], ['ellice'], ['tinneycove'], [1], ['amagok'], ['brownsound'], [1], ['kuuvik'], ['peacockhills'], ['burnside'], ['link'], ['beechey'], ['rifle'], ['hackett'], ['kimerot'], [1], ['archean']],
	};
	const HARD_ROCK = 'The mainland and most of Baffin are Shield: three old continents, and what was deformed between them. Five of the basins on top have columns of their own, and this is a list of the rest.';
	const EXAMPLE = { area: 'sv', kelly: '12', tops: 'Christopher 95\nIsachsen 640\nDeer Bay 1,130\nAwingak 1,480\nRingnes 1,610\nHiccles Cove 1,790\nJameson Bay 1,865\nHeiberg 1,980\nBarrow 2,630\nTD 2,740' };
	// Contacts whose kind is known, as above/below. The rest are just called unconformities. about/stratigraphy/nunavut.md says why
	const CONTACTS = {
		nonconformity: 'cassfjord/precambrian aston/precambrian bylotwhole/precambrian gallery/precambrian badcacherapids/precambrian southchannel/archean odjick/archean kimerot/archean',
		angular: 'rae/huskycreek',
		intrusive: 'kimberlite/peelsound',
	};

	return { CONTACTS, name: 'Nunavut', folder: 'nunavut', first: 'sv', IS_UNMARKED: true, ROCK_NAMES: { tuff: 'Volcanic ash', gypsum: 'Gypsum, anhydrite' }, AREAS, COMPARED, SIDES, ROWS, ALONE, HARD_ROCK, EXAMPLE };
})();
