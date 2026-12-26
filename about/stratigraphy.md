# Stratigraphy

What's under the ground, layer by layer, one place at a time. So far: British Columbia, Alberta, Saskatchewan, Manitoba, Ontario, Quebec, New Brunswick, Nova Scotia, Prince Edward Island, Newfoundland and Labrador, Yukon, the Northwest Territories and Nunavut.

Live at **[raiwet.ca/stratigraphy](https://raiwet.ca/stratigraphy/)**, served by GitHub Pages from `docs/`.

## Where things are

| Folder | What's in it |
| --- | --- |
| `docs/index.html` | The list of places. They're in `docs/assets/js/places.js` |
| `docs/<place>/` | One place: its own page, which works offline and installs by itself. Its layers are in `assets/js/units.js`, and what sits on what in `assets/js/place.js` |
| `docs/assets/js/` | What every place shares: `page.js` (the page), `columns.js` (stacking layers and finding names), `wells.js` (checking tops), `figures.js` (the drawings), `times.js` (ages), and `borders.js` (the same layers on both sides of a border) |
| `docs/assets/css/place.css` | How every place looks. A place's own `style.css` holds only its colour |
| `about/<place>.md` | Its notes: where the facts come from, and what to check |
| `tests/<place>.spec.mjs` | Its tests. The checks every place shares are in `tests/place.mjs` |

## Adding a place

1. Copy `docs/manitoba/` to a new folder. Set `id`, `start_url` and `scope` in its manifest, the addresses and the Guide in its `index.html`, its colour, and its icons.
2. Write its layers in `units.js`, and its areas and columns in `place.js`. Read them off the province's or state's own chart.
3. Add a line for it to `docs/assets/js/places.js`. A new part of the world needs a line in `groups` too.
4. If it borders another place, add the matches to `borders.js`.
5. With more than about four areas, give `place.js` a `SIDES` list, so Compare shows a few at a time (Alberta does). If a layer's group depends on the area, use `PART_OF`. An area marked `isList` is a list of rocks (`SHIELD` in `units.js`), like the Shield, or BC's terranes. An area named for towns gets `isTown`, so it reads "In Toronto". A layer that runs down through more than one period needs `band`: the period its top is in (the Besa River in BC).
6. Write its notes and its tests. `tests/front.spec.mjs` fails if either is missing.

Never rename a layer's ID, because links and borders use it.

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

To move it to a newer release, change `2026-12-23` in the place’s `index.html`, its `sw.js` and the test file, and check
the tool still looks and works right. Details are in the main site's `docs/projects/assets/README.md`.

What you type is kept until the tab is closed, and never sent.
