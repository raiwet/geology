// New Brunswick's layers: what each one is. Where each one sits is in place.js. Saskatchewan's units.js explains each part.
// more is what a layer's known for. Old rock with no fossils has its age in years. Nothing here touches the page.
const Units = (function () {
	const USES = { gas: 'Gas', oil: 'Oil', source: 'Source rock', salt: 'Salt', potash: 'Potash', gypsum: 'Gypsum', water: 'Fresh water', stone: 'Quarried', coal: 'Coal', metal: 'Metals', fossils: 'Fossils' };

	const UNITS = {
		// ── The ice age ──
		drift: { name: 'Glacial drift', rank: 'formation', rock: 'till', from: 'pleistocene', to: 'holocene', made: 'Till, sand and gravel, with sea clay near the coast', more: 'water stone', also: ['drift', 'quaternary', 'overburden', 'surficial', 'till'], note: 'From the last ice sheet, and the sea that came in after it. A lot of the province’s wells and gravel pits are in it.' },

		// ── Fundy: Jurassic and Triassic ──
		fundy: { name: 'Fundy Group', rank: 'group', rock: 'sand', from: 'middle-triassic', to: 'hettangian', band: 'jurassic', made: 'Red sandstone, mudstone and conglomerate, with basalt', also: ['fundy'], note: 'The rift that opened as the Atlantic began. Most of it’s under the bay.' },
		darkharbour: { name: 'Dark Harbour basalt', short: 'Dark Harbour', rank: 'formation', rock: 'basalt', from: 'hettangian', to: 'hettangian', in: 'fundy', made: 'Thick, dark basalt flows', more: 'stone', also: ['grand manan basalt', 'dark harbour'], note: 'The west half of Grand Manan, and its highest cliffs. The same lava as Nova Scotia’s North Mountain, from about 201 million years ago.' },
		echocove: { name: 'Echo Cove', rank: 'formation', rock: 'sand', from: 'middle-triassic', to: 'late-triassic', in: 'fundy', made: 'Red sandstone, mudstone and conglomerate', note: 'Rivers and gravel fans, by St. Martins.' },
		quaco: { name: 'Quaco', rank: 'formation', rock: 'gravel', from: 'middle-triassic', to: 'middle-triassic', in: 'fundy', made: 'Conglomerate, with well-rounded quartzite stones', note: 'A big river. It’s in the sea cliffs at St. Martins.' },
		honeycombpoint: { name: 'Honeycomb Point', rank: 'formation', rock: 'sand', from: 'middle-triassic', to: 'middle-triassic', in: 'fundy', made: 'Red sandstone, with some conglomerate', note: 'The sea caves at St. Martins are close to it. Some of it was blown by wind. It could be a bit older than this.' },

		// ── Late Carboniferous ──
		pictou: { name: 'Pictou Group', rank: 'group', rock: 'sand', from: 'moscovian', to: 'permian', band: 'carboniferous', made: 'Grey and red sandstone and mudstone, with thin coal', more: 'coal water', also: ['pictou'], note: 'Rivers across a plain. Nearly flat, and it covers the whole eastern third of the province.' },
		tormentine: { name: 'Tormentine', rank: 'formation', rock: 'sand', from: 'kasimovian', to: 'permian', band: 'carboniferous', in: 'pictou', made: 'Red sandstone and mudstone', also: ['cape tormentine'], note: 'The youngest bedrock on the mainland, at the bridge to Prince Edward Island.' },
		richibucto: { name: 'Richibucto', rank: 'formation', rock: 'sand', from: 'moscovian', to: 'kasimovian', in: 'pictou', made: 'Grey and red sandstone, with mudstone', more: 'water', note: 'The low cliffs of the Northumberland shore, and Kouchibouguac.' },
		salisbury: { name: 'Salisbury', rank: 'formation', rock: 'mud', from: 'moscovian', to: 'moscovian', in: 'pictou', made: 'Red mudstone, with sandstone', note: 'Flat ground around Moncton.' },
		minto: { name: 'Minto', rank: 'formation', rock: 'sand', from: 'moscovian', to: 'moscovian', in: 'pictou', made: 'Grey sandstone and mudstone, with coal', more: 'coal', also: ['grand lake coal'], note: 'Coal was dug at Grand Lake as early as 1639, for sale in Boston, and until 2009. The seam was under a metre thick, but close to the surface.' },
		clifton: { name: 'Clifton', rank: 'formation', rock: 'sand', from: 'moscovian', to: 'moscovian', in: 'pictou', made: 'Grey sandstone and red mudstone, with thin coal', more: 'stone fossils', note: 'The cliffs at Grande-Anse and Stonehaven, east of Bathurst. Cut for grindstones, and known for tree trunks still standing.' },
		cumberland: { name: 'Cumberland Group', rank: 'group', rock: 'sand', from: 'bashkirian', to: 'moscovian', made: 'Grey sandstone, with mudstone', also: ['cumberland'], note: 'Big rivers and swamps.' },
		grandeanse: { name: 'Grande Anse', rank: 'formation', rock: 'sand', from: 'bashkirian', to: 'bashkirian', in: 'cumberland', made: 'Red and grey sandstone and mudstone', also: ['grand anse'], note: 'At the top of the Boss Point, by Rockport. Not the town near Bathurst.' },
		bosspoint: { name: 'Boss Point', rank: 'formation', rock: 'sand', from: 'bashkirian', to: 'bashkirian', in: 'cumberland', made: 'Thick, grey sandstone, with conglomerate and mudstone', more: 'stone fossils', note: 'Fossil logs lie all through it. Dorchester and Sackville cut building stone from it: the legislature in Fredericton and a lot of old Boston and New York.' },
		lancaster: { name: 'Lancaster', rank: 'formation', rock: 'sand', from: 'bashkirian', to: 'bashkirian', in: 'cumberland', made: 'Grey sandstone and black shale', more: 'fossils', also: ['fern ledges'], note: 'Fern Ledges, in west Saint John, is one of the most famous spots for Carboniferous plants. Marie Stopes, better known for birth control, worked out its age.' },
		ballslake: { name: 'Balls Lake', rank: 'formation', rock: 'gravel', from: 'bashkirian', to: 'bashkirian', in: 'cumberland', made: 'Red conglomerate, sandstone and mudstone', note: 'Under the Lancaster, and folded with it.' },

		// ── Middle Carboniferous ──
		mabou: { name: 'Mabou Group', rank: 'group', rock: 'gravel', from: 'visean', to: 'serpukhovian', made: 'Red conglomerate, sandstone and mudstone', also: ['mabou', 'hopewell', 'hopewell group'], note: 'Dry land again, after the salty sea.' },
		hopewellcape: { name: 'Hopewell Cape', rank: 'formation', rock: 'gravel', from: 'visean', to: 'serpukhovian', in: 'mabou', thick: 'Mostly under 1,000 m', made: 'Red conglomerate and sandstone', also: ['dorchester cape', 'hopewell rocks', 'enrage'], note: 'The flowerpots at Hopewell Rocks are carved from it, by the highest tides in the world. Its muddy top is the Dorchester Cape.' },
		maringouin: { name: 'Maringouin', rank: 'formation', rock: 'mud', from: 'visean', to: 'serpukhovian', in: 'mabou', made: 'Red mudstone and sandstone', note: 'Mud flats and rivers, on the peninsula of the same name.' },
		shin: { name: 'Shin', rank: 'formation', rock: 'gravel', from: 'visean', to: 'serpukhovian', in: 'mabou', made: 'Red conglomerate, sandstone and mudstone', also: ['newcastle creek', 'carlisle'], note: 'A thin sheet around the edge of the basin, near Fredericton.' },
		bathurstformation: { name: 'Bathurst', rank: 'formation', rock: 'gravel', from: 'visean', to: 'serpukhovian', in: 'mabou', made: 'Red conglomerate, sandstone and mudstone', note: 'The Shin’s match on the north shore.' },
		cumberlandhill: { name: 'Cumberland Hill volcanics', short: 'Cumberland Hill', rank: 'formation', rock: 'basalt', from: 'visean', to: 'visean', made: 'Basalt and rhyolite', also: ['cumberland hill', 'hardwood ridge', 'royal road'], note: 'Some of the only volcanoes this young in the province. The Hardwood Ridge basalt is one of them.' },
		bonaventure: { name: 'Bonaventure', rank: 'formation', rock: 'gravel', from: 'visean', to: 'visean', made: 'Red conglomerate and sandstone', note: 'Carries on from Quebec’s side of the bay. Heron Island and the shore at Jacquet River.' },
		lacoulee: { name: 'La Coulée', rank: 'formation', rock: 'lime', from: 'visean', to: 'visean', made: 'Crusts of lime, and limestone conglomerate', note: 'Groundwater turned it to limestone, at the edge of the Windsor sea.' },
		windsor: { name: 'Windsor Group', rank: 'group', rock: 'salt', from: 'visean', to: 'visean', made: 'Limestone, anhydrite, salt and potash', more: 'potash salt gypsum gas', also: ['windsor'], note: 'A warm sea that flooded in and dried up, many times.' },
		limekilnbrook: { name: 'Lime-kiln Brook', rank: 'formation', rock: 'lime', from: 'visean', to: 'visean', in: 'windsor', made: 'Limestone, with red mudstone and gypsum', more: 'fossils', also: ['lime kiln brook'], note: 'The later floods, each one a thin bed of limestone.' },
		cloverhill: { name: 'Clover Hill', rank: 'formation', rock: 'gypsum', from: 'visean', to: 'visean', in: 'windsor', made: 'Anhydrite and mudstone, with a little salt', note: 'The lid on the potash.' },
		cassidylake: { name: 'Cassidy Lake', rank: 'formation', rock: 'salt', from: 'visean', to: 'visean', in: 'windsor', made: 'Salt, with potash near the top', more: 'potash salt', also: ['penobsquis', 'picadilly', 'sussex potash'], note: 'Potash was mined from it at Sussex, at Cassidy Lake, Penobsquis and Picadilly, from 1983 to 2016. Water got into the first one, and the last closed when prices fell.' },
		pugwashmine: { name: 'Pugwash Mine', rank: 'formation', rock: 'salt', from: 'visean', to: 'visean', in: 'windsor', made: 'Salt, with some anhydrite', more: 'salt', also: ['pugwash'], note: 'The Cassidy Lake’s match in the east. Nova Scotia mines it at Pugwash.' },
		upperton: { name: 'Upperton', rank: 'formation', rock: 'gypsum', from: 'visean', to: 'visean', in: 'windsor', made: 'Anhydrite, turned to gypsum near the surface', more: 'gypsum', note: 'Hillsborough’s gypsum was quarried from it for over a hundred years.' },
		macumber: { name: 'Macumber', rank: 'formation', rock: 'lime', from: 'visean', to: 'visean', in: 'windsor', made: 'Thin, dark limestone', more: 'metal', also: ['parleeville'], note: 'The first flood, only a few metres thick, over the whole region. On high spots it’s reefs instead: the Gays River.' },
		gaysriver: { name: 'Gays River', rank: 'formation', rock: 'lime', from: 'visean', to: 'visean', in: 'windsor', made: 'Reef limestone, made mostly by microbes', more: 'stone fossils', note: 'Quarried for lime at Havelock.' },
		hillsborough: { name: 'Hillsborough', rank: 'formation', rock: 'gravel', from: 'visean', to: 'visean', in: 'windsor', made: 'Red conglomerate and sandstone', note: 'Gravel, just before the sea came in.' },

		// ── Early Carboniferous and Late Devonian ──
		sussex: { name: 'Sussex Group', rank: 'group', rock: 'gravel', from: 'tournaisian', to: 'tournaisian', made: 'Red conglomerate, sandstone and mudstone', also: ['sussex', 'moncton formation', 'moncton group'], note: 'Between the Albert and the Windsor, with an unconformity on both sides. Older reports have it in the Horton, as part of the Moncton.' },
		weldon: { name: 'Weldon', rank: 'formation', rock: 'mud', from: 'tournaisian', to: 'tournaisian', in: 'sussex', made: 'Red mudstone and siltstone', also: ['boyd creek'], note: 'Mud flats and lakes.' },
		roundhill: { name: 'Round Hill', rank: 'formation', rock: 'gravel', from: 'tournaisian', to: 'tournaisian', in: 'sussex', made: 'Conglomerate and sandstone', note: 'Fans of gravel off the hills by the faults.' },
		horton: { name: 'Horton Group', rank: 'group', rock: 'mud', from: 'famennian', to: 'tournaisian', band: 'carboniferous', thick: 'About 3 to 5 km', made: 'Conglomerate and sandstone, with dark lake shale in the middle', more: 'oil gas source', also: ['horton'], note: 'Deep, narrow valleys that opened along faults, each with a lake.' },
		albert: { name: 'Albert', rank: 'formation', rock: 'mud', from: 'tournaisian', to: 'tournaisian', in: 'horton', thick: 'Under 100 to over 1,800 m', made: 'Grey shale, sandstone and oil shale', more: 'oil gas source fossils', also: ['albertite', 'albert mines'], note: 'A deep lake. Abraham Gesner, who invented kerosene, wrote about its albertite in the 1840s: solid black bitumen in fractures, mined at Albert Mines.' },
		gautreau: { name: 'Gautreau', rank: 'member', rock: 'salt', from: 'tournaisian', to: 'tournaisian', in: 'albert', made: 'Salt and anhydrite', more: 'salt', note: 'A salty lake, late in the Albert’s time. Only near Weldon.' },
		hirambrook: { name: 'Hiram Brook', rank: 'member', rock: 'sand', from: 'tournaisian', to: 'tournaisian', in: 'albert', made: 'Grey sandstone and shale', more: 'gas oil', also: ['mccully', 'stoney creek'], note: 'What the wells are after: gas at McCully, near Sussex, and oil and gas at Stoney Creek since 1909.' },
		frederickbrook: { name: 'Frederick Brook', rank: 'member', rock: 'mud', from: 'tournaisian', to: 'tournaisian', in: 'albert', made: 'Dark, oily shale', more: 'source gas fossils', note: 'The source of the oil and gas, and full of fossil fish. It holds a lot of gas itself. The province stopped fracking in 2014.' },
		dawsonsettlement: { name: 'Dawson Settlement', rank: 'member', rock: 'silt', from: 'tournaisian', to: 'tournaisian', in: 'albert', made: 'Grey siltstone, sandstone and shale', note: 'The lake filling.' },
		mcquadebrook: { name: 'McQuade Brook', rank: 'formation', rock: 'sand', from: 'tournaisian', to: 'tournaisian', in: 'horton', made: 'Red and grey sandstone and mudstone', note: 'Rivers, beside the lake and before it.' },
		memramcook: { name: 'Memramcook', rank: 'formation', rock: 'gravel', from: 'famennian', to: 'tournaisian', band: 'carboniferous', in: 'horton', made: 'Red conglomerate, sandstone and mudstone', note: 'The first gravel in the new valleys, over eroded mountains.' },
		kennebecasis: { name: 'Kennebecasis', rank: 'formation', rock: 'gravel', from: 'famennian', to: 'tournaisian', band: 'carboniferous', made: 'Red conglomerate, sandstone and mudstone', note: 'The Memramcook’s match by Saint John. On Kennebecasis Island.' },
		perry: { name: 'Perry', rank: 'formation', rock: 'gravel', from: 'famennian', to: 'famennian', made: 'Red conglomerate and sandstone', more: 'fossils', note: 'St. Andrews sits on it. Its plants are some of the last Devonian ones known.' },
		piskahegan: { name: 'Piskahegan Group', rank: 'group', rock: 'tuff', from: 'frasnian', to: 'famennian', made: 'Rhyolite, tuff and basalt, with red sandstone', more: 'metal', also: ['piskahegan', 'mount pleasant'], note: 'A volcano that fell in on itself: the Mount Pleasant caldera. Its roots have tungsten, molybdenum, tin and indium.' },

		// ── Devonian and Silurian ──
		campbellton: { name: 'Campbellton', rank: 'formation', rock: 'sand', from: 'emsian', to: 'emsian', made: 'Grey sandstone, mudstone and conglomerate', more: 'fossils', also: ['atholville'], note: 'The cliffs at Atholville have some of the oldest fish and plants in the province. Doliodus, one of the first sharks known from more than teeth, is from here.' },
		valdamour: { name: 'Val d’Amour', rank: 'formation', rock: 'basalt', from: 'pragian', to: 'emsian', made: 'Basalt, andesite and rhyolite', also: ['sugarloaf'], note: 'Sugarloaf, at Campbellton, is the plug of a volcano from this time.' },
		dalhousie: { name: 'Dalhousie Group', rank: 'group', rock: 'basalt', from: 'lochkovian', to: 'pragian', made: 'Lava, with calcareous siltstone and limestone', more: 'fossils', also: ['dalhousie'], note: 'Lava that ran into a shallow sea. The shore at Inch Arran, in Dalhousie, shows pillows and shells.' },
		tobique: { name: 'Tobique Group', rank: 'group', rock: 'tuff', from: 'lochkovian', to: 'pragian', made: 'Rhyolite, basalt, tuff and siltstone', more: 'metal', also: ['tobique', 'wapske', 'costigan mountain'], note: 'Mount Carleton. Volcanoes in a long rift.' },
		chaleurs: { name: 'Chaleurs Group', rank: 'group', rock: 'silt', from: 'llandovery', to: 'pridoli', made: 'Siltstone, limestone and lava', also: ['chaleurs', 'chaleur'], note: 'The quiet stretch between two rounds of mountain building, with volcanoes near the end.' },
		indianpoint: { name: 'Indian Point', rank: 'formation', rock: 'silt', from: 'pridoli', to: 'pridoli', in: 'chaleurs', made: 'Siltstone, sandstone and limestone', note: 'What covered the reefs.' },
		benjamin: { name: 'Benjamin', rank: 'formation', rock: 'tuff', from: 'ludlow', to: 'pridoli', in: 'chaleurs', made: 'Red rhyolite, with basalt', also: ['new mills', 'bryant point'], note: 'Thick lava along the shore by Jacquet River.' },
		westpoint: { name: 'West Point', rank: 'formation', rock: 'lime', from: 'ludlow', to: 'pridoli', in: 'chaleurs', made: 'Reef limestone', more: 'fossils', also: ['laplante'], note: 'Built by sponges and corals.' },
		lavieille: { name: 'La Vieille', rank: 'formation', rock: 'lime', from: 'wenlock', to: 'wenlock', in: 'chaleurs', made: 'Lumpy limestone', more: 'stone fossils', also: ['limestone point'], note: 'The marker everyone uses, on both sides of the bay.' },
		clemville: { name: 'Clemville', rank: 'formation', rock: 'silt', from: 'llandovery', to: 'llandovery', in: 'chaleurs', made: 'Siltstone and sandstone', more: 'fossils', also: ['weir'], note: 'The bottom of the Chaleurs.' },
		smyrnamills: { name: 'Smyrna Mills', rank: 'formation', rock: 'silt', from: 'llandovery', to: 'ludlow', made: 'Slate and siltstone, with manganese and iron', more: 'metal', note: 'The manganese near Woodstock is in it.' },
		kingsclear: { name: 'Kingsclear Group', rank: 'group', rock: 'silt', from: 'llandovery', to: 'ludlow', made: 'Grey sandstone and slate, over and over', more: 'metal', also: ['kingsclear', 'burtts corner', 'flume ridge', 'digdeguash'], note: 'Deep-sea sand and mud. It’s the bedrock around Fredericton that isn’t flat.' },
		eastport: { name: 'Eastport', rank: 'formation', rock: 'tuff', from: 'pridoli', to: 'lochkovian', band: 'devonian', made: 'Red rhyolite, basalt, tuff and mudstone', note: 'The islands off St. George, and into Maine.' },
		waweig: { name: 'Waweig', rank: 'formation', rock: 'silt', from: 'wenlock', to: 'pridoli', made: 'Siltstone and sandstone, with tuff', note: 'Mud and ash in a shallow sea.' },
		oakbay: { name: 'Oak Bay', rank: 'formation', rock: 'gravel', from: 'llandovery', to: 'wenlock', made: 'Conglomerate', note: 'Stones from the slate below it: proof that the slate was already folded and eroded.' },
		carysmills: { name: 'Carys Mills', rank: 'formation', rock: 'lime', from: 'katian', to: 'llandovery', band: 'silurian', made: 'Thin limestone and calcareous slate', more: 'stone', note: 'The ribbon rock in the banks of the Saint John River from Woodstock to Grand Falls. The White Head, farther north.' },
		whitehead: { name: 'White Head', rank: 'formation', rock: 'lime', from: 'katian', to: 'llandovery', band: 'silurian', made: 'Fine limestone in thin beds, with mudstone', note: 'Deep-water lime. Folded into tight zigzags along the Restigouche.' },
		pabos: { name: 'Pabos', rank: 'formation', rock: 'silt', from: 'katian', to: 'katian', made: 'Calcareous mudstone, siltstone and sandstone', note: 'Lime mixing with mud.' },
		grogbrook: { name: 'Grog Brook Group', rank: 'group', rock: 'silt', from: 'sandbian', to: 'katian', made: 'Grey sandstone and slate', also: ['grog brook'], note: 'Deep-sea sand and mud. Quebec’s Honorat, more or less.' },

		// ── Ordovician and older: Bathurst and the middle ──
		tetagouche: { name: 'Tetagouche Group', rank: 'group', rock: 'tuff', from: 'dapingian', to: 'katian', band: 'ordovician', made: 'Rhyolite, basalt, tuff and slate', more: 'metal', also: ['tetagouche'], note: 'Volcanoes in a sea behind a chain of islands. It has one of the world’s great clusters of zinc, lead and copper.' },
		tomogonops: { name: 'Tomogonops', rank: 'formation', rock: 'silt', from: 'katian', to: 'katian', in: 'tetagouche', made: 'Calcareous siltstone, then sandstone and conglomerate', note: 'The volcanoes were done, and mud was coming off new mountains.' },
		littleriver: { name: 'Little River', rank: 'formation', rock: 'basalt', from: 'darriwilian', to: 'sandbian', in: 'tetagouche', made: 'Basalt, with black and red slate', also: ['boucher brook'], note: 'Lava from deeper down, as the sea floor spread.' },
		flatlandingbrook: { name: 'Flat Landing Brook', rank: 'formation', rock: 'tuff', from: 'darriwilian', to: 'darriwilian', in: 'tetagouche', age: 'About 466 million years', made: 'Rhyolite, with tuff and some iron formation', note: 'A giant eruption. It’s the roof over the ore.' },
		nepisiguitfalls: { name: 'Nepisiguit Falls', rank: 'formation', rock: 'tuff', from: 'dapingian', to: 'darriwilian', in: 'tetagouche', age: 'About 470 million years', made: 'Tuff full of quartz and feldspar crystals', more: 'metal', also: ['brunswick', 'brunswick horizon', 'vallée lourdes'], note: 'The ore’s in its top: Brunswick No. 12, mined from 1964 to 2013, was one of the biggest zinc mines anywhere. An iron formation, the Brunswick Horizon, marks the spot.' },
		californialake: { name: 'California Lake Group', rank: 'group', rock: 'basalt', from: 'dapingian', to: 'sandbian', made: 'Basalt, rhyolite and slate', more: 'metal', also: ['california lake', 'spruce lake', 'mount brittain', 'canoe landing lake'], note: 'The same age as the Tetagouche, from the next basin over. Caribou and Restigouche mines are in it.' },
		fournier: { name: 'Fournier Group', rank: 'group', rock: 'basalt', from: 'darriwilian', to: 'sandbian', made: 'Gabbro, dykes, pillow basalt and slate', also: ['fournier', 'devereaux', 'pointe verte'], note: 'A slice of the sea floor itself, on the coast north of Bathurst.' },
		miramichi: { name: 'Miramichi Group', rank: 'group', rock: 'sand', from: 'miaolingian', to: 'floian', band: 'ordovician', made: 'Quartz sandstone and slate', also: ['miramichi'], note: 'Sand off the edge of another continent, before the volcanoes.' },
		patrickbrook: { name: 'Patrick Brook', rank: 'formation', rock: 'mud', from: 'tremadocian', to: 'floian', in: 'miramichi', made: 'Dark grey to black slate, with sandstone', note: 'Right under the volcanoes.' },
		knightsbrook: { name: 'Knights Brook', rank: 'formation', rock: 'silt', from: 'furongian', to: 'tremadocian', band: 'ordovician', in: 'miramichi', made: 'Grey slate and quartz sandstone', note: 'Mud and sand in turns.' },
		chainofrocks: { name: 'Chain of Rocks', rank: 'formation', rock: 'sand', from: 'miaolingian', to: 'furongian', in: 'miramichi', made: 'Pale quartz sandstone, with green slate', note: 'The oldest rock in the camp.' },
		meductic: { name: 'Meductic Group', rank: 'group', rock: 'basalt', from: 'floian', to: 'darriwilian', made: 'Rhyolite, andesite and basalt', more: 'metal', also: ['meductic'], note: 'A chain of volcanic islands, by the Saint John River below Woodstock.' },
		woodstockgroup: { name: 'Woodstock Group', short: 'Woodstock', rank: 'group', rock: 'sand', from: 'miaolingian', to: 'tremadocian', band: 'ordovician', made: 'Quartz sandstone and slate, with black shale on top', also: ['baskahegan lake', 'bright eye brook'], note: 'The Miramichi’s match in the west.' },

		// ── The Fundy side: Ordovician and older ──
		cookson: { name: 'Cookson Group', rank: 'group', rock: 'mud', from: 'furongian', to: 'sandbian', band: 'ordovician', made: 'Black slate and quartz sandstone', also: ['cookson'], note: 'The edge of a small continent, facing an ocean that’s gone.' },
		kendallmountain: { name: 'Kendall Mountain', rank: 'formation', rock: 'sand', from: 'darriwilian', to: 'sandbian', in: 'cookson', made: 'Quartz sandstone and conglomerate, with black shale', note: 'The top, with graptolites.' },
		woodland: { name: 'Woodland', rank: 'formation', rock: 'sand', from: 'floian', to: 'dapingian', in: 'cookson', made: 'Sandstone and slate', note: 'Named for a town in Maine.' },
		calais: { name: 'Calais', rank: 'formation', rock: 'mud', from: 'tremadocian', to: 'tremadocian', in: 'cookson', made: 'Black slate, with some basalt', more: 'fossils', note: 'Cookson Island’s graptolites are some of the first found in the province.' },
		crockerhill: { name: 'Crocker Hill', rank: 'formation', rock: 'schist', from: 'furongian', to: 'tremadocian', band: 'ordovician', in: 'cookson', made: 'Slate and siltstone, metamorphosed in places', note: 'The oldest rock around St. Stephen.' },
		saintjohn: { name: 'Saint John Group', rank: 'group', rock: 'mud', from: 'terreneuvian', to: 'floian', band: 'cambrian', made: 'Sandstone, then grey and black shale', more: 'fossils', also: ['saint john'], note: 'The city’s built on it. Its trilobites were some of the first Cambrian ones studied in North America.' },
		reversingfalls: { name: 'Reversing Falls', rank: 'formation', rock: 'mud', from: 'tremadocian', to: 'floian', in: 'saintjohn', made: 'Black shale, with graptolites', more: 'fossils', note: 'At the falls themselves, where the tide pushes the river back.' },
		silverfalls: { name: 'Silver Falls', rank: 'formation', rock: 'mud', from: 'furongian', to: 'tremadocian', band: 'ordovician', in: 'saintjohn', made: 'Black shale, with limestone nodules', more: 'fossils', note: 'Still water with no oxygen.' },
		kingsquare: { name: 'King Square', rank: 'formation', rock: 'silt', from: 'miaolingian', to: 'furongian', in: 'saintjohn', made: 'Grey sandstone, siltstone and shale', also: ['kings square'], note: 'Under uptown Saint John. A shelf stirred by storms.' },
		foresthills: { name: 'Forest Hills', rank: 'formation', rock: 'mud', from: 'miaolingian', to: 'miaolingian', in: 'saintjohn', made: 'Grey to black shale, with thin limestone', more: 'fossils', also: ['fossil brook', 'manuels river'], note: 'Has Paradoxides, a trilobite as long as your forearm. A newer study splits it in two, at an unconformity.' },
		hanfordbrook: { name: 'Hanford Brook', rank: 'formation', rock: 'silt', from: 'cambrian-series-2', to: 'cambrian-series-2', in: 'saintjohn', made: 'Green-grey siltstone and sandstone, with tuff', more: 'fossils', note: 'The first trilobites here.' },
		glenfalls: { name: 'Glen Falls', rank: 'formation', rock: 'sand', from: 'terreneuvian', to: 'terreneuvian', in: 'saintjohn', made: 'White quartz sandstone', also: ['random'], note: 'A beach. The Random, in Newfoundland, is much the same.' },
		ratcliffebrook: { name: 'Ratcliffe Brook', rank: 'formation', rock: 'silt', from: 'terreneuvian', to: 'terreneuvian', in: 'saintjohn', thick: 'Up to about 263 m', made: 'Red and green siltstone and sandstone, on conglomerate', more: 'fossils', note: 'From before trilobites: only burrows and tiny shells.' },
		coldbrook: { name: 'Coldbrook Group', rank: 'group', rock: 'tuff', age: 'About 560 to 550 million years', made: 'Rhyolite, tuff and basalt', also: ['coldbrook', 'caledonia'], note: 'Volcanoes on a piece of another continent. It’s the high ground of Fundy National Park and the Caledonia Highlands.' },
		broadriver: { name: 'Broad River Group', rank: 'group', rock: 'schist', age: 'About 630 to 600 million years', made: 'Tuff, lava and sandstone, metamorphosed to schist', also: ['broad river'], note: 'An older round of volcanoes.' },
		greenhead: { name: 'Green Head Group', rank: 'group', rock: 'lime', age: 'Over 750 million years', made: 'Marble and quartzite', more: 'stone fossils', also: ['green head', 'ashburn', 'martinon'], note: 'The oldest rock in the south. It has stromatolites, called Archaeozoon, that were described in 1890. Quarried for lime.' },
	};
	for (const [id, unit] of Object.entries(UNITS)) unit.id = id;

	const SHIELD = [
		{ name: 'Matapédia', where: 'The northwest, from Campbellton to Grand Falls and Woodstock', what: 'Calcareous mud and sandstone from a deep trough, folded but not metamorphosed much.', parts: [
			['Lead and zinc', 'And copper, in veins and around small intrusions near Campbellton.'],
			['Manganese', 'Low-grade, but one of the biggest amounts in North America, near Woodstock.'],
		] },
		{ name: 'Tobique and Chaleur', where: 'Mount Carleton to Chaleur Bay', what: 'Lava, ash and shallow-water layers from about 430 to 395 million years ago. Mount Carleton, the highest point in the Maritimes, is Devonian rhyolite.', parts: [

		] },
		{ name: 'Miramichi', where: 'A wide band from Bathurst to Woodstock', what: 'Old sandstone and slate, with volcanoes on top. Bathurst has the volcanoes and the ore.', parts: [
			['Granite', 'Big bodies, about 420 to 360 million years old.'],
			['Sisson', 'Tungsten and molybdenum, northwest of Fredericton.'],
		] },
		{ name: 'Fredericton', where: 'From Fredericton northeast and southwest', what: 'Silurian sand and mud from the last piece of ocean to close.', parts: [
			['Lake George', 'Was one of the biggest antimony mines in North America.'],
		] },
		{ name: 'St. Croix and Mascarene', where: 'St. Stephen to St. George', what: 'Black slate, then Silurian lava and mud. The St. George granite cuts it all.', parts: [
			['Clarence Stream', 'Gold.'],
			['St. George', 'Its red granite was shipped all over for buildings and monuments.'],
		] },
		{ name: 'Brookville and Caledonia', where: 'Saint John, and Fundy National Park', what: 'Pieces of a continent called Avalonia: marble and gneiss, and volcanoes from about 620 and 550 million years ago. The Saint John column has them at the bottom.', parts: [

		] },
	];
	return { USES, UNITS, SHIELD };
})();
