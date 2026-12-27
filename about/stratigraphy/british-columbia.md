# British Columbia Stratigraphy

Live at [raiwet.ca/geology/stratigraphy/british-columbia](https://raiwet.ca/geology/stratigraphy/british-columbia/). The northeast has the province's own chart. The Elk Valley, Georgia Basin, Bowser Basin and Skeena are from other reports.

## Files

In `docs/british-columbia/`: `index.html` is the page and the Guide, `assets/js/units.js` is what each layer is (**to fix a fact, start here**), `assets/js/place.js` is the areas and what sits on what, and `assets/css/style.css` is its colour. The rest is shared. The list of terranes is `SHIELD`, at the bottom of `units.js`.

## Links

- `?unit=besariver`: opens a layer, by any of its names
- `?area=hr`: opens an area (`sp`, `fn`, `hr`, `li`, `pe`, `pi`, `nm`, `ev`, `ge`, `bo`, `sk`, `terranes`)

## How sure it is

The limits that every place shares are in the [README](../stratigraphy.md#before-relying-on-it).

- **Most solid:** The order in the northeast, from the province's own chart.
- **In between:** Every stage: the chart gives only parts of periods. The Elk Valley, Georgia Basin, Bowser and Skeena, from summaries of reports.
- **Least sure:** The Bowser's stages, the Purcell, the terranes, and what each layer's known for.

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

### Kinds of contact

Looked up 2026-12-26, for the labels on the drawings. Search summaries, not whole papers.

- **Nonconformities:** from the rock on each side: sedimentary rock on granite, gneiss or old igneous rock.
- **Exshaw on Kotcho, disconformity:** Wikipedia's Exshaw page, citing the lexicon. The [lexicon itself](https://weblex.canada.ca/html/004000/GSCC00053004767.html) says probable.
- **Tango Creek on the Bowser Lake Group, and the Cambrian on the Muskwa:** likely angular, but no source was found.

### Check

- **Which half each layer belongs to,** most of all the Triassic and Carboniferous of the northern plains.
- **The Kindle:** Permian on the chart, Carboniferous in OGGR2012-02.
- **Mount Wright, Chowade, Dunlevy and Commotion:** old names. Newer maps have dropped or changed them.
- **Matches across the border** are in `docs/assets/js/borders.js`. The loosest: the Nisku with the silty limestone unit, the Loon River with the Buckinghorse, the Ranger Canyon with the Fantasque, and the mountains' Triassic.
- **The terranes:** ages, and which mines are running.

## The areas outside the northeast

Added 2026-12-26. Each is in `ALONE` in `place.js`, with a column of its own. They don't line up with the province's chart, so they aren't in Compare.

- **Elk Valley and Flathead (`ev`):** the order, thicknesses and most rock types are from Monahan's two reports for the province, [PGOF2000-03](https://cmscontent.nrs.gov.bc.ca/geoscience/publicationcatalogue/PetroleumGeosciencePublications/PGOF2000-03.pdf) (Fernie and Elk Valley) and [PGOF2000-02](https://cmscontent.nrs.gov.bc.ca/geoscience/publicationcatalogue/PetroleumGeosciencePublications/PGOF2000-02.pdf) (Flathead). The coal is from [Bulletin 82](https://cmscontent.nrs.gov.bc.ca/geoscience/publicationcatalogue/Bulletin/BCGS_B082.pdf). The Purcell's East Kootenay names, ages and descriptions are general knowledge: Bulletin 84, the main source for it, couldn't be opened.
- **Georgia Basin (`ge`):** the Nanaimo Group's order is from [Physical Geology](https://opentextbc.ca/physicalgeology2ed/chapter/6-5-groups-formations-and-members/) (Earle, after Mustard 1994), and its members, thicknesses and coal from [Bickford's 1988 paper](https://cmscontent.nrs.gov.bc.ca/geoscience/publicationcatalogue/Paper/BCGS_P1988-01-46_Bickford.pdf). The Triassic and Jurassic follow [Nixon and Orr, 2007](https://cmscontent.nrs.gov.bc.ca/geoscience/PublicationCatalogue/Paper/BCGS_P2007-01-16_Nixon.pdf), which puts the Parson Bay in the Bonanza Group. The ice age layers, the Huntingdon, and the parts of the Sicker and Buttle Lake are general knowledge.
- **Bowser Basin (`bo`):** the Bowser Lake Group's parts are the assemblages in [GSC Open File 4343](https://cmscontent.nrs.gov.bc.ca/geoscience/publicationcatalogue/PetroleumGeosciencePublications/PGOF2002-01.pdf). The Hazelton is from [Gagnon and others, 2012](https://cmscontent.nrs.gov.bc.ca/geoscience/publicationcatalogue/External/EXT056.pdf). The Sustut's members and thicknesses are from [GSC Paper 73-31](https://emrlibrary.gov.yk.ca/emrlibrary/gsc/papers/73-31/pa_73-31.pdf), but not its ages: later pollen work made it all Cretaceous.
- **Skeena (`sk`):** from [OGGR2005-11](https://cmscontent.nrs.gov.bc.ca/geoscience/publicationcatalogue/PetroleumGeosciencePublications/OGGR2005-11.pdf). The Ootsa Lake, Kasalka and Takla are general knowledge.

All of these were read as summaries, not line by line.

### Check

- **Stages in all four.** Most of the reports give only periods or parts of them.
- **The Nanaimo Group's ages:** newer zircon dating says the Comox isn't one age, or even one rock, from place to place.
- **The Bowser's assemblages** pass sideways into each other. The column puts the shallow ones over the deep ones, which is the usual order at any one spot, not a strict one. Their stages are the roughest here.
- **The Sustut's members:** the pollen work's exact stages for them.
- **The Purcell:** ages, and the matches with Alberta's names (the Siyeh with the Kitchener and Van Creek, the Grinnell and Appekunny with the Creston, the Altyn and Waterton with the Aldridge).
- **The Southesk and Cairn with the Peechee, Nisku, Borsato and Hollebeke:** loose matches.
- **Daiber or Diaber:** both spellings are in use, even within one entry of the federal lexicon. Each province keeps its own here, and both answer to either.

## Adding more of BC

The Nechako and Queen Charlotte basins have layers too, and so do Quesnellia and the Okanagan. Each could be another area in `ALONE`.
