# Alberta Stratigraphy

Live at [raiwet.ca/geology/stratigraphy/alberta](https://raiwet.ca/geology/stratigraphy/alberta/).

## Files

In `docs/alberta/`: `index.html` is the page and the Guide, `assets/js/units.js` is what each layer is (**to fix a fact, start here**), `assets/js/place.js` is the areas and what sits on what, and `assets/css/style.css` is its colour. The rest is shared.

## Links

- `?unit=montney`: opens a layer, by any of its names
- `?area=ne`: opens an area (`sw`, `se`, `wc`, `ec`, `db`, `nw`, `ne`, `mn`, `mc`, `ms`, `shield`)

## How sure it is

The limits that every place shares are in the [README](../stratigraphy.md#before-relying-on-it).

- **Most solid:** The order of the layers, from the province's own chart.
- **In between:** Thicknesses and rock types, from summaries of the 1994 atlas and a map legend. Which side a layer belongs to where the chart splits an area, judged by eye.
- **Least sure:** The mountains' descriptions, old basement ages, discovery dates, fossils, and the matches across the border.

## Where it comes from

Looked up 2026-12-26.

- **Order of the layers:** the Alberta Geological Survey's [Table of Formations](https://static.ags.aer.ca/files/document/INF/Table_of_Formations_2019.pdf) (May 2019, the latest), read by eye. Rows in `place.js` are at the levels the chart draws, so Compare lines up as it does.
- **Ages:** the chart's stages, with years from the ICS's chart, version 2026/06. Its Cambrian follows a 2004 chart with only three parts, so the newer stage names there are a best fit.
- **Thicknesses:** the [Geological Atlas of the Western Canada Sedimentary Basin](https://ags.aer.ca/node/183) (1994), chapters 10, 11, 12, 14, 16, 18, 19, 20 and 24, read as summaries of their web pages. Some are for the whole basin. The Banff's 400 m is from Wikipedia.
- **What many of the plains' and foothills' layers look like:** the legend of the survey's Map 600 (2013), read as a summary.
- **Reserves, at the end of 2023, and the Clearwater's production:** the Alberta Energy Regulator's [reserves page](https://www.aer.ca/node/2638).
- **The north's basement ages:** the abstract of Thériault and Ross (1991).
- **The Athabasca's ages** are copied from Saskatchewan's.
- **Everything else** (what each layer's known for, discovery dates and places, fossils, other names, the mountains' descriptions, the ages of the Miette and Purcell, and the south's basement): general knowledge. It wasn't checked one by one.

## What was changed from the chart

- **Ten areas, not eight.** In its Southern Plains and West-Central Plains, the chart draws two sets of names side by side. Each side is an area here. Where the chart doesn't split them, both have the same layers, unless they stop short of one side. Which side a layer that stops partway belongs to was judged by eye.
- **At most two things side by side.** Where the chart has three (reefs in the mountains, the far north, the Grosmont), one's left out of the drawing or shown at only part of its level.
- **Left out of the columns, but in the notes or other names:** the Entrance Conglomerate, the Highwood, Pigeon Creek and Red Deer Members, the J1 to J3 sandstones, the Gravelbourg, the Borsato and Hollebeke, the Tathlina, the members of the Southesk, Stettler, Charlie Lake, McNaughton and Old Fort Point, and the four tills.
- **Colours:** a few layers are drawn as what they mostly are, not as the chart's colour. Their notes say so for the Whistler, Survey Peak and Lake Louise.

### Kinds of contact

Looked up 2026-12-26, for the labels on the drawings. Search summaries, not whole papers.

- **Nonconformities:** from the rock on each side: sedimentary rock on granite, gneiss or old igneous rock.
- **Exshaw on Palliser, disconformity:** the [federal lexicon](https://weblex.canada.ca/html/004000/GSCC00053004767.html) calls it probable, and says it may be conformable in places in the central Rockies.
- **Under the Mannville:** probably angular at a very low angle, because it cuts down through older and older layers to the east. No source found says so in those words, so it's left as “Unconformity”.
- **The basement under the mountains** has never been seen there, so what kind of contact it is isn't known.

### Check

- **The split areas,** most of all what's in the Jurassic and Mississippian on each side.
- **The Wapiabi, Cardium and Blackstone** are put in the Colorado Group on the southwest and west-central plains. The chart doesn't name a group for them there.
- **Matches across the border** are in `docs/assets/js/borders.js`. The loosest: the Dawson Bay with the Watt Mountain, the Meadow Lake with the Cold Lake, the Torquay with the Stettler, the Duperow with the Woodbend's four, and the Masefield and Roseray with the Swift.
- **Which mines, plants and projects are running** changes: steelmaking coal, lithium brine, helium and Quest.

## When the province revises its chart

Change `ROWS` in `place.js`, then the first test in `tests/alberta.spec.mjs`, reading it from the new chart. Change the date in the Guide and here.
