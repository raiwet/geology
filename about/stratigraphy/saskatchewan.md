# Saskatchewan Stratigraphy

Live at [raiwet.ca/geology/stratigraphy/saskatchewan](https://raiwet.ca/geology/stratigraphy/saskatchewan/).

## Files

In `docs/saskatchewan/`: `index.html` is the page and the Guide, `assets/js/units.js` is what each layer is (**to fix a fact, start here**), `assets/js/place.js` is the areas and what sits on what, and `assets/css/style.css` is its colour. The rest is shared.

## Links

- `?unit=bakken`: opens a layer, by any of its names
- `?area=se`: opens an area (`sw`, `se`, `wc`, `ec`, `ath`, `shield`)

## How sure it is

The limits that every place shares are in the [README](../stratigraphy.md#before-relying-on-it).

- **Most solid:** The order of the southern layers and the marks on them, from the province's own chart. The Athabasca's order and two of its dates, from papers.
- **In between:** Thicknesses: several were read as search summaries or by way of Wikipedia. The Mississippian's ages, because the old stage names don't match today's exactly.
- **Least sure:** Descriptions, other names, and the parts of the drift, Bakken, Duperow, salt and Winnipeg.

## Where it comes from

Looked up 2026-12-25.

- **Order of the southern layers, and the oil, gas, mine and helium marks:** the province's [Stratigraphic Correlation Chart](https://publications.saskatchewan.ca/#/products/81737), revised 2022-02-17, read by eye.
- **Ages:** the stages are the chart's, turned into today's international ones. The years are the ICS's, version 2026/06. Kinderhookian, Osagian and Meramecian don't match the Tournaisian and Visean exactly, so the Mississippian ages are loose.
- **Athabasca:** order and names from Bosman and Ramaekers (2015). Dates of 1,644 ± 13 (Wolverine Point) and 1,541 ± 13 million years (Douglas) are from Rainbird and others (2007) and Creaser and Stasiuk (2007).
- **Thickness:** mostly Saskatchewan Geological Survey Miscellaneous Report 2003-7. Others: the Lexicon of Canadian Geologic Units (Frenchman, Lea Park, Gravelbourg, Shaunavon, Red River, Newcastle, Souris Valley), a University of Saskatchewan thesis (Wymark), NI 43-101 reports (Prairie Evaporite), and published drift studies (Battleford, Floral, Sutherland, Empress). Several of these were read as search summaries or by way of Wikipedia, not in the original.
- **The Shield:** the same 2003 report, and the notes to the 2021 geological map.
- **Descriptions, other names, and the parts of the drift, Bakken, Duperow, salt and Winnipeg:** general knowledge. They weren't checked one by one.

### Kinds of contact

Looked up 2026-12-26, for the labels on the drawings. Search summaries, not whole papers.

- **Nonconformities:** from the rock on each side: sedimentary rock on granite, gneiss or old igneous rock.
- **Watrous on the Paleozoic, angular:** the same surface is called an angular unconformity in Manitoba (see its notes), and the Paleozoic beds under it each come up against it farther to the northeast. The angle is very low, so it won't show in one well.
- **The Athabasca on the Martin, and under the Success and Mannville:** the kind isn't settled here, so they're just “Unconformity”.

### Check

- The Cypress Hills's thickness: two sources disagree (80 m, and over 170 m).
- The chart colours the Red Jacket as carbonate. It's drawn here as sand.
- The chart puts the Winnipeg in the Late Ordovician. The Geologic Timescale tool starts it earlier.

## When the province revises its chart

Change `ROWS` in `place.js` and the marks (`chart`) in `units.js`, then the first test in `tests/saskatchewan.spec.mjs`, reading it from the new chart. Change the date in the Guide and here.
