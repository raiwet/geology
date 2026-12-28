// The Geology page (raiwet.ca/geology/): everything in this repo. One line for each, in any order: they show A to Z.
//   name    its name on the list
//   folder  its folder in docs/, which is also its address: raiwet.ca/geology/<folder>/
//   Its picture is its own assets/svg/icon.svg.
const references = [
	{ name: "Domains", folder: "domains", text: "The blocks of old rock that make up Saskatchewan, on a map. Tap one for its rocks, ages, edges and deposits, or look up a spot." },
	{ name: "Provinces", folder: "provinces", text: "The 17 big pieces of rock that make up Canada, on a map: what each one is, and how the country came together." },
	{ name: "Stratigraphy", folder: "stratigraphy", text: "What’s under the ground, layer by layer, in every province and territory of Canada, and all of them side by side. Look up a formation by any of its names, compare areas, and check a well’s tops." },
	{ name: "Timescale", folder: "timescale", text: "The whole timescale to tap through. Look up ages and names, see what was going on when, and practise it." },
];

showList('references', [{}], references);  // in list.js. One group, with no heading
