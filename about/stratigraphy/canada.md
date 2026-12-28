# Canada Stratigraphy

Live at [raiwet.ca/geology/stratigraphy/canada](https://raiwet.ca/geology/stratigraphy/canada/).

The 13 provinces and territories together: a chronostratigraphic chart, a map of what's left from each stretch of time, and one search for every layer.

## Files

In `docs/stratigraphy/canada/`:

| File | What's in it |
| --- | --- |
| `assets/js/layers.js` | Every place's layers. **It's made by a script, so don't edit it** |
| `assets/js/canada.js` | What's only here: which columns each chart shows (`SIDES`), where each area's dot goes (`SPOTS`), and the story of each stretch of time (`STEPS`) |
| `assets/js/figures.js` | The chart and the map |
| `assets/js/app.js` | The page |

**To fix a fact about a layer, fix it in its own place,** then make `layers.js` again, in the `tests` folder:

    node stratigraphy/make-canada.mjs

A test fails if that's been forgotten. A new area in a place also needs a spot in `SPOTS`, and a test fails without one.

The coastline is Geologic Provinces' (`docs/provinces/assets/js/shapes.js`), and the matches between places are in the shared `borders.js`.

## Links

- `?unit=alberta/leduc`: opens a layer by its place and ID. `?unit=bakken` opens the first with that name
- `?chart=west`: opens a chart (`coast`, `west`, `east`, `north`, `old`)
- `?at=370`: opens the map at a time, in millions of years ago

## Before relying on it

The limits that every place shares are in the [README](../stratigraphy.md#before-relying-on-it). They all apply, as every layer comes from those pages. These are this page's own:

- **The edges between layers on the chart aren't dates.** Most layers are known only to a stage. Those that share one are given equal parts of it, in order. A layer could really be all at one end.
- **Ages in words are turned into numbers by the script.** "About 1,267 million years" gets a thin block around that number. "Under" or "over" a number, with no other end known, gets up to 60 million years. A layer with no number at all gets its period, or the time between its neighbours.
- **Precambrian layers dated by one number are stretched** to meet the next one, or halfway to it, wherever the place's own column shows no unconformity. How long each one lasted isn't known.
- **A blank isn't always an unconformity.** It can be time below the lowest layer in a column, or ages that aren't known well enough to close it.
- **Lateral equivalents are left off the chart,** and don't count toward a dot's colour. Alberta's Leduc reefs are one. They're in the map's lists, on each area's own page, and in Look up.
- **Areas on the map are one dot each,** placed by eye near the middle. What's left in an area isn't left under all of it.
- **A dot's colour is the rock with the most time, not the most thickness.** It's the main kind in each layer only.
- **A layer counts as from a time** if the time it could be from overlaps by more than 15% of whichever is shorter. A layer known only to a long range can show up in more than one step.
- **The map is today's.** Most of BC, Yukon's southwest, and much of the Atlantic provinces weren't part of the continent for much of the time shown.
- **The stories are general knowledge,** written by Claude in December 2026 and compared with what the columns show. No geologist has gone over them yet.
- **"About the same layer" is followed one border at a time,** by the first match in each place. After several borders, the ends may only be roughly the same age.
- **Which columns a chart shows is a choice,** to cover the country in about a dozen. A town's name on one stands for its whole area.
