# Geologic Provinces

The 17 big pieces of rock that make up Canada: a map to tap, two side by side, how the country came together, and a way to look one up by name or by latitude and longitude. [Geologic Domains](https://raiwet.ca/geologic-domains/) is the close-up of Saskatchewan's.

Live at **[raiwet.ca/geologic-provinces](https://raiwet.ca/geologic-provinces/)**, served by GitHub Pages from `docs/`.

## Where things are

In `docs/assets/js/`:

| File | What's in it |
| --- | --- |
| `provinces.js` | What each province is, its main parts, the steps, and the sources. **To fix a fact, start here** |
| `shapes.js` | Where each one is: outlines, where its name goes, and its area |
| `places.js` | Which province a spot is in, what's beside what, and finding one by name |
| `figures.js` | The map, the steps and the timeline |
| `app.js` | The page |

Never rename a province's ID: links use it.

## Links

- `?province=superior`: opens a province, by any of its names, or the name of a part
- `?at=50.4,-104.6`: says which province a spot is in

## Before relying on it

- **It's for reference and learning,** not for a report or a filing.
- **No geologist has gone over it line by line yet.** Claude put it together in December 2026.
- **The borders are from a 1996 map.** Newer ones move some lines. The Makkovik, in Labrador, is now a province of its own, and here it's in the Grenville. The Foxe Basin is in the Arctic Platform here, and in the Hudson Platform on others. The rocks around the Coppermine are under the Arctic Platform.
- **The outlines are traced from pictures** the federal map service drew, one pixel to about 4 km, then simplified to about 8 km. Areas are within 10% of the federal ones, and most within 2%. The two smallest are further off: the Nain is about 31% too big, because its narrow bays were filled in, and the Southern about 14%. Patches under about 600 km² joined what's around them.
- **Which province a spot is in** can be wrong near an edge. It says so within about 15 km of another.
- **Many sources were read as summaries or abstracts,** and some couldn't be opened in full: the Geological Survey of Canada's Appalachian synthesis and Hoffman (2014) are cited from what a search showed of them. Each province's "Confidence" line says how good its sources are.
- **General knowledge fills the gaps.** Most of it is in the Slave, the Arctic Platform, the exact years of the Appalachian orogenies, and the Pacific and Arctic shelves.
- **The spots for the main parts were placed by hand,** roughly in the middle of each. They aren't boundaries.
- **The tests don't prove the geology.**

### What's next

- **Michael's corrections,** and which provinces he'd like more on.
- **The parts have no outlines.** Shapes for the Rae, the Hearne, the subprovinces and the terranes would be the next big step. The worldwide set by Hasterok and others (2022) has many of them. Its [Zenodo copy](https://zenodo.org/records/6586972) is CC BY 4.0, but its GitHub copy is under the GPL, so use the Zenodo one.

## Where it comes from

Looked up 2026-12-26.

- **The borders:** Wheeler and others, 1996, [Geological Map of Canada](https://doi.org/10.4095/208175) (Geological Survey of Canada, Map 1860A), from its [map service](https://maps-cartes.services.geo.ca/server_serveur/rest/services/NRCan/geological_map_canada_wheeler_en/MapServer) (the `GEOLPROV` field). Contains information licensed under the [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada).
- **The coast and today's borders:** [Natural Earth](https://www.naturalearthdata.com/), public domain.
- **The rest:** `SOURCES` in `provinces.js`, and the list at the bottom of each province.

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
