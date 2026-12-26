# Stratigraphy

What's under the ground, layer by layer, one place at a time. Saskatchewan is the first.

Live at **[raiwet.ca/stratigraphy](https://raiwet.ca/stratigraphy/)**, served by GitHub Pages from `docs/`.

## Where things are

| Folder | What's in it |
| --- | --- |
| `docs/index.html`, `docs/assets/` | The list of places. They're in `docs/assets/js/places.js` |
| `docs/<place>/` | One place: its own page, which works offline and installs by itself |
| `about/<place>.md` | Its notes: what each file is, where the facts come from, and what to check |
| `tests/<place>.spec.mjs` | Its tests |

## Adding a place

1. Copy `docs/saskatchewan/` to a new folder, and set `id`, `start_url` and `scope` in its manifest, the addresses in its `index.html`, and `STORAGE_KEY` in its `app.js`.
2. Add a line for it to `docs/assets/js/places.js`. A new part of the world needs a line in `groups` too.
3. Write its notes and its tests. `tests/front.spec.mjs` fails if either is missing.

**With the second place, share the code first.** `columns.js`, `wells.js`, `figures.js` and most of `app.js` would be nearly the same, so move what's the same into `docs/assets/js/` and leave each place only its own layers. It's not done yet, because it takes a second place to see what really differs.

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
