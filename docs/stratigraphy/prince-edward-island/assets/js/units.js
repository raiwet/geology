// Prince Edward Island's layers: what each one is. Where each one sits is in place.js. Saskatchewan's units.js explains each part.
// more is what a layer's known for. Old rock with no fossils has its age in years. Nothing here touches the page.
const Units = (function () {
	const USES = { gas: 'Gas', source: 'Source rock', salt: 'Salt', gypsum: 'Gypsum', water: 'Fresh water', coal: 'Coal', fossils: 'Fossils' };

	const UNITS = {
		// ── The ice age ──
		drift: { name: 'Glacial drift', rank: 'formation', rock: 'till', from: 'pleistocene', to: 'holocene', thick: 'Mostly a few metres', made: 'Red till, sand and dunes', more: 'water', also: ['drift', 'quaternary', 'overburden', 'surficial', 'till', 'dunes'], note: 'Mostly the red sandstone, ground up, and it’s what the potatoes grow in. The dunes on the north shore are only a few thousand years old.' },
		georgeislandsill: { name: 'George Island sill', short: 'George Island', rank: 'formation', rock: 'basalt', from: 'early-triassic', to: 'early-triassic', made: 'Dark, coarse volcanic rock', also: ['george island', 'malpeque dyke'], note: 'The only volcanic rock at the surface of the island: George (or Hog) Island, in Malpeque Bay. Magma that squeezed in between the red beds.' },

		// ── The red beds ──
		pictou: { name: 'Pictou Group', rank: 'group', rock: 'sand', from: 'kasimovian', to: 'permian', band: 'permian', thick: 'About 250 m of red beds in the west, and 1,000 m in the middle', made: 'Red sandstone and mudstone, with conglomerate', more: 'water', also: ['pictou', 'prince edward island redbeds', 'pei redbeds'], note: 'The whole surface of the island. Rivers off the Appalachians, near the equator. Iron rust makes it red. Everyone’s drinking water is in its cracks.' },
		orbyhead: { name: 'Orby Head', rank: 'formation', rock: 'sand', from: 'permian', to: 'permian', in: 'pictou', made: 'Red sandstone, with conglomerate at the base', more: 'water', note: 'The youngest layer in the Maritimes’ red beds, and the cliffs at Orby Head, in the national park.' },
		hillsboroughriver: { name: 'Hillsborough River', rank: 'formation', rock: 'sand', from: 'permian', to: 'permian', in: 'pictou', made: 'Red sandstone, mudstone and conglomerate', more: 'water', also: ['hillsborough river'], note: 'Charlottetown and most of the middle of the island. It has two parts that take each other’s place.' },
		malpeque: { name: 'Malpeque', rank: 'member', rock: 'sand', from: 'permian', to: 'permian', in: 'hillsboroughriver', made: 'Red sandstone and mudstone', more: 'fossils water', also: ['bathygnathus', 'dimetrodon'], note: 'The northwest side. The skeleton of Bathygnathus, a sail-backed animal now called Dimetrodon, came from a well near New London in 1845. It was the first one known.' },
		woodislands: { name: 'Wood Islands', rank: 'member', rock: 'mud', from: 'permian', to: 'permian', in: 'hillsboroughriver', made: 'Red mudstone, with sandstone', more: 'water', also: ['wood islands'], note: 'The southeast side.' },
		kildarecapes: { name: 'Kildare Capes', rank: 'formation', rock: 'sand', from: 'permian', to: 'permian', in: 'pictou', made: 'Red sandstone and conglomerate, going up to mudstone', more: 'water fossils', note: 'The cliffs north of Alberton. Footprints and plants turn up in it, and some whole trees, turned to stone.' },
		egmontbay: { name: 'Egmont Bay', rank: 'formation', rock: 'sand', from: 'kasimovian', to: 'gzhelian', in: 'pictou', thick: 'About 250 m', made: 'Red sandstone, pebbly at the base, going up to mudstone', more: 'water fossils', note: 'Cape Egmont and the shore to North Cape.' },
		naufrage: { name: 'Naufrage', rank: 'formation', rock: 'mud', from: 'gzhelian', to: 'gzhelian', in: 'pictou', made: 'Red mudstone, with sandstone', note: 'The top half of the Egmont Bay’s match, named from wells in the east.' },
		cablehead: { name: 'Cable Head', rank: 'formation', rock: 'sand', from: 'kasimovian', to: 'kasimovian', in: 'pictou', made: 'Red and grey sandstone', more: 'gas', also: ['east point'], note: 'The bottom half. The East Point E-49 well found gas in sand about this deep, just offshore, in 1970. It’s never been produced.' },

		// ── Coal and rivers, only in wells ──
		morien: { name: 'Morien Group', rank: 'group', rock: 'sand', from: 'moscovian', to: 'moscovian', made: 'Grey and red sandstone and mudstone, with coal', more: 'coal gas', also: ['morien'], note: 'The same time as Cape Breton’s coal. There’s a great deal of coal under the island and the gulf, but far too deep to mine.' },
		miminegash: { name: 'Miminegash', rank: 'formation', rock: 'mud', from: 'moscovian', to: 'moscovian', in: 'morien', made: 'Red mudstone and sandstone', note: 'The oldest rock at the surface, on the west shore. The top of the coal measures, after the swamps dried.' },
		greengables: { name: 'Green Gables', rank: 'formation', rock: 'mud', from: 'moscovian', to: 'moscovian', in: 'morien', made: 'Red mudstone, with sandstone', note: 'Named after the Green Gables No. 1 well, and so after the book.' },
		bradelle: { name: 'Bradelle', rank: 'formation', rock: 'sand', from: 'moscovian', to: 'moscovian', in: 'morien', made: 'Grey sandstone and mudstone, with thick coal', more: 'coal gas source', note: 'The coal. It’s also where the gulf’s gas comes from. Named for a well on the Bradelle Bank.' },
		redbeds: { name: 'Unnamed red beds', short: 'Red beds', rank: 'formation', rock: 'mud', from: 'bashkirian', to: 'bashkirian', made: 'Red mudstone and sandstone', also: ['unnamed red beds'], note: 'Nobody’s named them yet.' },
		porthood: { name: 'Port Hood', rank: 'formation', rock: 'sand', from: 'bashkirian', to: 'bashkirian', made: 'Grey sandstone and mudstone, with thin coal', more: 'coal', note: 'The same layer as at Port Hood, across the water in Cape Breton.' },
		pomquet: { name: 'Pomquet', rank: 'formation', rock: 'sand', from: 'visean', to: 'serpukhovian', made: 'Red mudstone and sandstone', also: ['mabou', 'mabou group'], note: 'Dry flats and rivers.' },
		hastings: { name: 'Hastings', rank: 'formation', rock: 'mud', from: 'visean', to: 'visean', made: 'Grey shale and siltstone, with some salt and gypsum', note: 'A big lake.' },

		// ── The salty sea, only in wells ──
		windsor: { name: 'Windsor Group', rank: 'group', rock: 'salt', from: 'visean', to: 'visean', made: 'Salt, anhydrite, limestone and red mudstone', more: 'salt gypsum', also: ['windsor'], note: 'A warm sea that flooded in and dried up, many times. The salt’s flowed into domes under the island and the gulf.' },
		upperwindsor: { name: 'Upper Windsor', rank: 'formation', rock: 'lime', from: 'visean', to: 'visean', in: 'windsor', made: 'Limestone, mudstone and anhydrite', note: 'The last floods.' },
		middlewindsor: { name: 'Middle Windsor', rank: 'formation', rock: 'lime', from: 'visean', to: 'visean', in: 'windsor', made: 'Limestone, anhydrite and mudstone', note: 'Thinner beds, flood after flood.' },
		windsorsalt: { name: 'Lower Windsor', rank: 'formation', rock: 'salt', from: 'visean', to: 'visean', in: 'windsor', made: 'Thick salt, on anhydrite and a thin limestone', more: 'salt gypsum', also: ['windsor salt', 'macumber', 'gays river'], note: 'The thin limestone at the bottom is the Macumber, the best marker in the region.' },

		// ── The bottom, only in wells ──
		horton: { name: 'Horton Group', rank: 'group', rock: 'sand', from: 'tournaisian', to: 'visean', made: 'Red and grey sandstone, mudstone and conglomerate, with lava', also: ['horton'], note: 'It filled deep valleys. Only a few wells have reached it.' },
		upperhorton: { name: 'Upper Horton', rank: 'formation', rock: 'gravel', from: 'tournaisian', to: 'visean', in: 'horton', made: 'Grey conglomerate and sandstone', note: 'Gravel, from just before the sea.' },
		hortonlava: { name: 'Horton lava', short: 'Lava', rank: 'formation', rock: 'basalt', from: 'tournaisian', to: 'visean', in: 'horton', made: 'Basalt', also: ['basalt'], note: 'Unnamed lava, found in wells. The chart puts it right around the end of the Tournaisian.' },
		lowerhorton: { name: 'Lower Horton', rank: 'formation', rock: 'mud', from: 'tournaisian', to: 'tournaisian', in: 'horton', made: 'Red mudstone, then sandstone, with some anhydrite', note: 'Rivers and salty lakes.' },
		fissetbrook: { name: 'Fisset Brook', rank: 'formation', rock: 'basalt', from: 'famennian', to: 'famennian', made: 'Basalt and rhyolite', note: 'The first lava, as the valleys opened. Named for a brook in Cape Breton.' },
	};
	for (const [id, unit] of Object.entries(UNITS)) unit.id = id;

	const SHIELD = [];
	return { USES, UNITS, SHIELD };
})();
