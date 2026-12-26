# British Columbia Stratigraphy

Live at [raiwet.ca/stratigraphy/british-columbia](https://raiwet.ca/stratigraphy/british-columbia/). It's the northeast only, so far.

## Files

In `docs/british-columbia/`: `index.html` is the page and the Guide, `assets/js/units.js` is what each layer is (**to fix a fact, start here**), `assets/js/place.js` is the areas and what sits on what, and `assets/css/style.css` is its colour. The rest is shared. The list for the rest of BC is `SHIELD`, at the bottom of `units.js`.

## Links

- `?unit=besariver`: opens a layer, by any of its names
- `?area=hr`: opens an area (`sp`, `fn`, `hr`, `li`, `pe`, `pi`, `nm`, `terranes`)

## Where it comes from

Looked up 2026-12-26.

- **Order of the layers:** the province's [stratigraphic correlation chart](https://cmscontent.nrs.gov.bc.ca/geoscience/publicationcatalogue/PetroleumGeosciencePublications/OGM2011-01.pdf) for the northeast (OGM2011-01), read by eye.
- **Ages:** the chart gives only periods and parts of them. The stages are general knowledge, mostly matched to Alberta's chart. The years are the ICS's, version 2026/06.
- **Cretaceous thicknesses and matches:** Geoscience Reports 2012, [OGGR2012-04](https://cmscontent.nrs.gov.bc.ca/geoscience/PublicationCatalogue/PetroleumGeosciencePublications/OGGR2012-04.pdf), read as a summary.
- **Liard and Toad River thicknesses, from the Dunvegan to the Kechika:** Geoscience Reports 2012, [OGGR2012-02](https://cmscontent.nrs.gov.bc.ca/geoscience/publicationcatalogue/PetroleumGeosciencePublications/OGGR2012-02.pdf), read as a summary. The Besa River's 300 to 1,000 m is from Geological Survey of Canada Open File 8468.
- **How much gas the Montney, Horn River and Liard hold:** joint federal and provincial studies (2011 to 2016), as listed in the BC Energy Regulator's yearly reserves reports. The Horn River's thickness is from Natural Resources Canada.
- **Coal:** the BC Geological Survey's Information Circular 2018-02.
- **Charlie Lake, Baldonnel and Nordegg thicknesses:** the Geological Atlas of the Western Canada Sedimentary Basin.
- **Everything else** (what each layer's known for, fields, fossils, other names, many descriptions, Precambrian ages, and the whole list for the rest of BC): general knowledge. It wasn't checked one by one.

## What was changed from the chart

- **Seven areas, not four.** The northern plains, northern mountains and southern foothills each split partway down on the chart (south and north, west and east, or by river). Each side is an area here.
- **The Liard Basin** also has the Wapiti, Kotaneelee and Chinkeh from the chart's Liard River column, which is for the Yukon and Northwest Territories.
- **The Horn River Basin** starts its Carboniferous at the Debolt. The chart draws the Mattson, Golata and Fantasque somewhere in the northern plains, without saying which part. They're under Fort Nelson here.
- **Added, and marked so:** the Otter Park and Evie, the Doig Phosphate, the Boulder Creek and Hulcross (the chart has only Commotion), and the Fish Scales.
- **The Pine River's Bullhead** is split into the Gething and Cadomin. The chart leaves it whole.
- **Colours:** a few layers are drawn as what they mostly are, not as the chart's colour. Their notes say so.

### Check

- **Which half each layer belongs to,** most of all the Triassic and Carboniferous of the northern plains.
- **The Kindle:** Permian on the chart, Carboniferous in OGGR2012-02.
- **Mount Wright, Chowade, Dunlevy and Commotion:** old names. Newer maps have dropped or changed them.
- **Matches across the border** are in `docs/assets/js/borders.js`. The loosest: the Nisku with the silty limestone unit, the Loon River with the Buckinghorse, the Ranger Canyon with the Fantasque, and the mountains' Triassic.
- **The rest of BC:** ages, and which mines are running.

## Adding more of BC

The Bowser, Georgia, Nechako and Queen Charlotte basins have layers too, and so do the southeast's coalfields. Each could be an area in `ALONE` in `place.js`, the way the Athabasca is in Saskatchewan. They'd need their own sources: this chart doesn't cover them.
