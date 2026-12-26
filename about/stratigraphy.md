# Saskatchewan Stratigraphy

Saskatchewan's layers from the glacial drift down to the Shield: a column for each area, the four southern areas side by side, a place to look up any name, and a check for a well's tops.

Live at **[raiwet.ca/stratigraphy](https://raiwet.ca/stratigraphy/)**, served by GitHub Pages from `docs/`.

## Files

| File | What it is |
| --- | --- |
| `docs/index.html` | The page, and the Guide |
| `docs/assets/css/style.css` | This tool's own styles |
| `docs/assets/js/units.js` | What each layer is: rock, age, thickness, notes, other names. **To fix a fact, start here** |
| `docs/assets/js/columns.js` | What sits on what in each area (`ROWS`, laid out like the province's chart), and finding a name |
| `docs/assets/js/wells.js` | Reading and checking a well's tops |
| `docs/assets/js/figures.js` | The drawings |
| `docs/assets/js/app.js` | The page itself |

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

## Tests

The tests check that it opens without errors, can be installed, works offline, opens its Guide, and does its job. They run on GitHub after every push.

To run them on your own computer (needs Node):

```
cd tests
git clone https://github.com/raiwet/raiwet.github.io .site
git clone https://github.com/raiwet/guides .guides
npm ci
npx playwright install chromium
npx playwright test
```

## Shared files

It also loads files shared by all the tools from the main site (raiwet.github.io), by
dated release. This one uses **2026-12-23**:

- `/projects/assets/css/2026-12-23/`: `tool.css` (the base look), `popup.css` (the Guide pop-up) and `scroll.css` (scroll bars)
- `/projects/assets/js/2026-12-23/`: `look.js`, `remember.js`, `pin.js`, `guide.js`, `popup.js`, `install.js`, `store.js`, `files.js` (saving), `choices.js` (filters that un-pick) and `learn-parts.js` (only its `Draw`)

It also uses the guides' rock symbols and colours, `/guides/assets/js/rocks.js` and `/guides/assets/css/rocks.css`.

To move it to a newer release, change `2026-12-23` in `docs/index.html`, `docs/sw.js` and the test file, and check
the tool still looks and works right. Details are in the main site's `docs/projects/assets/README.md`.

What you type is kept until the tab is closed, and never sent.
