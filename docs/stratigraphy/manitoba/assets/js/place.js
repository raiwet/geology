// Manitoba: its areas, and what sits on what in each. What each layer is lives in units.js. The code that reads this is
// shared by every place, in ../../assets/js. Saskatchewan's place.js explains each part. Nothing here touches the page.
const Place = (function () {
	const AREAS = {
		sw: { name: 'Southwest', where: 'West of about Portage la Prairie, from the escarpment to Saskatchewan', towns: 'Brandon, Virden, Waskada, Melita, Dauphin and Swan River' },
		belt: { name: 'Interlake', isName: true, where: 'The outcrop belt: the Red River valley, the Interlake and around to The Pas', towns: 'Winnipeg, Stonewall, Gypsumville, Winnipegosis and Grand Rapids' },
		ne: { name: 'Hudson Bay Lowland', isName: true, where: 'The Hudson Bay Lowland, in the northeast', towns: 'Churchill, York Factory and the lower Nelson and Hayes Rivers' },
		shield: { name: 'The Shield', where: 'The north and east, and under everything else', towns: 'Thompson, Flin Flon, Lynn Lake, Snow Lake and Bissett' },
	};
	const COMPARED = ['sw', 'belt', 'ne'];

	// The province's chart (Open File OF2020-7), row by row: southwest, southwest-central (called Interlake here), and
	// northeast. The Hudson Bay side is lined up by age, as on the chart: its layers don't join up with the south's
	const ROWS = [
		['drift', 'drift', 'drift'],
		[1, 1, 1],
		['turtle', '', ''],
		[1, 0, 0],
		['boissevain', '', ''],
		['coulter', '', ''],
		['odanah', '', ''],
		['millwood', '', ''],
		['pembina', '', ''],
		[1, 0, 0],
		['gammon', '', ''],
		[1, 0, 0],
		['boyne', '', ''],
		['morden', '', ''],
		['assiniboine', '', ''],
		['keld', '', ''],
		['bellefourche', '', ''],
		['fishscales', '', ''],
		['westgate', '', ''],
		['newcastle', '', ''],
		['skullcreek', '', ''],
		[1, 0, 0],
		['swanriver', 'swanriver', ''],
		[1, 1, 0],
		['success2', '', ''],
		[1, 0, 0],
		['waskada', '', ''],
		['melita', '', ''],
		['reston', 'reston', ''],
		['upperamaranth', 'upperamaranth', ''],
		[1, 1, 0],
		['loweramaranth', 'loweramaranth', ''],
		[1, 1, 0],
		['', 'stmartin', ''],
		[0, 1, 0],
		['charles|kisbey', '', ''],
		['missioncanyon', '', ''],
		['lodgepole', '', ''],
		['bakken', '', ''],
		[1, 0, 0],
		['bigvalley', '', ''],
		[1, 0, 0],
		['torquay', '', ''],
		['birdbear', '', ''],
		['duperow', 'duperow', ''],
		['sourisriver', 'sourisriver', ''],
		['firstred', 'firstred', ''],
		['dawsonbay', 'dawsonbay', ''],
		['secondred', 'secondred', ''],
		['prairie', 'winnipegosis|elmpoint', ''],
		['winnipegosis', 'winnipegosis|elmpoint', ''],
		['ashern', 'ashern', 'mooseriver'],
		[1, 1, 0],
		['', '', 'kwataboahegan'],
		['', '', 'stoopingriver'],
		[0, 0, 1],
		['', '', 'kenogamiriver'],
		['interlake', 'interlake', 'attawapiskat'],
		['interlake', 'interlake', 'ekwanriver'],
		['interlake', 'interlake', 'severnriver'],
		[0, 0, 1],
		['stonewall', 'stonewall', 'redheadrapids'],
		['stonymountain', 'stonymountain', 'chasmcreek'],
		['stonymountain', 'stonymountain', 'cautioncreek'],
		['redriver', 'redriver', 'surprisecreek'],
		['redriver', 'redriver', 'portagechute'],
		[1, 1, 0],
		['winnipeg|carman', 'winnipeg|carman', ''],
		[1, 1, 0],
		['deadwood', 'deadwood', ''],
		[1, 1, 1],
		['precambrian', 'precambrian', 'precambrian'],
	];
	const HARD_ROCK = 'The hard rock isn\u2019t stacked in order. Manitoba has the edge of one old continent, the Superior, and the mountains that were built against it about 1,900 to 1,800 million years ago. The nickel at Thompson is right along the seam.';
	const EXAMPLE = { area: 'sw', kelly: '475', tops: 'Boyne 330\nMorden 372\nFavel 425\nAshville 460\nSwan River 545\nMelita 600\nReston 705\nUpper Amaranth 745\nLower Amaranth 785\nMission Canyon 830\nLodgepole 880\nBakken 1,035\nTorquay 1,042\nTD 1,075' };
	// Contacts whose kind is known, as above/below. The rest are just called unconformities. about/stratigraphy/manitoba.md says why
	const CONTACTS = {
		nonconformity: 'deadwood/precambrian portagechute/precambrian',
		angular: 'amaranth/charles',
	};

	return { CONTACTS, name: 'Manitoba', folder: 'manitoba', first: 'sw', AREAS, COMPARED, ROWS, HARD_ROCK, EXAMPLE };
})();
