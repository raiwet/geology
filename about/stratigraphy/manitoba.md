# Manitoba Stratigraphy

Live at [raiwet.ca/geology/stratigraphy/manitoba](https://raiwet.ca/geology/stratigraphy/manitoba/).

## Files

In `docs/manitoba/`: `index.html` is the page and the Guide, `assets/js/units.js` is what each layer is (**to fix a fact, start here**), `assets/js/place.js` is the areas and what sits on what, and `assets/css/style.css` is its colour. The rest is shared.

## Links

- `?unit=boyne`: opens a layer, by any of its names
- `?area=belt`: opens an area (`sw`, `belt`, `ne`, `shield`)

## How sure it is

The limits that every place shares are in the [README](../stratigraphy.md#before-relying-on-it).

- **Most solid:** The order of the layers and the oil and gas marks, from the province's own chart.
- **In between:** Thicknesses, from several reports. Some for Hudson Bay and the Shield were read only as search summaries.
- **Least sure:** Many descriptions, what was quarried where, and the parts of the Mission Canyon, Bakken, Stony Mountain and Red River.

## Where it comes from

Looked up 2026-12-25.

- **Order of the layers, and what's marked on them:** the province's [Phanerozoic stratigraphic correlation chart](https://www.gov.mb.ca/iem/info/libmin/OF2020-7.pdf) (Nicolas, 2020, Open File OF2020-7), read by eye. Its "southwest-central" is called Interlake here.
- **Ages:** the chart's stages, with years from the ICS's chart, version 2026/06.
- **Cretaceous thicknesses and uses:** the Manitoba Geological Survey's Pembina Hills field trip guide (2010), and Report of Activities 2009, GS-19.
- **Paleozoic, what it's made of and where there's oil:** Nicolas and Barchyn (2008), Geoscientific Paper GP2008-2. The Deadwood's 85 m, and 2.3 km for everything in the southwest, are from there too.
- **Winnipeg, Red River and Interlake thicknesses:** GAC-MAC guidebook B4. Dawson Bay and the 105 m reef: Report of Activities 2000, GS-32. Elm Point: an older provincial report (50 feet).
- **Hudson Bay:** Report of Activities 2014, GS-14 (Severn River and Attawapiskat thicknesses), and 2024, GS2024-20 (about 900 m in all, helium and carbon storage). These two were read as search summaries.
- **The Shield:** the survey's [overview of Manitoba's geology](https://www.manitoba.ca/iem/geo/exp-sup/mbgeology.html), and reports on Assean Lake and Thompson, also read as search summaries.
- **Everything else** (many descriptions, other names, what was quarried where, and the parts of the Mission Canyon, Bakken, salt, Stony Mountain and Red River): general knowledge. It wasn't checked one by one.

### Kinds of contact

Looked up 2026-12-26, for the labels on the drawings. Search summaries, not whole papers.

- **Nonconformities:** from the rock on each side: sedimentary rock on granite, gneiss or old igneous rock.
- **Amaranth on the Mississippian, angular:** a [paper on Manitoba's oil traps](https://www.osti.gov/biblio/6002698) calls it the Paleozoic angular unconformity. The angle is very low.
- **The St. Martin complex** is a crater's melt and broken rock. Its contacts are just “Unconformity”.

### Check

- **The St. Martin complex:** the chart puts it in the Permian. The date of about 228 million years is from general knowledge.
- **The Madison:** this chart puts all of it in the Tournaisian. Saskatchewan's puts the upper part in what's now the Visean. Each place follows its own chart.
- **The Charles:** Manitoba's is the Frobisher Beds. Saskatchewan counts the Frobisher in the Mission Canyon. The chart puts the Kisbey in the Charles. GP2008-2 puts it in the Mission Canyon.
- **The Churchill quartzite's age** isn't settled, so no number's given.
- **Matches across the border** are in `docs/assets/js/borders.js`. The Boissevain with the Eastend and Whitemud, and the Jurassic ones, are the loosest.

## When the province revises its chart

Change `ROWS` in `place.js` and the marks (`chart`) in `units.js`, then the first test in `tests/manitoba.spec.mjs`, reading it from the new chart. Change the date in the Guide and here.
