# Geology

References to look things up in: maps, layers and ages, for Saskatchewan and the rest of Canada. Teaching a subject from scratch is for the [guides](https://github.com/raiwet/guides).

Live at **[raiwet.ca/geology](https://raiwet.ca/geology/)**, served by GitHub Pages from `docs/`.

| Folder in `docs/` | What it is | Its notes |
| --- | --- | --- |
| `timescale/` | The geologic timescale | [timescale.md](about/timescale.md) |
| `domains/` | The blocks of old rock that make up Saskatchewan | [domains.md](about/domains.md) |
| `provinces/` | The 17 geologic provinces of Canada | [provinces.md](about/provinces.md) |
| `stratigraphy/` | What's under every province and territory, a page for each, and one for all of Canada | [stratigraphy.md](about/stratigraphy.md), and a file for each place |

Each is its own page, laid out like any tool on raiwet.ca. It works offline and installs by itself.

These had repos of their own until 2026-12-26 (`geologic-timescale`, `geologic-domains`, `geologic-provinces` and `stratigraphy`). Their history came with them.

## Before relying on any of it

- **It's for reference and learning,** not for a report or a filing.
- **No geologist's review is recorded for any of them yet.** Claude put them together in December 2026.
- **Each one's notes say what's solid and what isn't.** Read that list first.

## What they share

In `docs/assets/`:

| File | What it does |
| --- | --- |
| `js/references.js` | The list on the front page: edit it there |
| `js/list.js`, `css/list.css` | How the front page and Stratigraphy's list of places are shown |
| `js/own-look.js` | Keeps a page's look from page to page: the site's when it's opened from raiwet.ca, its own when it's opened directly |
| `js/ground.js` | For maps: what a spot is in, reading a latitude and longitude, the projection, and searching by name |
| `js/regions.js`, `css/regions.css` | The page for a map of regions, as Domains and Provinces share it |

A page also loads the shared look and scripts from the main site, release **2026-12-23**. To move to a newer one, change that date in each `index.html`, each `sw.js` and the tests.

The front page and Stratigraphy's list have no manifest and no `sw.js` on purpose: installed, they'd take over the pages inside them.

## Adding one

1. Make a folder in `docs/`, with `id`, `start_url` and `scope` in its manifest set to `/geology/<name>/`. For another map of regions, copy `provinces/`.
2. Put `own-look.js` straight after `look.js` in its `index.html`.
3. Add its line to `docs/assets/js/references.js`.
4. Write its notes in `about/<name>.md`, starting with "Before relying on it", and its tests in `tests/<name>.spec.mjs`. `tests/front.spec.mjs` fails if either is missing.

Never rename an ID (a unit, a domain, a province, a place): links use them.

## Tests

They run on GitHub after every push. To run them on your own computer (needs Node):

```
cd tests
git clone https://github.com/raiwet/raiwet.github.io .site
git clone https://github.com/raiwet/guides .guides
npm ci
npx playwright install chromium
npx playwright test
```

Just one: `npx playwright test --project=domains`, or a place, like `--project=yukon`. `--project=front` is the list, and checks that every link between them goes somewhere.
