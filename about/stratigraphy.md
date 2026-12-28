# Stratigraphy

What's under the ground, layer by layer, one place at a time. So far: British Columbia, Alberta, Saskatchewan, Manitoba, Ontario, Quebec, New Brunswick, Nova Scotia, Prince Edward Island, Newfoundland and Labrador, Yukon, the Northwest Territories and Nunavut. [Canada](stratigraphy/canada.md) puts all 13 together.

Live at **[raiwet.ca/geology/stratigraphy](https://raiwet.ca/geology/stratigraphy/)**.

## Where things are

| Folder | What's in it |
| --- | --- |
| `docs/stratigraphy/index.html` | The list of places. They're in `docs/stratigraphy/assets/js/places.js` |
| `docs/stratigraphy/<place>/` | One place: its own page, which works offline and installs by itself. Its layers are in `assets/js/units.js`, and what sits on what in `assets/js/place.js` |
| `docs/stratigraphy/assets/js/` | What every place shares: `page.js` (the page), `columns.js` (stacking layers and finding names), `wells.js` (checking tops), `figures.js` (the drawings), `pictures.js` (saving them), `times.js` (ages), and `borders.js` (the same layers on both sides of a border) |
| `docs/stratigraphy/canada/` | All of them together. Its layers are made from theirs by `tests/stratigraphy/make-canada.mjs`: **run it after changing any place's `units.js` or `place.js`** |
| `docs/assets/js/own-look.js` | Keeps a page's look from page to page. Opened from raiwet.ca, every page has the site's nav and colours; opened directly, the list and the places have their own look, with no nav |
| `docs/stratigraphy/assets/css/place.css` | How every place looks. A place's own `style.css` holds only its colour |
| `about/stratigraphy/<place>.md` | Its notes: where the facts come from, and what to check |
| `tests/stratigraphy/<place>.spec.mjs` | Its tests. The checks every place shares are in `tests/stratigraphy/place.mjs` |

## Before relying on it

These go for every place. What's particular to one, with how sure each part is, is in `about/stratigraphy/<place>.md`.

- **It's for reference and learning.** For filing, or picking a core point, use the province's or territory's own picks and a nearby well.
- **No geologist has gone over it line by line yet.** Claude put it together in December 2026 from published charts and reports, and from general knowledge where there wasn't a source to hand.
- **Charts were read by eye,** and most reports as summaries or abstracts, not cover to cover. Small mistakes in where a layer starts or stops are likely.
- **Most descriptions are general knowledge.** So are most notes on mines, fields, fossils, dates and what a layer's known for. They weren't checked one by one, and which mines are running changes.
- **Ages are only as good as the stage given.** The years are the ICS's for that stage, not dates from the layer itself. Ages marked "about" or "roughly" in old rock are looser still.
- **The time given for an unconformity is rough,** and nothing's drawn to scale.
- **Only some unconformities have an exact name.** Nonconformities are named from the rock on each side. Angular ones and disconformities are named only where a source backs it up, listed under "Kinds of contact" in each place's notes. A plain "Unconformity" means the kind wasn't found, not that it isn't one of these. One contact can also be more than one kind from place to place.
- **A layer in a column isn't under the whole area.** Many pinch out or are eroded partway. In the mountains, a column is often the order things were made in, not what a drill would go through.
- **A match across a border** means about the same layer, not always exactly the same one.
- **Well tops checks the order only.** It can't tell if a pick is right, and it doesn't know about faults, folds or salt that's moved. The example wells are made up.
- **The tests don't prove the geology.** They catch layers out of order, missing or repeated. Where there's no published chart, the order they check is the same general knowledge as the page.

Found a mistake? Fix it in the place's `units.js` or `place.js`, run `node stratigraphy/make-canada.mjs` in `tests/`, and take it off the list in its `about` file.

## Adding a place

1. Copy `docs/stratigraphy/manitoba/` to a new folder. Set `id`, `start_url` and `scope` in its manifest, the addresses and the Guide in its `index.html`, its colour, and its icons.
2. Write its layers in `units.js`, and its areas and columns in `place.js`. Read them off the province's or state's own chart.
3. Add a line for it to `docs/stratigraphy/assets/js/places.js`. A new part of the world needs a line in `groups` too.
4. If it borders another place, add the matches to `borders.js`.
5. With more than about four areas, give `place.js` a `SIDES` list, so Compare shows a few at a time (Alberta does). If a layer's group depends on the area, use `PART_OF`. An area marked `isList` is a list of rocks (`SHIELD` in `units.js`), like the Shield, or BC's terranes. An area named for towns gets `isTown`, so it reads "In Toronto". A layer that runs down through more than one period needs `band`: the period its top is in (the Besa River in BC).
6. Where there's evidence for what kind of unconformity one is, add it to `CONTACTS` in `place.js`, as `above/below`. Magma that came in later is `intrusive`, not an unconformity.
7. Add it to `PLACES` in `tests/stratigraphy/make-canada.mjs`, and its areas to `SPOTS` in Canada's `canada.js`, then make Canada's layers again.
8. Write its notes and its tests. `tests/stratigraphy/front.spec.mjs` fails if either is missing.

Never rename a layer's ID, because links and borders use it.

## Tests

Its own are in `tests/stratigraphy/`. How to run them, and the files it shares, are in the [README](../README.md#tests).

It also uses the guides' rock symbols and colours, `/guides/assets/js/rocks.js` and `/guides/assets/css/rocks.css`, so its tests need a copy of the guides. What you type is kept until the tab is closed, and never sent.
