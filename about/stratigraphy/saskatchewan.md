# Saskatchewan Stratigraphy

Live at [raiwet.ca/stratigraphy/saskatchewan](https://raiwet.ca/stratigraphy/saskatchewan/).

## Files

| File | What it is |
| --- | --- |
| `docs/saskatchewan/index.html` | The page, and the Guide |
| `docs/saskatchewan/assets/css/style.css` | This tool's own styles |
| `docs/saskatchewan/assets/js/units.js` | What each layer is: rock, age, thickness, notes, other names. **To fix a fact, start here** |
| `docs/saskatchewan/assets/js/columns.js` | What sits on what in each area (`ROWS`, laid out like the province's chart), and finding a name |
| `docs/saskatchewan/assets/js/wells.js` | Reading and checking a well's tops |
| `docs/saskatchewan/assets/js/figures.js` | The drawings |
| `docs/saskatchewan/assets/js/app.js` | The page itself |

## Links

- `?unit=bakken`: opens a layer, by any of its names
- `?area=se`: opens an area (`sw`, `se`, `wc`, `ec`, `ath`, `shield`)

## Where it comes from

Looked up 2026-12-25.

- **Order of the southern layers, and the oil, gas, mine and helium marks:** the province's [Stratigraphic Correlation Chart](https://publications.saskatchewan.ca/#/products/81737), revised 2022-02-17, read by eye.
- **Ages:** the stages are the chart's, turned into today's international ones. The years are the ICS's, version 2026/06. Kinderhookian, Osagian and Meramecian don't match the Tournaisian and Visean exactly, so the Mississippian ages are loose.
- **Athabasca:** order and names from Bosman and Ramaekers (2015). Dates of 1,644 ± 13 (Wolverine Point) and 1,541 ± 13 million years (Douglas) are from Rainbird and others (2007) and Creaser and Stasiuk (2007).
- **Thickness:** mostly Saskatchewan Geological Survey Miscellaneous Report 2003-7. Others: the Lexicon of Canadian Geologic Units (Frenchman, Lea Park, Gravelbourg, Shaunavon, Red River, Newcastle, Souris Valley), a University of Saskatchewan thesis (Wymark), NI 43-101 reports (Prairie Evaporite), and published drift studies (Battleford, Floral, Sutherland, Empress). Several of these were read as search summaries or by way of Wikipedia, not in the original.
- **The Shield:** the same 2003 report, and the notes to the 2021 geological map.
- **Descriptions, other names, and the parts of the drift, Bakken, Duperow, salt and Winnipeg:** general knowledge. They weren't checked one by one.

### Check

- The Cypress Hills's thickness: two sources disagree (80 m, and over 170 m).
- The chart colours the Red Jacket as carbonate. It's drawn here as sand.
- The chart puts the Winnipeg in the Late Ordovician. The Geologic Timescale tool starts it earlier.

## When the province revises its chart

Change `ROWS` in `columns.js` and the marks (`chart`) in `units.js`, then the first test, reading it from the new chart. Change the date in the Guide and here.
