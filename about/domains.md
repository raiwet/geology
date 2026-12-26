# Geologic Domains

The blocks of old rock that make up Saskatchewan: a map to tap, two side by side, a timeline, and a way to look one up by name or by latitude and longitude. [Geologic Provinces](https://raiwet.ca/geologic-provinces/) covers all of Canada, in bigger pieces.

Live at **[raiwet.ca/geologic-domains](https://raiwet.ca/geologic-domains/)**, served by GitHub Pages from `docs/`.

## Where things are

In `docs/assets/js/`:

| File | What's in it |
| --- | --- |
| `domains.js` | What each domain is, the bigger pieces, the mountain-building events, the sources and the deposits. **To fix a fact, start here** |
| `shapes.js` | Where each one is: outlines, where its name goes, and its area |
| `places.js` | Which domain a spot is in, what's beside what, and finding one by name |
| `figures.js` | The map and the timeline |
| `app.js` | The page |

Never rename a domain's ID: links use it.

## Links

- `?domain=la-ronge`: opens a domain, by any of its names
- `?at=57.5,-105.4`: says which domain a spot is in

## Before relying on it

- **It's for reference and learning.** For a report or a filing, use the Saskatchewan Geological Survey's own maps and papers.
- **No geologist has gone over it line by line yet.** Claude put it together in December 2026.
- **The outlines are simplified,** to about 2 km on the Shield and 3 km in the south. They were copied by hand from the province's map service, then checked by comparing areas: domains over 2,000 km² are within 5%. The small windows are only roughly the right shape, and the Nistowiak is about 40% too small.
- **Which domain a spot is in** can be wrong near an edge. It says so within about 5 km of another domain.
- **Reports were read as summaries and abstracts,** not cover to cover. Most of the descriptions come from the Survey's 2003 report, so anything newer than that is patchy. Each domain's "Confidence" line says how good its sources are.
- **Sources disagree in places.** The main ones: the age of the Clearwater's granite, the Swan River Complex (Peter Lake), and the Murmac Bay Group (Beaverlodge). The page says so, and doesn't settle them.
- **Train and Dodge rest on one report.** The buried domains have very little behind them.
- **The bigger piece each domain belongs to isn't on the province's map.** It's from the reports, and for Wapawekka-Estevan it's a guess. Carrot River, Cypress, Vulcan and Thompson are under "Other".
- **Cypress as the new name for the Medicine Hat block** is a reading of the map, not something the province was seen to say outright.
- **Buried domains are known mostly from magnetic and gravity maps,** and their notes are short.
- **Deposits are at rounded spots.** Hoidas Lake is close to the Zemlak and Train's shared edge, so either could be right.
- **What's beside what is worked out from the simplified outlines,** so a neighbour that only just touches could be missing or extra.
- **The tests don't prove the geology.**

### Check, and what's next

- **Not read yet:** the Survey's gold report (Report 262), Card (2012) on the Rae and Hearne, and Maxeiner (2020) on the southwest Reindeer Zone. They couldn't be opened from a chat. Michael was asked to attach them if he has copies.
- **Michael's own corrections,** starting with the La Ronge, the Glennie, and the names he'd use.
- **Foley and others,** the paper behind the 2026 boundaries at Manitoba. It was still being prepared in 2026. Look for it in 2027.
- **Three readings of the map to confirm:** that the Lloyd is now all in the Taltson, the Virgin River in the Mudjatik, and the Ena in the Zemlak. The province's other layer (`Precambrian_Domains`) still has a Lloyd.
- **All of Canada's domains are off the plan** (2026-12-26). Geologic Provinces covers the country instead. Manitoba could still be added if a newer open map of its domains turns up: see `claude/geologic-domains-plan.md` in Michael's Claude project.

## Where it comes from

Looked up 2026-12-26.

- **The map:** the Saskatchewan Geological Survey's [Geological Domains](https://gis.saskatchewan.ca/arcgis/rest/services/Economy/Geological_Domains/MapServer/0) layer, last updated April 2026. Contains information licensed under the [Government of Saskatchewan Standard Unrestricted Use Data Licence (Version 2.0)](https://gisappl.saskatchewan.ca/Html5Ext/Resources/GOS_Standard_Unrestricted_Use_Data_Licence_v2.0.pdf).
- **The rest:** `SOURCES` in `domains.js`, and the list at the bottom of each domain.

## When the province changes its map

Ask the map service for the shapes again (`outSR=4326`, `maxAllowableOffset=0.02`, `geometryPrecision=3`) and replace the lines and areas in `shapes.js`. Then look at the names that changed in `domains.js`.

## Adding a place

1. Add its outlines to `shapes.js`, as another list in `PIECES`, and its areas and name spots to `ABOUT`. A domain that crosses the border keeps its one ID, with a line in each place's list. Its area in `ABOUT` would need to be split by place.
2. Add its new domains to `domains.js`, and any new bigger pieces.
3. Give it a view in `figures.js` (`VIEWS`). All of Canada needs its own middle and parallels for the map.
4. The words in `index.html`, and the "outside Saskatchewan" message in `app.js`, name Saskatchewan: change them.

## Tests

They run on GitHub after every push. To run them on your own computer (needs Node):

```
cd tests
git clone https://github.com/raiwet/raiwet.github.io .site
npm ci
npx playwright install chromium
npx playwright test
```

## Shared files

It loads the shared look and scripts from the main site, release **2026-12-23**. To move it to a newer one, change that date in `index.html`, `sw.js` and the test file.
