// Yukon's layers: what each one is. Where each one sits is in place.js. Saskatchewan's units.js explains each part.
// more is what a layer's known for. Old rock with no fossils has its age in years. Nothing here touches the page.
const Units = (function () {
	const USES = { gas: 'Gas', oil: 'Oil', source: 'Source rock', gypsum: 'Gypsum', water: 'Fresh water', coal: 'Coal', uranium: 'Uranium', metal: 'Metals', fossils: 'Fossils' };

	const UNITS = {
		// ── The ice age and after ──
		whiteriverash: { name: 'White River Ash', rank: 'marker', rock: 'tuff', from: 'holocene', to: 'holocene', made: 'White volcanic ash', also: ['white river'], note: 'From a volcano by the Alaska border, about 1,200 years ago. It’s the white line just under the grass in road cuts all over the south. Dates anything that’s above or below it.' },
		drift: { name: 'Glacial drift', rank: 'formation', rock: 'till', from: 'pleistocene', to: 'holocene', made: 'Till, sand, gravel and silt', more: 'water metal fossils', also: ['quaternary', 'overburden', 'surficial', 'till', 'placer', 'white channel'], note: 'Dawson City, Old Crow and much of the west never had ice on them, so there’s old gravel and frozen muck there instead, with gold, mammoths and an ice age’s worth of bones.' },

		// ── Whitehorse Trough ──
		milescanyon: { name: 'Miles Canyon basalt', short: 'Miles Canyon', rank: 'formation', rock: 'basalt', from: 'miocene', to: 'miocene', made: 'Dark basalt, in columns', also: ['miles canyon'], note: 'The walls of Miles Canyon, at Whitehorse. The rapids they made gave the city its name.' },
		skukum: { name: 'Mount Skukum volcanics', short: 'Skukum', rank: 'formation', rock: 'tuff', from: 'paleocene', to: 'eocene', made: 'Rhyolite, andesite and tuff', more: 'metal', also: ['skukum', 'mount skukum'], note: 'Old volcanoes southwest of Whitehorse. Mount Skukum was a gold mine in the 1980s.' },
		carmacks: { name: 'Carmacks Group', rank: 'group', rock: 'basalt', from: 'campanian', to: 'maastrichtian', made: 'Basalt and andesite, on sandstone and tuff', also: ['carmacks'], note: 'Lava that once covered much of the middle of Yukon, about 70 million years ago.' },
		mountnansen: { name: 'Mount Nansen Group', rank: 'group', rock: 'tuff', from: 'albian', to: 'albian', made: 'Andesite, rhyolite and tuff', more: 'metal', also: ['mount nansen'], note: 'West of Carmacks. There’s gold and silver in veins near it.' },
		tantalus: { name: 'Tantalus', rank: 'formation', rock: 'gravel', from: 'oxfordian', to: 'hauterivian', band: 'cretaceous', made: 'Chert conglomerate, sandstone and coal', more: 'coal', note: 'Rivers, once the sea had gone. The coal was mined at Tantalus Butte, by Carmacks, and at Whitehorse Coal.' },
		laberge: { name: 'Laberge Group', rank: 'group', rock: 'sand', from: 'sinemurian', to: 'bajocian', thick: 'About 3,000 m', made: 'Sandstone, conglomerate, shale and tuff', also: ['laberge'], note: 'What eroded off the islands, as they ran into North America. Around Lake Laberge.' },
		tanglefoot: { name: 'Tanglefoot', rank: 'formation', rock: 'sand', from: 'pliensbachian', to: 'bajocian', in: 'laberge', made: 'Sandstone, shale and conglomerate, with some coal', more: 'coal source', note: 'The shore, in the north by Carmacks. It has the trough’s best chance of oil and gas.' },
		nordenskiold: { name: 'Nordenskiold', rank: 'formation', rock: 'tuff', from: 'pliensbachian', to: 'pliensbachian', in: 'laberge', made: 'Green-grey tuff and sandstone, full of crystals', also: ['nordenskiold dacite'], note: 'Ash from big eruptions, close by. A good marker inside the Laberge.' },
		richthofen: { name: 'Richthofen', rank: 'formation', rock: 'mud', from: 'sinemurian', to: 'pliensbachian', in: 'laberge', made: 'Thin beds of siltstone, mudstone and sandstone, with conglomerate', note: 'The deep side, in the south. Its younger part’s about the same age as the Tanglefoot.' },
		aksala: { name: 'Aksala', rank: 'group', rock: 'lime', from: 'late-triassic', to: 'late-triassic', made: 'Limestone, sandstone, shale and conglomerate', also: ['lewes river'], note: 'What piled up around the volcanoes. Officially it’s a formation, split into three members.' },
		mandanna: { name: 'Mandanna', rank: 'formation', rock: 'sand', from: 'late-triassic', to: 'late-triassic', in: 'aksala', made: 'Red and green sandstone, shale and conglomerate', note: 'Tidal flats and rivers.' },
		hancock: { name: 'Hancock', rank: 'formation', rock: 'lime', from: 'late-triassic', to: 'late-triassic', in: 'aksala', made: 'White to grey limestone, with reefs', more: 'metal fossils', note: 'Grey Mountain and Lime Peak. Whitehorse’s copper formed where granite hit it.' },
		casca: { name: 'Casca', rank: 'formation', rock: 'silt', from: 'late-triassic', to: 'late-triassic', in: 'aksala', made: 'Calcareous sandstone, shale and thin limestone', note: 'A quieter sea.' },
		povoas: { name: 'Povoas', rank: 'formation', rock: 'basalt', from: 'late-triassic', to: 'late-triassic', made: 'Basalt, andesite and volcanic breccia', more: 'metal', note: 'The islands themselves. The bottom of the Lewes River Group.' },
		joemountain: { name: 'Joe Mountain', rank: 'formation', rock: 'basalt', from: 'middle-triassic', to: 'middle-triassic', made: 'Basalt, gabbro and chert', note: 'East of Whitehorse. Older volcanoes.' },
		takhini: { name: 'Takhini assemblage', short: 'Takhini', rank: 'formation', rock: 'schist', band: 'carboniferous', age: 'About 350 to 270 million years', made: 'Metamorphosed basalt, tuff and limestone', also: ['takhini'], note: 'The floor under it all, and the oldest part of Stikinia.' },

		// ── Eagle Plain ──
		eagleplain: { name: 'Eagle Plain Group', rank: 'group', rock: 'sand', from: 'albian', to: 'campanian', made: 'Sandstone and shale, in turns', more: 'gas', also: ['eagle plain'], note: 'Two sands and two shales, on every hill along the Dempster. A 2021 study of its ash beds moved the ages of its parts, so they may shift again.' },
		codycreek: { name: 'Cody Creek', rank: 'formation', rock: 'sand', from: 'campanian', to: 'campanian', in: 'eagleplain', made: 'Sandstone, with some shale and coal', note: 'The top. The coast moved out one last time.' },
		burnthillcreek: { name: 'Burnthill Creek', rank: 'formation', rock: 'mud', from: 'santonian', to: 'campanian', in: 'eagleplain', made: 'Dark shale and siltstone', note: 'About the same as the Smoking Hills, on the coast.' },
		fishingbranch: { name: 'Fishing Branch', rank: 'formation', rock: 'sand', from: 'turonian', to: 'turonian', in: 'eagleplain', made: 'Sandstone, with some shale', more: 'gas', note: 'A shallow sea.' },
		parkin: { name: 'Parkin', rank: 'formation', rock: 'mud', from: 'albian', to: 'turonian', in: 'eagleplain', made: 'Shale over sandstone', more: 'gas', note: 'Its bottom sand has gas. About the same as the Boundary Creek.' },
		whitestoneriver: { name: 'Whitestone River', rank: 'formation', rock: 'mud', from: 'albian', to: 'albian', made: 'Grey shale and siltstone, with some sandstone', note: 'Mud, as the mountains to the south went up.' },
		sharpmountain: { name: 'Sharp Mountain', rank: 'formation', rock: 'gravel', from: 'albian', to: 'albian', made: 'Conglomerate, sandstone and shale', note: 'Coarse stuff off the new mountains, on the west side.' },

		// ── The North Slope ──
		reindeer: { name: 'Reindeer', rank: 'formation', rock: 'sand', from: 'paleocene', to: 'eocene', made: 'Sand, gravel, silt and coal', more: 'coal gas', also: ['aklak', 'taglu'], note: 'A big delta, before the Mackenzie’s. There’s much more of it in the Northwest Territories.' },
		fishriver: { name: 'Fish River Group', rank: 'group', rock: 'sand', from: 'maastrichtian', to: 'paleocene', band: 'paleogene', made: 'Shale, then sandstone and conglomerate', also: ['fish river'], note: 'The start of that delta, on the coast.' },
		moosechannel: { name: 'Moose Channel', rank: 'formation', rock: 'sand', from: 'maastrichtian', to: 'paleocene', band: 'paleogene', in: 'fishriver', made: 'Sandstone, conglomerate and shale, with coal', more: 'coal', note: 'The delta builds out.' },
		tentisland: { name: 'Tent Island', rank: 'formation', rock: 'mud', from: 'maastrichtian', to: 'maastrichtian', in: 'fishriver', made: 'Grey shale, with a sand at the bottom', also: ['cuesta creek'], note: 'The sea in front of the delta.' },
		smokinghills: { name: 'Smoking Hills', rank: 'formation', rock: 'mud', from: 'santonian', to: 'campanian', made: 'Black shale, rich in organic matter, with ash', more: 'source', note: 'Named for the hills by Paulatuk that burn on their own.' },
		boundarycreek: { name: 'Boundary Creek', rank: 'formation', rock: 'mud', from: 'cenomanian', to: 'turonian', made: 'Black shale, with ash and ironstone', more: 'source', note: 'Oil source rock.' },
		rapidcreek: { name: 'Rapid Creek', rank: 'formation', rock: 'silt', from: 'albian', to: 'albian', made: 'Phosphate ironstone and shale', more: 'fossils', note: 'Known around the world for rare phosphate crystals. Lazulite, Yukon’s gemstone, comes from here.' },
		blowriver: { name: 'Blow River', rank: 'formation', rock: 'silt', from: 'albian', to: 'albian', made: 'Shale, sandstone and conglomerate', note: 'The deep trough beside the Rapid Creek.' },
		ratriver: { name: 'Rat River', rank: 'formation', rock: 'sand', from: 'barremian', to: 'aptian', made: 'Sandstone and shale', note: 'The land came up a bit.' },
		mountgoodenough: { name: 'Mount Goodenough', rank: 'formation', rock: 'mud', from: 'hauterivian', to: 'barremian', thick: 'About 450 to 900 m, by the delta', made: 'Dark grey shale and siltstone, on a thin sand', note: 'Mud, over a major unconformity.' },
		parsons: { name: 'Parsons Group', rank: 'group', rock: 'sand', from: 'berriasian', to: 'hauterivian', made: 'Sandstone, with a shale in the middle', also: ['parsons'], note: 'Three layers. The Parsons Lake gas field, near Inuvik, is in it.' },
		kamik: { name: 'Kamik', rank: 'formation', rock: 'sand', from: 'valanginian', to: 'hauterivian', in: 'parsons', thick: 'Up to about 800 m, by the delta', made: 'White quartz sandstone, shale and coal', more: 'gas coal', note: 'Rivers and deltas.' },
		mcguire: { name: 'McGuire', rank: 'formation', rock: 'mud', from: 'valanginian', to: 'valanginian', in: 'parsons', thick: 'About 15 to 264 m, by the delta', made: 'Dark shale and siltstone', note: 'The sea comes back for a while.' },
		martincreek: { name: 'Martin Creek', rank: 'formation', rock: 'sand', from: 'berriasian', to: 'valanginian', in: 'parsons', thick: 'About 100 to 200 m, by the delta', made: 'Fine sandstone', note: 'A beach and what’s in front of it.' },
		husky: { name: 'Husky', rank: 'formation', rock: 'mud', from: 'oxfordian', to: 'berriasian', band: 'cretaceous', made: 'Dark grey shale, with sandstone', more: 'source', note: 'Quiet, muddy sea.' },
		porcupineriver: { name: 'Porcupine River', rank: 'formation', rock: 'sand', from: 'oxfordian', to: 'tithonian', made: 'Sandstone, with siltstone', note: 'Along the Porcupine, above Old Crow. The sandy side of the Husky.' },
		bugcreek: { name: 'Bug Creek Group', rank: 'group', rock: 'sand', from: 'sinemurian', to: 'oxfordian', made: 'Sandstone and siltstone, with shale', also: ['bug creek'], note: 'Sheets of sand from the east.' },
		kingak: { name: 'Kingak', rank: 'formation', rock: 'mud', from: 'hettangian', to: 'tithonian', made: 'Black shale and siltstone', more: 'source', note: 'The same time as the Bug Creek and more, in deeper water. It carries on into Alaska, where it fed some of Prudhoe Bay’s oil.' },
		shublik: { name: 'Shublik', rank: 'formation', rock: 'lime', from: 'middle-triassic', to: 'late-triassic', made: 'Dark limestone and shale, with phosphate', more: 'source fossils', note: 'Thin and shelly. In Alaska, it’s the main source of Prudhoe Bay’s oil.' },
		sadlerochit: { name: 'Sadlerochit Group', rank: 'group', rock: 'sand', from: 'permian', to: 'permian', made: 'Sandstone, siltstone and limestone', also: ['sadlerochit', 'echooka'], note: 'Prudhoe Bay’s reservoir, in Alaska. Thin here.' },
		lisburne: { name: 'Lisburne Group', rank: 'group', rock: 'lime', from: 'visean', to: 'moscovian', made: 'Limestone, with chert', also: ['lisburne', 'alapah', 'wahoo'], note: 'The pale cliffs in the British Mountains, in Ivvavik National Park.' },
		kayak: { name: 'Kayak', rank: 'formation', rock: 'mud', from: 'tournaisian', to: 'visean', made: 'Black shale, with thin limestone and coal', note: 'A muddy shore.' },
		kekiktuk: { name: 'Kekiktuk', rank: 'formation', rock: 'gravel', from: 'tournaisian', to: 'tournaisian', made: 'Quartz and chert conglomerate, and sandstone', note: 'Gravel on eroded mountains.' },
		neruokpuk: { name: 'Neruokpuk', rank: 'formation', rock: 'schist', age: 'About 720 to 430 million years', made: 'Folded slate, quartzite and limestone', note: 'What those mountains were made of. The Firth River cuts through it.' },

		// ── The Peel ──
		trevor: { name: 'Trevor', rank: 'formation', rock: 'sand', from: 'cenomanian', to: 'turonian', made: 'Sandstone and shale', note: 'Caps the plateau.' },
		slaterriver: { name: 'Slater River', rank: 'formation', rock: 'mud', from: 'albian', to: 'turonian', made: 'Black shale, with thin ash', more: 'source', note: 'Deeper water, beside the Trevor and under it.' },
		arcticred: { name: 'Arctic Red', rank: 'formation', rock: 'mud', from: 'albian', to: 'albian', made: 'Grey shale and siltstone', note: 'Thick, soft mud. It slides, all along the Peel.' },
		martinhouse: { name: 'Martin House', rank: 'formation', rock: 'sand', from: 'aptian', to: 'albian', made: 'Sandstone and shale', note: 'The sea, coming back after a hiatus of over 200 million years.' },

		// ── Permian to Carboniferous ──
		junglecreek: { name: 'Jungle Creek', rank: 'formation', rock: 'sand', from: 'permian', to: 'permian', made: 'Sandstone, shale and limestone', more: 'gas fossils', note: 'Good fossils. Has gas shows.' },
		ettrain: { name: 'Ettrain', rank: 'formation', rock: 'lime', from: 'moscovian', to: 'gzhelian', made: 'Limestone, with chert', note: 'A clear, shallow sea.' },
		blackie: { name: 'Blackie', rank: 'formation', rock: 'mud', from: 'bashkirian', to: 'gzhelian', made: 'Dark shale and calcareous siltstone', more: 'source', note: 'Deeper water, in front of the Ettrain.' },
		hartriver: { name: 'Hart River', rank: 'formation', rock: 'lime', from: 'visean', to: 'bashkirian', made: 'Limestone and shale, with sandstone', more: 'oil gas source', also: ['chance', 'canoe river', 'alder'], note: 'Has the Chance field: the first oil found in Yukon, around 1960. The Chance sandstone’s a member of it.' },
		fordlake: { name: 'Ford Lake', rank: 'formation', rock: 'mud', from: 'famennian', to: 'visean', band: 'carboniferous', made: 'Black shale', more: 'source', note: 'Rich, and thick.' },

		// ── Devonian ──
		tuttle: { name: 'Tuttle', rank: 'formation', rock: 'sand', from: 'famennian', to: 'tournaisian', band: 'carboniferous', made: 'Sandstone, conglomerate and shale', more: 'gas', note: 'Coarse sand off mountains to the north and west. The Peel’s main target for gas.' },
		imperial: { name: 'Imperial', rank: 'formation', rock: 'silt', from: 'frasnian', to: 'famennian', made: 'Shale, siltstone and sandstone', note: 'Thousands of metres of it in places. The sea filled up from the north.' },
		canol: { name: 'Canol', rank: 'formation', rock: 'mud', from: 'givetian', to: 'frasnian', made: 'Black, hard, silica-rich shale', more: 'source', note: 'Norman Wells’ source rock, across the border.' },
		ogilvie: { name: 'Ogilvie', rank: 'formation', rock: 'lime', from: 'emsian', to: 'givetian', made: 'Grey limestone, with reefs', more: 'fossils', note: 'The grey ridges of the Ogilvie Mountains, along the Dempster.' },
		michelle: { name: 'Michelle', rank: 'formation', rock: 'mud', from: 'pragian', to: 'emsian', made: 'Dark limestone and shale', also: ['mount dewdney'], note: 'The Mount Dewdney’s about the same age, with more dolomite.' },
		hume: { name: 'Hume', rank: 'formation', rock: 'lime', from: 'eifelian', to: 'eifelian', made: 'Grey, fossil-rich limestone', more: 'fossils', note: 'The easiest layer to spot in the Peel and the Mackenzie Mountains.' },
		landry: { name: 'Landry', rank: 'formation', rock: 'lime', from: 'emsian', to: 'eifelian', made: 'Pale limestone, with pellets', note: 'A very shallow, quiet shelf.' },
		arnica: { name: 'Arnica', rank: 'formation', rock: 'dolomite', from: 'emsian', to: 'emsian', made: 'Dark, laminated dolomite', note: 'The same shelf, a bit earlier.' },
		bearrock: { name: 'Bear Rock', rank: 'formation', rock: 'dolomite', from: 'emsian', to: 'emsian', made: 'Dolomite and limestone breccia', more: 'gypsum', also: ['fort norman'], note: 'It fell in on itself when the anhydrite in it dissolved. Deep down, the anhydrite’s still there.' },
		tatsieta: { name: 'Tatsieta', rank: 'formation', rock: 'lime', from: 'pragian', to: 'emsian', made: 'Limestone, dolomite and green shale', note: 'Tidal flats.' },
		peel: { name: 'Peel', rank: 'formation', rock: 'dolomite', from: 'ludlow', to: 'lochkovian', band: 'devonian', made: 'Pale dolomite and limestone', also: ['delorme'], note: 'Part of the Delorme Group.' },

		// ── Silurian to Cambrian ──
		mountkindle: { name: 'Mount Kindle', rank: 'formation', rock: 'dolomite', from: 'katian', to: 'llandovery', band: 'silurian', made: 'Dark dolomite, with corals', more: 'fossils', note: 'The top of the Ronning Group.' },
		franklinmountain: { name: 'Franklin Mountain', rank: 'formation', rock: 'dolomite', from: 'furongian', to: 'floian', band: 'ordovician', made: 'Pale dolomite, with chert', also: ['ronning'], note: 'It covers most of the western Arctic. The bottom of the Ronning Group.' },
		roadriverwhole: { name: 'Road River (not split)', short: 'Road River', rank: 'formation', rock: 'mud', from: 'furongian', to: 'emsian', band: 'devonian', made: 'Black shale and chert, with limestone', more: 'source', note: 'The deep water west of the shelf: the Richardson and Blackstone troughs. In the Selwyn Basin it’s split up.' },
		bouvette: { name: 'Bouvette', rank: 'formation', rock: 'dolomite', from: 'furongian', to: 'lochkovian', band: 'devonian', made: 'Thick, pale dolomite and limestone', note: 'The shelf beside the Road River: the whole Ronning and Delorme, in one.' },
		taiga: { name: 'Taiga', rank: 'formation', rock: 'lime', from: 'miaolingian', to: 'furongian', made: 'Limestone and dolomite', note: 'The first wide shelf.' },
		slatscreek: { name: 'Slats Creek', rank: 'formation', rock: 'sand', from: 'cambrian-series-2', to: 'miaolingian', made: 'Red and brown sandstone, siltstone and shale', note: 'Sand and mud over a rifted sea floor.' },
		illtyd: { name: 'Illtyd', rank: 'formation', rock: 'lime', from: 'cambrian-series-2', to: 'cambrian-series-2', made: 'Limestone, with small reefs', more: 'fossils', note: 'Some of the first reefs built by animals.' },
		precambrian: { name: 'Precambrian rock', short: 'Precambrian', rank: 'formation', rock: 'silt', age: 'About 1,660 to 540 million years', made: 'Slate, siltstone, dolomite and quartzite', also: ['precambrian', 'basement', 'proterozoic'], note: 'Not granite here: it’s old sea floor, many kilometres thick. See the Wernecke Mountains.' },

		// ── Selwyn Basin ──
		southfork: { name: 'South Fork volcanics', short: 'South Fork', rank: 'formation', rock: 'tuff', from: 'albian', to: 'cenomanian', made: 'Rhyolite and tuff', also: ['south fork'], note: 'Giant volcanoes that fell in on themselves, by Ross River and the Canol Road. Yukon’s granite belts are about the same age.' },
		joneslake: { name: 'Jones Lake', rank: 'formation', rock: 'silt', from: 'early-triassic', to: 'late-triassic', made: 'Calcareous siltstone, sandstone and shale', note: 'Brown and platy. The last of the sea here.' },
		mountchristie: { name: 'Mount Christie', rank: 'formation', rock: 'mud', from: 'bashkirian', to: 'permian', band: 'permian', made: 'Green and grey chert and shale', note: 'Deep, quiet sea.' },
		kenohill: { name: 'Keno Hill Quartzite', short: 'Keno Hill', rank: 'formation', rock: 'sand', from: 'visean', to: 'serpukhovian', made: 'Hard, dark quartzite, with slate', more: 'metal', also: ['keno', 'keno hill'], note: 'Keno City’s silver is in veins that cut it. One of the richest silver camps in the world, mined since 1913.' },
		tsichu: { name: 'Tsichu Group', rank: 'group', rock: 'sand', from: 'visean', to: 'moscovian', made: 'Quartz sandstone, shale and limestone', also: ['tsichu'], note: 'The Keno Hill’s match, by Macmillan Pass.' },
		earn: { name: 'Earn Group', rank: 'group', rock: 'mud', from: 'emsian', to: 'tournaisian', band: 'carboniferous', made: 'Black shale, chert, sandstone and conglomerate', also: ['earn'], note: 'The sea floor rifted, and hot, metal-rich water came up through the faults.' },
		prevost: { name: 'Prevost', rank: 'formation', rock: 'silt', from: 'famennian', to: 'tournaisian', band: 'carboniferous', in: 'earn', made: 'Shale, sandstone and chert conglomerate', note: 'Sand and gravel pouring into the deep.' },
		portraitlake: { name: 'Portrait Lake', rank: 'formation', rock: 'mud', from: 'emsian', to: 'frasnian', in: 'earn', made: 'Black, silica-rich shale and chert', more: 'metal source', note: 'Tom and Jason, at Macmillan Pass: zinc, lead, silver and barite deposited on the sea floor. Found in the 1950s and 1970s, and never mined.' },
		roadriver: { name: 'Road River Group', rank: 'group', rock: 'mud', from: 'floian', to: 'ludlow', band: 'silurian', made: 'Black shale and chert, then orange siltstone', also: ['road river'], note: 'Nearly 100 million years of quiet, deep sea.' },
		steel: { name: 'Steel', rank: 'formation', rock: 'silt', from: 'wenlock', to: 'ludlow', in: 'roadriver', made: 'Orange, burrowed siltstone and mudstone', note: 'The one time there was enough oxygen for worms.' },
		duolake: { name: 'Duo Lake', rank: 'formation', rock: 'mud', from: 'floian', to: 'llandovery', band: 'silurian', in: 'roadriver', made: 'Black shale and chert, with graptolites', more: 'metal source fossils', also: ['howards pass'], note: 'Howards Pass, on the NWT border: one of the biggest zinc and lead deposits known, and not mined.' },
		menziecreek: { name: 'Menzie Creek', rank: 'formation', rock: 'basalt', from: 'floian', to: 'llandovery', band: 'silurian', in: 'roadriver', made: 'Basalt and volcanic breccia', note: 'By Faro.' },
		rabbitkettle: { name: 'Rabbitkettle', rank: 'formation', rock: 'lime', from: 'furongian', to: 'tremadocian', band: 'ordovician', made: 'Thin, wavy limestone and shale', also: ['vangorda'], note: 'Lime mud off the shelf. Called the Vangorda near Faro.' },
		gulllake: { name: 'Gull Lake', rank: 'formation', rock: 'mud', from: 'cambrian-series-2', to: 'miaolingian', made: 'Shale and siltstone, with limestone and conglomerate', more: 'metal', also: ['mount mye', 'faro', 'grum', 'anvil'], note: 'Near Faro it’s metamorphosed to schist, and called the Mount Mye. The Faro and Grum zinc and lead were by its top, and Faro was one of the biggest mines of its kind in the world, on and off from 1969 to 1998.' },
		hyland: { name: 'Hyland Group', rank: 'group', rock: 'sand', age: 'About 600 to 520 million years', made: 'Coarse sandstone, shale and limestone', also: ['hyland'], note: 'Sand off the old continent, all the way across the basin. A few of the gold deposits by Mayo are in it.' },
		narchilla: { name: 'Narchilla', rank: 'formation', rock: 'mud', from: 'terreneuvian', to: 'terreneuvian', in: 'hyland', made: 'Red and green slate, with sandstone', note: 'Worm trails that say it’s Cambrian.' },
		algae: { name: 'Algae', rank: 'formation', rock: 'lime', in: 'hyland', age: 'About 550 to 539 million years', made: 'Pale limestone', note: 'A marker, right near the end of the Precambrian.' },
		yusezyu: { name: 'Yusezyu', rank: 'formation', rock: 'sand', in: 'hyland', age: 'About 600 to 550 million years', thick: 'Over 3,000 m', made: 'Coarse, gritty sandstone and slate', more: 'metal', note: 'The bottom, as far as anyone’s seen.' },

		// ── Liard Basin ──
		wapiti: { name: 'Wapiti', rank: 'formation', rock: 'sand', from: 'campanian', to: 'maastrichtian', made: 'Sandstone, conglomerate and coal', note: 'Rivers. The hilltops.' },
		kotaneelee: { name: 'Kotaneelee', rank: 'formation', rock: 'mud', from: 'santonian', to: 'campanian', made: 'Dark shale and siltstone', note: 'Named for the range just west of the gas field.' },
		fortnelson: { name: 'Fort Nelson (Dunvegan)', short: 'Fort Nelson', rank: 'formation', rock: 'sand', from: 'cenomanian', to: 'cenomanian', made: 'Conglomerate, sandstone and coal', also: ['fort nelson', 'dunvegan'], note: 'A river delta off the mountains.' },
		fortstjohn: { name: 'Fort St. John Group', rank: 'group', rock: 'mud', from: 'albian', to: 'cenomanian', made: 'Shale, with two sandstones', also: ['fort st. john'], note: 'The sea that split North America in two.' },
		sully: { name: 'Sully', rank: 'formation', rock: 'mud', from: 'cenomanian', to: 'cenomanian', in: 'fortstjohn', made: 'Dark shale', note: 'Has the fish scales marker in it.' },
		sikanni: { name: 'Sikanni', rank: 'formation', rock: 'sand', from: 'albian', to: 'cenomanian', in: 'fortstjohn', made: 'Fine sandstone and shale', note: 'A shallow sea.' },
		lepine: { name: 'Lepine', rank: 'formation', rock: 'mud', from: 'albian', to: 'albian', in: 'fortstjohn', made: 'Dark shale and siltstone', note: 'Deep mud.' },
		scatter: { name: 'Scatter', rank: 'formation', rock: 'sand', from: 'albian', to: 'albian', in: 'fortstjohn', made: 'Green-grey sandstone, siltstone and shale', note: 'Has gas in BC.' },
		garbutt: { name: 'Garbutt', rank: 'formation', rock: 'mud', from: 'albian', to: 'albian', in: 'fortstjohn', made: 'Dark shale', more: 'source', note: 'Has a radioactive zone near its base, a good marker on a gamma ray log.' },
		chinkeh: { name: 'Chinkeh', rank: 'formation', rock: 'sand', from: 'barremian', to: 'albian', made: 'Sandstone and conglomerate', more: 'gas', note: 'Patchy: valleys and beaches, on a major unconformity. It has gas in BC.' },
		toadgrayling: { name: 'Toad and Grayling', rank: 'formation', rock: 'silt', from: 'early-triassic', to: 'middle-triassic', made: 'Calcareous siltstone, sandstone and shale', also: ['toad', 'grayling'], note: 'It pinches out eastward. BC splits it in two.' },
		fantasque: { name: 'Fantasque', rank: 'formation', rock: 'mud', from: 'permian', to: 'permian', made: 'Dark, hard chert', note: 'Skeletons of sponges and plankton. Thin, and very easy to pick.' },
		mattson: { name: 'Mattson', rank: 'formation', rock: 'sand', from: 'serpukhovian', to: 'moscovian', made: 'Sandstone, with shale and limestone', more: 'gas', note: 'A huge delta from the north. Has gas at Kotaneelee and over the border.' },
		besariver: { name: 'Besa River', rank: 'formation', rock: 'mud', from: 'givetian', to: 'visean', band: 'carboniferous', made: 'Black, silica-rich shale', more: 'gas source', note: 'It’s one of the biggest shale gas targets in Canada, and hardly drilled. The names to the east, like Fort Simpson and Flett, all pass into it.' },
		nahanni: { name: 'Nahanni', rank: 'formation', rock: 'lime', from: 'eifelian', to: 'givetian', made: 'Grey limestone, turned to dolomite in places', more: 'gas', note: 'The gas at Kotaneelee, over 3 km down. It ran from 1991 to 2012, and was Yukon’s only big gas field.' },
		headless: { name: 'Headless', rank: 'formation', rock: 'mud', from: 'eifelian', to: 'eifelian', made: 'Calcareous shale and limestone', note: 'A thin, muddy break.' },
		manetoe: { name: 'Manetoe', rank: 'formation', rock: 'dolomite', from: 'emsian', to: 'eifelian', made: 'Coarse white dolomite, full of holes', more: 'gas', note: 'Not a depositional layer: hot water made it (hydrothermal dolomite), out of the Arnica, the Landry and the Nahanni. The best reservoir in the area.' },
		sombre: { name: 'Sombre', rank: 'formation', rock: 'dolomite', from: 'lochkovian', to: 'pragian', made: 'Grey dolomite', note: 'A thick shelf.' },
		sunblood: { name: 'Sunblood', rank: 'formation', rock: 'lime', from: 'darriwilian', to: 'sandbian', made: 'Red-orange limestone and dolomite', note: 'Virginia Falls, in the Nahanni, pours over it.' },

		// ── The Wernecke and Ogilvie mountains: old rock ──
		windermere: { name: 'Windermere Supergroup', short: 'Windermere', rank: 'group', rock: 'silt', age: 'About 717 to 540 million years', made: 'Till, shale, sandstone, limestone and iron formation', also: ['windermere'], note: 'What piled up as the old supercontinent, Rodinia, split. It runs from here to California.' },
		blueflower: { name: 'Blueflower', rank: 'formation', rock: 'silt', in: 'windermere', age: 'About 560 to 540 million years', made: 'Shale, sandstone and limestone', more: 'fossils', note: 'Imprints of some of the first big living things.' },
		gametrail: { name: 'Gametrail', rank: 'formation', rock: 'dolomite', in: 'windermere', age: 'About 575 to 560 million years', made: 'Pale dolomite and limestone', note: 'A shelf.' },
		sheepbed: { name: 'Sheepbed', rank: 'formation', rock: 'mud', in: 'windermere', age: 'About 635 to 575 million years', made: 'Black shale, on a thin pale dolomite', note: 'The dolomite at the bottom came right after a worldwide ice age, 635 million years ago. The same thin cap’s been found all over the world.' },
		keele: { name: 'Keele', rank: 'formation', rock: 'lime', in: 'windermere', age: 'About 645 to 635 million years', made: 'Limestone, sandstone and shale', also: ['ice brook'], note: 'A shelf between two worldwide ice ages. The Ice Brook, a till from the second, sits on it in places.' },
		twitya: { name: 'Twitya', rank: 'formation', rock: 'mud', in: 'windermere', age: 'About 660 to 645 million years', made: 'Dark shale and siltstone', more: 'fossils', note: 'Deep water after the first one. Has round imprints that may be the oldest large fossils known.' },
		rapitan: { name: 'Rapitan Group', rank: 'group', rock: 'till', age: 'About 717 to 660 million years', made: 'Till, red mudstone and iron formation', more: 'metal', also: ['rapitan', 'crest', 'sayunei', 'shezal'], note: 'Ice reached the sea at the equator. The Crest iron deposit, on the Snake River, has billions of tonnes, and nobody’s mined it.' },
		mountharper: { name: 'Mount Harper Group', rank: 'group', rock: 'basalt', age: 'About 750 to 717 million years', made: 'Conglomerate, then basalt and rhyolite', also: ['mount harper'], note: 'Rifts and volcanoes, just before the ice. In the Ogilvies, by Tombstone.' },
		callisonlake: { name: 'Callison Lake', rank: 'formation', rock: 'dolomite', age: 'About 780 to 740 million years', made: 'Dolomite, chert and black shale', more: 'fossils', note: 'Has tiny vase-shaped fossils of early complex life.' },
		fifteenmile: { name: 'Fifteenmile Group', rank: 'group', rock: 'dolomite', age: 'About 850 to 780 million years', made: 'Shale and dolomite, with reefs', more: 'fossils', also: ['fifteenmile'], note: 'Reefs built by microbes, hundreds of metres high. Some of the oldest known shells, or scales, came out of it.' },
		hematitecreek: { name: 'Hematite Creek Group', rank: 'group', rock: 'silt', age: 'About 1,000 to 850 million years', made: 'Dolomite, shale and sandstone', also: ['hematite creek'], note: 'The edge of what’s much thicker in the Mackenzie Mountains.' },
		pinguicula: { name: 'Pinguicula Group', rank: 'group', rock: 'silt', age: 'About 1,380 million years, or a bit younger', made: 'Sandstone, siltstone, orange dolomite', also: ['pinguicula'], note: 'On an angular unconformity, over tilted and eroded Wernecke. Its age is only roughly known.' },
		wernecke: { name: 'Wernecke Supergroup', short: 'Wernecke', rank: 'group', rock: 'silt', age: 'About 1,660 to 1,600 million years', made: 'Siltstone, shale, sandstone and dolomite', also: ['wernecke'], note: 'Yukon’s oldest rock, and about 13 km thick. The bottom’s never been seen.' },
		werneckebreccia: { name: 'Wernecke breccia', rank: 'formation', rock: 'gravel', in: 'wernecke', age: 'About 1,600 million years', made: 'Breccia, stained red, green and pink', more: 'metal uranium', note: 'Blasted up through the rest by hot, salty water, about 1,600 million years ago. Has iron, copper, uranium, cobalt and gold, much like Olympic Dam in Australia.' },
		gillespielake: { name: 'Gillespie Lake', rank: 'formation', rock: 'dolomite', in: 'wernecke', age: 'Over about 1,600 million years', made: 'Orange dolomite and siltstone', more: 'fossils', note: 'Orange cliffs, with stromatolites.' },
		quartet: { name: 'Quartet', rank: 'formation', rock: 'silt', in: 'wernecke', age: 'Over about 1,600 million years', made: 'Dark siltstone, shale and sandstone', note: 'Thick and dull.' },
		fairchildlake: { name: 'Fairchild Lake', rank: 'formation', rock: 'silt', in: 'wernecke', age: 'Under about 1,660 million years', made: 'Siltstone, sandstone and limestone', note: 'The oldest rock you can see in Yukon.' },
	};
	for (const [id, unit] of Object.entries(UNITS)) unit.id = id;

	const SHIELD = [
		{ name: 'Yukon-Tanana', where: 'Dawson City to Teslin, and around Finlayson Lake', what: 'An old chain of volcanoes that broke off North America, then came back. Mostly schist and gneiss, about 390 to 250 million years old, with some that’s older.', parts: [
			['Klondike Schist', 'The hard rock under the creeks at Dawson City. The gold in the gravel most likely came from quartz veins in it.'],
			['Finlayson Lake', 'Copper, zinc, silver and gold at Wolverine and Kudz Ze Kayah.'],
			['Casino and Coffee', 'Copper, gold and molybdenum at Casino, about 74 million years old, and gold at Coffee. Neither was scraped by ice, so they’re deeply weathered.'],
		] },
		{ name: 'Slide Mountain', where: 'In slivers, by Clinton Creek and Watson Lake', what: 'The floor of the ocean that opened behind Yukon-Tanana.', parts: [
			['Clinton Creek', 'An asbestos mine from 1967 to 1978.'],
		] },
		{ name: 'Stikinia', where: 'Whitehorse to Carmacks', what: 'Islands, about 350 to 170 million years old. The base of the Whitehorse Trough.', parts: [
			['Minto', 'Copper and gold, in granite about 200 million years old.'],
			['Whitehorse Copper', 'Copper where granite met limestone. Mined on and off from 1900 to 1982.'],
		] },
		{ name: 'Quesnellia', where: 'East of the Teslin River', what: 'Much like Stikinia, on the other side of an ocean.', parts: [

		] },
		{ name: 'Cache Creek', where: 'Around Atlin and Marsh lakes', what: 'What’s left of that ocean: chert, limestone and slices of the mantle.', parts: [

		] },
		{ name: 'Kluane Schist', where: 'Around Kluane Lake and Haines Junction', what: 'Mud and sand from the sea in front of the coast, metamorphosed about 80 to 50 million years ago.', parts: [

		] },
		{ name: 'Wrangellia and Alexander', where: 'The Kluane Ranges and the St. Elias Mountains', what: 'Big pieces from far away, now next to the coast. The same Wrangellia as Vancouver Island.', parts: [
			['Nikolai', 'A thick pile of basalt, about 230 million years old.'],
			['Wellgreen', 'Nickel, copper, platinum and palladium, in what fed the Nikolai.'],
		] },
		{ name: 'Yakutat and Chugach', where: 'The far southwest, by Mount Logan and the Alaska border', what: 'The newest arrivals. The Yakutat’s still coming in, which is why the St. Elias Mountains are so high.', parts: [

		] },
		{ name: 'Granite', where: 'All over the south and middle', what: 'Mostly 115 to 60 million years old. Some of it brought gold or tungsten, in a belt from Dawson to the NWT.', parts: [
			['Dublin Gulch', 'The Eagle gold deposit, north of Mayo.'],
			['Tombstone', 'The peaks in Tombstone Park.'],
		] },
	];
	return { USES, UNITS, SHIELD };
})();
