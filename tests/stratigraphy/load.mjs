// A place's scripts, run without a page, for its tests: const { Units, Columns, … } = await load('saskatchewan')
import fs from 'node:fs/promises';
import vm from 'node:vm';

const NAMES = 'Times, Units, Place, Borders, Columns, Wells, Rocks, Figures';
export async function load(folder) {
	const files = ['.site/docs/projects/assets/js/2026-12-23/learn-parts.js', '.guides/docs/assets/js/rocks.js', '../docs/stratigraphy/assets/js/times.js', ...['units', 'place'].map(name => `../docs/stratigraphy/${folder}/assets/js/${name}.js`), ...['borders', 'columns', 'wells', 'figures'].map(name => `../docs/stratigraphy/assets/js/${name}.js`)];
	return vm.runInNewContext(`${(await Promise.all(files.map(file => fs.readFile(file, 'utf8')))).join('\n')};({ ${NAMES} })`, { Intl });
}
export const plain = value => JSON.parse(JSON.stringify(value));
// An area's layers from the top down, leaving out gaps and what comes in from the side
export const orderIn = Columns => (area, isDeep = false) => plain(Columns.build(area, isDeep)).filter(({ id, beside }) => id && !beside).map(({ id }) => id);
