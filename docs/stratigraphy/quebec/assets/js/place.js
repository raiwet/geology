// Quebec: its areas, and what sits on what in each. What each layer is lives in units.js. The code that reads this is
// shared by every place, in ../../assets/js. Saskatchewan's place.js explains each part, and Alberta's explains SIDES
// and IS_UNMARKED. Nothing here touches the page.
//   isTown  reads "In Montreal" or "In Anticosti", with no "the"
const Place = (function () {
	const AREAS = {
		mo: { name: 'Montreal', isName: true, isTown: true, where: 'The southwest end of the lowlands, from the Ottawa River to Sorel', towns: 'Montreal, Laval, Joliette, Saint-Hyacinthe and Salaberry-de-Valleyfield' },
		qc: { name: 'Quebec City and Trois-Rivières', isName: true, isTown: true, where: 'The northeast end of the lowlands, on both sides of the river', towns: 'Trois-Rivières, Bécancour, Portneuf and Quebec City' },
		an: { name: 'Anticosti', isName: true, isTown: true, where: 'The island, and the Mingan Islands off the North Shore', towns: 'Port-Menier and Havre-Saint-Pierre' },
		gn: { name: 'Northeast Gaspé', isName: true, isTown: true, where: 'Forillon, Percé and inland to Murdochville', towns: 'Gaspé, Percé and Murdochville' },
		gs: { name: 'Chaleur Bay', isName: true, isTown: true, where: 'The south side of Gaspé, along the bay', towns: 'Port-Daniel, Bonaventure, New Richmond and Carleton-sur-Mer' },
		lv: { name: 'Lower St. Lawrence', isName: true, where: 'The south shore from Lévis, and around the north shore of Gaspé', towns: 'Lévis, Montmagny, Kamouraska, Rimouski and Sainte-Anne-des-Monts' },
		su: { name: 'Sutton', isName: true, isTown: true, where: 'The front of the mountains, from the Vermont border northeast', towns: 'Sutton, Dunham, Granby and Richmond' },
		es: { name: 'Sherbrooke and the Beauce', isName: true, isTown: true, where: 'The far side of the mountains, to the Maine border', towns: 'Sherbrooke, Magog, Thetford Mines and Saint-Georges' },
		im: { name: 'Magdalen Islands', isName: true, where: 'In the middle of the Gulf of St. Lawrence', towns: 'Cap-aux-Meules, Havre-Aubert and Grosse-Île' },
		ab: { name: 'Abitibi', isName: true, where: 'Rouyn-Noranda to Val-d\u2019Or', towns: 'Rouyn-Noranda, Malartic, Val-d\u2019Or and La Sarre' },
		ch: { name: 'Chibougamau', isName: true, isTown: true, where: 'The northeast end of the Abitibi, and Lake Mistassini', towns: 'Chibougamau, Chapais and Mistissini' },
		lt: { name: 'Labrador Trough', isName: true, where: 'A long, narrow belt from Fermont to Ungava Bay', towns: 'Schefferville and Kuujjuaq' },
		shield: { name: 'The Shield', where: 'About nine tenths of the province', towns: 'Saguenay, Sept-Îles, Mont-Tremblant, Fermont and most of the north' },
	};
	const COMPARED = ['mo', 'qc', 'an', 'gn', 'gs', 'lv', 'su', 'es', 'im'];
	const SIDES = { lowlands: ['mo', 'qc', 'an'], gaspe: ['gn', 'gs', 'im'], mountains: ['lv', 'su', 'es'], across: ['mo', 'an', 'gn', 'es'] };

	// There's no one chart of all this, so it's put together from the province's reports and lined up by age. In the
	// mountains, layers next to each other here can be in separate slices that faults have stacked up
	const ROWS = [
		['champlainsea', 'champlainsea', 'drift', 'drift', 'drift', 'drift', 'drift', 'drift', 'drift'],
		['drift', 'gentilly', 'drift', 'drift', 'drift', 'drift', 'drift', 'drift', 'drift'],
		['drift', 'saintpierre', 'drift', 'drift', 'drift', 'drift', 'drift', 'drift', 'drift'],
		['drift', 'becancourtill', 'drift', 'drift', 'drift', 'drift', 'drift', 'drift', 'drift'],
		[1, 1, 1, 1, 1, 1, 1, 1, 1],
		['monteregian', '', '', '', '', '', '', '', ''],
		[1, 0, 0, 0, 0, 0, 0, 0, 0],
		['', '', '', '', '', '', '', '', 'etangdescaps'],
		['', '', '', '', '', '', '', '', 'etangdunord'],
		[0, 0, 0, 0, 0, 0, 0, 0, 1],
		['', '', '', '', '', '', '', '', 'pictou'],
		['', '', '', '', '', '', '', '', 'riversdale'],
		[0, 0, 0, 0, 0, 0, 0, 0, 1],
		['', '', '', '', 'pointesawyer', '', '', '', ''],
		['', '', '', 'bonaventure|cannesderoches', 'bonaventure', '', '', '', 'capaudiable'],
		['', '', '', 'lacoulee', 'lacoulee', '', '', '', 'havreauxmaisons'],
		['', '', '', '', '', '', '', '', 'seleinesalt'],
		['', '', '', '', 'saintjules', '', '', '', 'horton'],
		[0, 0, 0, 1, 1, 0, 0, 0, 0],
		['', '', '', '', 'escuminac', '', '', '', ''],
		['', '', '', '', 'fleurant', '', '', '', ''],
		[0, 0, 0, 0, 1, 0, 0, 0, 0],
		['', '', '', 'malbaie', '', '', '', '', ''],
		['', '', '', 'batterypoint', 'restigouche', '', '', '', ''],
		['', '', '', 'yorkriver', 'restigouche', '', '', '', ''],
		['', '', '', 'yorklake', 'restigouche', '', '', '', ''],
		[0, 0, 0, 0, 1, 0, 0, 0, 0],
		['', '', '', 'indiancove', '', '', '', '', ''],
		['', '', '', 'shiphead', '', '', '', '', ''],
		['', '', '', 'forillon', 'ristigouchevolcanics', '', '', 'compton', ''],
		['', '', '', 'indianpoint', 'indianpoint', '', '', 'ayerscliff|sargentbay', ''],
		['', '', '', 'roncelles', 'indianpoint', '', '', 'laclambton|glenbrooke', ''],
		['', '', '', 'westpoint', 'westpoint', '', '', 'lacaylmer|peasleypond', ''],
		[0, 0, 0, 0, 0, 0, 0, 1, 0],
		['', '', '', 'gascons', 'gascons', '', '', '', ''],
		['', '', '', 'griffoncoveriver|laforce', 'lavieille', '', '', '', ''],
		['', '', '', '', 'anseapierreloiselle', '', '', '', ''],
		['', '', 'chicotte', 'burntjambrook', 'ansecascon', '', '', '', ''],
		['', '', 'jupiter', '', 'ansecascon', '', '', '', ''],
		['', '', 'menier', '', 'ansecascon', '', '', '', ''],
		['', '', 'gunriver', '', 'weir', '', '', '', ''],
		['', '', 'merrimack', '', 'weir', '', '', '', ''],
		['', '', 'becscie', '', 'clemville', '', '', '', ''],
		['', '', 'ellisbay', 'whitehead', 'whitehead', '', '', 'saintvictor', ''],
		[0, 0, 0, 0, 0, 0, 0, 1, 0],
		['queenston', 'queenston', 'vaureal', 'pabos', 'pabos', '', '', '', ''],
		['pontgrave', 'pontgrave', 'vaureal', '', 'honorat', 'cloridorme', '', '', ''],
		['nicolet', 'nicolet', 'vaureal', '', 'honorat', 'cloridorme', '', '', ''],
		['sainterosalie', 'sainterosalie', 'vaureal', '', 'honorat', 'cloridorme', '', '', ''],
		['utica', 'utica', 'macasty', '', 'honorat', 'cloridorme', '', '', ''],
		['tetreauville', 'neuville', 'macasty', '', 'honorat', 'cloridorme', '', '', ''],
		[0, 0, 1, 0, 0, 0, 0, 0, 0],
		['montreal', 'neuville', '', '', 'honorat', 'cloridorme', '', '', ''],
		['deschambault', 'deschambault', '', '', 'honorat', 'cloridorme', '', 'beauceville', ''],
		['mileend', 'mileend', 'mingan', '', 'honorat', 'cloridorme', '', 'beauceville', ''],
		['leray', 'blackriver', 'mingan', '', 'honorat', 'cloridorme', '', 'beauceville', ''],
		['lowville', 'blackriver', 'mingan', '', 'honorat', 'cloridorme', '', 'beauceville', ''],
		['pamelia', 'blackriver', 'mingan', '', 'honorat', 'cloridorme', '', 'beauceville', ''],
		[1, 1, 0, 1, 1, 0, 0, 0, 0],
		['laval', '', 'mingan', '', 'mictaw', 'deslandes', 'stanbridge', 'etchemin|ascot', ''],
		['', '', '', '', '', '', '', 'frontiere|ascot', ''],
		['', '', '', '', '', '', '', 'saintdaniel', ''],
		[1, 0, 1, 0, 1, 0, 1, 0, 0],
		['carillon', '', 'romaine', 'quebecgroup', '', 'tourelle', '', '', ''],
		['beauharnois', 'beauharnois', 'romaine', 'quebecgroup', '', 'riviereouelle|levis', 'philipsburg', '', ''],
		['theresa', 'theresa', '', 'quebecgroup', '', 'riviereouelle|levis', 'philipsburg', 'ophiolite', ''],
		['cairnside', 'cairnside', '', 'quebecgroup', '', 'kamouraska', 'philipsburg', '', ''],
		[0, 0, 0, 0, 0, 0, 1, 0, 0],
		['', '', '', 'quebecgroup', '', 'saintdamase', '', '', ''],
		['', '', '', 'quebecgroup', '', 'orignal', 'sweetsburg', '', ''],
		['coveyhill', 'coveyhill', '', 'quebecgroup', '', 'saintroch|sillery', 'dunham', '', ''],
		['', '', '', 'quebecgroup', '', 'saintroch|sillery', 'cheshire', '', ''],
		['', '', '', '', 'maquereau', '', 'frelighsburg', '', ''],
		['', '', '', '', 'maquereau', '', 'westsutton', '', ''],
		['', '', '', '', 'maquereau', '', 'whitebrook', '', ''],
		['', '', '', '', 'maquereau', '', 'pinnacle', '', ''],
		['', '', '', '', 'maquereau', '', 'callmill', '', ''],
		[1, 1, 1, 0, 0, 0, 0, 0, 0],
		['precambrian', 'precambrian', 'precambrian', '', '', '', 'tibbithill', '', ''],
	];
	// Old rock with no fossils to line it up by, so each has a column of its own and isn't in Compare
	const ALONE = {
		ab: [['drift'], [1], ['cobaltgroup'], [1], ['timiskaming'], [1], ['cadillac'], ['pontiac'], ['kewagama'], [1], ['blakeriver'], ['hebecourt'], ['valdor'], ['malartic'], ['lanaudiere'], ['deguisier'], ['stoughtonroquemaure'], ['huntermine']],
		ch: [['drift'], [1], ['temiscamie'], ['albanel'], ['papaskwasati'], [1], ['chibougamaufm'], [1], ['hauy'], ['chebistuan'], [1], ['cummings'], ['bordeleau'], ['blondeau'], ['bruneau'], ['waconichi'], ['lacdore'], ['obatogamau'], ['chrissie']],
		lt: [['drift'], [1], ['tamarackriver'], [1], ['menihek|willbob'], ['sokoman|thompsonlake'], ['ruth|murdoch'], ['wishart|murdoch'], [1], ['fleming|dolly'], ['denault'], ['lefer|bacchus'], ['otelnuc'], ['savigny'], ['hauteschutes'], [1], ['uve'], ['alder'], ['lacelake'], ['dunphy'], ['portage'], ['chakonipau'], [1], ['archean']],
	};
	const HARD_ROCK = 'The hard rock mostly isn\u2019t stacked in order. Quebec has the east end of one very old continent, the Superior, with younger belts and mountains added around its edge. Three parts have columns of their own: the Abitibi, Chibougamau and the Labrador Trough.';
	const EXAMPLE = { area: 'qc', kelly: '12', tops: 'Queenston 24\nPontgravé 210\nNicolet 265\nUtica 720\nNeuville 850\nDeschambault 985\nBlack River 1,002\nBeauharnois 1,014\nTheresa 1,120\nCairnside 1,165\nCovey Hill 1,290\nPrecambrian 1,480\nTD 1,495' };
	// Contacts whose kind is known, as above/below. The rest are just called unconformities. about/stratigraphy/quebec.md says why
	const CONTACTS = {
		nonconformity: 'coveyhill/precambrian romaine/precambrian chakonipau/archean drift/monteregian',
		angular: 'lacoulee/malbaie cobaltgroup/timiskaming',
		intrusive: 'monteregian/queenston',
	};

	return { CONTACTS, name: 'Quebec', folder: 'quebec', first: 'mo', IS_UNMARKED: true, ROCK_NAMES: { tuff: 'Volcanic ash' }, AREAS, COMPARED, SIDES, ROWS, ALONE, HARD_ROCK, EXAMPLE };
})();
