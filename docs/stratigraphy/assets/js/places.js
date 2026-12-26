// The Stratigraphy page (raiwet.ca/stratigraphy/): every place, in groups.
//
// groups: one line per group, in the order shown. One with no places is hidden until it has one.
// places: one line per place, in any order: they show A to Z.
//   name    the place. Its own page is called “<name> Stratigraphy”.
//   folder  its folder in docs/, which is also its address: raiwet.ca/stratigraphy/<folder>/
//   group   the id of the group it's in
//   Its picture is its own assets/svg/icon.svg.

const groups = [
	{ id: "canada", title: "Canada" },
];

const places = [
	{ name: "British Columbia", folder: "british-columbia", group: "canada", text: "The Montney and the rest of the northeast, the Elk Valley’s coal, the Georgia Basin, the Bowser and the Skeena. Follow a layer over the border, and check a well’s tops." },
	{ name: "Alberta", folder: "alberta", group: "canada", text: "The plains, the Deep Basin, the oil sands and the Rockies. See what a mountain cliff is called under Edmonton, look up a formation by any of its names, and check a well’s tops." },
	{ name: "Manitoba", folder: "manitoba", group: "canada", text: "The southwest’s oil country, the limestone around Winnipeg and the Interlake, and the Hudson Bay side. Follow a layer over the border, and check a well’s tops." },
	{ name: "Ontario", folder: "ontario", group: "canada", text: "The southwest’s oil and salt, the Niagara Escarpment, Toronto, Ottawa and Hudson Bay, with the Huronian and Thunder Bay’s old rock. Compare areas, look up a formation by any of its names, and check a well’s tops." },
	{ name: "Quebec", folder: "quebec", group: "canada", text: "The St. Lawrence Lowlands, Anticosti, Gaspé, the Appalachians and the Magdalen Islands, with the Abitibi, Chibougamau and the Labrador Trough’s old rock. Compare areas, look up a formation by any of its names, and check a well’s tops." },
	{ name: "New Brunswick", folder: "new-brunswick", group: "canada", text: "Moncton’s potash and gas, Bathurst’s ore, Saint John’s Cambrian, Chaleur Bay and Minto’s coal. Compare areas, follow a layer into Quebec or Nova Scotia, and check a well’s tops." },
	{ name: "Nova Scotia", folder: "nova-scotia", group: "canada", text: "Joggins, Springhill’s and Cape Breton’s coal, the salt and gypsum, the Meguma’s gold, and Sable Island’s gas. Compare areas, follow a layer next door, and check a well’s tops." },
	{ name: "Prince Edward Island", folder: "prince-edward-island", group: "canada", text: "The red sandstone, and the coal, salt and lava under it that only deep wells have reached. Compare the island’s three parts, follow a layer to the mainland, and check a well’s tops." },
	{ name: "Newfoundland and Labrador", folder: "newfoundland-and-labrador", group: "canada", text: "Mistaken Point, Signal Hill, the west coast’s limestone, Buchans, Hibernia’s oil, and Labrador’s iron and uranium. Compare areas, follow a layer into Quebec or Nova Scotia, and check a well’s tops." },
	{ name: "Saskatchewan", folder: "saskatchewan", group: "canada", text: "From the glacial drift down to the Shield. Look up a formation by any of its names, compare areas, and check a well’s tops." },
];


// ── Nothing below needs editing ──────────────────────────────

(function () {
	const el = (tag, props = {}, ...inside) => { const made = Object.assign(document.createElement(tag), props); made.append(...inside); return made; };
	const list = document.getElementById('places');
	for (const { id, title } of groups) {
		const inGroup = places.filter(({ group }) => group === id).sort((a, b) => a.name.localeCompare(b.name, 'en'));
		if (!inGroup.length) continue;
		list.append(el('h2', { className: 'place-group', textContent: title }), ...inGroup.map(({ name, folder, text }) => el('section', { className: 'project' },
			el('img', { src: `${folder}/assets/svg/icon.svg`, alt: '', width: 52, height: 52 }),
			el('div', {}, el('h2', { className: 'place-name' }, el('a', { href: `${folder}/`, textContent: name })), el('p', { textContent: text })))));
	}
})();
